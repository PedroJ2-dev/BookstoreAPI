import { IsInt, IsString, IsOptional, MinLength, Max } from "class-validator";

export class UpdateLivroDto  {
    @IsString()
    @MinLength(1)
    @IsOptional()
    titulo?: string;

    @IsString()
    @MinLength(1)
    @IsOptional()
    autor?: string;

    @IsInt()
    @Max(new Date().getFullYear())
    @IsOptional()
    ano?: number
}