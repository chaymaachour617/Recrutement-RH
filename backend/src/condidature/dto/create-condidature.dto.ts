import { IsNotEmpty, IsString , IsDate , MaxLength } from "class-validator";
import { Type } from "class-transformer";
import { Types } from "mongoose";
export class CreateCondidatureDto {
    @IsString()
    @MaxLength(30)
    @IsNotEmpty()
     CV: String;
    @IsString()
    @MaxLength(30)
    @IsNotEmpty()
    lettredeMotivation: String;
    @IsString()
    @MaxLength(30)
    @IsNotEmpty()
    status: String;
    @IsDate()
    @MaxLength(30)
    @IsNotEmpty()
    @Type(() => Date)
    condidat:Types.ObjectId[]
    offre:Types.ObjectId[]
    //interviewevent:Types.ObjectId[]



    interviewDate: Date;
    

}
