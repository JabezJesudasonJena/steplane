import { Injectable, OnModuleInit, Logger, OnModuleDestroy } from '@nestjs/common';
import {Pool} from 'pg';
import {drizzle, NodePgDatabase} from 'drizzle-orm/node-postgres';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
    private readonly logger = new Logger();
    private readonly maxRetryAttempts = 3;
    private readonly readOnlyDelayMs: 5000;

    private pool: Pool;
    public db: NodePgDatabase;

    constructor() {
        this.pool = new Pool({ connectionString: process.env.DATABASE_URL });
        this.db = drizzle({client: this.pool});
    }

    async onModuleInit() {
        for (let attempt=1; attempt <=this.maxRetryAttempts; attempt++){
            try {
                await this.pool.query('SELECT 1');
                this.logger.log('Database connected !');
                return;
            } catch(error){
                this.logger.error(`Conection attempt of ${attempt} is failed retrying`);
                if(attempt == this.maxRetryAttempts) {
                    throw new Error('Database connection failed after maximum retry attempts');
                }
            }
            await new Promise(resolve => setTimeout(resolve, this.readOnlyDelayMs));
        }
    }

    async onModuleDestroy() {
        await this.pool.end();
    }
}
