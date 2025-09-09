import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus } from '@nestjs/common';
import { CertificationService } from './certification.service';
import { CreateCertificationDto } from './dto/create-certification.dto';
import { UpdateCertificationDto } from './dto/update-certification.dto';

@Controller('certification')
export class CertificationController {
  constructor(private readonly certificationService: CertificationService) {}

  @Post()
  async create(@Res() response ,@Body() CreateCertificationDto: CreateCertificationDto) {
        try {
             const certif=await this.certificationService.CreateCertification(CreateCertificationDto)
             return response.status(HttpStatus.ACCEPTED).json({certif})
           } catch (error) {
             return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
           }
   
     }
 
  @Get()
  async findAll(@Res() response) {
    try {
      const certif=await this.certificationService.findAll()
      return response.status(HttpStatus.ACCEPTED).json({certif})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }


  @Get(':id')
 async findOne(@Res() response,@Param('id') id: string) {
    try {
      const certif=await this.certificationService.findOne(id)
      return response.status(HttpStatus.ACCEPTED).json({certif})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }

  @Patch(':id')
  async update(@Res() response,@Param('id') id: string, @Body() UpdateCertificationDto: UpdateCertificationDto) {
         try {
           const certif=await this.certificationService.update(id,UpdateCertificationDto)
           return response.status(HttpStatus.ACCEPTED).json({certif})
         } catch (error) {
           return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
         }  }

  @Delete(':id')
 async remove(@Res() response,@Param('id') id: string) {
    try {
      const certif=await this.certificationService.remove(id)
      return response.status(HttpStatus.ACCEPTED).json({certif})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  
  }
}
