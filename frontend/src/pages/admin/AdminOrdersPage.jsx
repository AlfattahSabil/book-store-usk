import { useState, useEffect } from "react";
import { orderAPI } from "../../utils/api";
import { Table, Tr, Td, Badge, Spinner, Empty } from "../../components/UI";

const statusColor = { pending: "gold", processing: "blue", completed: "green", cancelled: "red" };

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);

  const load = () => {
    setLoading(true);
    orderAPI.getAll().then((res) => setOrders(res.data.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleStatus = async (id, status) => {
    setUpdating(id);
    try { await orderAPI.updateStatus(id, status); load(); }
    catch { alert("Gagal update status"); }
    finally { setUpdating(null); }
  };

  const statusOptions = ["pending", "processing", "completed", "cancelled"];

  return (
    <div className="p-8">
      <div className="mb-8">
        <p className="text-[#c9a84c] text-xs uppercase tracking-widest font-medium mb-2">Manajemen</p>
        <h1 className="font-display text-4xl font-semibold text-[#0f0e0c]">Pesanan</h1>
        <p className="text-[#8a8070] text-sm mt-1">Monitor dan kelola pesanan buku</p>
      </div>

      {loading ? <Spinner /> : orders.length === 0 ? <Empty message="Belum ada pesanan" /> : (
        <div className="bg-[#faf8f4] rounded-2xl border border-[rgba(201,168,76,0.15)] overflow-hidden shadow-sm">
          <Table heads={["ID", "Customer", "Alamat", "Total", "Status", "Tanggal", "Ubah Status"]}>
            {orders.map((o) => (
              <Tr key={o.id}>
                <Td className="text-[#b8ae9e] font-display font-medium">#{o.id}</Td>
                <Td>
                  <p className="font-semibold text-[#0f0e0c] text-sm">{o.user?.name}</p>
                  <p className="text-xs text-[#8a8070] mt-0.5">{o.phone}</p>
                </Td>
                <Td className="text-xs text-[#8a8070] max-w-[140px] truncate">{o.address}</Td>
                <Td className="font-semibold text-sm text-[#0f0e0c]">
                  Rp{Number(o.total_price).toLocaleString("id-ID")}
                </Td>
                <Td><Badge color={statusColor[o.status] || "stone"}>{o.status}</Badge></Td>
                <Td className="text-xs text-[#8a8070]">{o.created_at?.slice(0, 10)}</Td>
                <Td>
                  <select
                    value={o.status}
                    disabled={updating === o.id}
                    onChange={(e) => handleStatus(o.id_order, e.target.value)}
                    className="text-xs bg-[#f3efe8] border border-[rgba(201,168,76,0.2)] rounded-lg px-2.5 py-1.5 text-[#0f0e0c] focus:outline-none focus:border-[#c9a84c] transition disabled:opacity-50 cursor-pointer appearance-none"
                  >
                    {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </Td>
              </Tr>
            ))}
          </Table>
        </div>
      )}
    </div>
  );
}
