import { Controller, Get } from '@nestjs/common';
import { OrgsService } from './orgs.service.js';
import { GrpcMethod } from '@nestjs/microservices';

@Controller()
export class OrgsController {
  constructor(private readonly orgsService: OrgsService) {}

  @GrpcMethod('OrgsService', 'CreateOrg')
  async createOrg(request: { name: string, ownerId: string, desc: string }) {
    const { name, ownerId, desc } = request;
    return await this.orgsService.createOrg(name, ownerId, desc);
  }


  @GrpcMethod('OrgsService', 'GetOrg')
  async getOrg(request: { orgId: string }) {
    const { orgId } = request;
    // Implement the logic to retrieve the organization by ID
    // For example, you can call a method in OrgsService to fetch the organization
    return await this.orgsService.getOrgById(orgId);
  }

  @GrpcMethod('OrgsService', 'GetOrgByUserId')
  async getOrgByUserId(request: { userId: string }) {
    const { userId } = request;
    // Implement the logic to retrieve the organization by user ID
    // For example, you can call a method in OrgsService to fetch the organization
    return await this.orgsService.getOrgByUserId(userId);
  }

}
