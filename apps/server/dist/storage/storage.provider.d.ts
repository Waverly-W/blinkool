export interface StorageProvider {
    upload(input: {
        buffer: Buffer;
        filename: string;
        contentType?: string;
    }): Promise<{
        name: string;
        path: string;
        url: string;
        size: number;
        type?: string;
    }>;
    delete?(pathOrKey: string): Promise<void>;
    getPublicUrl(pathOrKey: string): string;
}
