"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.S3StorageProvider = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
class S3StorageProvider {
    bucket;
    publicBaseUrl;
    s3;
    constructor(bucket, publicBaseUrl, // 若提供则优先返回该域名直链
    config) {
        this.bucket = bucket;
        this.publicBaseUrl = publicBaseUrl;
        this.s3 = new client_s3_1.S3Client({
            region: config.region,
            endpoint: config.endpoint,
            forcePathStyle: config.forcePathStyle,
            credentials: { accessKeyId: config.accessKeyId, secretAccessKey: config.secretAccessKey },
        });
    }
    async upload({ buffer, filename, contentType }) {
        const key = `${Date.now()}-${Math.random().toString(36).slice(2)}-${filename}`;
        await this.s3.send(new client_s3_1.PutObjectCommand({ Bucket: this.bucket, Key: key, Body: buffer, ContentType: contentType }));
        const url = this.publicBaseUrl ? `${this.publicBaseUrl}/${key}` : `/${key}`;
        return { name: filename, path: key, url, size: buffer.length, type: contentType };
    }
    getPublicUrl(key) {
        return this.publicBaseUrl ? `${this.publicBaseUrl}/${key}` : `/${key}`;
    }
}
exports.S3StorageProvider = S3StorageProvider;
//# sourceMappingURL=s3.provider.js.map