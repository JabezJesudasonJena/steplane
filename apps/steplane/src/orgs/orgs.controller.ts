import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { OrgsService } from './orgs.service.js';
import { CreateOrgDto } from './dto/create-org.dto.js';
import { UpdateOrgDto } from './dto/update-org.dto.js';

@Controller('orgs')
export class OrgsController {
  constructor(private readonly orgsService: OrgsService) {}
  
}
