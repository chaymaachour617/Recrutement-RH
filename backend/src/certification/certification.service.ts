import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCertificationDto } from './dto/create-certification.dto';
import { UpdateCertificationDto } from './dto/update-certification.dto';
import { ICertification } from './interface/certification.interface';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';
import { Certification } from './entities/certification.entity';
import { Condidat } from 'src/condidat/entities/condidat.entity';

@Injectable()
export class CertificationService {
  constructor(
     @InjectModel('certification') private certificationModule:Model<ICertification>,
     @InjectModel('user') private condidatModule:Model<Condidat>
  ){}
     async CreateCertification (CreateCertificationDto: CreateCertificationDto): Promise<ICertification>{
      const newcertification=await new this.certificationModule(CreateCertificationDto)
      const savedcertification= await newcertification.save() as ICertification
      
              const condidatData=await this.condidatModule.findById(CreateCertificationDto.condidat)
            if(condidatData)
            {
              condidatData.certification.push(savedcertification._id as mongoose.Types.ObjectId)
              const saveCondidat=await condidatData.save()
              console.log('save condidat',saveCondidat)
            }
            else {
              console.log('condidat not found')
            }
      return savedcertification
  
    }
     async findAll(): Promise<ICertification[]> {
        const liste = await this.certificationModule.find()
        if (!liste || liste.length==0){
          throw new NotFoundException('certificaation  not found')
        }
        return  liste
      }
   async findOne(id: string): Promise<ICertification> {
      const certification = await this.certificationModule.findById(id)
      if (!certification) {
        throw new NotFoundException ('category avec l id {id} introuvable')
      }
      return certification 
    }
    async update(id: string, UpdateCertificationDto: UpdateCertificationDto): Promise<ICertification> {
      const certif=await this.certificationModule.findByIdAndUpdate(id,UpdateCertificationDto,{new:true}).exec()
      if (!certif)
        {
          throw new NotFoundException('error')
        }
        return certif
      }
      async remove(id: string):Promise<ICertification> {
          const certif=await this.certificationModule.findByIdAndDelete(id).exec()
          if (!certif )
          {
             throw new NotFoundException('error')
         }
         
             const candidat=await this.condidatModule.findById(certif.condidat)
    if(candidat)
    {
      candidat.certification=candidat.experience.filter(certifID => certifID.toString() !== id)
      await candidat.save()
      console.log("updaye candidat",candidat)
    }
    else
    {
      console.log("not found")
    }
            return certif
        }
        
    
      }
    