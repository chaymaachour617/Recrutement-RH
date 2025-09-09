import { Document, Types } from "mongoose";
export interface  IEducation extends Document {
    readonly titre: string,
    readonly institution: string,
    readonly datereception: Date,
     condidat:Types.ObjectId[]
     
} 