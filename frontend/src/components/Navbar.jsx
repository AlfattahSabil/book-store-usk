import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { authAPI } from "../utils/api";

export default function Navbar({ onNavigate, currentPage }) {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try { await authAPI.logout(); } catch (_) {}
    logout();
    onNavigate("home");
  };

  const navLinks = [
    { label: "Beranda", page: "home" },
    { label: "Buku", page: "books" },
    { label: "Tentang", page: "about" },
    { label: "Kontak", page: "contact" },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-[#faf8f4]/92 backdrop-blur-md border-b border-[rgba(201,168,76,0.15)]">
      <div className="max-w-6xl mx-auto px-5 flex items-center justify-between h-[62px]">

        {/* Logo */}
        <button onClick={() => onNavigate("home")} className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 bg-[#0f0e0c] rounded-lg flex items-center justify-center transition group-hover:bg-[#c9a84c]">
            <svg className="w-4 h-4 text-[#c9a84c] group-hover:text-[#0f0e0c] transition" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="font-display font-semibold text-[#0f0e0c] text-lg tracking-tight">Bukuku</span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((l) => (
            <button
              key={l.page}
              onClick={() => onNavigate(l.page)}
              className={`text-sm font-medium transition-colors relative pb-0.5 ${
                currentPage === l.page
                  ? "text-[#c9a84c]"
                  : "text-[#8a8070] hover:text-[#0f0e0c]"
              }`}
            >
              {l.label}
              {currentPage === l.page && (
                <span className="absolute -bottom-[1px] left-0 right-0 h-px bg-[#c9a84c]" />
              )}
            </button>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {user && (
            <button onClick={() => onNavigate("cart")}
              className="relative p-2 text-[#8a8070] hover:text-[#c9a84c] transition rounded-lg hover:bg-[#f5ead4]">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#c9a84c] text-[#0f0e0c] text-[10px] rounded-full flex items-center justify-center font-bold leading-none">
                  {count}
                </span>
              )}
            </button>
          )}

          {user ? (
            <div className="flex items-center gap-2">
              <span className="hidden md:block text-sm text-[#8a8070]">
                Halo, <span className="font-semibold text-[#0f0e0c]">{user.name}</span>
              </span>
              {user.role === "admin" && (
                <button onClick={() => onNavigate("admin")}
                  className="text-xs px-3 py-1.5 bg-[#c9a84c] text-[#0f0e0c] rounded-lg font-semibold hover:bg-[#e8c96a] transition">
                  Admin
                </button>
              )}
              <button onClick={handleLogout}
                className="text-xs px-3 py-1.5 border border-[rgba(201,168,76,0.3)] rounded-lg text-[#8a8070] hover:bg-[#f5ead4] hover:text-[#0f0e0c] transition">
                Keluar
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button onClick={() => onNavigate("login")}
                className="text-sm text-[#8a8070] hover:text-[#0f0e0c] transition px-3 py-1.5">
                Masuk
              </button>
              <button onClick={() => onNavigate("register")}
                className="text-sm px-4 py-1.5 bg-[#0f0e0c] text-[#faf8f4] rounded-lg hover:bg-[#c9a84c] hover:text-[#0f0e0c] transition font-medium">
                Daftar
              </button>
            </div>
          )}

          <button className="md:hidden p-2 rounded-lg hover:bg-[#f3efe8] transition" onClick={() => setMenuOpen(!menuOpen)}>
            <svg className="w-5 h-5 text-[#8a8070]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-[rgba(201,168,76,0.15)] bg-[#faf8f4] px-5 py-4 flex flex-col gap-1">
          {navLinks.map((l) => (
            <button key={l.page}
              onClick={() => { onNavigate(l.page); setMenuOpen(false); }}
              className={`text-left text-sm py-2.5 px-3 rounded-lg font-medium transition-colors ${
                currentPage === l.page
                  ? "text-[#c9a84c] bg-[#f5ead4]"
                  : "text-[#8a8070] hover:text-[#0f0e0c] hover:bg-[#f3efe8]"
              }`}>
              {l.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
