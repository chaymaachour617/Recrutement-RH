import { IsDate, IsNotEmpty, IsNumber, IsString, MaxLength } from "class-validator"
import { Types } from "mongoose"

export class CreateOffreDto {
    @IsString()
    @MaxLength(30)
    @IsNotEmpty()
    titre: string
    @IsString()
    @IsNotEmpty()
    description: string
    @IsString()
    @IsNotEmpty()
    exigences: string
    @IsNumber()
    salaire: number
    @IsString()
    @IsNotEmpty()
    localisation: string
    @IsDate()
    @IsNotEmpty()
    dateFin: Date
    @IsString()
    @IsNotEmpty()
    statut: string
    category:Types.ObjectId[]
    condidature:Types.ObjectId[]
    recruteur:Types.ObjectId[]










}
