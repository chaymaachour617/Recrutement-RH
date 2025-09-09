import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus } from '@nestjs/common';
import { ExperienceService } from './experience.service';
import { CreateExperienceDto } from './dto/create-experience.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';

@Controller('experience')
export class ExperienceController {
  constructor(private readonly experienceService: ExperienceService) {}

 @Post()
   async create(@Res() response ,@Body() CreateExperienceDto: CreateExperienceDto) {
            try {
                 const experience=await this.experienceService.createexperience(CreateExperienceDto)
                 return response.status(HttpStatus.ACCEPTED).json({experience})
               } catch (error) {
                 return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
               }
       
         }
   
 
   @Get()
   async findAll(@Res() response) {
     try {
       const experience=await this.experienceService.findAll()
       return response.status(HttpStatus.ACCEPTED).json({experience})
     } catch (error) {
       return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
     }  }
 
   @Get(':id')
    async findOne(@Res() response,@Param('id') id: string) {
       try {
         const experience=await this.experienceService.findOne(id)
         return response.status(HttpStatus.ACCEPTED).json({experience})
       } catch (error) {
         return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
       }  }
 
   @Patch(':id')
  async update(@Res() response,@Param('id') id: string, @Body() UpdateExperienceDto: UpdateExperienceDto) {
            try {
              const experience=await this.experienceService.update(id,UpdateExperienceDto)
              return response.status(HttpStatus.ACCEPTED).json({experience})
            } catch (error) {
              return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
            }  }
   
  
 
   @Delete(':id')
    async remove(@Res() response,@Param('id') id: string) {
     try {
       const exp=await this.experienceService.remove(id)
       return response.status(HttpStatus.ACCEPTED).json({exp})
     } catch (error) {
       return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
     }  
   }
}
