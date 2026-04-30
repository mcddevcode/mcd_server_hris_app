import { Global, Module } from '@nestjs/common';
import { WinstonModule } from 'nest-winston';
import { EventService } from './event.service';
import { EventController } from './event.controller';

@Module({
  imports: [],
  providers: [EventService],
  exports: [],
  controllers: [EventController],
})
export class EventModule {}
