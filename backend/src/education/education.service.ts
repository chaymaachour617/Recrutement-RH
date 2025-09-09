import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEducationDto } from './dto/create-education.dto';
import { UpdateEducationDto } from './dto/update-education.dto';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';
import { IEducation } from './interface/education.interface';
import { Condidat } from 'src/condidat/entities/condidat.entity';

@Injectable()
export class EducationService {
  constructor(
        @InjectModel('education') private educationModule:Model<IEducation>,
        @InjectModel('user') private condidatModule:Model<Condidat>
    ){}
    async createeduc (CreateEducationDto: CreateEducationDto): Promise<IEducation>{
        const neweducation=await new this.educationModule(CreateEducationDto)
        const savededucation= await neweducation.save() as IEducation
        const condidatData=await this.condidatModule.findById((CreateEducationDto.condidat))
        if(condidatData)
              {
                condidatData.education.push(savededucation._id as mongoose.Types.ObjectId)
                const saveCondidat=await condidatData.save()
                console.log('save condidat',saveCondidat)
              }
              else {
                console.log('condidat not found')
              }
        return savededucation
    
      }
  
     async findAll(): Promise<IEducation[]> {
        const liste = await this.educationModule.find()
        if (!liste || liste.length==0){
          throw new NotFoundException('education not found')
        }
        return  liste
      }
  
     async findOne(id: string): Promise<IEducation> {
        const education = await this.educationModule.findById(id)
        if (!education) {
          throw new NotFoundException ('education avec l id {id} introuvable')
        }
        return education
      }
    async update(id: string, UpdateEducationDto: UpdateEducationDto): Promise<IEducation> {
        const educ=await this.educationModule.findByIdAndUpdate(id,UpdateEducationDto,{new:true}).exec()
        if (!educ)
        {
          throw new NotFoundException('error')
        }
        return educ
    
      }
    
  
    async remove(id: string):Promise<IEducation> {
          const educ=await this.educationModule.findByIdAndDelete(id).exec()
          if (!educ )
            {
              throw new NotFoundException('error')
            }
          const candidat=await this.condidatModule.findById(educ.condidat)
          if(candidat)
         {
            candidat.education=candidat.education.filter(educID => educID.toString() !== id)
            await candidat.save()
            console.log("updaye candidat",candidat)
         }
          else
          {
             console.log("not found")
          }
            return educ
        }
}
        

