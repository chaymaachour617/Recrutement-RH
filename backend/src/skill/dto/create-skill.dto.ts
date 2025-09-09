import { IsNotEmpty, IsString ,MaxLength } from "class-validator";
import { Type } from "class-transformer";
import { Types } from "mongoose";
export class CreateSkillDto {
    @IsString()
    @MaxLength(30)
    @IsNotEmpty()
    titre: String;
    @IsString()
    @MaxLength(30)
    @IsNotEmpty()
    description: String;
    @IsString()
    @MaxLength(30)
    @IsNotEmpty()
    level: string;
    condidat:Types.ObjectId []
}