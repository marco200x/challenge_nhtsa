import { ApiProperty } from '@nestjs/swagger';

export class VehicleTypeDto {
  @ApiProperty({ example: 1 })
  typeId!: number;

  @ApiProperty({ example: 'Passenger Car' })
  typeName!: string;
}

export class MakeDto {
  @ApiProperty({ example: 440 })
  makeId!: number;

  @ApiProperty({ example: 'FORD' })
  makeName!: string;

  @ApiProperty({ type: () => [VehicleTypeDto] })
  vehicleTypes!: VehicleTypeDto[];
}
