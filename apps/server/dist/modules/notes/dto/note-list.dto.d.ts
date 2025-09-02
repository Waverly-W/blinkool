export declare class NoteListDto {
    page?: number;
    size?: number;
    orderBy?: 'asc' | 'desc';
    type?: -1 | 0 | 1 | 2;
    isArchived?: boolean;
    isRecycle?: boolean;
    isShare?: boolean;
    searchText?: string;
    startDate?: string | null;
    endDate?: string | null;
    withoutTag?: boolean;
    withFile?: boolean;
    withLink?: boolean;
    isUseAiQuery?: boolean;
    hasTodo?: boolean;
}
