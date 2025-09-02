import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3'
import type { StorageProvider } from './storage.provider'

export class S3StorageProvider implements StorageProvider {
  private s3: S3Client
  constructor(
    private bucket: string,
    private publicBaseUrl: string, // 若提供则优先返回该域名直链
    config: { endpoint?: string; region?: string; accessKeyId: string; secretAccessKey: string; forcePathStyle?: boolean }
  ) {
    this.s3 = new S3Client({
      region: config.region,
      endpoint: config.endpoint,
      forcePathStyle: config.forcePathStyle,
      credentials: { accessKeyId: config.accessKeyId, secretAccessKey: config.secretAccessKey },
    })
  }

  async upload({ buffer, filename, contentType }: { buffer: Buffer; filename: string; contentType?: string }) {
    const key = `${Date.now()}-${Math.random().toString(36).slice(2)}-${filename}`
    await this.s3.send(new PutObjectCommand({ Bucket: this.bucket, Key: key, Body: buffer, ContentType: contentType }))
    const url = this.publicBaseUrl ? `${this.publicBaseUrl}/${key}` : `/${key}`
    return { name: filename, path: key, url, size: buffer.length, type: contentType }
  }

  getPublicUrl(key: string) {
    return this.publicBaseUrl ? `${this.publicBaseUrl}/${key}` : `/${key}`
  }
}

