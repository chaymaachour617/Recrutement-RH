import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCondidatureDto } from './dto/create-condidature.dto';
import { UpdateCondidatureDto } from './dto/update-condidature.dto';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';
import { ICondidature } from './interface/condidature.interface';
import { ReturnDocument } from 'mongodb';
import { Condidat } from 'src/condidat/entities/condidat.entity';
import { Offre } from 'src/offre/entities/offre.entity';
import { Interviewevent } from 'src/interviewevent/entities/interviewevent.entity';
@Injectable()
export class CondidatureService {
  constructor(
    @InjectModel('condidature') private condidatureModule: Model<ICondidature>,
    @InjectModel('user') private condidatModule: Model<Condidat>,
    @InjectModel('offre') private offreMOdule: Model<Offre>,
    @InjectModel('interviewevent') private intervieweventModule: Model<Interviewevent>


  ) { }
  async createCondidature(createCondidatureDto: CreateCondidatureDto): Promise<ICondidature> {
    const newcondidature = await new this.condidatureModule(createCondidatureDto)
    const savedcondidature = await newcondidature.save() as ICondidature
    const condidatData = await this.condidatModule.findById(createCondidatureDto.condidat)
    const offreData = await this.offreMOdule.findById(createCondidatureDto.offre)
    //const intervieweventdata = await this.intervieweventModule.findById(createCondidatureDto.interviewevent)

    if (condidatData) {
      condidatData.condidature.push(savedcondidature._id as mongoose.Types.ObjectId)

      const saveCondidat = await condidatData.save()
      console.log('save condidat', saveCondidat)
    }
    else {
      console.log('condidat not found')
    }
    if (offreData) {
      offreData.condidature.push(savedcondidature._id as mongoose.Types.ObjectId)

      const saveoffre = await offreData.save()
      console.log('save offre', saveoffre)
    }
    else {
      console.log('offre not found')
    }
    /*  if(intervieweventdata)
    {
      //offreData.offre.push(savedcondidature._id as mongoose.Types.ObjectId)
      
      const savedinterviewevent=await intervieweventdata.save()
      console.log('save interviewevent',savedinterviewevent)
    }
    else {
      console.log('interviewevent not found')
    } */
    return savedcondidature

  }

  async findAll(): Promise<ICondidature[]> {
    const liste = await this.condidatureModule.find().populate({
      path: 'offre',
      populate: { path: 'recruteur', select: 'firstName lastName' }
    })
      .exec();
    if (!liste || liste.length == 0) {
      throw new NotFoundException('condidature not found')
    }
    return liste
  }

  async findOne(id: string): Promise<ICondidature> {
    const condidature = await this.condidatureModule.findById(id)
    if (!condidature) {
      throw new NotFoundException('condidature avec l id {id} introuvable')
    }
    return condidature
  }

  async update(id: string, updateCondidatureDto: UpdateCondidatureDto): Promise<ICondidature> {
    const cond = await this.condidatureModule.findByIdAndUpdate(id, updateCondidatureDto, { new: true }).exec()
    if (!cond) {
      throw new NotFoundException('error')
    }
    return cond

  }

  async remove(id: string): Promise<ICondidature> {
    const cond = await this.condidatureModule.findByIdAndDelete(id).exec()
    if (!cond) {
      throw new NotFoundException('error')
    }
    const candidat = await this.condidatModule.findById(cond.condidat)
    //   const interviewevent=await this.intervieweventModule.findById(cond.intervewevent)

    if (candidat) {
      candidat.condidature = candidat.condidature.filter(condID => condID.toString() !== id)
      await candidat.save()
      console.log("updaye candidat", candidat)
    }
    else {
      console.log("not found")
    }
    /*      if(interviewevent)
        {
          interviewevent.condidature=interviewevent.condidature.filter(condID => condID.toString() !== id)
          await interviewevent.save()
          console.log("updaye candidat",candidat)
        }
        else
        {
          console.log("not found")
        } */
    return cond
  }
  async getcondidaturebycondidat(candidatId: string): Promise<ICondidature[]> {
    const candidatures = await this.condidatureModule
      .find({ condidat: candidatId })
      .populate('condidat')
      .populate({
        path: 'offre',
        populate: {
          path: 'recruteur',
        },
      }).lean()
      .exec();;

    if (!candidatures || candidatures.length === 0) {
      throw new NotFoundException(`Candidatures pour le candidat avec l'id ${candidatId} introuvables`);
    }

    return candidatures;
  }
}

