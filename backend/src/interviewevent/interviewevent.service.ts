import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateIntervieweventDto } from './dto/create-interviewevent.dto';
import { UpdateIntervieweventDto } from './dto/update-interviewevent.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IInterviewevent } from './interface/interviewevent.interface';
import { Condidature } from 'src/condidature/entities/condidature.entity';

@Injectable()
export class IntervieweventService {
 constructor(
      @InjectModel('interviewevent') private intervieweventModule:Model<IInterviewevent>,
      @InjectModel('condidature') private condidatureModule: Model<Condidature>,
     ){}  
      async CreateInterviewevent (CreateIntervieweventDto: CreateIntervieweventDto): Promise<IInterviewevent>{
       const newinterviewevent=await new this.intervieweventModule(CreateIntervieweventDto)
       const savedinterviewevent= await newinterviewevent.save() as IInterviewevent
       return savedinterviewevent
   
     }
      async findAll(): Promise<IInterviewevent[]> {
         const liste = await this.intervieweventModule.find().populate('condidature'); 
         if (!liste || liste.length==0){
           throw new NotFoundException('interview  not found')
         }
         return  liste
       }
    async findOne(id: string): Promise<IInterviewevent> {
       const interviewevent = await this.intervieweventModule.findById(id)
       if (!interviewevent) {
         throw new NotFoundException ('category avec l id {id} introuvable')
       }
       return interviewevent 
     }
     async update(id: string, UpdateIntervieweventDto: UpdateIntervieweventDto): Promise<IInterviewevent> {
       const interviewevent=await this.intervieweventModule.findByIdAndUpdate(id,UpdateIntervieweventDto,{new:true}).exec()
       if (!interviewevent)
         {
           throw new NotFoundException('error')
         }
         return interviewevent
       }
       async remove(id: string):Promise<IInterviewevent> {
           const interviewevent=await this.intervieweventModule.findByIdAndDelete(id).exec()
           if (!interviewevent )
           {
              throw new NotFoundException('error')
          }
          return interviewevent
           }
async getinterviewbycondidat(candidatId: string): Promise<IInterviewevent[]> {
  // 1️⃣ Populate de condidature UNIQUEMENT pour voir si ça marche
  const interviews = await this.intervieweventModule
    .find()
    .populate('condidature'); // ramène les candidatures complètes

  console.log('✅ Résultat après populate condidature:', interviews);

  // 2️⃣ Filtrage uniquement si populate a bien ramené les candidatures
  const filtered = interviews.filter(interview =>
    interview.condidature.some(
      (candidature: any) => {
        // candidatures seront maintenant des objets si populate marche
        return candidature.condidat?.toString((c: any) => c.toString() === candidatId);
      }
    )
  );

  if (filtered.length === 0) {
    throw new NotFoundException(
      `Aucun entretien trouvé pour le candidat avec l'id ${candidatId}`
    );
  }

  return filtered;
}



       
}
