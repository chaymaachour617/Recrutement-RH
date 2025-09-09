import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus } from '@nestjs/common';
import { EducationService } from './education.service';
import { CreateEducationDto } from './dto/create-education.dto';
import { UpdateEducationDto } from './dto/update-education.dto';

@Controller('education')
export class EducationController {
  constructor(private readonly educationService: EducationService) {}

  @Post()
  async create(@Res() response ,@Body() CreateEducationDto: CreateEducationDto) {
           try {
                const educ=await this.educationService.createeduc(CreateEducationDto)
                return response.status(HttpStatus.ACCEPTED).json({educ})
              } catch (error) {
                return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
              }
      
        }
  

  @Get()
  async findAll(@Res() response) {
    try {
      const educ=await this.educationService.findAll()
      return response.status(HttpStatus.ACCEPTED).json({educ})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }

  @Get(':id')
   async findOne(@Res() response,@Param('id') id: string) {
      try {
        const educ=await this.educationService.findOne(id)
        return response.status(HttpStatus.ACCEPTED).json({educ})
      } catch (error) {
        return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
      }  }

  @Patch(':id')
 async update(@Res() response,@Param('id') id: string, @Body() UpdateEducationDto: UpdateEducationDto) {
           try {
             const educ=await this.educationService.update(id,UpdateEducationDto)
             return response.status(HttpStatus.ACCEPTED).json({educ})
           } catch (error) {
             return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
           }  }
  
 

  @Delete(':id')
   async remove(@Res() response,@Param('id') id: string) {
    try {
      const educ=await this.educationService.remove(id)
      return response.status(HttpStatus.ACCEPTED).json({educ})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  
  }
}