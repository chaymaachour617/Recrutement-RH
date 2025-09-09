import { IsNotEmpty , IsString ,MaxLength } from "class-validator";
import { Types } from "mongoose";
import { CreateUserDto } from "src/user/dto/create-user.dto";
export class CreateRecruteurDto extends CreateUserDto{
    @IsString()
    @MaxLength(30)
    @IsNotEmpty()
    readonly company : string;
    @IsString()
    @MaxLength(30)
    @IsNotEmpty()
    readonly role : string;
    //image : string;
    offre:Types.ObjectId[]

}

