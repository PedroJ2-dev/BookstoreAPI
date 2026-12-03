import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose'
import { LivrosController } from './livros.controller.js';
import { LivrosService } from './livros.service.js';
import { Livro, LivroSchema } from './schemas/livro.schema.js';

@Module({
    imports: [MongooseModule.forFeature([{name: Livro.name, schema: LivroSchema, waitForModelInit: true}])],
    controllers: [LivrosController],
    providers: [LivrosService],
})

export class LivrosModule {}
