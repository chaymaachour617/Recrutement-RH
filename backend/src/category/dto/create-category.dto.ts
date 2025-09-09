import { IsNotEmpty, IsString , MaxLength } from "class-validator";
import { Type } from "class-transformer";
import { Types } from "mongoose";
export class CreateCategoryDto {
    @IsString()
    @MaxLength(30)
    @IsNotEmpty()
    readonly name: String;
     offer:Types.ObjectId[]
}
