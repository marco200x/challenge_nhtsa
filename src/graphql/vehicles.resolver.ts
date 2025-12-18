import { Args, Int, Query, Resolver, ResolveField, Parent } from '@nestjs/graphql';
import { VehiclesService } from './vehicles.service';
import { Make } from './models/make.model';
import { VehicleType } from './models/vehicle-type.model';

@Resolver(() => Make)
export class VehiclesResolver {
  constructor(private readonly vehiclesService: VehiclesService) {}

  @Query(() => [Make], {
    description: 'Returns list of makes, optionally filtered by name (case-insensitive substring).',
  })
  async makes(
    @Args('filterName', { type: () => String, nullable: true }) filterName?: string,
  ): Promise<Make[]> {
    const makes = await this.vehiclesService.findMakes(filterName);
    return makes.map((m) => ({
      makeId: m.id,
      makeName: m.name,
    }));
  }

  @Query(() => Make, {
    nullable: true,
    description: 'Returns a single make by its ID.',
  })
  async make(
    @Args('makeId', { type: () => Int }) makeId: number,
  ): Promise<Make | null> {
    const m = await this.vehiclesService.findMakeById(makeId);
    if (!m) {
      return null;
    }
    return {
      makeId: m.id,
      makeName: m.name,
    };
  }

  @ResolveField(() => [VehicleType], { name: 'vehicleTypes' })
  async vehicleTypes(@Parent() make: Make): Promise<VehicleType[]> {
    const list = await this.vehiclesService.findVehicleTypesForMake(make.makeId);
    return list.map((vt) => ({
      typeId: vt.typeId,
      typeName: vt.name,
    }));
  }
}
