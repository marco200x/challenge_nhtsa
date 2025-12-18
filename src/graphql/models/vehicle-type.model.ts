import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType({ description: 'Vehicle type for a specific make' })
export class VehicleType {
  @Field(() => Int)
  typeId!: number;

  @Field()
  typeName!: string;
}
