import { IsDate, IsNotEmpty, IsString, MaxLength } from "class-validator"
import { Types } from "mongoose"
export class createEntretienDetailsDto {
        @IsString()
    @IsNotEmpty()
     lieu?: string;
         @IsString()
    @IsNotEmpty()
       meetingLink?: string;
           @IsString()
    @IsNotEmpty()
         notes?: string;
}
export class CreateIntervieweventDto {
    @IsDate()
    @IsNotEmpty()
    start: Date
    @IsDate()
    @IsNotEmpty()
    end: Date
    @IsString()
    @IsNotEmpty()
resultat: string;
    details: createEntretienDetailsDto
    condidature:Types.ObjectId[]
    
}