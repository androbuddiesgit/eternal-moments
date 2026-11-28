"use client";

import React, { useRef, useState } from "react";
import { Loader2, Trash2, Upload } from "lucide-react";

// Auto-kompres gambar di browser sebelum upload (tanpa dependensi baru).
const MAX_IMAGE_DIMENSION = 1600; // sisi terpanjang, px
const COMPRESS_QUALITY = 0.8;
const COMPRESS_MIN_BYTES = 300 * 1024; // file di bawah ini tidak dikompres

function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

function loadImageElement(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Gagal membaca gambar."));
    };
    img.src = url;
  });
}

/**
 * Kompres gambar: resize sisi terpanjang ke MAX_IMAGE_DIMENSION lalu
 * encode ulang ke WebP (fallback JPEG). Mengembalikan file asli bila:
 * bukan gambar, sudah kecil, gagal dibaca, atau hasil kompres malah
 * lebih besar dari aslinya. Foto HP 4000x3000 ~6 MB umumnya jadi 300-600 KB.
 */
async function compressImageFile(
  file: File
): Promise<{ file: File; savedBytes: number }> {
  if (!file.type.startsWith("image/")) return { file, savedBytes: 0 };
  if (file.size <= COMPRESS_MIN_BYTES) return { file, savedBytes: 0 };
  try {
    const img = await loadImageElement(file);
    const scale = Math.min(
      1,
      MAX_IMAGE_DIMENSION / Math.max(img.naturalWidth, img.naturalHeight)
    );
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return { file, savedBytes: 0 };
    ctx.drawImage(img, 0, 0, width, height);

    let out = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/webp", COMPRESS_QUALITY)
    );
    let ext = "webp";
    if (!out) {
      out = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/jpeg", COMPRESS_QUALITY)
      );
      ext = "jpg";
    }
    if (!out || out.size >= file.size) return { file, savedBytes: 0 };
    const stem = file.name.replace(/\.[^.]+$/, "") || "image";
    return {
      file: new File([out], `${stem}.${ext}`, { type: out.type }),
      savedBytes: file.size - out.size,
    };
  } catch {
    return { file, savedBytes: 0 };
  }
}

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
  const [notice, setNotice] = useState<string | null>(null);

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setNotice(null);
    setUploading(true);
    try {
      // Foto HP/kamera dikompres dulu di browser sebelum dikirim.
      const { file: uploadFile, savedBytes } = await compressImageFile(file);
      if (savedBytes > 0) {
        setNotice(
          `Dikompres ${formatBytes(file.size)} → ${formatBytes(uploadFile.size)}`
        );
      }

      const formData = new FormData();
      formData.append("file", uploadFile);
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
      {notice && <p className="text-xs text-emerald-700">{notice}</p>}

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
