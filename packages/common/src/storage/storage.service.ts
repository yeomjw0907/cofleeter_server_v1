import type { TBucketDirectory } from '../constants.js';

export abstract class StorageService {
  abstract getDirectory(url: string): { bucketDirectory: TBucketDirectory; remain: string };
  abstract get(bucketDirectory: TBucketDirectory, fileName: string): Promise<Buffer | undefined>;
  abstract getList(bucketDirectory: TBucketDirectory, prefix: string): Promise<string[]>;
  abstract upload(bucketDirectory: TBucketDirectory, filename: string, buffer: Buffer): Promise<string>;
  abstract delete(imageUrl: string): Promise<void>;
  abstract deleteByPath(bucketDirectory: TBucketDirectory, filename: string): Promise<void>;
}
