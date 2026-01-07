import { Injectable } from '@nestjs/common';
import * as dotenv from 'dotenv';

dotenv.config();

@Injectable()
export class ConfigService {
  get(key: string): string {
    return process.env[key];
  }

  getOrThrow(key: string): string {
    const value = process.env[key];
    if (!value) {
      throw new Error(`Missing environment variable: ${key}`);
    }
    return value;
  }

  getPort(): number {
    return parseInt(this.get('API_PORT') || '3001', 10);
  }

  getJwtSecret(): string {
    return this.getOrThrow('JWT_SECRET');
  }

  getJwtExpire(): string {
    return this.get('JWT_EXPIRE') || '7d';
  }

  getRefreshTokenSecret(): string {
    return this.getOrThrow('REFRESH_TOKEN_SECRET');
  }

  getRefreshTokenExpire(): string {
    return this.get('REFRESH_TOKEN_EXPIRE') || '30d';
  }

  isDevelopment(): boolean {
    return this.get('NODE_ENV') === 'development';
  }

  isProduction(): boolean {
    return this.get('NODE_ENV') === 'production';
  }
}
