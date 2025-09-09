import { Document, Types } from "mongoose";
export interface  IExperience extends Document {
    readonly titre: string,
    readonly description: string,
    readonly company: string,
    readonly dateStart: Date,
    readonly dateEnd: Date,
     condidat:Types.ObjectId
} 