import { Document, Types } from "mongoose";
export interface ICondidature extends Document {
    readonly cv: string,
    readonly lettredeMotivation: string,
    readonly status: string,
    readonly interviewDate: string,
    condidat:Types.ObjectId[]
    offre:Types.ObjectId[]
    //intervewevent:Types.ObjectId[]



}