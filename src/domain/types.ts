export interface VehicleTypeDTO {
  typeId: number;
  typeName: string;
}

export interface MakeDTO {
  makeId: number;
  makeName: string;
  vehicleTypes: VehicleTypeDTO[];
}
