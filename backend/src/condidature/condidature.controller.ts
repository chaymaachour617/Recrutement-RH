import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus, UseInterceptors, UploadedFile } from '@nestjs/common';
import { CondidatureService } from './condidature.service';
import { CreateCondidatureDto } from './dto/create-condidature.dto';
import { UpdateCondidatureDto } from './dto/update-condidature.dto';
import { response } from 'express';
import { FileInterceptor } from '@nestjs/platform-express';
import { extname } from 'path';
import { diskStorage } from "multer" ;

@Controller('condidature')
export class CondidatureController {
  constructor(private readonly condidatureService: CondidatureService) {}

  @Post()
   @UseInterceptors(FileInterceptor("file",
          { storage :diskStorage ({
       destination : './uploads',
       filename: (req , file , cb) =>{
         cb(null ,`${new Date ().getTime()}${extname(file.originalname)
       }`)}
         })
        }))
   async create(@Res() response ,@Body() createCondidatureDto: CreateCondidatureDto , @UploadedFile()file) {
     try {
          createCondidatureDto.CV=file ?file.filename:null
          const cond=await this.condidatureService.createCondidature(createCondidatureDto)
          return response.status(HttpStatus.ACCEPTED).json({cond})
        } catch (error) {
          return response.status(HttpStatus.BAD_REQUEST).json({message:error.message})
        }

  }

  @Get()
  async findAll(@Res() response) {
    try {
      const cond=await this.condidatureService.findAll()
      return response.status(HttpStatus.ACCEPTED).json({cond})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }

  @Get(':id')
  async findOne(@Res() response,@Param('id') id: string) {
    try {
      const cond=await this.condidatureService.findOne(id)
      return response.status(HttpStatus.ACCEPTED).json({cond})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }
  @Patch(':id')
  async update(@Res() response,@Param('id') id: string, @Body() UpdateCondidatureDto: UpdateCondidatureDto) {
     try {
       const cond=await this.condidatureService.update(id,UpdateCondidatureDto)
       return response.status(HttpStatus.ACCEPTED).json({cond})
     } catch (error) {
       return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
     }  }
  @Delete(':id')
  async remove(@Res() response,@Param('id') id: string) {
    try {
      const cond=await this.condidatureService.remove(id)
      return response.status(HttpStatus.ACCEPTED).json({cond})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }


@Get("/condidat/:id")
async find(@Res() response, @Param('id') candidatId: string) {
  try {
    const candidatures = await this.condidatureService.getcondidaturebycondidat(candidatId);
    return response.status(HttpStatus.OK).json({ candidatures });
  } catch (error) {
    return response.status(HttpStatus.BAD_REQUEST).json({ message: error.message });
  }
}


}
