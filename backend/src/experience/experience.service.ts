import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateExperienceDto } from './dto/create-experience.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';
import { IExperience } from './interface/experience.interface';
import { Condidat } from 'src/condidat/entities/condidat.entity';

@Injectable()
export class ExperienceService {
  constructor(
        @InjectModel('experience') private experienceModule:Model<IExperience>,
         @InjectModel('user') private condidatModule:Model<Condidat>
      ){}
    async createexperience (CreateExperienceDto: CreateExperienceDto): Promise<IExperience>{
        const newexperience=await new this.experienceModule(CreateExperienceDto)
       
               const savedexperience= await newexperience.save() as IExperience

        const condidatData=await this.condidatModule.findById(CreateExperienceDto.condidat)
      if(condidatData)
      {
        condidatData.experience.push(savedexperience._id as mongoose.Types.ObjectId)
        const saveCondidat=await condidatData.save()
        console.log('save condidat',saveCondidat)
      }
      else {
        console.log('condidat not found')
      }
       
        return savedexperience
    
      }
  
     async findAll(): Promise<IExperience[]> {
        const liste = await this.experienceModule.find()
        if (!liste || liste.length==0){
          throw new NotFoundException('experience not found')
        }
        return  liste
      }
  
     async findOne(id: string): Promise<IExperience> {
        const experience = await this.experienceModule.findById(id)
        if (!experience) {
          throw new NotFoundException ('experience avec l id {id} introuvable')
        }
        return experience
      }
    async update(id: string, UpdateExperienceDto: UpdateExperienceDto): Promise<IExperience> {
        const exp=await this.experienceModule.findByIdAndUpdate(id,UpdateExperienceDto,{new:true}).exec()
        if (!exp)
        {
          throw new NotFoundException('error')
        }
        return exp
    
      }
    
  
    async remove(id: string):Promise<IExperience> {
          const exp=await this.experienceModule.findByIdAndDelete(id).exec()
          if (!exp )
            {
              throw new NotFoundException('error')
            }

             const candidat=await this.condidatModule.findById(exp.condidat)
    if(candidat)
    {
      candidat.experience=candidat.experience.filter(expId => expId.toString() !== id)
      await candidat.save()
      console.log("updaye candidat",candidat)
    }
    else
    {
      console.log("not found")
    }
            return exp
        }
}
