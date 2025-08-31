import { api } from "./client";

export type UploadResponse = {
  url: string;
  filename: string;
  size: number;
  type: string;
};

export async function uploadFile(file: File): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append("file", file);

  const { data } = await api.post<UploadResponse>("/v1/file/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data;
}

export async function uploadFiles(files: File[]): Promise<string[]> {
  const uploadPromises = files.map(uploadFile);
  const results = await Promise.all(uploadPromises);
  return results.map(result => result.url);
}
