import { Test, TestingModule } from '@nestjs/testing';
import { PetdocumentsController } from './petdocuments.controller.js';
import { PetdocumentsService } from './petdocuments.service.js';

describe('PetdocumentsController', () => {
  let controller: PetdocumentsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PetdocumentsController],
      providers: [PetdocumentsService],
    }).compile();

    controller = module.get<PetdocumentsController>(PetdocumentsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
