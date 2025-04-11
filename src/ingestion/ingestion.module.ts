import { Module } from '@nestjs/common';
import { IngestionService } from './ingestion.service';
import { IngestionController } from './ingestion.controller';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule],  
  providers: [IngestionService],
  controllers: [IngestionController],
  exports: [IngestionService], 
})
export class IngestionModule {}
