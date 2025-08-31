export interface Tag {
  id: number;
  name: string;
  icon: string;
  parent: number;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface NoteTag {
  id: number;
  noteId: number;
  tagId: number;
  tag: Tag;
}

export interface Note {
  id: number;
  content: string;
  type: 0 | 1 | 2; // 0: 闪念, 1: 笔记, 2: 待办
  createdAt: string;
  updatedAt: string;
  isFavorite?: boolean;
  isArchived?: boolean;
  isRecycle?: boolean;
  tags?: NoteTag[];
}
