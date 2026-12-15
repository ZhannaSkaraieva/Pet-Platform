import { Module } from '@nestjs/common';
import { PetdocumentsService } from './petdocuments.service.js';
import { PetdocumentsController } from './petdocuments.controller.js';

@Module({
  controllers: [PetdocumentsController],
  providers: [PetdocumentsService],
})
export class PetdocumentsModule {}
