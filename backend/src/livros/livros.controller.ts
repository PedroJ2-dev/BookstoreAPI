import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Query, UseGuards } from '@nestjs/common';
import { AdminGuard } from '../auth/admin/admin.guard.js';
import { LivrosService } from './livros.service.js';
import { CreateLivroDto } from './DTOs/createLivroDto.js';

@Controller('livros')
export class LivrosController {
    constructor(private livrosService: LivrosService) {}

    //Get /livros
    @Get()
    async findAll() {
        return this.livrosService.findAll();
    }

    //Post /livros (Body no postman com: name<string>, autor<string>, ano<number>)
    @Post()
    async create(@Body() createLivroDto: CreateLivroDto){
        createLivroDto.titulo = createLivroDto.titulo.toLowerCase().replaceAll(' ', '');
        createLivroDto.autor = createLivroDto.autor.toLowerCase().replaceAll(' ', '');
        this.livrosService.create(createLivroDto);
    }

    //Get /livros/titulo?titulo=exemplo
    @Get('titulo')
    retornarPorTitulo(@Query('titulo') titulo: string){
        return this.livrosService.findPerTitle(titulo.toLowerCase().replaceAll(' ', ''))
    }

    //Get /livros/ano?antes=2020&apos=2000
    @Get('ano')
    retornarEntreAnos(@Query('antes', ParseIntPipe) anoMax: number, @Query('apos', ParseIntPipe) anoMin: number){
        return this.livrosService.findPerYear(anoMax, anoMin)
    }

    //Get /livros/0 <- id
    @Get(':id')
    retornarPorId(@Param('id') id: string){
        return this.livrosService.findOne(id);
    }

    @UseGuards(AdminGuard) //header admin: true
    @Delete('titulo/:titulo')//Delete /livros/titulo/domcasmurro <- titulo
    deletarPorTitulo(@Param('titulo') titulo: string){
        return this.livrosService.deletePerName(titulo);
    }
}
