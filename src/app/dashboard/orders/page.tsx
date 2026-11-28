import Link from "next/link";
import { redirect } from "next/navigation";
import { getAuthenticatedDashboardContext } from "@/lib/data/dashboard";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

interface OrderRow {
  id: string;
  package_id: string;
  package_name: string;
  price_label: string;
  status: string;
  created_at: string;
  paid_at: string | null;
}

const STATUS_LABELS: Record<string, { label: string; classes: string }> = {
  pending: {
    label: "Pending",
    classes: "bg-amber-100 text-amber-800",
  },
  paid: {
    label: "Lunas",
    classes: "bg-emerald-100 text-emerald-800",
  },
  cancelled: {
    label: "Dibatalkan",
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

export default async function OrdersPage() {
  const ctx = await getAuthenticatedDashboardContext();
  if (!ctx.user) redirect("/login");

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", ctx.user.id)
    .order("created_at", { ascending: false });

  const tableMissing =
    error?.code === "42P01" ||
    (typeof error?.message === "string" &&
      error.message.toLowerCase().includes("relation") &&
      error.message.toLowerCase().includes("does not exist"));

  const orders = (data as OrderRow[] | null) ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-900">Pesanan Saya</h1>
        <p className="mt-1 text-sm text-stone-500">
          Daftar pesanan paket Eternal Moments Anda.
        </p>
      </div>

      {tableMissing ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Sistem pesanan belum aktif — migrasi 0010 belum dijalankan di
          Supabase. Silakan hubungi admin.
        </div>
      ) : error ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          Gagal memuat daftar pesanan. Silakan coba lagi nanti.
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-xl border border-stone-200 bg-white p-8 text-center">
          <p className="text-stone-600">Belum ada pesanan.</p>
          <Link
            href="/#pricing"
            className="mt-4 inline-block rounded-full bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white"
          >
            Lihat Paket
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {orders.map((order) => {
            const status = STATUS_LABELS[order.status] ?? {
              label: order.status,
              classes: "bg-stone-100 text-stone-800",
            };
            return (
              <li
                key={order.id}
                className="rounded-xl border border-stone-200 bg-white p-4"
              >
                <Link
                  href={`/dashboard/orders/${order.id}`}
                  className="flex flex-wrap items-center justify-between gap-3"
                >
                  <span>
                    <span className="block font-semibold text-stone-900">
                      {order.package_name}
                    </span>
                    <span className="mt-0.5 block text-sm text-stone-500">
                      {order.price_label} · {formatDate(order.created_at)}
                    </span>
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${status.classes}`}
                  >
                    {status.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
