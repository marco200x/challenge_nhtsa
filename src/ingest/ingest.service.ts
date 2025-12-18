import { PrismaClient } from '@prisma/client';
import { NhtsaClient } from '../clients/nhtsa.client';
import {
  transformMakes,
  transformVehicleTypes,
  combineMakesWithTypes
} from '../services/transform';
import { VehicleTypeDTO } from '../domain/types';
import { logger } from '../logger';

const prisma = new PrismaClient();

// Limitador de concurrencia bien tipado
function createConcurrencyLimiter(limit: number) {
  let active = 0;
  const queue: Array<() => void> = [];

  const next = () => {
    active--;
    if (queue.length > 0) {
      const fn = queue.shift();
      if (fn) fn();
    }
  };

  return async function run<T>(fn: () => Promise<T>): Promise<T> {
    if (active >= limit) {
      await new Promise<void>(resolve => queue.push(resolve));
    }
    active++;
    try {
      const result = await fn();
      return result;
    } finally {
      next();
    }
  };
}

export async function ingestAllMakesAndTypes(): Promise<void> {
  const client = new NhtsaClient();
  const limit = createConcurrencyLimiter(2);

  logger.info('Starting data ingestion from NHTSA');

  const rawMakes = await client.getAllMakes();
  let makesDTO = transformMakes(rawMakes);

  const MAX_MAKES = Number(process.env.MAX_MAKES_INGEST ?? '100');
  makesDTO = makesDTO.slice(0, MAX_MAKES);

  const typesByMake = new Map<number, VehicleTypeDTO[]>();

  await Promise.all(
    makesDTO.map(make =>
      limit(async () => {
        try {
          const rawTypes = await client.getVehicleTypesForMakeId(make.makeId);
          const typesDTO = transformVehicleTypes(rawTypes);
          typesByMake.set(make.makeId, typesDTO);
        } catch (err: unknown) {
          if (err instanceof Error) {
            logger.warn(
              { makeId: make.makeId, err: err.message },
              'Failed to ingest vehicle types for make, continuing'
            );
          } else {
            logger.warn(
              { makeId: make.makeId, err },
              'Failed to ingest vehicle types for make, continuing'
            );
          }
        }
      })
    )
  );

  const combined = combineMakesWithTypes(makesDTO, typesByMake);

  logger.info(
    { makesCount: combined.length },
    'Finished transformation, starting persistence into Postgres'
  );

  await prisma.$transaction(async tx => {
    await tx.vehicleType.deleteMany({});
    await tx.make.deleteMany({});

    for (const make of combined) {
      await tx.make.create({
        data: {
          id: make.makeId,
          name: make.makeName,
          vehicleTypes: {
            create: make.vehicleTypes.map((vt: VehicleTypeDTO) => ({
              typeId: vt.typeId,
              name: vt.typeName
            }))
          }
        }
      });
    }
  });

  logger.info('Data ingestion and persistence completed successfully');
}
