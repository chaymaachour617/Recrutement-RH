import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus, UseInterceptors, UploadedFile } from '@nestjs/common';
import { RecruteurService } from './recruteur.service';
import { CreateRecruteurDto } from './dto/create-recruteur.dto';
import { UpdateRecruteurDto } from './dto/update-recruteur.dto';
import { extname } from 'path';
import { diskStorage } from 'multer';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('recruteur')
export class RecruteurController {
  constructor(private readonly recruteurService: RecruteurService) {}
      // @UseInterceptors(FileInterceptor("image",
      //    { storage :diskStorage ({
      // destination : './uploads',
      // filename: (req , file , cb) =>{
      //   cb(null ,`${new Date ().getTime()}${extname(file.originalname)
      // }`)}
      //   })
      //  }))
  @Post()

  async create(@Res() response,@Body() createRecruterDto: CreateRecruteurDto,) {
    try {
            //createRecruterDto.image=file ?file.filename:null

      const rec=await this.recruteurService.createrRecruteur(createRecruterDto)
      return response.status(HttpStatus.ACCEPTED).json({rec})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }
  }
  @Get()
  async findAll(@Res() response) {
    try {
      const rec=await this.recruteurService.findAll()
      return response.status(HttpStatus.ACCEPTED).json({rec})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }
  @Get(':id')
  async findOne(@Res() response,@Param('id') id: string) {
    try {
      const rec=await this.recruteurService.findOne(id)
      return response.status(HttpStatus.ACCEPTED).json({rec})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }
  @Patch(':id')

        @UseInterceptors(FileInterceptor("image",
         { storage :diskStorage ({
      destination : './uploads',
      filename: (req , file , cb) =>{
        cb(null ,`${new Date ().getTime()}${extname(file.originalname)
      }`)}
        })
       }))
  async update(@Res() response,@Param('id') id: string, @Body() updateRecruterDto: UpdateRecruteurDto , ) {
    try {
                  //updateRecruterDto.image=file ?file.filename:null

      const rec=await this.recruteurService.update(id,updateRecruterDto)
      return response.status(HttpStatus.ACCEPTED).json({rec})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }
  @Delete(':id')
  async remove(@Res() response,@Param('id') id: string) {
    try {
      const rec=await this.recruteurService.remove(id)
      return response.status(HttpStatus.ACCEPTED).json({rec})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }
}
