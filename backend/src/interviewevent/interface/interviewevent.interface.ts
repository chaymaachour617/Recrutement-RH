import { Document, Types } from "mongoose";


export interface  IEntretienDetails  {
    readonly lieu: string,
    readonly meetingLink: string,
    readonly notes: string,
    
}
export interface  IInterviewevent extends Document {
    readonly start: Date,
    readonly end: Date,
    readonly resultat: string,
     readonly details: IEntretienDetails,
     condidature:Types.ObjectId[]
    
}