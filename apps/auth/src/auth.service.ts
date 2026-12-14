import { Injectable } from '@nestjs/common';
import {DatabaseService} from '@app/database';
import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres';


@Injectable()
export class AuthService {
  constructor(
    private readonly databaseService: DatabaseService
  ) {

  }

  register(username: string, password: string): Promise<string> {
    return Promise.resolve('token');
  }
}
