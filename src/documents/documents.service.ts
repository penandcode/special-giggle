import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Document } from './document.entity';

@Injectable()
export class DocumentsService {
  constructor(
    @InjectRepository(Document)
    private documentRepository: Repository<Document>,
  ) { }

  async createDocument(title: string, filePath: string): Promise<Document> {
    const document = this.documentRepository.create({
      title,
      filePath,
      ingestionStatus: 'pending',
    });
    return this.documentRepository.save(document);
  }


  async findAll(): Promise<Document[]> {
    return this.documentRepository.find();
  }

  async deleteDocument(id: number): Promise<void> {
    await this.documentRepository.delete(id);
  }

  async updateIngestionStatus(id: number, status: 'pending' | 'processing' | 'completed' | 'failed'): Promise<Document> {
    const document = await this.documentRepository.findOne({ where: { id } });
    if (!document) {
      throw new Error('Document not found');
    }
    document.ingestionStatus = status;
    return this.documentRepository.save(document);
  }
}
