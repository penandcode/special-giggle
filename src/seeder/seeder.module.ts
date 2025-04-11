import { Module } from '@nestjs/common';
import { SeederService } from './seeder.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/user.entity';
import { Document } from '../documents/document.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Document])],
  providers: [SeederService],
})
export class SeederModule {}
