import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IUser } from './interface/user.interface';
import { MailerService } from '@nestjs-modules/mailer';
import { join } from 'path';
import { User } from './entities/user.entity';

@Injectable()
export class UserService {
  constructor(@InjectModel('user') private userModule:Model<IUser>,private mailerService:MailerService){}



  async getbyemail (email: string) :Promise<IUser>{
    const getEmail=await this.userModule.findById({email})
    if(!getEmail){
      throw new NotFoundException('cette email n est pas existe ')
    }
    return getEmail
  }
async UpdateToken(id:any,Token:string)
  {
    const update=await this.userModule.findOneAndUpdate(id,{refreshToken:Token},{new:true})
    if (!update)
    {
      throw new NotFoundException("erorr")
    }
    return update
  }



  async create(createUserDto: CreateUserDto): Promise<IUser> {
    const createuser = new this.userModule(createUserDto);
    return createuser.save();
    
  }

  async findAll(): Promise<IUser[]> {
    return this.userModule.find().exec();
  }
  async findbyID(id:string): Promise<IUser | null>{
    return this.userModule.findById(id);
  }
  async findbyemail (email: string): Promise<IUser |null>{
    return this.userModule.findOne({ email}).exec();
  }

   async update(id: string, updateUserDto: UpdateUserDto): Promise<IUser | null> {
    return this.userModule.findByIdAndUpdate(id,updateUserDto,{ new: true}).exec();
  }

  remove(id: string): Promise<IUser | null> {
    return this.userModule.findByIdAndDelete(id).exec();
  }
  async VerificationCode(code:string,res:any):Promise<void>{
    try{
      const existingCode=await this.userModule.findOne({code})
      if(!existingCode)
      {
        return res.sendFile(join(__dirname+'../../../verifyMail/error.html'))
      }
      existingCode.code=""
      existingCode.verify=true
      await existingCode.save()
      return res.sendFile(join(__dirname+'../../../verifyMail/correct.html'))
    }
    catch(error)
    {
      return error
    }
  }
}
