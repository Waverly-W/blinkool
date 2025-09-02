import { NotesService } from './notes.service';
import { NoteListDto } from './dto/note-list.dto';
import { NoteDetailDto } from './dto/note-detail.dto';
import { NoteUpsertDto } from './dto/note-upsert.dto';
export declare class NotesController {
    private service;
    constructor(service: NotesService);
    list(body: NoteListDto, req: any): Promise<{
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
    detail(body: NoteDetailDto, req: any): Promise<{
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
    upsert(body: NoteUpsertDto, req: any): Promise<{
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
    batchTrash(body: {
        ids: number[];
    }, req: any): Promise<{
        success: boolean;
    }>;
    history(query: {
        noteId: number;
        page?: number;
        size?: number;
    }, req: any): Promise<{
        accountId: number | null;
        createdAt: Date;
        noteId: number;
        version: number;
    }[]>;
    version(query: {
        noteId: number;
        version: number;
    }, req: any): Promise<{
        id: number;
        accountId: number | null;
        content: string;
        createdAt: Date;
        noteId: number;
        version: number;
    } | null>;
    rollback(body: {
        noteId: number;
        version: number;
    }, req: any): Promise<{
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
