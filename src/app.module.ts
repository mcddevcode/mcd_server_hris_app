import { MiddlewareConsumer, Module } from '@nestjs/common';
import { ApiModule } from './api/api.module';
import { CommonModule } from './common/common.module';
import { LoggingMiddleware } from './common/middleware/logging.middleware';

@Module({
  imports: [CommonModule, ApiModule],
  controllers: [],
  providers: [],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggingMiddleware).forRoutes('*');
  }
}
