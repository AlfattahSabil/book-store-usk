import { useState } from "react";
import { authAPI } from "../../utils/api";
import { useAuth } from "../../context/AuthContext";
import { Input, Button } from "../../components/UI";

export default function LoginPage({ onNavigate }) {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await authAPI.login(form);
      login(res.data.user, res.data.token);
      onNavigate(res.data.user.role === "admin" ? "admin" : "home");
    } catch (err) {
      setError(err.response?.data?.message || "Email atau password salah.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0e0c] flex">
      {/* Left panel — decorative */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 relative overflow-hidden p-12"
        style={{ background: "linear-gradient(135deg, #1e1c18 0%, #0f0e0c 100%)" }}>
        {/* Decorative book spines */}
        <div className="absolute bottom-0 right-0 flex items-end gap-2 p-8 opacity-30">
          {[120, 160, 140, 180, 130].map((h, i) => (
            <div key={i} className="w-8 rounded-t-sm"
              style={{ height: h, background: i % 2 === 0 ? "#c9a84c" : "#8a8070", opacity: 0.6 + i * 0.08 }} />
          ))}
        </div>

        <div>
          <button onClick={() => onNavigate("home")} className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-[#c9a84c] rounded-xl flex items-center justify-center">
              <svg className="w-5 h-5 text-[#0f0e0c]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
              </svg>
            </div>
            <span className="font-display font-semibold text-[#faf8f4] text-xl">Bukuku</span>
          </button>
        </div>

        <div className="relative z-10">
          <p className="text-[#c9a84c] text-sm uppercase tracking-widest font-medium mb-4">Toko Buku Online</p>
          <h2 className="font-display text-5xl font-light text-[#faf8f4] leading-tight mb-6">
            Setiap buku<br />adalah sebuah<br /><em className="text-[#c9a84c]">petualangan.</em>
          </h2>
          <p className="text-[#8a8070] text-sm leading-relaxed max-w-xs">
            Temukan lebih dari 1.200 judul pilihan dari berbagai genre, mulai dari fiksi hingga pengembangan diri.
          </p>
        </div>

        <div className="text-[#8a8070] text-xs">© 2025 Bukuku</div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-[#faf8f4]">
        <div className="w-full max-w-[380px]">
          {/* Mobile logo */}
          <button onClick={() => onNavigate("home")} className="flex items-center gap-2 mb-10 lg:hidden">
            <div className="w-8 h-8 bg-[#0f0e0c] rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-[#c9a84c]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
              </svg>
            </div>
            <span className="font-display font-semibold text-[#0f0e0c] text-lg">Bukuku</span>
          </button>

          <div className="mb-8">
            <h1 className="font-display text-3xl font-semibold text-[#0f0e0c] mb-2">Selamat datang</h1>
            <p className="text-[#8a8070] text-sm">Masuk untuk melanjutkan ke akunmu</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input label="Alamat Email" id="email" name="email" type="email"
              placeholder="kamu@email.com" value={form.email} onChange={handleChange} required />
            <Input label="Password" id="password" name="password" type="password"
              placeholder="••••••••" value={form.password} onChange={handleChange} required />

            {error && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                <svg className="w-4 h-4 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-xs text-red-600">{error}</p>
              </div>
            )}

            <button type="submit" disabled={loading}
              className="mt-2 w-full py-3 bg-[#0f0e0c] text-[#faf8f4] rounded-xl font-medium text-sm hover:bg-[#c9a84c] hover:text-[#0f0e0c] transition-all duration-200 disabled:opacity-50 active:scale-[0.99]">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  Memproses...
                </span>
              ) : "Masuk"}
            </button>
          </form>

          <div className="divider-gold my-6" />

          <p className="text-center text-sm text-[#8a8070]">
            Belum punya akun?{" "}
            <button onClick={() => onNavigate("register")} className="text-[#c9a84c] font-semibold hover:underline">
              Daftar sekarang
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
