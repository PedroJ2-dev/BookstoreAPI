import { IsInt, IsString, MinLength, Max } from "class-validator";

export class CreateLivroDto  {
    @IsString()
    @MinLength(1)
    titulo: string;

    @IsString()
    @MinLength(1)
    autor: string;

    @IsInt()
    @Max(new Date().getFullYear())
    ano: number
}