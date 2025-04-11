import { Controller, Post, Get, Delete, Param, UploadedFile, UseInterceptors, UseGuards } from '@nestjs/common';
import { DocumentsService } from './documents.service';
import { IngestionService } from '../ingestion/ingestion.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { v4 as uuidv4 } from 'uuid';
import * as path from 'path';
import { Express } from 'express';

@Controller('documents')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class DocumentsController {
  constructor(
    private readonly documentsService: DocumentsService,
    private readonly ingestionService: IngestionService
  ) {}

  @Roles('editor', 'admin')
  @Post('upload')
  @UseInterceptors(FileInterceptor('file', {
    storage: diskStorage({
      destination: './uploads', 
      filename: (req, file, cb) => {
        const filename = `${uuidv4()}${path.extname(file.originalname)}`;
        cb(null, filename);
      },
    }),
  }))
  async uploadDocument(@UploadedFile() file: Express.Multer.File) {
    const newDoc = await this.documentsService.createDocument(file.originalname, file.filename);
  
    
    await this.documentsService.updateIngestionStatus(newDoc.id, 'processing');
  
    try {
      await this.ingestionService.triggerIngestion(newDoc.id);
      
      await this.documentsService.updateIngestionStatus(newDoc.id, 'completed');
    } catch (error) {
      
      await this.documentsService.updateIngestionStatus(newDoc.id, 'failed');
    }
  
    return { message: 'File uploaded and ingestion triggered', document: newDoc };
  }
  
  @Roles('viewer', 'editor', 'admin')
  @Get()
  async getAllDocuments() {
    return this.documentsService.findAll();
  }

  @Roles('admin')
  @Delete(':id')
  async deleteDocument(@Param('id') id: number) {
    return this.documentsService.deleteDocument(id);
  }
}
