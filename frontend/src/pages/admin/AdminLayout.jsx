import { useAuth } from "../../context/AuthContext";
import { authAPI } from "../../utils/api";

const menuItems = [
  { key: "dashboard", label: "Dashboard", icon: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 13a1 1 0 011-1h4a1 1 0 011 1v6a1 1 0 01-1 1h-4a1 1 0 01-1-1v-6z" />
    </svg>
  )},
  { key: "admin-categories", label: "Kategori", icon: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
    </svg>
  )},
  { key: "admin-books", label: "Buku", icon: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  )},
  { key: "admin-users", label: "Users", icon: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )},
  { key: "admin-orders", label: "Pesanan", icon: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
    </svg>
  )},
];

export default function AdminLayout({ children, currentPage, onNavigate }) {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try { await authAPI.logout(); } catch (_) {}
    logout();
    onNavigate("home");
  };

  return (
    <div className="min-h-screen flex bg-[#f3efe8]">
      {/* Sidebar */}
      <aside className="w-60 bg-[#0f0e0c] flex flex-col shrink-0 shadow-xl">
        {/* Brand */}
        <div className="px-6 py-5 border-b border-white/[0.06]">
          <button onClick={() => onNavigate("home")} className="flex items-center gap-2.5 group mb-1">
            <div className="w-8 h-8 bg-[#c9a84c] rounded-lg flex items-center justify-center transition group-hover:bg-[#e8c96a]">
              <svg className="w-4 h-4 text-[#0f0e0c]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
              </svg>
            </div>
            <span className="font-display font-semibold text-[#faf8f4] text-lg">Bukuku</span>
          </button>
          <span className="text-[10px] uppercase tracking-widest font-medium text-[#c9a84c] ml-[42px]">Admin Panel</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-5 px-3 space-y-0.5">
          {menuItems.map((m) => (
            <button
              key={m.key}
              onClick={() => onNavigate(m.key)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                currentPage === m.key
                  ? "bg-[#c9a84c] text-[#0f0e0c]"
                  : "text-[#8a8070] hover:bg-white/[0.07] hover:text-[#faf8f4]"
              }`}
            >
              {m.icon}
              {m.label}
            </button>
          ))}
        </nav>

        {/* User info */}
        <div className="px-4 py-4 border-t border-white/[0.06]">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-[#1e1c18] border border-[rgba(201,168,76,0.3)] flex items-center justify-center">
              <span className="text-xs font-bold text-[#c9a84c]">{user?.name?.[0]?.toUpperCase()}</span>
            </div>
            <div className="min-w-0">
              <p className="text-[#faf8f4] text-xs font-semibold truncate">{user?.name}</p>
              <p className="text-[#8a8070] text-[10px]">Administrator</p>
            </div>
          </div>
          <button onClick={handleLogout}
            className="w-full text-xs text-[#8a8070] hover:text-red-400 transition flex items-center gap-2 py-1.5 px-2 rounded-lg hover:bg-white/[0.05]">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Keluar
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto bg-[#f3efe8]">
        {children}
      </main>
    </div>
  );
}
