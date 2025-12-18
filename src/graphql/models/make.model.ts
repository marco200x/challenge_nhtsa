import { Field, Int, ObjectType } from '@nestjs/graphql';
import { VehicleType } from './vehicle-type.model';

@ObjectType({ description: 'Vehicle make, including its associated vehicle types' })
export class Make {
  @Field(() => Int)
  makeId!: number;

  @Field()
  makeName!: string;

  @Field(() => [VehicleType], { nullable: 'itemsAndList' })
  vehicleTypes?: VehicleType[];
}
