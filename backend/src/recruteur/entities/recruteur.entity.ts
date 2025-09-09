import { Prop , Schema , SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document, Types } from "mongoose";
import { User } from "src/user/entities/user.entity";
@Schema()
export class Recruteur extends User {
    @Prop()
    company :string;

    role :string;
    //image?:string;
    @Prop({type:[{type:mongoose.Schema.Types.ObjectId,ref:'offre'}]})
        offre:Types.ObjectId[]
}
export const RecruteurSchema = SchemaFactory.createForClass (Recruteur);