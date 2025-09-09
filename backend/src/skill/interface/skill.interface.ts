import { Document, Types } from "mongoose";
export interface ISkill extends Document {
    readonly titre: string,
    readonly description: string,
    readonly level: string,
    condidat:Types.ObjectId
    } 

