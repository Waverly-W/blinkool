import { PrismaService } from '../../prisma/prisma.service';
export declare class NotesService {
    private prisma;
    constructor(prisma: PrismaService);
    list(userId: number, dto: any): Promise<{
        id: number;
        accountId: number;
        type: number;
        content: string | null;
        isArchived: boolean;
        isRecycle: boolean;
        isShare: boolean;
        isTop: boolean;
        metadata: import("@prisma/client/runtime/library").JsonValue | null;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    detail(userId: number, id: number): Promise<{
        id: number;
        accountId: number;
        type: number;
        content: string | null;
        isArchived: boolean;
        isRecycle: boolean;
        isShare: boolean;
        isTop: boolean;
        metadata: import("@prisma/client/runtime/library").JsonValue | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    upsert(userId: number, body: {
        id?: number;
        content?: string | null;
        type?: 0 | 1 | 2;
    }): Promise<{
        id: number;
        accountId: number;
        type: number;
        content: string | null;
        isArchived: boolean;
        isRecycle: boolean;
        isShare: boolean;
        isTop: boolean;
        metadata: import("@prisma/client/runtime/library").JsonValue | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    batchTrash(userId: number, ids: number[]): Promise<{
        success: boolean;
    }>;
    history(userId: number, body: {
        noteId: number;
        page?: number;
        size?: number;
    }): Promise<{
        accountId: number | null;
        createdAt: Date;
        noteId: number;
        version: number;
    }[]>;
    version(userId: number, body: {
        noteId: number;
        version: number;
    }): Promise<{
        id: number;
        accountId: number | null;
        content: string;
        createdAt: Date;
        noteId: number;
        version: number;
    } | null>;
    rollback(userId: number, body: {
        noteId: number;
        version: number;
    }): Promise<{
        id: number;
        accountId: number;
        type: number;
        content: string | null;
        isArchived: boolean;
        isRecycle: boolean;
        isShare: boolean;
        isTop: boolean;
        metadata: import("@prisma/client/runtime/library").JsonValue | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
}
