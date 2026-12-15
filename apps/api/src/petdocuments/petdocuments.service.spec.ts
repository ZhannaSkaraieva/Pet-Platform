import { Test, TestingModule } from '@nestjs/testing';
import { PetdocumentsService } from './petdocuments.service.js';

describe('PetdocumentsService', () => {
  let service: PetdocumentsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PetdocumentsService],
    }).compile();

    service = module.get<PetdocumentsService>(PetdocumentsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
