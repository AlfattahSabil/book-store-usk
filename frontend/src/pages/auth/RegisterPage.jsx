import { useState } from "react";
import { authAPI } from "../../utils/api";
import { useAuth } from "../../context/AuthContext";
import { Input, Button } from "../../components/UI";

export default function RegisterPage({ onNavigate }) {
  const { login } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", password_confirmation: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    if (form.password !== form.password_confirmation) {
      setErrors({ password_confirmation: "Password tidak cocok." });
      return;
    }
    setLoading(true);
    try {
      const res = await authAPI.register(form);
      login(res.data.user, res.data.token);
      onNavigate("home");
    } catch (err) {
      setErrors(err.response?.data?.errors || { general: "Registrasi gagal." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8f4] flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-[440px]">
        {/* Header */}
        <div className="text-center mb-10">
          <button onClick={() => onNavigate("home")} className="inline-flex items-center gap-2.5 mb-8 group">
            <div className="w-9 h-9 bg-[#0f0e0c] rounded-xl flex items-center justify-center group-hover:bg-[#c9a84c] transition">
              <svg className="w-5 h-5 text-[#c9a84c] group-hover:text-[#0f0e0c] transition" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
              </svg>
            </div>
            <span className="font-display font-semibold text-[#0f0e0c] text-xl">Bukuku</span>
          </button>
          <h1 className="font-display text-3xl font-semibold text-[#0f0e0c] mb-2">Buat akun baru</h1>
          <p className="text-[#8a8070] text-sm">Bergabung dan mulai petualangan membacamu</p>
        </div>

        <div className="bg-white rounded-2xl border border-[rgba(201,168,76,0.15)] shadow-[0_4px_30px_rgba(15,14,12,0.08)] p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input label="Nama Lengkap" id="name" name="name" placeholder="Ahmad Fauzi"
              value={form.name} onChange={handleChange} required error={errors.name?.[0]} />
            <Input label="Alamat Email" id="email" name="email" type="email" placeholder="kamu@email.com"
              value={form.email} onChange={handleChange} required error={errors.email?.[0]} />
            <Input label="Password" id="password" name="password" type="password" placeholder="Minimal 8 karakter"
              value={form.password} onChange={handleChange} required error={errors.password?.[0]} />
            <Input label="Konfirmasi Password" id="password_confirmation" name="password_confirmation"
              type="password" placeholder="Ulangi password"
              value={form.password_confirmation} onChange={handleChange} required
              error={errors.password_confirmation} />

            {errors.general && (
              <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                <p className="text-xs text-red-600">{errors.general}</p>
              </div>
            )}

            <button type="submit" disabled={loading}
              className="mt-2 w-full py-3 bg-[#0f0e0c] text-[#faf8f4] rounded-xl font-medium text-sm hover:bg-[#c9a84c] hover:text-[#0f0e0c] transition-all duration-200 disabled:opacity-50 active:scale-[0.99]">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  Mendaftar...
                </span>
              ) : "Buat Akun"}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-[#8a8070] mt-6">
          Sudah punya akun?{" "}
          <button onClick={() => onNavigate("login")} className="text-[#c9a84c] font-semibold hover:underline">
            Masuk di sini
          </button>
        </p>
      </div>
    </div>
  );
}
