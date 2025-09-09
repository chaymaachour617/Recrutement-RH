import { Module } from '@nestjs/common';
import { CondidatureService } from './condidature.service';
import { CondidatureController } from './condidature.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { CondidatureSchema } from './entities/condidature.entity';
import { MulterModule } from '@nestjs/platform-express';
import { UserSchema } from 'src/user/entities/user.entity';
import { offreSchema } from 'src/offre/entities/offre.entity';
import { Intervieweventschema } from 'src/interviewevent/entities/interviewevent.entity';

@Module({
  imports : [
    MulterModule.register({dest: `./uploads` ,}),
    MongooseModule.forFeature([{ name: 'condidature' , schema: CondidatureSchema},{ name: 'user' , schema:UserSchema},{ name: 'offre' , schema:offreSchema},{ name: 'interviewevent' , schema:Intervieweventschema}])
  ],
  controllers: [CondidatureController],
  providers: [CondidatureService],
})
export class CondidatureModule {}
