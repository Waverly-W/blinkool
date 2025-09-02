import { join, resolve, relative as pathRelative } from 'path'
import { mkdir, writeFile } from 'fs/promises'
import type { StorageProvider } from './storage.provider'

export class LocalStorageProvider implements StorageProvider {
  constructor(private baseDir: string, private publicBaseUrl: string) {}

  async upload({ buffer, filename, contentType }: { buffer: Buffer; filename: string; contentType?: string }) {
    const now = new Date()
    const dir = join(this.baseDir, `${now.getFullYear()}`, `${now.getMonth() + 1}`, `${now.getDate()}`)
    await mkdir(dir, { recursive: true })
    const filePath = join(dir, filename)
    await writeFile(filePath, buffer)

    const baseAbs = resolve(this.baseDir)
    const fileAbs = resolve(filePath)
    let rel = '/' + pathRelative(baseAbs, fileAbs).replace(/\\/g, '/')

    const url = `${this.publicBaseUrl}/files${rel}`
    return { name: filename, path: rel, url, size: buffer.length, type: contentType }
  }

  getPublicUrl(pathOrKey: string) {
    const rel = pathOrKey.startsWith('/') ? pathOrKey : `/${pathOrKey}`
    return `${this.publicBaseUrl}/files${rel}`
  }
}

