import { Inject, Injectable } from '@nestjs/common';
import { Cache } from 'cache-manager';
import { CACHE_MANAGER } from '@nestjs/cache-manager';

@Injectable()
export class RedisCacheService {
  constructor(@Inject(CACHE_MANAGER) private readonly cacheManager: Cache) {}

  public async set<T>(key: string, value: T, ttl?: number): Promise<void> {
    const valueForSave = JSON.stringify(value);
    if (!ttl) {
      await this.cacheManager.set(key, valueForSave);

    } else {
      await this.cacheManager.set(key, valueForSave, ttl);
    }
  }

  public async get<T>(key: string): Promise<T> {
    const data: string = await this.cacheManager.get(key);

    if (data) {
      try {
        return JSON.parse(data);
      } catch (error) {
        return null;
      }
    }
    return null;
  }

  public async del(key: string): Promise<void> {
    await this.cacheManager.del(key);
  }

  public async reset(): Promise<void> {
    await this.cacheManager.reset();
  }
}
