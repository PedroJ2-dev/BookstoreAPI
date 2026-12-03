import { Model } from 'mongoose';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Livro } from './schemas/livro.schema.js';
import { CreateLivroDto } from './DTOs/createLivroDto.js';
import { UpdateLivroDto } from './DTOs/updateLivroDto.js';

@Injectable()
export class LivrosService {
    constructor(@InjectModel(Livro.name) private livroModel: Model<Livro>) {}

    async findOne(id: string){
        return this.livroModel.findById(id).exec();
    }

    async findPerTitle(titulo: string){
        return this.livroModel.find({titulo})
    }

    async findPerYear(yearMax: number, yearMin: number){
        return this.livroModel.find({ano: {$gt: yearMin, $lt: yearMax},}).exec();
    }

    async findAll(){
        return this.livroModel.find().exec();
    }

    async update(id: string, updateLivroDto: UpdateLivroDto){
        const livro = await this.livroModel.findByIdAndUpdate(id, updateLivroDto, {new: true});

        if(!livro)
            throw new NotFoundException("Livro não encontrado");

        return livro;
    }

    async deletePerName(titulo: string){
        const livro = await this.livroModel.findOneAndDelete({titulo}).exec();

        if(!livro) 
            throw new NotFoundException("Livro não encontrado");

        return livro;
    }

    async create(createLivroDTO: CreateLivroDto){
        const createdLivro = new this.livroModel(createLivroDTO);
        return createdLivro.save();
    }
}
