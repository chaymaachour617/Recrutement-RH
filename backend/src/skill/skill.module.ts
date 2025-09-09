import { Module } from '@nestjs/common';
import { SkillService } from './skill.service';
import { SkillController } from './skill.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { SkillSchema } from './entities/skill.entity';
import { UserModule } from 'src/user/user.module';

@Module({
  imports : [ MongooseModule.forFeature([{ name: 'skill' , schema: SkillSchema},{ name: 'user' , schema:UserModule}])
    ],
  controllers: [SkillController],
  providers: [SkillService],
})
export class SkillModule {}
