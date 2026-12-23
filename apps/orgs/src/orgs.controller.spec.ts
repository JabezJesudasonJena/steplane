import { Test, TestingModule } from '@nestjs/testing';
import { OrgsController } from './orgs.controller.js';
import { OrgsService } from './orgs.service.js';

describe('OrgsController', () => {
  let orgsController: OrgsController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [OrgsController],
      providers: [OrgsService],
    }).compile();

    orgsController = app.get<OrgsController>(OrgsController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(orgsController.getHello()).toBe('Hello World!');
    });
  });
});
