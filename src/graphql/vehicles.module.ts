import { Module } from '@nestjs/common';
import { VehiclesService } from './vehicles.service';
import { VehiclesResolver } from './vehicles.resolver';
import { PrismaService } from '../prisma/prisma.service';
import { VehiclesHttpController } from '../http/vehicles.http.controller';

@Module({
  providers: [VehiclesService, VehiclesResolver, PrismaService],
  controllers: [VehiclesHttpController],
})
export class VehiclesModule {}
