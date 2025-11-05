import { CacheModuleAsyncOptions } from '@nestjs/cache-manager';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { redisStore } from 'cache-manager-redis-store';
import { errorLoggger, infoLoggger } from 'src/utility/logger';
export const RedisOptions: CacheModuleAsyncOptions = {
  isGlobal: true,
  imports: [ConfigModule],
  useFactory: async (configService: ConfigService) => {
    const store = await redisStore({
      socket: {
        host: configService.get<string>('redis.REDIS_HOST') || 'localhost',
        port: parseInt(
          configService.get<string>('redis.REDIS_PORT') ?? '6379',
          10,
        ),
      },
      password: configService.get<string>('redis.REDIS_PASSWORD') ?? '',
    });

    try {
      infoLoggger('✅ Successfully connected to the Redis database');
    } catch (err) {
      errorLoggger('❌ Redis connection failed: ' + err.message);
    }
    return {
      store: () => store,
    };
  },
  inject: [ConfigService],
};
