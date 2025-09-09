import { Prop , Schema , SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Types } from 'mongoose';
import { Document } from 'mongoose';
@Schema()
export class Category extends Document {
    @Prop()
    name: string;
    @Prop({type:[{type:mongoose.Schema.Types.ObjectId,ref:'offre'}]})
    offer:Types.ObjectId[]
}
   
export const CategorySchema=SchemaFactory.createForClass(Category);