import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { config } from '../config/config';
import { logger } from '../logger';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    super({
      datasources: {
        db: {
          url: config.dbUrl
        }
      }
    });
  }

  async onModuleInit() {
    logger.info('PrismaService connecting to database');
    await this.$connect();
  }

  async onModuleDestroy() {
    logger.info('PrismaService disconnecting from database');
    await this.$disconnect();
  }
}
