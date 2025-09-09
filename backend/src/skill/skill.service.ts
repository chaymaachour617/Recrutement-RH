import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSkillDto } from './dto/create-skill.dto';
import { UpdateSkillDto } from './dto/update-skill.dto';
import { Model } from 'mongoose';
import { ISkill } from './interface/skill.interface';
import { InjectModel } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { Condidat } from 'src/condidat/entities/condidat.entity';


@Injectable()
export class SkillService {
  constructor(
      @InjectModel('skill') private skillModule:Model<ISkill>,
      @InjectModel('user') private condidatModule:Model<Condidat>
    ){}
async createSkill(createSkillDto: CreateSkillDto): Promise<ISkill> {
  // 1️⃣ Création du skill
  const newSkill = new this.skillModule(createSkillDto);
  const savedSkill = await newSkill.save();

  // 2️⃣ Trouver le candidat qui ajoute le skill
  const condidatData = await this.condidatModule.findById(createSkillDto.condidat);
  if (condidatData) {
    // 3️⃣ Ajouter l'ID du skill dans le tableau de skill du candidat
    condidatData.skill.push(savedSkill._id as mongoose.Types.ObjectId);
    await condidatData.save();
    console.log('✅ Skill ajouté au candidat', condidatData._id);
  } else {
    console.log('⚠️ Candidat introuvable');
  }

  return savedSkill;
}


   async findAll(): Promise<ISkill[]> {
      const liste = await this.skillModule.find()
      if (!liste || liste.length==0){
        throw new NotFoundException('condidature not found')
      }
      return  liste
    }

   async findOne(id: string): Promise<ISkill> {
      const skill = await this.skillModule.findById(id)
      if (!skill) {
        throw new NotFoundException ('skill avec l id {id} introuvable')
      }
      return skill
    }
  async update(id: string, UpdateSkillDto: UpdateSkillDto): Promise<ISkill> {
      const sk=await this.skillModule.findByIdAndUpdate(id,UpdateSkillDto,{new:true}).exec()
      if (!sk)
      {
        throw new NotFoundException('error')
      }
      return sk
  
    }
  

  async remove(id: string):Promise<ISkill> {
        const sk=await this.skillModule.findByIdAndDelete(id).exec()
        if (!sk )
          {
            throw new NotFoundException('error')
          }
          const candidat=await this.condidatModule.findById(sk.condidat)
    if(candidat)
    {
      candidat.skill=candidat.skill.filter(skID => skID.toString() !== id)
      await candidat.save()
      console.log("updaye candidat",candidat)
    }
    else
    {
      console.log("not found")
    }
          return sk
      }
  }

