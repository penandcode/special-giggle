import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Document {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  filePath: string;

  @Column({ default: 'pending' })
  ingestionStatus: 'pending' | 'processing' | 'completed' | 'failed';
}
