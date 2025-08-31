"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Upload, X, File, Image } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileUploadProps {
  onUpload?: (files: File[]) => Promise<string[]>;
  accept?: Record<string, string[]>;
  maxFiles?: number;
  maxSize?: number;
  className?: string;
  disabled?: boolean;
}

interface UploadingFile {
  file: File;
  progress: number;
  status: "uploading" | "success" | "error";
  url?: string;
  error?: string;
}

export function FileUpload({
  onUpload,
  accept = {
    "image/*": [".png", ".jpg", ".jpeg", ".gif", ".webp"],
    "text/*": [".txt", ".md"],
  },
  maxFiles = 5,
  maxSize = 10 * 1024 * 1024, // 10MB
  className,
  disabled = false,
}: FileUploadProps) {
  const [uploadingFiles, setUploadingFiles] = useState<UploadingFile[]>([]);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (!onUpload || disabled) return;

      const newUploadingFiles: UploadingFile[] = acceptedFiles.map((file) => ({
        file,
        progress: 0,
        status: "uploading",
      }));

      setUploadingFiles((prev) => [...prev, ...newUploadingFiles]);

      try {
        // 模拟上传进度
        for (let i = 0; i <= 100; i += 10) {
          await new Promise((resolve) => setTimeout(resolve, 100));
          setUploadingFiles((prev) =>
            prev.map((item) =>
              newUploadingFiles.includes(item)
                ? { ...item, progress: i }
                : item
            )
          );
        }

        const urls = await onUpload(acceptedFiles);

        setUploadingFiles((prev) =>
          prev.map((item) =>
            newUploadingFiles.includes(item)
              ? {
                  ...item,
                  status: "success",
                  progress: 100,
                  url: urls[newUploadingFiles.indexOf(item)],
                }
              : item
          )
        );
      } catch (error) {
        setUploadingFiles((prev) =>
          prev.map((item) =>
            newUploadingFiles.includes(item)
              ? {
                  ...item,
                  status: "error",
                  error: error instanceof Error ? error.message : "上传失败",
                }
              : item
          )
        );
      }
    },
    [onUpload, disabled]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    maxFiles,
    maxSize,
    disabled,
  });

  const removeFile = (fileIndex: number) => {
    setUploadingFiles((prev) => prev.filter((_, i) => i !== fileIndex));
  };

  const getFileIcon = (file: File) => {
    if (file.type.startsWith("image/")) {
      return <Image className="h-4 w-4" aria-label="图片文件" />;
    }
    return <File className="h-4 w-4" />;
  };

  return (
    <div className={cn("space-y-4", className)}>
      <div
        {...getRootProps()}
        className={cn(
          "border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors",
          isDragActive
            ? "border-primary bg-primary/5"
            : "border-border hover:border-primary/50",
          disabled && "opacity-50 cursor-not-allowed"
        )}
      >
        <input {...getInputProps()} />
        <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
        {isDragActive ? (
          <p className="text-sm text-muted-foreground">释放文件以上传...</p>
        ) : (
          <div className="space-y-1">
            <p className="text-sm font-medium">点击或拖拽文件到此处上传</p>
            <p className="text-xs text-muted-foreground">
              支持图片和文本文件，最大 {Math.round(maxSize / 1024 / 1024)}MB
            </p>
          </div>
        )}
      </div>

      {uploadingFiles.length > 0 && (
        <div className="space-y-2">
          {uploadingFiles.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-3 border border-border rounded-lg"
            >
              {getFileIcon(item.file)}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium truncate">
                    {item.file.name}
                  </p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFile(index)}
                    className="h-6 w-6 p-0"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
                {item.status === "uploading" && (
                  <Progress value={item.progress} className="h-1" />
                )}
                {item.status === "success" && (
                  <p className="text-xs text-green-600">上传成功</p>
                )}
                {item.status === "error" && (
                  <p className="text-xs text-red-600">{item.error}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
