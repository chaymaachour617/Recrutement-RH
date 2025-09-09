import { Module } from '@nestjs/common';
import { OffreService } from './offre.service';
import { OffreController } from './offre.controller';
import { offreSchema } from './entities/offre.entity';
import { MongooseModule } from '@nestjs/mongoose';
import { CategorySchema } from 'src/category/entities/category.entity';
import { RecruteurSchema } from 'src/recruteur/entities/recruteur.entity';

@Module({
  imports: [MongooseModule.forFeature([{name: 'offre' , schema:offreSchema},{name:'category',schema:CategorySchema},{name:'recruteur',schema:RecruteurSchema}])],
  controllers: [OffreController],
  providers: [OffreService],
})
export class OffreModule {}
