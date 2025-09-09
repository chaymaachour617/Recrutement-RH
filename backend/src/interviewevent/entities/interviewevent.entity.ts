import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document, Types } from "mongoose";
@Schema()
export class EntretienDetails {
  @Prop()
  lieu?: string;
  @Prop()
  meetingLink?: string;
  @Prop()
  notes?: string;
}
export const EntretienDetailsSchema = SchemaFactory.createForClass(EntretienDetails);
@Schema({timestamps:true})
export class Interviewevent extends Document {
    @Prop()
    start: Date
    @Prop()
    end: Date
       @Prop()
    type: string
   @Prop({ type: EntretienDetailsSchema })
  details: EntretienDetails;
  @Prop()
    resultat: string
     @Prop({type:[{type:mongoose.Schema.Types.ObjectId,ref:'condidature'}]})
        condidature:Types.ObjectId[]
   
}
export const Intervieweventschema=SchemaFactory.createForClass(Interviewevent)


