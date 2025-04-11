import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class IngestionService {
  constructor(private readonly httpService: HttpService) {}

  async triggerIngestion(documentId: number) {
    try {
      const response = await firstValueFrom(
        this.httpService.post('http://localhost:5000/ingest', { documentId }),
      );
      return response.data;
    } catch (error) {
      console.error('Error triggering ingestion:', error.message);
      throw new Error('Failed to trigger ingestion');
    }
  }
}
