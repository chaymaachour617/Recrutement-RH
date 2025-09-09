import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document, Types } from "mongoose";

@Schema({timestamps:true})
export class Offre extends Document {
    @Prop()
    titre: string
    @Prop()
    description: string
    @Prop()
    exigences: string 
    @Prop()
    salaire: number
    @Prop()
    localisation: string 
    @Prop()
    dateFin: Date
    @Prop()
    statut: string
    @Prop({type:mongoose.Schema.Types.ObjectId,ref:'category'})
    category:Types.ObjectId[]
    @Prop({type:[{type:mongoose.Schema.Types.ObjectId,ref:'condidature'}]})
    condidature:Types.ObjectId[]
    @Prop({type:[{type:mongoose.Schema.Types.ObjectId,ref:'user'}]})
    recruteur:Types.ObjectId[]
    }


export const offreSchema=SchemaFactory.createForClass(Offre)


