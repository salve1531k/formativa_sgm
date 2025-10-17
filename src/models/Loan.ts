import mongoose, { Document, Model, Schema } from "mongoose";
import { IBook } from "./Book";
import { IMember } from "./Member";

export interface ILoan extends Document{
    book: IBook | string;
    member: IMember | string;
    dataEmprestimo: Date;
    dataPrevistaDevolucao: Date;
    dataDevolucao?: Date | null;
}

const LoanSchema: Schema<ILoan> = new Schema({
    book: { type: Schema.Types.ObjectId, ref: 'Book', required: true },
    member: { type: Schema.Types.ObjectId, ref: 'Member', required: true },
    dataEmprestimo: { type: Date, default: () => new Date() },
    dataPrevistaDevolucao: { type: Date, required: true },
    dataDevolucao: { type: Date, default: null }
});

const Loan: Model<ILoan> = mongoose.models.Loan || mongoose.model<ILoan>("Loan", LoanSchema);
export default Loan;
