import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { envConfig } from './config/config';
import { UsersModule } from './users/users.module';
import { SeederModule } from './seeder/seeder.module';
import { AuthModule } from './auth/auth.module';
import { DocumentsModule } from './documents/documents.module';
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: envConfig.postgresHost,   
      port: envConfig.postgresPort,          
      username: envConfig.postgresUser, 
      password: envConfig.postgresPassword, 
      database: envConfig.postgresDatabase, 
      autoLoadEntities: true,
      synchronize: true,   
    }),
    UsersModule,
    DocumentsModule,
    SeederModule,
    AuthModule
  ],
})
export class AppModule {}
