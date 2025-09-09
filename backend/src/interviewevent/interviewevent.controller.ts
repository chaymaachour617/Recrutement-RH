import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus } from '@nestjs/common';
import { IntervieweventService } from './interviewevent.service';
import { CreateIntervieweventDto } from './dto/create-interviewevent.dto';
import { UpdateIntervieweventDto } from './dto/update-interviewevent.dto';

@Controller('interviewevent')
export class IntervieweventController {
  constructor(private readonly intervieweventService: IntervieweventService) {}

  @Post()
  async create(@Res() response ,@Body() CreateIntervieweventDto: CreateIntervieweventDto) {
          try {
               const interviewevent=await this.intervieweventService.CreateInterviewevent(CreateIntervieweventDto)
               return response.status(HttpStatus.ACCEPTED).json({interviewevent})
             } catch (error) {
               return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
             }
     
       }

  @Get()
  async findAll(@Res() response) {
    try {
      const interviewevent=await this.intervieweventService.findAll()
      return response.status(HttpStatus.ACCEPTED).json({interviewevent})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }


  @Get(':id')
  async findOne(@Res() response,@Param('id') id: string) {
    try {
      const intevent=await this.intervieweventService.findOne(id)
      return response.status(HttpStatus.ACCEPTED).json({intevent})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }

  @Patch(':id')
  async update(@Res() response,@Param('id') id: string, @Body() UpdateIntervieweventDto: UpdateIntervieweventDto) {
           try {
             const interviewevent=await this.intervieweventService.update(id,UpdateIntervieweventDto)
             return response.status(HttpStatus.ACCEPTED).json({interviewevent})
           } catch (error) {
             return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
           }  }
  

  @Delete(':id')
  async remove(@Res() response,@Param('id') id: string) {
    try {
      const interviewevent=await this.intervieweventService.remove(id)
      return response.status(HttpStatus.ACCEPTED).json({interviewevent})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  
  }
  @Get("/condidat-interview/:id")
  async find(@Res() response, @Param('id') candidatId: string) {
    try {
      const interviews = await this.intervieweventService.getinterviewbycondidat(candidatId);
      return response.status(HttpStatus.OK).json({ interviews });
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({ message: error.message });
    }
  }
}
