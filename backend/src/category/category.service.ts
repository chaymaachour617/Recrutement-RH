import { InjectModel } from "@nestjs/mongoose"
import { ICategory } from "./interface/category.interface"
import { CreateCategoryDto } from "./dto/create-category.dto"
import { Injectable, NotFoundException } from "@nestjs/common"
import { Model } from "mongoose"
import { UpdateCategoryDto } from "./dto/update-category.dto"

@Injectable()
export class CategoryService {
  constructor(
    @InjectModel('category') private categoryeModule:Model<ICategory>
  ){}
   async createCategory (createCategoryeDto: CreateCategoryDto): Promise<ICategory>{
    const newcategory=await new this.categoryeModule(createCategoryeDto)
    const savedcategory= await newcategory.save() as ICategory
    return savedcategory

  }

  async findAll(): Promise<ICategory[]> {
    const liste = await this.categoryeModule.find().populate("category")
    if (!liste || liste.length==0){
      throw new NotFoundException('category not found')
    }
    return  liste
  }

  async findOne(id: string): Promise<ICategory> {
    const category = await this.categoryeModule.findById(id).populate("offer")
    if (!category) {
      throw new NotFoundException ('category avec l id {id} introuvable')
    }
    return category
  }

  async update(id: string, updateCategoryDto: UpdateCategoryDto): Promise<ICategory> {
    const catg=await this.categoryeModule.findByIdAndUpdate(id,updateCategoryDto,{new:true}).exec()
    if (!catg)
    {
      throw new NotFoundException('error')
    }
    return catg

  }

  async remove(id: string):Promise<ICategory> {
    const catg=await this.categoryeModule.findByIdAndDelete(id).exec()
    if (!catg )
    {
       throw new NotFoundException('error')
   }
   return catg
    }

  } 
