import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus, Res, Put, UseGuards } from '@nestjs/common';
import { OffreService } from './offre.service';
import { CreateOffreDto } from './dto/create-offre.dto';
import { UpdateOffreDto } from './dto/update-offre.dto';
import { response } from 'express';
import { identity } from 'rxjs';
import { error } from 'console';
import { AcessTokenGuard } from 'src/common/guards/AcessTokenGuard.guard';

@Controller('offre')
export class OffreController {
  constructor(private readonly offreService: OffreService) {}
  @Post()
   async create(@Res() response , @Body() createOffreDto: CreateOffreDto) {
    try {
      const newoffre=await this.offreService.CreateOffreDto(createOffreDto)
      return response.status(HttpStatus.CREATED).json({
        message:'offre created with succus' ,newoffre
      })
    }catch (error){
      return response.status(HttpStatus.BAD_REQUEST).json({
        message : 'failed to create offre'+error

    })
    }
    //return this.offreService.create(createOffreDto);

  }

  @Get()
  async listeOff (@Res() response){
    try{
      const newoffre=await this.offreService.findAll()
      return response.status(HttpStatus.OK).json({
        message : 'offre fetched with succuss' ,newoffre
      })
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({
        message: 'failed to fetch offre'+error
      })
    }

  }

  

  @Get(':id')
  async GetOneoff(@Res() response,@Param('id') id:string){
    try {
      const newoffre=await this.offreService.findOne(id)
      return response.status(HttpStatus.OK).json({
        message :'offre fetched with succus ',newoffre
      })

    }catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({
        message:'failed to fetch offre'+error
      })
    }
  }

 
@Put(':id')
async Updateoff(@Res() response,@Param('id') id:string , @Body() UpdateOffreDto:UpdateOffreDto){
  try {
    const updateOffre=await this.offreService.update(id, UpdateOffreDto)
    return response.status(HttpStatus.OK).json({
      message : 'offre update ' ,updateOffre

    })
  }catch (error) {
    return response.status(HttpStatus.BAD_REQUEST).json({
      message :'offre  n est pas update ' +error
    }) 
  }
}
  @Delete(':id')
  async Deleteoff (@Res() response,@Param('id') id:string ){
    try {
      const deleteoffre= await this.offreService.delete(id)
      return response.status(HttpStatus.OK).json({
        message :'offre delete' ,deleteoffre
      })
    }catch (error){
      return response.status(HttpStatus.BAD_REQUEST).json({
        message :'offre n est pas delete '+error
      })
    }
  }
}

