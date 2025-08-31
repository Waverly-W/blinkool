export const qk = {
  notes: {
    list: (params: unknown) => ["notes", "list", params] as const,
    detail: (id: number | string) => ["notes", "detail", id] as const,
  },
};

