"use client";

import React, { useRef, useState } from "react";
import { Loader2, Trash2, Upload } from "lucide-react";

export function ImageUploadField({
  label,
  value,
  onChange,
  folder = "images",
  accept = "image/jpeg,image/png,image/webp,image/avif",
  isAudio = false,
  placeholder = "https://... atau unggah file",
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: string;
  accept?: string;
  isAudio?: boolean;
  placeholder?: string;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/dashboard/upload", {
        method: "POST",
        body: formData,
      });

      const payload = await res.json();
      if (!res.ok) {
        setError(payload.error || "Gagal mengunggah file.");
        return;
      }

      onChange(payload.url);
    } catch {
      setError("Koneksi gagal saat mengunggah file.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-2">
      <label className="label-luxury">{label}</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="input-luxury flex-1"
        />
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleFileSelect}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-soft-gold/60 bg-champagne/30 px-4 py-2.5 text-xs font-medium text-dark-brown transition hover:bg-champagne/60 disabled:opacity-50"
        >
          {uploading ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Mengunggah...
            </>
          ) : (
            <>
              <Upload className="h-3.5 w-3.5" />
              Upload
            </>
          )}
        </button>
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="inline-flex shrink-0 items-center justify-center rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-red-600 transition hover:bg-red-100"
            title="Hapus"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {error && <p className="text-xs text-red-600">{error}</p>}

      {!isAudio && value && (
        <div className="mt-2 h-28 w-44 overflow-hidden rounded-xl border border-champagne bg-ivory">
          <img
            src={value}
            alt={label}
            className="h-full w-full object-cover"
          />
        </div>
      )}
    </div>
  );
}
