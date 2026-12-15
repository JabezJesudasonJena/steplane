import { Injectable, Logger } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { status } from '@grpc/grpc-js';
import { DatabaseService } from '@app/database';
import { users } from '../../../libs/database/schema/index.js';
import { eq } from 'drizzle-orm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(private readonly databaseService: DatabaseService) {}

  async register(name: string, passhash: string, email: string) {
    if (!name || !email || !passhash) {
      throw new RpcException({
        code: status.INVALID_ARGUMENT,
        message: 'name, email, and passhash are required',
      });
    }

    // checks for any existing user with the same email address
    const existingUser = await this.databaseService.db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existingUser.length > 0) {
      throw new RpcException({
        code: status.ALREADY_EXISTS,
        message: 'User already exists with same email!',
      });
    }

    // hash the password
    const hashedPassword = await bcrypt.hash(passhash, 10);

    // save the user in the database
    try {
      const [created] = await this.databaseService.db
        .insert(users)
        .values({
          name,
          email,
          passhash: hashedPassword,
        })
        .returning({ id: users.id });

      return {
        userId: created.id,
        accessToken: 'dummy-access-token',
      };
    } catch (error) {
      this.logger.error('Failed to register user', error);
      throw new RpcException({
        code: status.INTERNAL,
        message: 'Error occurred while registering user',
      });
    }
  }
}
