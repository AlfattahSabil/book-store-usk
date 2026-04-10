import { useState, useEffect } from "react";
import { bookAPI } from "../../utils/api";
import BookCard from "../../components/BookCard";
import { Spinner } from "../../components/UI";

export default function HomePage({ onNavigate }) {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    bookAPI.getAll({ limit: 4 }).then((res) => {
      setFeatured(res.data.data || res.data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-[#faf8f4]">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-[#0f0e0c] min-h-[88vh] flex items-center">
        {/* Background texture */}
        <div className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse at 70% 50%, #1e1c18 0%, #0f0e0c 70%)" }} />

        {/* Decorative lines */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "repeating-linear-gradient(90deg, #c9a84c 0px, #c9a84c 1px, transparent 1px, transparent 60px)" }} />

        {/* Floating book spines decorative */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 flex items-end justify-end pr-8 pb-0 pointer-events-none">
          <div className="flex items-end gap-3 opacity-20">
            {[
              { h: 260, w: 42, c: "#c9a84c" },
              { h: 320, w: 36, c: "#8a8070" },
              { h: 290, w: 44, c: "#c9a84c" },
              { h: 350, w: 38, c: "#b8ae9e" },
              { h: 270, w: 40, c: "#c9a84c" },
            ].map((b, i) => (
              <div key={i} className="rounded-t-sm" style={{ height: b.h, width: b.w, background: b.c }} />
            ))}
          </div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24">
          <div className="max-w-xl animate-fade-up">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-[rgba(201,168,76,0.3)] bg-[rgba(201,168,76,0.08)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] animate-pulse" />
              <span className="text-[#c9a84c] text-xs font-medium tracking-widest uppercase">Toko buku online terpercaya</span>
            </div>

            <h1 className="font-display text-6xl md:text-7xl font-light text-[#faf8f4] leading-[1.05] mb-6">
              Temukan<br />
              <em className="text-gradient-gold not-italic font-semibold">Bukumu</em><br />
              <span className="text-[#8a8070]">di Sini</span>
            </h1>

            <p className="text-[#b8ae9e] text-lg leading-relaxed mb-10 max-w-md">
              Ribuan judul buku pilihan tersedia. Dari fiksi, sains, hingga pengembangan diri — semua ada.
            </p>

            <div className="flex gap-3 flex-wrap">
              <button onClick={() => onNavigate("books")}
                className="px-7 py-3.5 bg-[#c9a84c] text-[#0f0e0c] rounded-xl font-semibold text-sm hover:bg-[#e8c96a] transition-all duration-200 active:scale-95 shadow-lg shadow-[rgba(201,168,76,0.3)]">
                Lihat Semua Buku
              </button>
              <button onClick={() => onNavigate("about")}
                className="px-7 py-3.5 border border-[rgba(201,168,76,0.3)] text-[#faf8f4] rounded-xl font-medium text-sm hover:bg-[rgba(201,168,76,0.1)] hover:border-[#c9a84c] transition-all duration-200 active:scale-95">
                Tentang Kami
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-[#faf8f4] border-b border-[rgba(201,168,76,0.12)]">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Judul Buku", val: "1.200+", icon: "📚" },
            { label: "Kategori", val: "25+", icon: "🏷️" },
            { label: "Pembeli Puas", val: "5.000+", icon: "⭐" },
            { label: "Pengiriman", val: "COD", icon: "🚚" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl font-semibold text-[#0f0e0c]">{s.val}</p>
              <p className="text-xs text-[#8a8070] mt-1.5 uppercase tracking-widest font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Featured Books ── */}
      <section className="py-20 bg-[#faf8f4]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-end mb-10">
            <div>
              <p className="text-[#c9a84c] text-xs uppercase tracking-widest font-medium mb-2">Koleksi</p>
              <h2 className="font-display text-4xl font-semibold text-[#0f0e0c]">Buku Pilihan</h2>
            </div>
            <button onClick={() => onNavigate("books")}
              className="text-sm text-[#8a8070] hover:text-[#c9a84c] transition font-medium flex items-center gap-1.5">
              Lihat Semua
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {loading ? <Spinner /> : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 stagger-children">
              {featured.map((book) => (
                <div key={book.id} className="animate-fade-up opacity-0" style={{ animationFillMode: 'forwards' }}>
                  <BookCard book={book} onNavigate={onNavigate} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── About ── */}
      <section className="py-20 bg-[#f3efe8]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#c9a84c] text-xs uppercase tracking-widest font-medium mb-4">Tentang Kami</p>
            <h2 className="font-display text-4xl font-semibold text-[#0f0e0c] mb-6 leading-tight">
              Berdiri Sejak 2015,<br />Melayani dengan <em>Hati</em>
            </h2>
            <p className="text-[#8a8070] text-sm leading-relaxed mb-4">
              Bukuku hadir sebagai jembatan antara pembaca dan karya terbaik. Kami percaya bahwa buku adalah investasi terbaik yang bisa kamu buat untuk dirimu sendiri.
            </p>
            <p className="text-[#8a8070] text-sm leading-relaxed mb-8">
              Dengan kurator berpengalaman dan sistem yang mudah, kami memastikan setiap pembelian menjadi pengalaman yang menyenangkan.
            </p>
            <button onClick={() => onNavigate("contact")}
              className="px-6 py-3 bg-[#0f0e0c] text-[#faf8f4] rounded-xl font-medium text-sm hover:bg-[#c9a84c] hover:text-[#0f0e0c] transition-all duration-200">
              Hubungi Kami →
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: "📚", title: "Koleksi Lengkap", desc: "Dari klasik hingga kontemporer, ribuan pilihan menanti" },
              { icon: "🚚", title: "COD Tersedia", desc: "Bayar saat buku tiba, tanpa ribet" },
              { icon: "⭐", title: "Terpercaya", desc: "5.000+ pelanggan puas di seluruh Indonesia" },
              { icon: "📞", title: "Siap Membantu", desc: "Customer service responsif setiap hari" },
            ].map((f) => (
              <div key={f.title}
                className="bg-[#faf8f4] rounded-2xl p-5 border border-[rgba(201,168,76,0.15)] hover:border-[#c9a84c] transition-colors duration-200">
                <div className="text-2xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-[#0f0e0c] text-sm mb-1.5">{f.title}</h3>
                <p className="text-[#8a8070] text-xs leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative overflow-hidden bg-[#0f0e0c] py-20">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #c9a84c, transparent 50%), radial-gradient(circle at 80% 50%, #c9a84c, transparent 50%)" }} />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl font-light text-[#faf8f4] mb-4">
            Mulai Perjalanan Membacamu<br /><em className="text-[#c9a84c]">Hari Ini</em>
          </h2>
          <p className="text-[#8a8070] mb-8 text-sm leading-relaxed">
            Daftar gratis dan dapatkan rekomendasi buku personal yang disesuaikan untukmu
          </p>
          <button onClick={() => onNavigate("register")}
            className="px-8 py-3.5 bg-[#c9a84c] text-[#0f0e0c] rounded-xl font-semibold text-sm hover:bg-[#e8c96a] transition-all duration-200 shadow-lg shadow-[rgba(201,168,76,0.3)] active:scale-95">
            Daftar Gratis — Gratis Selamanya
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#0f0e0c] border-t border-[rgba(201,168,76,0.1)] py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-[#c9a84c] rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-[#0f0e0c]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                </svg>
              </div>
              <span className="font-display font-semibold text-[#faf8f4] text-lg">Bukuku</span>
            </div>
            <p className="text-[#8a8070] text-xs text-center">© 2025 Bukuku. Semua hak dilindungi.</p>
            <div className="flex gap-5">
              {["Beranda", "Buku", "Tentang", "Kontak"].map(link => (
                <button key={link} onClick={() => onNavigate(link.toLowerCase())}
                  className="text-[#8a8070] text-xs hover:text-[#c9a84c] transition">{link}</button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
