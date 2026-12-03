import { Schema, Prop, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type LivroDocument = HydratedDocument<Livro>;

@Schema()
export class Livro {
    @Prop({required: true})
    titulo: string;

    @Prop()
    autor: string;

    @Prop()
    ano: number;
}

export const LivroSchema = SchemaFactory.createForClass(Livro)