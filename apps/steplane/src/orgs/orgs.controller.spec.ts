import { Test, TestingModule } from '@nestjs/testing';
import { OrgsController } from './orgs.controller.js';
import { OrgsService } from './orgs.service.js';

describe('OrgsController', () => {
  let controller: OrgsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OrgsController],
      providers: [OrgsService],
    }).compile();

    controller = module.get<OrgsController>(OrgsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
