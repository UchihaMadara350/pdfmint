"use client";

import { useRef, useState } from "react";

interface FileDropzoneProps {
  /** e.g. "application/pdf" or "image/jpeg,image/png" */
  accept: string;
  multiple?: boolean;
  onFiles: (files: File[]) => void;
  hint: string;
}

/** Drag-and-drop file picker shared by all PDF tools. */
export default function FileDropzone({ accept, multiple, onFiles, hint }: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const files = [...e.dataTransfer.files].filter((f) => f.size > 0);
    if (files.length > 0) onFiles(multiple ? files : files.slice(0, 1));
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Choose files"
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
      }}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${
        dragging
          ? "border-emerald-500 bg-emerald-50"
          : "border-slate-300 bg-slate-50 hover:border-emerald-400 hover:bg-emerald-50/50"
      }`}
    >
      <span className="text-4xl" aria-hidden="true">
        📁
      </span>
      <p className="mt-3 font-semibold text-slate-800">
        Drag &amp; drop files here, or click to browse
      </p>
      <p className="mt-1 text-sm text-slate-500">{hint}</p>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={(e) => {
          const files = [...(e.target.files ?? [])];
          if (files.length > 0) onFiles(files);
          e.target.value = "";
        }}
      />
    </div>
  );
}
