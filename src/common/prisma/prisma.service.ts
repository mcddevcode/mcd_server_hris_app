import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Prisma, PrismaClient } from 'prisma/client';
import { Logger } from 'winston';
import { ExtendedPrismaClient } from './ExtendedPrismaClient';

@Injectable()
export class PrismaService extends PrismaClient<Prisma.PrismaClientOptions, string> implements OnModuleInit {
  constructor(@Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger) {
    super({
      log: [
        { emit: 'event', level: 'info' },
        { emit: 'event', level: 'error' },
        { emit: 'event', level: 'query' },
        { emit: 'event', level: 'warn' },
      ],
    });
  }

  get client() {
    return ExtendedPrismaClient(this);
  }

  async onModuleInit() {
    await this.$connect();
    this.$on('query', (e) => {
      this.logger.info(`Execute query || Duration: ${e.duration} millisecond`);
    });
    this.$on('info', (e) => {
      // this.logger.info(e);
    });
    this.$on('warn', (e) => {
      // this.logger.warn(e);
    });
    this.$on('error', (e) => {
      this.logger.error('\n===================== Prisma Error =======================' + e.message + '\n===================== Prisma Error =======================');
    });
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
