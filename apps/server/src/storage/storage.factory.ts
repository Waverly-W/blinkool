import { LocalStorageProvider } from './local.provider'
import type { StorageProvider } from './storage.provider'
import { S3StorageProvider } from './s3.provider'

export function createStorage(): StorageProvider {
  const driver = process.env.STORAGE_DRIVER || 'local'
  if (driver === 's3') {
    const bucket = process.env.S3_BUCKET!
    const endpoint = process.env.S3_ENDPOINT
    const region = process.env.S3_REGION || 'us-east-1'
    const accessKeyId = process.env.S3_ACCESS_KEY!
    const secretAccessKey = process.env.S3_SECRET_KEY!
    const forcePathStyle = process.env.S3_FORCE_PATH_STYLE === 'true'
    const publicBaseUrl = process.env.S3_PUBLIC_BASE_URL || ''
    return new S3StorageProvider(
      bucket,
      publicBaseUrl,
      {
        endpoint,
        region,
        accessKeyId,
        secretAccessKey,
        forcePathStyle,
      }
    )
  }
  // 默认本地
  const baseDir = process.env.UPLOAD_DIR || './uploads'
  const publicBaseUrl = process.env.PUBLIC_BASE_URL || 'http://localhost:8080'
  return new LocalStorageProvider(baseDir, publicBaseUrl)
}

