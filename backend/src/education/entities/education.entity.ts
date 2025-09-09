import { Prop , Schema , SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';
@Schema()
export class Education extends Document {
    @Prop()
    titre : string;
    @Prop()
    institution :string;
    @Prop()
    datereception : Date;
   @Prop({type:mongoose.Schema.Types.ObjectId,ref:'user'})
           condidat:Types.ObjectId
}
export const EducationSchema=SchemaFactory.createForClass(Education);
