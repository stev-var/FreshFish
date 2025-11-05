import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { infoLoggger, errorLoggger } from 'src/utility/logger';

export const dbModules = [
  TypeOrmModule.forRootAsync({
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: async (
      config: ConfigService,
    ): Promise<TypeOrmModuleOptions> => {
      const options: TypeOrmModuleOptions = {
        type: 'postgres',
        host: config.get<string>('database.HOST'),
        port: config.get<number>('database.PORT'),
        username: config.get<string>('database.USER'),
        password: config.get<string>('database.PASSWORD'),
        database: config.get<string>('database.NAME'),
        autoLoadEntities: true,
        synchronize: false,
        logging: true,
        extra: {
          connectionTimeoutMillis: 5000,
        },
        entities: [__dirname + '/../**/*.entity{.ts,.js}'],
        migrations: [__dirname + '/../migrations/*{.ts,.js}'],
      };

      try {
        infoLoggger('✅ Successfully connected to the PostgreSQL database');
      } catch (err) {
        errorLoggger('❌ PostgreSQL connection failed: ' + err.message);
      }

      return options;
    },
  }),
];
