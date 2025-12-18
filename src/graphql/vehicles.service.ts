import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class VehiclesService {
  constructor(private readonly prisma: PrismaService) {}

  async findMakes(filterName?: string) {
    const where: Prisma.MakeWhereInput | undefined = filterName
      ? {
          name: {
            contains: filterName,
            mode: 'insensitive',
          },
        }
      : undefined;

    return this.prisma.make.findMany({
      where,
      orderBy: { name: 'asc' },
    });
  }

  async findMakeById(makeId: number) {
    return this.prisma.make.findUnique({
      where: { id: makeId },
    });
  }

  async findVehicleTypesForMake(makeId: number) {
    return this.prisma.vehicleType.findMany({
      where: { makeId },
      orderBy: { name: 'asc' },
    });
  }
}
