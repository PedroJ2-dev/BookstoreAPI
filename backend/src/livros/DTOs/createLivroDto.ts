import { IsInt, IsString, IsEnum, MinLength, Max, IsOptional } from "class-validator";
import { LivroStatus } from "../enums/livroStatus.js";

export class CreateLivroDto  {
    @IsString()
    @MinLength(1)
    titulo: string;

    @IsString()
    @MinLength(1)
    autor: string;

    @IsInt()
    @Max(new Date().getFullYear())
    ano: number;

    @IsEnum(LivroStatus)
    @IsOptional()
    status?: LivroStatus
}