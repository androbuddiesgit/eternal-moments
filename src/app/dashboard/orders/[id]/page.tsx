import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getAuthenticatedDashboardContext } from "@/lib/data/dashboard";
import { createClient } from "@/lib/supabase/server";
import {
  ADMIN_WHATSAPP_DISPLAY,
  buildAdminWhatsAppUrl,
} from "@/lib/plans";

export const dynamic = "force-dynamic";

interface OrderRow {
  id: string;
  package_id: string;
  package_name: string;
  plan_type: string;
  price_label: string;
  status: string;
  created_at: string;
  paid_at: string | null;
}

const STATUS_INFO: Record<
  string,
  { label: string; detail: string; classes: string }
> = {
  pending: {
    label: "Menunggu pembayaran",
    detail: "Pesanan dibuat — selesaikan pembayaran lalu konfirmasi ke admin.",
    classes: "bg-amber-100 text-amber-800",
  },
  paid: {
    label: "Lunas — paket sudah aktif",
    detail: "Pembayaran terkonfirmasi. Paket Anda sudah aktif.",
    classes: "bg-emerald-100 text-emerald-800",
  },
  cancelled: {
    label: "Dibatalkan",
    detail: "Pesanan ini dibatalkan dan tidak dapat dibayar lagi.",
    classes: "bg-rose-100 text-rose-800",
  },
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ctx = await getAuthenticatedDashboardContext();
  if (!ctx.user) redirect("/login");

  const supabase = await createClient();
  const { data } = await supabase
    .from("orders")
    .select("*")
    .eq("id", id)
    .eq("user_id", ctx.user.id)
    .maybeSingle();

  const order = data as OrderRow | null;
  if (!order) {
    notFound();
  }

  const shortId = order.id.slice(0, 8);
  const status = STATUS_INFO[order.status] ?? {
    label: order.status,
    detail: "",
    classes: "bg-stone-100 text-stone-800",
  };

  const waMessage = `Halo Admin Eternal Moments, saya ingin konfirmasi pembayaran pesanan #${shortId} — ${order.package_name} (${order.price_label}).`;
  const waUrl = buildAdminWhatsAppUrl(waMessage);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Link
          href="/dashboard/orders"
          className="text-sm font-medium text-stone-500 hover:text-stone-900"
        >
          ← Kembali ke Pesanan Saya
        </Link>
        <h1 className="mt-3 text-2xl font-bold text-stone-900">
          Pesanan #{shortId}
        </h1>
      </div>

      <div className="rounded-xl border border-stone-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-stone-500">Paket</p>
            <p className="text-lg font-semibold text-stone-900">
              {order.package_name}
            </p>
            <p className="mt-1 text-sm text-stone-500">
              {order.price_label} · Dibuat {formatDate(order.created_at)}
            </p>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${status.classes}`}
          >
            {status.label}
          </span>
        </div>
        {status.detail && (
          <p className="mt-3 text-sm text-stone-600">{status.detail}</p>
        )}
        {order.status === "paid" && order.paid_at && (
          <p className="mt-1 text-sm text-stone-600">
            Lunas pada {formatDate(order.paid_at)}.
          </p>
        )}
      </div>

      {order.status === "pending" && (
        <div className="space-y-4 rounded-xl border border-stone-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-stone-900">
            Cara Pembayaran
          </h2>
          <p className="text-sm text-stone-600">
            Pembayaran dilakukan secara manual melalui salah satu metode
            berikut:
          </p>
          <ul className="list-disc space-y-1 pl-5 text-sm text-stone-700">
            <li>Transfer Bank</li>
            <li>QRIS</li>
            <li>E-Wallet</li>
            <li>Lynk.id</li>
          </ul>
          <p className="text-sm text-stone-600">
            Detail tujuan pembayaran (nomor rekening / QRIS / e-wallet) akan
            diberikan admin melalui WhatsApp setelah Anda menghubungi admin.
          </p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Konfirmasi via WhatsApp ({ADMIN_WHATSAPP_DISPLAY})
          </a>
          <p className="text-sm text-stone-600">
            Setelah transfer, kirim bukti pembayaran ke admin via tombol
            WhatsApp di atas. Admin akan mengaktifkan paket Anda setelah
            pembayaran terkonfirmasi.
          </p>
        </div>
      )}
    </div>
  );
}
