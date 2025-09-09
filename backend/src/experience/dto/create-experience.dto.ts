import { IsDate, IsNotEmpty, IsString, MaxLength } from "class-validator"
import { Types } from "mongoose"

export class CreateExperienceDto {
    @IsString()
    @MaxLength(30)
    @IsNotEmpty()
    titre: string
    @IsString()
    @IsNotEmpty()
    description: string
    @IsString()
    @IsNotEmpty()
    company: string
    @IsString()
    @IsNotEmpty()
    role: string
    @IsDate()
    @IsNotEmpty()
    dateStart: Date
    @IsDate()
    @IsNotEmpty()
    dateEnd: Date
     condidat:Types.ObjectId
}