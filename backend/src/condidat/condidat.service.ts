import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCondidatDto } from './dto/create-condidat.dto';
import { UpdateCondidatDto } from './dto/update-condidat.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ICondidat } from './interface/condidat.interface';
import { Condidat } from './entities/condidat.entity';
import { MailerService } from '@nestjs-modules/mailer';
import * as crypto from "crypto"

@Injectable()
export class CondidatService {
  constructor (
    @InjectModel('user') private CondidatModule:Model<Condidat>,private mailerService:MailerService

  ){}
   //generation de code automatiquue
  async generateCode():Promise<string>
  {
    return crypto.randomBytes(3).toString('hex').toUpperCase()
  }
  async CreateCondidat ( createCondidatDto : CreateCondidatDto ):Promise<Condidat>{
   //add the code here
    const code=await this.generateCode()
    const newcondidat=await new this.CondidatModule({...createCondidatDto,role:'condidat',code:code})
      //envoi de mail de verification
    const mailOption={
      from:`"your mail address"`,
      to:createCondidatDto.email,
      Subject:`verify you mail adress`,
      text:`your code is :${code}`,
      html:`<p>your code us:<strong><a href=http://localhost:3000/user/verify/${code}>${code}</a></strong> </p>`
    }
    await this.mailerService.sendMail(mailOption)
    const savedcondidat=await newcondidat.save() 
    return savedcondidat
}
async findALL():Promise<Condidat[]> {
  const liste = await this.CondidatModule.find({role:'condidat'})
 if(!liste || liste.length===0){
    throw new NotFoundException('Condidat not found ')
  }
  return liste 
}
 async findOne(id: string):Promise<Condidat> {
  const condidat=await this.CondidatModule.findById(id).populate({path:'skill' , model:'skill'})
  if (!condidat) {
    throw new NotFoundException ('condidat avec l id ${id} introuvable' )
  }
  return condidat
}
 async update(id: string , updateCondidatDto: UpdateCondidatDto) : Promise<Condidat> {
  const condidat = await this.CondidatModule.findByIdAndUpdate(id , updateCondidatDto , {new:true})
  if (!condidat) {
    throw new NotFoundException('condidat n est pas update')
  }
  return condidat
  }
  async delete (condidatID: string ) : Promise<Condidat> {
    const deletecondidat= await this.CondidatModule.findByIdAndDelete(condidatID)
    if (!deletecondidat) {
      throw new NotFoundException('condidat n est pas suprime')
    }
    return deletecondidat

  }



}


 
  