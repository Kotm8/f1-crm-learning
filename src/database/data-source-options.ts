import { PostgresConnectionOptions } from "typeorm/driver/postgres/PostgresConnectionOptions.js"
import * as dotenv from 'dotenv';
dotenv.config();

export const DATA_SOURCE_OPTIONS: PostgresConnectionOptions = {
    type: 'postgres',
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT!, 10),
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,

    entities: [__dirname + '/../**/*.entity.{ts,js}'],
    migrations: [__dirname + '/migrations/*.{ts,js}'],

    synchronize: false,
}