import { HttpStatus, Injectable, NotFoundException, Param, Res } from '@nestjs/common';
import { CreateOffreDto } from './dto/create-offre.dto';
import { UpdateOffreDto } from './dto/update-offre.dto';
import { IOffre } from './interface/iterface.offre';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';
import { response } from 'express';
import { resolve } from 'node:path';
import { Offre } from './entities/offre.entity';
import { Category } from 'src/category/entities/category.entity';
import { Recruteur } from 'src/recruteur/entities/recruteur.entity';

@Injectable()
export class OffreService {
  constructor(
    @InjectModel('offre') private offreModule:Model<IOffre>,
    @InjectModel('category') private CategoryModule:Model<Category>,
    @InjectModel('recruteur') private recruteurModule:Model<Recruteur>,

){}
   async CreateOffreDto(createOffre: CreateOffreDto):Promise<IOffre>{
    const newoffre=await new this.offreModule(createOffre)
    const savedOffer = await newoffre.save() as IOffre
    const categoryData=await this.CategoryModule.findById(createOffre.category)
    const recruteurData=await this.recruteurModule.findById(createOffre.recruteur)

    
      if(categoryData)
      {
        categoryData.offer.push(savedOffer._id as mongoose.Types.ObjectId)
        const saveCategory=await categoryData.save()
        console.log('save category',saveCategory)
      }
      else {
        console.log('category not found')
      }
       if(recruteurData)
      {
        recruteurData.offre.push(savedOffer._id as mongoose.Types.ObjectId)
        const savedrecruteur=await recruteurData.save()
        console.log('save recruteur',savedrecruteur)
      }
      else {
        console.log('recruteur not found')
      }
    return savedOffer
  }

  //findAll() 
    async findAll (): Promise <IOffre[]> {
      const liste=await this.offreModule.find().populate("category")
      if(!liste || liste.length===0){
        throw new NotFoundException('offre data not found')
      }
      return liste 
    } 
   
   // return `This action returns all offre`;
  

  async findOne(id: string): Promise<IOffre> {
    const offre = await this.offreModule.findById(id)
    if (!offre) {
      throw new NotFoundException('Offre avec l id ${id} introuvable' )
    }
    return offre
   // return `This action returns a #${id} offre`;
  }

   async update(id: string, updateOffreDto: UpdateOffreDto): Promise<IOffre>{
    const offre = await this.offreModule.findByIdAndUpdate(id,updateOffreDto,{new:true})
    if (!offre){
      throw new NotFoundException('offre n est pas update')
    }
    return offre
    //return `This action updates a #${id} offre`;
    
  }

//remove(id: string) {
  async delete (offreID: string ) :Promise<IOffre> {
  
    const deleteOffre = await this.offreModule.findByIdAndDelete(offreID)
  if (!deleteOffre){
    throw new NotFoundException('offre nest pas supprime')
  }
  const category=await this.CategoryModule.findById(deleteOffre.category)
  const recruteur=await this.recruteurModule.findById(deleteOffre.recruteur)

    if(category)
    {
      category.offer=category.offer.filter(offerId => offerId.toString() !== offreID)
      await category.save()
      console.log("updaye category",category)
    }
    else
    {
      console.log("not found")
    }
     if(recruteur)
    {
      recruteur.offre=recruteur.offre.filter(offerId => offerId.toString() !== offreID)
      await recruteur.save()
      console.log("updaye recruteur",category)
    }
    else
    {
      console.log("not found")
    }
  return deleteOffre
  }
}


  
