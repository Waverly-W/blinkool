import type { StorageProvider } from './storage.provider';
export declare class S3StorageProvider implements StorageProvider {
    private bucket;
    private publicBaseUrl;
    private s3;
    constructor(bucket: string, publicBaseUrl: string, // 若提供则优先返回该域名直链
    config: {
        endpoint?: string;
        region?: string;
        accessKeyId: string;
        secretAccessKey: string;
        forcePathStyle?: boolean;
    });
    upload({ buffer, filename, contentType }: {
        buffer: Buffer;
        filename: string;
        contentType?: string;
    }): Promise<{
        name: string;
        path: string;
        url: string;
        size: number;
        type: string | undefined;
    }>;
    getPublicUrl(key: string): string;
}
