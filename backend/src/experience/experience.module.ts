import { Module } from '@nestjs/common';
import { ExperienceService } from './experience.service';
import { ExperienceController } from './experience.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { ExperienceSchema } from './entities/experience.entity';
import { UserSchema } from 'src/user/entities/user.entity';

@Module({
  imports : [ MongooseModule.forFeature([{ name: 'experience' , schema:ExperienceSchema}, { name: 'user' , schema:UserSchema}])],
  
  controllers: [ExperienceController],
  providers: [ExperienceService],
})
export class ExperienceModule {}
