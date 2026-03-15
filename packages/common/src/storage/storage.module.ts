import { Module } from '@nestjs/common';
import { config } from '../config.js';
import { LocalStorageService } from './local.js';
import { S3Service } from './s3.js';
import { StorageService } from './storage.service.js';

@Module({
  providers: [{ provide: StorageService, useClass: config.STORAGE_TYPE === 'LOCAL' ? LocalStorageService : S3Service }],
  exports: [StorageService],
})
export class StorageModule {}
