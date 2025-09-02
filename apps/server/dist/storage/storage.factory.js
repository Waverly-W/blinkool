"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createStorage = createStorage;
const local_provider_1 = require("./local.provider");
const s3_provider_1 = require("./s3.provider");
function createStorage() {
    const driver = process.env.STORAGE_DRIVER || 'local';
    if (driver === 's3') {
        const bucket = process.env.S3_BUCKET;
        const endpoint = process.env.S3_ENDPOINT;
        const region = process.env.S3_REGION || 'us-east-1';
        const accessKeyId = process.env.S3_ACCESS_KEY;
        const secretAccessKey = process.env.S3_SECRET_KEY;
        const forcePathStyle = process.env.S3_FORCE_PATH_STYLE === 'true';
        const publicBaseUrl = process.env.S3_PUBLIC_BASE_URL || '';
        return new s3_provider_1.S3StorageProvider(bucket, publicBaseUrl, {
            endpoint,
            region,
            accessKeyId,
            secretAccessKey,
            forcePathStyle,
        });
    }
    // 默认本地
    const baseDir = process.env.UPLOAD_DIR || './uploads';
    const publicBaseUrl = process.env.PUBLIC_BASE_URL || 'http://localhost:8080';
    return new local_provider_1.LocalStorageProvider(baseDir, publicBaseUrl);
}
//# sourceMappingURL=storage.factory.js.map