import { Document, Types } from "mongoose";
import { IUser } from "src/user/interface/user.interface";
export interface IRecruteur extends IUser {
    readonly company : string;
    readonly role : string;
    offre:Types.ObjectId[]
    //image: string;
    

}