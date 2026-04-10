import { useState } from "react";
import { contactAPI } from "../../utils/api";
import { Input, Textarea, Button } from "../../components/UI";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await contactAPI.send(form);
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setError("Gagal mengirim pesan. Coba lagi nanti.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#faf8f4] min-h-screen">
      {/* Header */}
      <div className="bg-[#0f0e0c] pt-14 pb-12 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-[#c9a84c] text-xs uppercase tracking-widest font-medium mb-3">Hubungi Kami</p>
          <h1 className="font-display text-5xl font-light text-[#faf8f4] mb-3">Ada yang Bisa<br /><em>Kami Bantu?</em></h1>
          <p className="text-[#8a8070] text-sm">Kirim pesan dan kami akan segera merespons</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Info */}
          <div className="space-y-6">
            <h3 className="font-display text-lg font-semibold text-[#0f0e0c]">Informasi Kontak</h3>
            {[
              { icon: "📍", title: "Alamat", val: "Jl. Buku Indah No. 12, Jakarta" },
              { icon: "📞", title: "Telepon", val: "+62 812-3456-7890" },
              { icon: "✉️", title: "Email", val: "halo@bukuku.id" },
              { icon: "🕐", title: "Jam Operasional", val: "Sen–Sab, 08.00–17.00" },
            ].map((info) => (
              <div key={info.title} className="flex gap-4 p-4 bg-[#f3efe8] rounded-xl border border-[rgba(201,168,76,0.12)]">
                <span className="text-xl shrink-0">{info.icon}</span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-[#8a8070] mb-1">{info.title}</p>
                  <p className="text-sm text-[#0f0e0c] font-medium">{info.val}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="md:col-span-2">
            {sent && (
              <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-4 text-sm text-emerald-700 mb-6">
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Pesan berhasil dikirim! Kami akan segera menghubungi kamu.
              </div>
            )}

            <div className="bg-white rounded-2xl border border-[rgba(201,168,76,0.15)] p-8 shadow-[0_4px_30px_rgba(15,14,12,0.06)]">
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input label="Nama" id="name" name="name" placeholder="Nama kamu"
                    value={form.name} onChange={handleChange} required />
                  <Input label="Email" id="email" name="email" type="email" placeholder="email@kamu.com"
                    value={form.email} onChange={handleChange} required />
                </div>
                <Input label="Subjek" id="subject" name="subject" placeholder="Topik pesan"
                  value={form.subject} onChange={handleChange} required />
                <Textarea label="Pesan" id="message" name="message"
                  placeholder="Tulis pesanmu di sini..." value={form.message}
                  onChange={handleChange} rows={5} />
                {error && <p className="text-xs text-red-500 bg-red-50 rounded-lg px-4 py-2.5 border border-red-100">{error}</p>}
                <div className="flex justify-end">
                  <button type="submit" disabled={loading}
                    className="px-7 py-3 bg-[#0f0e0c] text-[#faf8f4] rounded-xl font-medium text-sm hover:bg-[#c9a84c] hover:text-[#0f0e0c] transition-all duration-200 disabled:opacity-50 active:scale-[0.98]">
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        Mengirim...
                      </span>
                    ) : "Kirim Pesan →"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
