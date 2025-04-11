import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';
import { Document } from '../documents/document.entity';
import { faker } from '@faker-js/faker';  // 👈 Import faker
import * as bcrypt from 'bcrypt';

@Injectable()
export class SeederService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
        @InjectRepository(Document)
        private documentRepository: Repository<Document>,
    ) { }

    async seed() {
        await this.seedUsers();
        await this.seedDocuments();
    }

    private async seedUsers() {
        const users: User[] = [];
        const passwordHash = await bcrypt.hash('password123', 10);

        for (let i = 0; i < 100; i++) {
            const role = faker.helpers.arrayElement(['admin', 'editor', 'viewer']);

            users.push(
                this.userRepository.create({
                    email: faker.internet.email(),
                    password: passwordHash,
                    role,
                }),
            );
        }

        await this.userRepository.save(users);
        console.log('✅ Seeded 100 Users');
    }

    private async seedDocuments() {
        const documents: Document[] = [];

        for (let i = 0; i < 50; i++) {
            documents.push(
                this.documentRepository.create({
                    title: faker.lorem.words(3),
                    filePath: faker.system.fileName(),
                    ingestionStatus: faker.helpers.arrayElement(['pending', 'processing', 'completed', 'failed']),
                }),
            );
        }

        await this.documentRepository.save(documents);
        console.log('✅ Seeded 50 Documents');
    }
}
