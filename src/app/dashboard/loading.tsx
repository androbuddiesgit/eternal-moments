/**
 * Skeleton instan saat pindah menu dashboard — tanpa ini, navigasi menunggu
 * seluruh fetch server (auth + Supabase) selesai tanpa umpan balik visual
 * apa pun, sehingga terasa "macet". Dengan loading boundary ini, Next juga
 * bisa prefetch shell-nya saat link terlihat di viewport.
 */
export default function DashboardLoading() {
  return (
    <div className="space-y-6">
      <div className="animate-pulse">
        <div className="h-8 w-64 rounded bg-champagne/60" />
        <div className="mt-3 h-4 w-96 max-w-full rounded bg-champagne/40" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="editorial-card animate-pulse p-5">
            <div className="h-5 w-24 rounded bg-champagne/50" />
            <div className="mt-3 h-8 w-16 rounded bg-champagne/40" />
          </div>
        ))}
      </div>
      <div className="editorial-card animate-pulse p-6">
        <div className="h-48 rounded bg-champagne/30" />
      </div>
    </div>
  );
}
