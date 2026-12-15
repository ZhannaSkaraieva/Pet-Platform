import { Injectable } from '@nestjs/common';
import { CreatePetdocumentDto } from './dto/create-petdocument.dto.js';
import { UpdatePetdocumentDto } from './dto/update-petdocument.dto.js';

@Injectable()
export class PetdocumentsService {
  create(createPetdocumentDto: CreatePetdocumentDto) {
    return 'This action adds a new petdocument';
  }

  findAll() {
    return `This action returns all petdocuments`;
  }

  findOne(id: number) {
    return `This action returns a #${id} petdocument`;
  }

  update(id: number, updatePetdocumentDto: UpdatePetdocumentDto) {
    return `This action updates a #${id} petdocument`;
  }

  remove(id: number) {
    return `This action removes a #${id} petdocument`;
  }
}
