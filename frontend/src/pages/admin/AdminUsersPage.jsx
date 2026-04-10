import { useState, useEffect } from "react";
import { userAPI } from "../../utils/api";
import { Table, Tr, Td, Badge, Spinner, Empty } from "../../components/UI";

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    userAPI.getAll().then((res) => setUsers(res.data.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-8 max-w-4xl">
      <div className="mb-8">
        <p className="text-[#c9a84c] text-xs uppercase tracking-widest font-medium mb-2">Manajemen</p>
        <h1 className="font-display text-4xl font-semibold text-[#0f0e0c]">Users</h1>
        <p className="text-[#8a8070] text-sm mt-1">Daftar semua pengguna terdaftar</p>
      </div>

      {loading ? <Spinner /> : users.length === 0 ? <Empty /> : (
        <div className="bg-[#faf8f4] rounded-2xl border border-[rgba(201,168,76,0.15)] overflow-hidden shadow-sm">
          <Table heads={["No", "Nama", "Email", "Role", "Bergabung"]}>
            {users.map((u, i) => (
              <Tr key={u.id}>
                <Td className="text-[#b8ae9e] w-12 font-display">{i + 1}</Td>
                <Td>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#0f0e0c] border border-[rgba(201,168,76,0.3)] flex items-center justify-center text-xs font-bold text-[#c9a84c] shrink-0">
                      {u.name?.charAt(0).toUpperCase()}
                    </div>
                    <span className="font-semibold text-[#0f0e0c] text-sm">{u.name}</span>
                  </div>
                </Td>
                <Td className="text-[#8a8070] text-sm">{u.email}</Td>
                <Td><Badge color={u.role === "admin" ? "gold" : "stone"}>{u.role}</Badge></Td>
                <Td className="text-[#8a8070] text-sm">{u.created_at?.slice(0, 10)}</Td>
              </Tr>
            ))}
          </Table>
        </div>
      )}
    </div>
  );
}
