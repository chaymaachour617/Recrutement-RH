import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { UserSchema } from './entities/user.entity';
import { CondidatSchema } from 'src/condidat/entities/condidat.entity';
import { RecruteurSchema } from 'src/recruteur/entities/recruteur.entity';

@Module({
  imports :[
    MongooseModule.forFeature([
      {
        name : 'user',
        schema : UserSchema,
        discriminators:[
          {
            name : 'condidat', schema: CondidatSchema
          },
          {
            name : 'recruteur ', schema: RecruteurSchema
          }
        ]
      }
    ])
  ],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
