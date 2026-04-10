import { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

// Layout
import Navbar from "./components/Navbar";
import AdminLayout from "./pages/admin/AdminLayout";

// Auth Pages
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";

// User Pages
import HomePage from "./pages/user/HomePage";
import BooksPage from "./pages/user/BooksPage";
import CartPage from "./pages/user/CartPage";
import ContactPage from "./pages/user/ContactPage";

// Admin Pages
import DashboardPage from "./pages/admin/DashboardPage";
import CategoriesPage from "./pages/admin/CategoriesPage";
import AdminBooksPage from "./pages/admin/AdminBooksPage";
import AdminUsersPage from "./pages/admin/AdminUsersPage";
import AdminOrdersPage from "./pages/admin/AdminOrdersPage";

// ─── Inner App ───────────────────────────────────────
function AppInner() {
  const { user, isAdmin } = useAuth();
  const [page, setPage] = useState("home");
  const [pageData, setPageData] = useState(null);

  const navigate = (p, data = null) => {
    setPage(p);
    setPageData(data);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ── Admin routes ────────────────────────────────────
  const adminPages = ["admin", "dashboard", "admin-categories", "admin-books", "admin-users", "admin-orders"];
  if (adminPages.includes(page) && isAdmin) {
    const adminKey = page === "admin" ? "dashboard" : page;
    return (
      <AdminLayout currentPage={adminKey} onNavigate={navigate}>
        {adminKey === "dashboard"        && <DashboardPage />}
        {adminKey === "admin-categories" && <CategoriesPage />}
        {adminKey === "admin-books"      && <AdminBooksPage />}
        {adminKey === "admin-users"      && <AdminUsersPage />}
        {adminKey === "admin-orders"     && <AdminOrdersPage />}
      </AdminLayout>
    );
  }

  // ── Auth routes ─────────────────────────────────────
  if (page === "login")    return <LoginPage onNavigate={navigate} />;
  if (page === "register") return <RegisterPage onNavigate={navigate} />;

  // ── User routes ─────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#faf8f4] flex flex-col">
      <Navbar onNavigate={navigate} currentPage={page} />
      <div className="flex-1">
        {page === "home"    && <HomePage onNavigate={navigate} />}
        {page === "books"   && <BooksPage onNavigate={navigate} />}
        {page === "cart"    && <CartPage onNavigate={navigate} />}
        {page === "contact" && <ContactPage />}
        {page === "about"   && <AboutSection onNavigate={navigate} />}
      </div>
    </div>
  );
}

// ─── About Page ───────────────────────────────────────
function AboutSection({ onNavigate }) {
  return (
    <div className="bg-[#faf8f4] min-h-screen">
      {/* Header */}
      <div className="bg-[#0f0e0c] pt-14 pb-12 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-[#c9a84c] text-xs uppercase tracking-widest font-medium mb-3">Tentang Kami</p>
          <h1 className="font-display text-5xl font-light text-[#faf8f4]">Cerita di Balik<br /><em>Bukuku</em></h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Intro */}
        <p className="text-[#8a8070] text-base leading-relaxed max-w-2xl mb-16">
          Kami hadir dari kecintaan terhadap buku dan keyakinan bahwa setiap orang berhak mendapatkan akses mudah ke pengetahuan.
        </p>

        {/* Timeline */}
        <div className="mb-20">
          <p className="text-[#c9a84c] text-xs uppercase tracking-widest font-medium mb-8">Perjalanan Kami</p>
          <div className="space-y-0">
            {[
              { year: "2015", title: "Awal Mula", desc: "Bukuku dimulai sebagai toko kecil dengan 50 judul buku di sudut Jakarta." },
              { year: "2018", title: "Ekspansi Digital", desc: "Kami meluncurkan platform online pertama, menjangkau pembaca di seluruh Indonesia." },
              { year: "2021", title: "1000+ Judul", desc: "Koleksi kami tumbuh menjadi lebih dari 1.000 judul dari berbagai genre dan penulis." },
              { year: "2025", title: "Sekarang", desc: "Melayani lebih dari 5.000 pelanggan setia dengan pengiriman ke seluruh nusantara." },
            ].map((item, idx, arr) => (
              <div key={item.year} className="flex gap-8 group">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-[#0f0e0c] border-2 border-[#c9a84c] flex items-center justify-center shrink-0">
                    <span className="text-[10px] font-bold text-[#c9a84c]">{item.year}</span>
                  </div>
                  {idx < arr.length - 1 && (
                    <div className="flex-1 w-px bg-[rgba(201,168,76,0.2)] mt-1 min-h-[48px]" />
                  )}
                </div>
                <div className="pb-10 pt-2">
                  <h3 className="font-display font-semibold text-[#0f0e0c] text-xl mb-2">{item.title}</h3>
                  <p className="text-[#8a8070] text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="mb-14">
          <p className="text-[#c9a84c] text-xs uppercase tracking-widest font-medium mb-8">Nilai Kami</p>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { icon: "💡", title: "Inovatif", desc: "Terus berinovasi untuk pengalaman membaca yang lebih baik" },
              { icon: "🤝", title: "Terpercaya", desc: "Membangun kepercayaan satu buku dalam satu waktu" },
              { icon: "🌱", title: "Berkelanjutan", desc: "Mendukung penulis lokal dan ekosistem literasi Indonesia" },
            ].map((v) => (
              <div key={v.title}
                className="bg-[#f3efe8] rounded-2xl p-6 border border-[rgba(201,168,76,0.15)] hover:border-[#c9a84c] transition-colors">
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="font-display font-semibold text-[#0f0e0c] text-lg mb-2">{v.title}</h3>
                <p className="text-[#8a8070] text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <button onClick={() => onNavigate("contact")}
            className="px-8 py-3.5 bg-[#0f0e0c] text-[#faf8f4] rounded-xl font-medium text-sm hover:bg-[#c9a84c] hover:text-[#0f0e0c] transition-all duration-200">
            Hubungi Kami →
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────
export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppInner />
      </CartProvider>
    </AuthProvider>
  );
}
