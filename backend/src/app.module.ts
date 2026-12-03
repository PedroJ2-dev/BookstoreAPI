import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { LivrosModule } from './livros/livros.module.js';

@Module({
  imports: [LivrosModule ,MongooseModule.forRoot('mongodb://127.0.0.1:27017/biblioteca-api', {waitForModelInit: true})],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
