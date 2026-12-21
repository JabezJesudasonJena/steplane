import { Injectable, Logger } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { status } from '@grpc/grpc-js';
import { DatabaseService } from '@app/database';
import { users } from '../../../libs/database/schema/index.js';
import { eq } from 'drizzle-orm';
import * as bcrypt from 'bcrypt';
import {JwtService} from '@nestjs/jwt';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly databaseService: DatabaseService,
    private readonly jwtService: JwtService
  ) {}

  async register(name: string, password: string, email: string) {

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
    const hashedPassword = await bcrypt.hash(password, 10);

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

  async login(email: string, password: string) {
    // fetch the user from the database
    const user = await this.databaseService.db
      .select({ id: users.id, passhash: users.passhash })
      .from(users)
      .where(eq(users.email, email))
      .limit(1);
    console.log('Fetched user from database:', user);
    if (user.length === 0) {
      throw new RpcException({
        code: status.NOT_FOUND,
        message: 'User not found!',
      });
    }
    console.log('Comparing passwords:', password, user[0].passhash);

    // compare the provided password with the stored hash
    const isPasswordValid = await bcrypt.compare(password, user[0].passhash);
    if (!isPasswordValid) {
      throw new RpcException({
        code: status.PERMISSION_DENIED,
        message: 'Invalid password!',
      });
    }

    const token = this.jwtService.sign({ sub: user[0].id});


    return {
      accessToken: token,
    };
  }


  async me(user_id: string) {
    const [user] = await this.databaseService.db
      .select({ name: users.name, email: users.email })
      .from(users)
      .where(eq(users.id, user_id))
      .limit(1);

    console.log('Fetched user from database:', user);

    if (!user) {
      throw new RpcException({
        code: status.NOT_FOUND,
        message: 'User not found!',
      });
    }

    return user;
  }

}
