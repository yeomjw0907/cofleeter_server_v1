import path from 'node:path';
import {
  DeleteObjectCommand,
  GetObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { Injectable } from '@nestjs/common';
import { config } from '../config.js';
import type { TBucketDirectory } from '../constants.js';
import { ClientErrorWithAlert, ERROR_CODE } from '../error.js';
import type { StorageService } from './storage.service.js';

@Injectable()
export class S3Service implements StorageService {
  private readonly client: S3Client;
  private readonly bucket: string;
  private readonly cdnBaseUrl: string;
  constructor() {
    this.client = new S3Client({ region: config.STORAGE_REGION });
    this.bucket = config.BUCKET_NAME;
    this.cdnBaseUrl = config.CDN_BASE_URL;
  }

  private fromStorageUrl(url: string) {
    const tokens = RegExp(`${this.cdnBaseUrl}(.+)`, 'g').exec(url);
    if (tokens === null) {
      throw new ClientErrorWithAlert(`wrong image url: ${url}`, ERROR_CODE.SERVER_ERROR);
    }

    return { filePath: tokens[1] };
  }

  private getCdnUrl(filePath: string): string {
    return `${this.cdnBaseUrl}${filePath}`;
  }

  getDirectory(url: string): { bucketDirectory: TBucketDirectory; remain: string } {
    const { filePath } = this.fromStorageUrl(url);
    if (filePath === undefined) {
      throw new ClientErrorWithAlert(`cannot parse directory from ${url}`, ERROR_CODE.SERVER_ERROR);
    }
    const splited = filePath.split('/');
    return { bucketDirectory: splited[0] as TBucketDirectory, remain: splited.slice(1).join('/') };
  }

  async get(bucketDirectory: TBucketDirectory, fileName: string): Promise<Buffer | undefined> {
    try {
      const filePath = path.join(bucketDirectory, fileName);
      const command = new GetObjectCommand({ Bucket: this.bucket, Key: filePath });
      const res = await this.client.send(command);
      if (res.Body === undefined) {
        return undefined;
      }
      return Buffer.from(await res.Body.transformToByteArray());
    } catch {
      return undefined;
    }
  }

  async getList(bucketDirectory: TBucketDirectory, prefix: string): Promise<string[]> {
    const command = new ListObjectsV2Command({ Bucket: this.bucket, Prefix: `${bucketDirectory}/${prefix}` });
    const res = await this.client.send(command);
    if (res.Contents === undefined) {
      return [];
    }
    return res.Contents.flatMap((content) => (content.Key ? [decodeURIComponent(this.getCdnUrl(content.Key))] : []));
  }

  async upload(bucketDirectory: TBucketDirectory, filename: string, buffer: Buffer): Promise<string> {
    const filePath = path.join(bucketDirectory, filename);
    const command = new PutObjectCommand({ Bucket: this.bucket, Key: filePath, Body: buffer });
    await this.client.send(command);
    return this.getCdnUrl(filePath);
  }

  async delete(imageUrl: string): Promise<void> {
    if (imageUrl === '') {
      return;
    }
    const { filePath } = this.fromStorageUrl(imageUrl);
    if (filePath === undefined) {
      throw new ClientErrorWithAlert(`wrong image url: ${imageUrl}`, ERROR_CODE.SERVER_ERROR);
    }
    const command = new DeleteObjectCommand({ Bucket: this.bucket, Key: filePath });
    await this.client.send(command);
  }

  async deleteByPath(bucketDirectory: TBucketDirectory, filename: string): Promise<void> {
    const filePath = path.join(bucketDirectory, filename);
    const command = new DeleteObjectCommand({ Bucket: this.bucket, Key: filePath });
    await this.client.send(command);
  }
}
