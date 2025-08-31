import { api } from "./client";

export type Note = {
  id: number
  content: string | null
  type?: number
  createdAt?: string
  updatedAt?: string
}

export type NoteListRequest = {
  page?: number
  size?: number
  orderBy?: "asc" | "desc"
  type?: -1 | 0 | 1 | 2
  isArchived?: boolean | null
  isShare?: boolean | null
  isRecycle?: boolean
  searchText?: string
  withoutTag?: boolean
  withFile?: boolean
  withLink?: boolean
  isUseAiQuery?: boolean
  startDate?: string | null
  endDate?: string | null
  hasTodo?: boolean
}

export async function fetchNotes(params: NoteListRequest = {}) {
  const { data } = await api.post<Note[]>("/v1/note/list", {
    page: 1,
    size: 20,
    orderBy: "desc",
    type: -1,
    isArchived: false,
    isShare: null,
    isRecycle: false,
    searchText: "",
    withoutTag: false,
    withFile: false,
    withLink: false,
    isUseAiQuery: false,
    startDate: null,
    endDate: null,
    hasTodo: false,
    ...params,
  });
  return data;
}

export type UpsertNoteRequest = {
  id?: number;
  content?: string | null;
  type?: 0 | 1 | 2;
};

export async function upsertNote(body: UpsertNoteRequest) {
  const { data } = await api.post("/v1/note/upsert", body);
  return data as unknown as Note | null;
}

export async function trashNote(id: number) {
  const { data } = await api.post("/v1/note/batch-trash", { ids: [id] });
  return data as unknown as { success?: boolean } | null;
}

export async function getNoteDetail(id: number) {
  const { data } = await api.post("/v1/note/detail", { id: id });
  return data as unknown as Note | null;
}

