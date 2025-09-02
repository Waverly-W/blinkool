import type { StorageProvider } from './storage.provider';
export declare class LocalStorageProvider implements StorageProvider {
    private baseDir;
    private publicBaseUrl;
    constructor(baseDir: string, publicBaseUrl: string);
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
    getPublicUrl(pathOrKey: string): string;
}
