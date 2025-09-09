import { Module } from '@nestjs/common';
import { CondidatService } from './condidat.service';
import { CondidatController } from './condidat.controller';
import { Mongoose } from 'mongoose';
import { MongooseModule } from '@nestjs/mongoose';
import { CondidatSchema } from './entities/condidat.entity';
import { UserSchema } from 'src/user/entities/user.entity';

@Module({
  imports : [
    MongooseModule.forFeature([
      {
        name: 'user',
        schema : UserSchema
      },

    ]),
  ],
  controllers: [CondidatController],
  providers: [CondidatService],
})
export class CondidatModule {}
