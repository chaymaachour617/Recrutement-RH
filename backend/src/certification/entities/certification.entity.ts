import { Prop , Schema , SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';

@Schema()
export class Certification extends Document {
  @Prop()
  name: string;
  @Prop()
  company: string;
   @Prop()
  description: string;
   @Prop()
  datereception : Date;
  @Prop({type:mongoose.Schema.Types.ObjectId,ref:'skill'})
  skill:Types.ObjectId[]



}

export const CertificationSchema = SchemaFactory.createForClass(Certification);