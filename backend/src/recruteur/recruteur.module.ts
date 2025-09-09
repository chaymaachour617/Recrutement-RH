import { Module } from '@nestjs/common';
import { RecruteurService } from './recruteur.service';
import { RecruteurController } from './recruteur.controller';
import { Mongoose } from 'mongoose';
import { MongooseModule } from '@nestjs/mongoose';
import { RecruteurSchema } from './entities/recruteur.entity';
import { UserSchema } from 'src/user/entities/user.entity';

@Module({
  imports :[
    MongooseModule.forFeature([
      {
        name :'user',
        schema : UserSchema ,
      },
    ]),
  ],
  controllers: [RecruteurController],
  providers: [RecruteurService],
})
export class RecruteurModule {}
