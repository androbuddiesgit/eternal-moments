"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface OrderButtonProps {
  packageId: "paket-mempelai" | "paket-vip" | "paket-partner";
  isLoggedIn: boolean;
  label: string;
  className?: string;
}

export function OrderButton({
  packageId,
  isLoggedIn,
  label,
  className,
}: OrderButtonProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isLoggedIn) {
    return (
      <Link href="/register" className={className}>
        {label}
      </Link>
    );
  }

  async function handleClick() {
    if (isLoading) return;
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packageId }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.order?.id) {
        throw new Error(
          data?.error || "Gagal membuat pesanan. Silakan coba lagi."
        );
      }
      router.push(`/dashboard/orders/${data.order.id}`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal membuat pesanan."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <span className="inline-flex flex-col items-start gap-2">
      <button
        type="button"
        onClick={handleClick}
        disabled={isLoading}
        className={className}
      >
        {isLoading ? "Membuat pesanan…" : label}
      </button>
      {error && (
        <span role="alert" className="text-sm text-red-600">
          {error}
        </span>
      )}
    </span>
  );
}
