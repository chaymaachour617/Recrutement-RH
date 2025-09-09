import { Module } from '@nestjs/common';
import { IntervieweventService } from './interviewevent.service';
import { IntervieweventController } from './interviewevent.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Intervieweventschema } from './entities/interviewevent.entity';
import { CondidatSchema } from 'src/condidat/entities/condidat.entity';

@Module({
  imports : [ MongooseModule.forFeature([{ name: 'interviewevent' , schema: Intervieweventschema},
     { name: 'condidature', schema: CondidatSchema },
  ])],
  
  controllers: [IntervieweventController],
  providers: [IntervieweventService],
})
export class IntervieweventModule {}
