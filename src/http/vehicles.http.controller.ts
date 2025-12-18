import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags, ApiQuery, ApiNotFoundResponse } from '@nestjs/swagger';
import { VehiclesService } from '../graphql/vehicles.service';
import { MakeDto, VehicleTypeDto } from './dto/make.dto';
import { NotFoundException } from '@nestjs/common';

@ApiTags('vehicles')
@Controller('api/makes')
export class VehiclesHttpController {
  constructor(private readonly vehiclesService: VehiclesService) {}

  @Get()
  @ApiOperation({ summary: 'List vehicle makes, optionally filtered by name' })
  @ApiQuery({ name: 'filterName', required: false, description: 'Case-insensitive substring filter on make name' })
  @ApiOkResponse({ type: MakeDto, isArray: true })
  async getMakes(@Query('filterName') filterName?: string): Promise<MakeDto[]> {
    const makes = await this.vehiclesService.findMakes(filterName);

    // No incluimos vehicleTypes aquí para mantenerlo liviano
    return makes.map(m => ({
      makeId: m.id,
      makeName: m.name,
      vehicleTypes: [],
    }));
  }

  @Get(':makeId')
  @ApiOperation({ summary: 'Get a single make by ID including vehicle types' })
  @ApiOkResponse({ type: MakeDto })
  @ApiNotFoundResponse({ description: 'Make not found' })
  async getMake(@Param('makeId') makeId: string): Promise<MakeDto> {
    const id = Number(makeId);

    const m = await this.vehiclesService.findMakeById(id);
    if (!m) {
      throw new NotFoundException(`Make ${id} not found`);
    }

    const types = await this.vehiclesService.findVehicleTypesForMake(id);

    return {
      makeId: m.id,
      makeName: m.name,
      vehicleTypes: types.map<VehicleTypeDto>((vt) => ({
        typeId: vt.typeId,
        typeName: vt.name,
      })),
    };
  }
}
