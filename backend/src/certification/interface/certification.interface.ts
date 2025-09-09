import { Document, Types } from "mongoose";
export interface  ICertification extends Document {
    readonly name: string,
    readonly company: string,
    readonly description: string,
    readonly datereception: Date,
    condidat:Types.ObjectId[]
}