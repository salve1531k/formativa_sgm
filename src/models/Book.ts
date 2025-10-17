import mongoose, { Document, Model, Schema } from "mongoose";

export interface IBook extends Document{
    titulo: string;
    autor: string;
    isbn: string;
    status: "Disponível" | "Emprestado";
}

const BookSchema: Schema<IBook> = new Schema({
    titulo: { type: String, required: true },
    autor: { type: String, required: true },
    isbn: { type: String, required: true, unique: true },
    status: { type: String, enum: ["Disponível", "Emprestado"], default: "Disponível" }
});

const Book: Model<IBook> = mongoose.models.Book || mongoose.model<IBook>("Book", BookSchema);
export default Book;
