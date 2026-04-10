import { useState, useEffect } from "react";
import { bookAPI, userAPI, orderAPI, categoryAPI } from "../../utils/api";
import { Spinner } from "../../components/UI";

function StatCard({ label, value, color = "gold", icon }) {
  const styles = {
    gold:   { bg: "bg-[#0f0e0c]",      text: "text-[#c9a84c]",  sub: "text-[#8a8070]",  accent: "bg-[#c9a84c]" },
    blue:   { bg: "bg-[#faf8f4]",      text: "text-sky-600",    sub: "text-[#8a8070]",  accent: "bg-sky-500" },
    green:  { bg: "bg-[#faf8f4]",      text: "text-emerald-600",sub: "text-[#8a8070]",  accent: "bg-emerald-500" },
    purple: { bg: "bg-[#faf8f4]",      text: "text-violet-600", sub: "text-[#8a8070]",  accent: "bg-violet-500" },
  };
  const s = styles[color] ?? styles.gold;

  return (
    <div className={`${s.bg} rounded-2xl p-6 border border-[rgba(201,168,76,0.12)] shadow-sm relative overflow-hidden`}>
      <div className={`absolute top-0 right-0 w-24 h-24 rounded-full ${s.accent} opacity-[0.07] -translate-y-8 translate-x-8`} />
      <p className={`text-xs font-semibold uppercase tracking-widest mb-3 ${s.sub}`}>{label}</p>
      <p className={`font-display text-4xl font-semibold ${s.text}`}>{value ?? "—"}</p>
    </div>
  );
}

const statusStyle = {
  pending:    "bg-[#f5ead4] text-[#8a6020] border border-[rgba(201,168,76,0.3)]",
  processing: "bg-sky-50 text-sky-700 border border-sky-200",
  completed:  "bg-emerald-50 text-emerald-700 border border-emerald-200",
  cancelled:  "bg-red-50 text-red-700 border border-red-200",
};

export default function DashboardPage() {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    Promise.all([
      bookAPI.getAll(), userAPI.getAll(), orderAPI.getAll(), categoryAPI.getAll(),
    ]).then(([books, users, orders, cats]) => {
      const bookData  = books.data.data  ?? books.data  ?? [];
      const userData  = users.data.data  ?? users.data  ?? [];
      const orderData = orders.data.data ?? orders.data ?? [];
      const catData   = cats.data.data   ?? cats.data   ?? [];
      setStats({ books: bookData.length, users: userData.length, orders: orderData.length, categories: catData.length });
      setRecentOrders(orderData.slice(0, 5));
    }).catch(console.log).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-8"><Spinner /></div>;

  return (
    <div className="p-8 max-w-5xl">
      {/* Header */}
      <div className="mb-8">
        <p className="text-[#c9a84c] text-xs uppercase tracking-widest font-medium mb-2">Overview</p>
        <h1 className="font-display text-4xl font-semibold text-[#0f0e0c]">Dashboard</h1>
        <p className="text-[#8a8070] text-sm mt-1">Selamat datang kembali 👋</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard label="Total Buku"  value={stats.books}      color="gold"   />
        <StatCard label="Users"       value={stats.users}      color="blue"   />
        <StatCard label="Pesanan"     value={stats.orders}     color="green"  />
        <StatCard label="Kategori"    value={stats.categories} color="purple" />
      </div>

      {/* Recent orders */}
      <div className="bg-[#faf8f4] rounded-2xl border border-[rgba(201,168,76,0.15)] shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-[rgba(201,168,76,0.1)] flex items-center justify-between">
          <h2 className="font-display font-semibold text-[#0f0e0c] text-lg">Pesanan Terbaru</h2>
          <span className="text-xs text-[#8a8070] uppercase tracking-widest font-medium">5 Terkini</span>
        </div>

        {recentOrders.length === 0 ? (
          <div className="px-6 py-10 text-center text-[#8a8070] text-sm">Belum ada pesanan</div>
        ) : (
          <div className="divide-y divide-[rgba(201,168,76,0.08)]">
            {recentOrders.map((order) => (
              <div key={order.id}
                className="flex items-center justify-between px-6 py-4 hover:bg-[#f5ead4]/40 transition-colors">
                <div>
                  <p className="text-sm font-semibold text-[#0f0e0c]">
                    #{order.id} — {order.user?.name}
                  </p>
                  <p className="text-xs text-[#8a8070] mt-0.5">{order.created_at?.slice(0, 10)}</p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-sm font-semibold text-[#0f0e0c]">
                    Rp{Number(order.total_price).toLocaleString("id-ID")}
                  </p>
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusStyle[order.status] ?? statusStyle.pending}`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
