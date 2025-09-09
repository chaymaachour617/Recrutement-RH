import { IsDate, IsNotEmpty, IsString, MaxLength } from "class-validator"
import { Types } from "mongoose"

export class CreateCertificationDto {
    @IsString()
    @MaxLength(30)
    @IsNotEmpty()
    name: string
    @IsString()
    @IsNotEmpty()
    company: string
    @IsString()
    @IsNotEmpty()
    description: string
    @IsDate()
    @IsNotEmpty()
    dateFindatereception: Date
    condidat:Types.ObjectId[]
}