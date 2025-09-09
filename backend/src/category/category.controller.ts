import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post()
     async create(@Res() response ,@Body() createCategoryDto: CreateCategoryDto) {
       try {
            const catg=await this.categoryService.createCategory(createCategoryDto)
            return response.status(HttpStatus.ACCEPTED).json({catg})
          } catch (error) {
            return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
          }
  
    }

  @Get()
   async findAll(@Res() response) {
    try {
      const catg=await this.categoryService.findAll()
      return response.status(HttpStatus.ACCEPTED).json({catg})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }


  @Get(':id')
  async findOne(@Res() response,@Param('id') id: string) {
    try {
      const catg=await this.categoryService.findOne(id)
      return response.status(HttpStatus.ACCEPTED).json({catg})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }

  @Patch(':id')
   async update(@Res() response,@Param('id') id: string, @Body() UpdateCategoryDto: UpdateCategoryDto) {
       try {
         const catg=await this.categoryService.update(id,UpdateCategoryDto)
         return response.status(HttpStatus.ACCEPTED).json({catg})
       } catch (error) {
         return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
       }  }
  @Delete(':id')
   async remove(@Res() response,@Param('id') id: string) {
    try {
      const catg=await this.categoryService.remove(id)
      return response.status(HttpStatus.ACCEPTED).json({catg})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  
  }
}
