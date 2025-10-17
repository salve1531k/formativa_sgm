import mongoose, { Document, Model, Schema } from "mongoose";

export interface IMember extends Document{
    nome: string;
    email: string;
    telefone?: string;
}

const MemberSchema: Schema<IMember> = new Schema({
    nome: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    telefone: { type: String }
});

const Member: Model<IMember> = mongoose.models.Member || mongoose.model<IMember>("Member", MemberSchema);
export default Member;
