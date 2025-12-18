import { RawMake, RawVehicleType } from '../clients/nhtsa.client';
import { MakeDTO, VehicleTypeDTO } from '../domain/types';

export function transformMakes(rawMakes: RawMake[]): MakeDTO[] {
  return rawMakes.map(m => ({
    makeId: m.Make_ID,
    makeName: m.Make_Name,
    vehicleTypes: []
  }));
}

export function transformVehicleTypes(rawTypes: RawVehicleType[]): VehicleTypeDTO[] {
  return rawTypes.map(t => ({
    typeId: t.VehicleTypeId,
    typeName: t.VehicleTypeName
  }));
}

export function combineMakesWithTypes(
  makes: MakeDTO[],
  typesByMake: Map<number, VehicleTypeDTO[]>
): MakeDTO[] {
  return makes.map(m => ({
    ...m,
    vehicleTypes: typesByMake.get(m.makeId) ?? []
  }));
}
