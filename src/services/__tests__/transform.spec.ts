import {
  transformMakes,
  transformVehicleTypes,
  combineMakesWithTypes
} from '../transform';
import { RawMake, RawVehicleType } from '../../clients/nhtsa.client';

describe('transformMakes', () => {
  it('transforms raw makes into DTO', () => {
    const raw: RawMake[] = [
      { Make_ID: 1, Make_Name: 'FORD' },
      { Make_ID: 2, Make_Name: 'TOYOTA' }
    ];

    const result = transformMakes(raw);

    expect(result).toEqual([
      { makeId: 1, makeName: 'FORD', vehicleTypes: [] },
      { makeId: 2, makeName: 'TOYOTA', vehicleTypes: [] }
    ]);
  });
});

describe('transformVehicleTypes', () => {
  it('transforms raw vehicle types into DTO', () => {
    const raw: RawVehicleType[] = [
      { VehicleTypeId: 10, VehicleTypeName: 'Passenger Car' },
      { VehicleTypeId: 20, VehicleTypeName: 'Truck' }
    ];

    const result = transformVehicleTypes(raw);

    expect(result).toEqual([
      { typeId: 10, typeName: 'Passenger Car' },
      { typeId: 20, typeName: 'Truck' }
    ]);
  });
});

describe('combineMakesWithTypes', () => {
  it('combines makes with their vehicle types', () => {
    const makes = [
      { makeId: 1, makeName: 'FORD', vehicleTypes: [] },
      { makeId: 2, makeName: 'TOYOTA', vehicleTypes: [] }
    ];

    const map = new Map<number, any[]>();
    map.set(1, [
      { typeId: 10, typeName: 'Passenger Car' },
      { typeId: 11, typeName: 'Truck' }
    ]);

    const result = combineMakesWithTypes(makes as any, map);

    expect(result).toEqual([
      {
        makeId: 1,
        makeName: 'FORD',
        vehicleTypes: [
          { typeId: 10, typeName: 'Passenger Car' },
          { typeId: 11, typeName: 'Truck' }
        ]
      },
      {
        makeId: 2,
        makeName: 'TOYOTA',
        vehicleTypes: []
      }
    ]);
  });
});
