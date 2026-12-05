import { config } from 'dotenv';
import { DataSource, DataSourceOptions } from 'typeorm';

config();

export const dataSourceConfig: DataSourceOptions = {
  type: 'mysql',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [ 'dist/**/*.entity.{js,ts}', ],
  migrations: [ 'dist/**/migrations/*.{js,ts}', ],
};

export default new DataSource(dataSourceConfig);

// {
//   type: 'mysql',
//   host: process.env.DB_HOST,
//   port: Number(process.env.DB_PORT),
//   username: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME,
//   entities: [ './dist/**/*.entity.{js,ts}', ],
//   migrations: [ 'src/migrations/*{.js,.ts}', ],
//   cli: {
//     migrationsDir: 'src/migrations',
//   },
// } as TypeOrmModuleOptions;
