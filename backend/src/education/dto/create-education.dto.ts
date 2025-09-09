import { IsDate, IsNotEmpty, IsString, MaxLength } from "class-validator"
import { Types } from "mongoose"

export class CreateEducationDto {
    @IsString()
    @MaxLength(30)
    @IsNotEmpty()
    titre: string
    @IsString()
    @IsNotEmpty()
    institution: string
    @IsDate()
    @IsNotEmpty()
    datereception: Date
     condidat:Types.ObjectId[]
}