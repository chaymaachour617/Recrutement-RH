import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { Types } from 'mongoose';
import { CreateUserDto } from 'src/user/dto/create-user.dto';

export class CreateCondidatDto extends CreateUserDto {
  @IsString()
  @MaxLength(255)
  @IsNotEmpty()
  image: string;

      experience:Types.ObjectId[]
      education:Types.ObjectId[]
      skill:Types.ObjectId[]
      certication:Types.ObjectId[]
      condidature:Types.ObjectId[]

  role: string;
}

