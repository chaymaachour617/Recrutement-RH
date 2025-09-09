import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus, Res, UseInterceptors, UploadedFile, Put } from '@nestjs/common';
import { CondidatService } from './condidat.service';
import { CreateCondidatDto } from './dto/create-condidat.dto';
import { UpdateCondidatDto } from './dto/update-condidat.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { extname } from 'path';
import { diskStorage } from "multer";

@Controller('condidat')
export class CondidatController {
  constructor(private readonly condidatService: CondidatService) {}

  @Post()
    @UseInterceptors(FileInterceptor("file",
       { storage :diskStorage ({
    destination : './uploads',
    filename: (req , file , cb) =>{
      cb(null ,`${new Date ().getTime()}${extname(file.originalname)
    }`)}
      })
     }))
   async create(@Res() response , @Body() createCondidatDto: CreateCondidatDto , @UploadedFile()file) {
    try {
      createCondidatDto.image=file ?file.filename:null
      const newcondidat=await this.condidatService.CreateCondidat(createCondidatDto) 
      return response.status(HttpStatus.CREATED).json({
        message: 'condidat created with succus' ,newcondidat
      })
    }catch(error){
      return response.status(HttpStatus.BAD_REQUEST).json({
        message: 'failed to create offre'+error
      })
    }
  }


  @Get()
  async listecond (@Res() response){
    try{
      const newcondidat=await this.condidatService.findALL()
      return response.status(HttpStatus.OK).json({
        message: 'condidat fetched with succus ', newcondidat
      })
    }catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({
        message:'failed to fetch condidat'+error
      })
    }
  }

  @Get(':id')
  async GetOnecond(@Res () response ,@Param('id') id: string){
    try {
      const newcondidat=await this.condidatService.findOne(id)
      return response.status(HttpStatus.OK).json({
        message :'offre fetched with succus ' ,newcondidat
      })
    }catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({
        message: 'failed to fetch condidat'+error
      })
    }
  }
  @Put(':id')
  async update(@Res() response ,@Param('id') id: string, @Body() updateCondidatDto: UpdateCondidatDto) {
    try {
      const updatecondidat=await this.condidatService.update(id, updateCondidatDto)
      return response.status(HttpStatus.OK).json({
        message : 'offre update ' ,updatecondidat
      })
    }catch (error) {
      return  response.status(HttpStatus.BAD_REQUEST).json({
        message : 'offre n est pas update ' +error
      })
    }

  }

  @Delete(':id')
  async deleteCond (@Res () response,@Param('id') id:string ) {
    try {
      const deletecondidat=await this.condidatService.delete(id)
      return response.status(HttpStatus.OK).json({
        message :'condidat delete ' ,deletecondidat
      })
    }catch (error){
      return response.status(HttpStatus.BAD_REQUEST).json({
        message: 'condidat n est pas delete '+error
      })
    }
  }
}
