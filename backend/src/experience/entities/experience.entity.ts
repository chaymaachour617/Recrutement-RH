import { Prop , Schema , SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';
@Schema()
export class Experience extends Document {
    @Prop()
    titre : string;
    @Prop()
    description :string;
    @Prop()
    company : string;
    @Prop()
    role : string;
    @Prop()
    dateStart : Date;
    @Prop()
    dateFin: Date;
        @Prop({type:mongoose.Schema.Types.ObjectId,ref:'user'})
        condidat:Types.ObjectId


   
}
export const ExperienceSchema=SchemaFactory.createForClass(Experience);
