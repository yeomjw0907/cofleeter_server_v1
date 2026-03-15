import fs from 'node:fs';
import path from 'node:path';
import { Injectable } from '@nestjs/common';
import { config } from '../config.js';
import type { TBucketDirectory } from '../constants.js';
import { ClientErrorWithAlert, ERROR_CODE } from '../error.js';
import type { StorageService } from './storage.service.js';

@Injectable()
export class LocalStorageService implements StorageService {
  private readonly localBucketPath: string = '../../';
  private readonly baseUrl: string = 'http://127.0.0.1:3000/';
  private readonly bucketName: string = config.BUCKET_NAME;

  private fromStorageUrl(url: string) {
    const tokens = RegExp(`${this.baseUrl}(.+?)/(.+)`, 'g').exec(url);
    if (tokens === null) {
      throw new ClientErrorWithAlert(`wrong image url: ${url}`, ERROR_CODE.SERVER_ERROR);
    }

    return {
      bucketName: tokens[1],
      filePath: tokens[2],
    };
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
    const destFolder = path.join(this.bucketName, bucketDirectory);
    const filePath = path.join(destFolder, fileName);
    if (!fs.existsSync(path.join(this.localBucketPath, filePath))) {
      return undefined;
    }
    return fs.readFileSync(path.join(this.localBucketPath, filePath));
  }

  async getList(bucketDirectory: string, prefix: string): Promise<string[]> {
    const filePath = path.join(this.bucketName, bucketDirectory);
    if (!fs.existsSync(path.join(this.localBucketPath, filePath))) {
      return [];
    }
    const files = fs.readdirSync(path.join(this.localBucketPath, filePath));
    return files.filter((file) => file.startsWith(prefix)).map((file) => `${this.baseUrl}${path.join(filePath, file)}`);
  }

  async upload(bucketDirectory: string, filename: string, buffer: Buffer): Promise<string> {
    const destFolder = path.join(this.bucketName, bucketDirectory);
    const filePath = path.join(destFolder, filename);
    if (!fs.existsSync(path.join(this.localBucketPath, destFolder))) {
      fs.mkdirSync(path.join(this.localBucketPath, destFolder), { recursive: true });
    }
    fs.writeFileSync(path.join(this.localBucketPath, filePath), buffer);
    return `${this.baseUrl}${filePath}`;
  }

  async delete(imageUrl: string): Promise<void> {
    const { bucketName, filePath } = this.fromStorageUrl(imageUrl);
    if (bucketName !== this.bucketName || filePath === undefined) {
      throw new ClientErrorWithAlert(`wrong image url: ${imageUrl}`, ERROR_CODE.SERVER_ERROR);
    }
    fs.unlinkSync(path.join(this.localBucketPath, bucketName, filePath));
  }

  async deleteByPath(bucketDirectory: TBucketDirectory, filename: string): Promise<void> {
    const filePath = path.join(this.localBucketPath, this.bucketName, bucketDirectory, filename);
    if (!fs.existsSync(filePath)) {
      throw new ClientErrorWithAlert(`cannot find file: ${filePath}`, ERROR_CODE.SERVER_ERROR);
    }
    fs.unlinkSync(filePath);
  }
}
