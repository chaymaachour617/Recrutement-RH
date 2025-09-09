import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus, Res } from '@nestjs/common';
import { SkillService } from './skill.service';
import { CreateSkillDto } from './dto/create-skill.dto';
import { UpdateSkillDto } from './dto/update-skill.dto';

@Controller('skill')
export class SkillController {
  constructor(private readonly skillService: SkillService) {}

  @Post()
 async create(@Res() response ,@Body() CreateSkillDto: CreateSkillDto) {
         try {
              const sk=await this.skillService.createSkill(CreateSkillDto)
              return response.status(HttpStatus.ACCEPTED).json({sk})
            } catch (error) {
              return response.status(HttpStatus.BAD_REQUEST).json({error})
            }
    
      }

  @Get()
 async findAll(@Res() response) {
    try {
      const sk=await this.skillService.findAll()
      return response.status(HttpStatus.ACCEPTED).json({sk})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }



  @Get(':id')
  async findOne(@Res() response,@Param('id') id: string) {
      try {
        const sk=await this.skillService.findOne(id)
        return response.status(HttpStatus.ACCEPTED).json({sk})
      } catch (error) {
        return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
      }  }


  @Patch(':id')
 async update(@Res() response,@Param('id') id: string, @Body() UpdateSkillDto: UpdateSkillDto) {
          try {
            const sk=await this.skillService.update(id,UpdateSkillDto)
            return response.status(HttpStatus.ACCEPTED).json({sk})
          } catch (error) {
            return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
          }  }
 

  @Delete(':id')
   async remove(@Res() response,@Param('id') id: string) {
    try {
      const sk=await this.skillService.remove(id)
      return response.status(HttpStatus.ACCEPTED).json({sk})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  
  }


}
