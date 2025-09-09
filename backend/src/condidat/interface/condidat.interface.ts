import { Document,Types } from "mongoose"
import { IUser } from "src/user/interface/user.interface";
export interface ICondidat extends IUser{
    readonly   image: string;
    readonly   role: string;
          experience:Types.ObjectId[]
          education:Types.ObjectId[]
          skill:Types.ObjectId[]
          certification:Types.ObjectId[]
          condidature:Types.ObjectId[]

    
}
