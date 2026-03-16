import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PonyModule } from './pony/pony.module';

@Module({
  imports: [PonyModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
