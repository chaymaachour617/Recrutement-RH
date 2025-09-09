import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRecruteurDto } from './dto/create-recruteur.dto';
import { UpdateRecruteurDto } from './dto/update-recruteur.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IRecruteur } from './interface/recruteur.interface';
import { Recruteur } from './entities/recruteur.entity';
import { ReturnDocument } from 'mongodb';
import { Condidat } from '../condidat/entities/condidat.entity';

@Injectable()
export class RecruteurService {
  constructor (
    @InjectModel ('user') private RecruteurModule :Model<Recruteur>,
  ){}
   async createrRecruteur (createRecruteurDto: CreateRecruteurDto) : Promise<Recruteur> {
    const newrecruteur= await new this.RecruteurModule ({...createRecruteurDto, role: 'recruteur'})
    const savedrecruteur= await newrecruteur.save() as IRecruteur
    return savedrecruteur
  }

   async findAll() : Promise <Recruteur[]> {
    const liste = await this.RecruteurModule.find({role: 'recruteur'})
    if (!liste || liste.length==0){
      throw new NotFoundException('recruteur not found' )

    }
    return liste

  }

  async findOne(id: string):Promise<Recruteur> {
    const recruteur = await this.RecruteurModule.findById(id)
    if (!recruteur) {
      throw new NotFoundException ('recruteur avec l id {id} introuvable ')
    }
    return recruteur
  }

  async update(id: string, updateRecruterDto: UpdateRecruteurDto):Promise<Recruteur> {
  const rec=await this.RecruteurModule.findByIdAndUpdate(id,updateRecruterDto,{new:true}).exec()
  if (!rec )
    {
      throw new NotFoundException('error')
    }
    return rec
  }
  async remove(id: string):Promise<Recruteur> {
    const rec=await this.RecruteurModule.findByIdAndDelete(id).exec()
    if (!rec )
      {
        throw new NotFoundException('error')
      }
      return rec
  }
}
