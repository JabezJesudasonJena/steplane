import { DatabaseService } from '@app/database';
import { Injectable } from '@nestjs/common';
import { Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import {orgs, members} from '../../../libs/database/schema/index.js';

@Injectable()
export class OrgsService {
  private readonly logger = new Logger(OrgsService.name);


  constructor(
    private readonly databaseService: DatabaseService,
    private readonly jwtService: JwtService
  ){}
  
  async createOrg(name: string, ownerId: string, desc: string) {
    this.logger.log(`Creating organization: ${name}`);
    
    try {
      //  create a transaction to insert the organization into the database
      const [org] = await this.databaseService.db.transaction(async (tx) => {
        const [orgz] = await tx
          .insert(orgs)
          .values({
            name: name,
            desc: desc,
            code: Math.random().toString(36).substring(2, 8), // generate a random code
          })
          .returning();
        console.log('Organization created:', orgz);
        await tx
          .insert(members)
          .values({
            orgid: orgz.id,
            userid: ownerId,
            role: 'admin'
          });
        console.log('Member added to organization:', orgz.id);
        return orgz;
      })

      return org;
    } catch (error) {
      this.logger.error('Failed to create organization', error);
      throw new Error('Error occurred while creating organization');
    }

  }
}