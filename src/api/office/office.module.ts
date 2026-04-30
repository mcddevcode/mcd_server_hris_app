import { Global, Module } from '@nestjs/common';
import { WinstonModule } from 'nest-winston';
import { OfficeService } from './office.service';
import { OfficeController } from './office.controller';

@Module({
  imports: [],
  providers: [OfficeService],
  exports: [],
  controllers: [OfficeController],
})
export class OfficeModule {}
