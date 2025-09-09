//import { Prop , Schema , SchemaFactory } from '@nestjs/mongoose';
import { Prop , Schema , SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';
import { User } from 'src/user/entities/user.entity';

@Schema()
export class Condidat extends User {
  @Prop()
  image: string


  role: string
    
      @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'experience' }] })
      experience:Types.ObjectId[]

          @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'education' }] })
      education:Types.ObjectId[]
  @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Skill' }] })
skill: Types.ObjectId[];


      @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'certification' }] })
      certification:Types.ObjectId[]
      @Prop({type:[{type:mongoose.Schema.Types.ObjectId,ref:'condidature'}]})
          condidature:Types.ObjectId[]
        


}

export const CondidatSchema = SchemaFactory.createForClass(Condidat);
