import { Module } from '@nestjs/common';
import { DocumentsService } from './documents.service';
import { DocumentsController } from './documents.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Document } from './document.entity';
import { IngestionModule } from 'src/ingestion/ingestion.module';

@Module({
  imports: [TypeOrmModule.forFeature([Document]), IngestionModule],
  providers: [DocumentsService],
  controllers: [DocumentsController],
  exports:[DocumentsService]
})
export class DocumentsModule {}
