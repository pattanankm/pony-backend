import { Module } from '@nestjs/common';
import { PonyController } from './pony.controller';
import { PonyService } from './pony.service';

@Module({
  controllers: [PonyController],
  providers: [PonyService]
})
export class PonyModule {}
