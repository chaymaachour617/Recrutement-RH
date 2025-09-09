import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { UserModule } from './user/user.module';
import { OffreModule } from './offre/offre.module';
import { CondidatModule } from './condidat/condidat.module';
import { RecruteurModule } from './recruteur/recruteur.module';
import { MulterModule } from '@nestjs/platform-express';
import { CondidatureModule } from './condidature/condidature.module';
import { IntervieweventModule } from './interviewevent/interviewevent.module';
import { CertificationModule } from './certification/certification.module';
import { CategoryModule } from './category/category.module';
import { SkillModule } from './skill/skill.module';
import { EducationModule } from './education/education.module';
import { ExperienceModule } from './experience/experience.module';
import { MailerModule } from '@nestjs-modules/mailer';
import { AuthModule } from './auth/auth.module';
import { config } from 'process';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    MailerModule.forRoot({
      transport:{
        host:'sandbox.smtp.mailtrap.io',
        port:Number('2525'),
        secure:false,
        auth:{
          user:'a6f063e21dc3f0',
          pass:'be5807124918e0',
        },
      },
      defaults:{
        from:'"chayma" <chaymaachour55@gmail.com>'
      },
      
    }),
    MulterModule.register({dest :'./uploads'}),
    
    MongooseModule.forRoot("mongodb://localhost:27017",{dbName:"RH-recrutement"}), UserModule, OffreModule,CondidatModule,RecruteurModule, CondidatureModule, IntervieweventModule, CertificationModule, CategoryModule, SkillModule, EducationModule, ExperienceModule, AuthModule,ConfigModule.forRoot({isGlobal:true})],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
