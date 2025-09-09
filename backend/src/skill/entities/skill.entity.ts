import { Prop , Schema , SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';
@Schema()
export class Skill extends Document {
    @Prop()
    titre : string;
    @Prop()
    description :string;
    @Prop()
    level : string;
    @Prop({type:mongoose.Schema.Types.ObjectId,ref:'user'})
            condidat:Types.ObjectId
   
}
export const SkillSchema=SchemaFactory.createForClass(Skill);
