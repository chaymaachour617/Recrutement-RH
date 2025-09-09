import { Prop , Schema , SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';
@Schema()
export class Condidature extends Document {
    
    @Prop()
    cv : string;
    @Prop()
    lettredeMotivation :string;
    @Prop()
    status : string;
    @Prop({ default: Date.now })
    interviewDate: Date;
    @Prop({type:[{type:mongoose.Schema.Types.ObjectId,ref:'user'}]})
    condidat:Types.ObjectId[]
    @Prop({type:[{type:mongoose.Schema.Types.ObjectId,ref:'offre'}]})
    offre:Types.ObjectId[]
     @Prop({type:[{type:mongoose.Schema.Types.ObjectId,ref:'interviewevent'}]})
    interviewevent:Types.ObjectId[]
}
export const CondidatureSchema=SchemaFactory.createForClass(Condidature);
