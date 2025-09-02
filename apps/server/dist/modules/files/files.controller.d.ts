export declare class FilesController {
    upload(file: Express.Multer.File): Promise<{
        filename: string;
        url: string;
        size: number;
        type: string | undefined;
        name: string;
        path: string;
    }>;
}
