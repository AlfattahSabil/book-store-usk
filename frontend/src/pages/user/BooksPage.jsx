import { useState, useEffect } from "react";
import { bookAPI, categoryAPI } from "../../utils/api";
import BookCard from "../../components/BookCard";
import { Spinner, Empty } from "../../components/UI";

export default function BooksPage({ onNavigate }) {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("");
  const [debounced, setDebounced] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(search), 400);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    categoryAPI.getAll().then((res) => setCategories(res.data.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    bookAPI.getAll({ search: debounced, id_category: selectedCat || undefined })
      .then((res) => setBooks(res.data.data || res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [debounced, selectedCat]);

  return (
    <div className="bg-[#faf8f4] min-h-screen">
      {/* Page header */}
      <div className="bg-[#0f0e0c] pt-14 pb-12 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#c9a84c] text-xs uppercase tracking-widest font-medium mb-3">Katalog</p>
          <h1 className="font-display text-5xl font-light text-[#faf8f4] mb-3">Semua Buku</h1>
          <p className="text-[#8a8070] text-sm">Temukan buku yang kamu cari dari koleksi kami</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-10">
          <div className="flex-1 relative">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#b8ae9e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
            <input
              type="text"
              placeholder="Cari judul, penulis..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-[#f3efe8] border border-transparent rounded-xl text-sm text-[#0f0e0c] placeholder:text-[#b8ae9e] focus:outline-none focus:border-[#c9a84c] focus:bg-[#faf8f4] transition-all duration-200"
            />
          </div>
          <select
            value={selectedCat}
            onChange={(e) => setSelectedCat(e.target.value)}
            className="bg-[#f3efe8] border border-transparent rounded-xl px-4 py-3 text-sm text-[#0f0e0c] focus:outline-none focus:border-[#c9a84c] focus:bg-[#faf8f4] transition-all duration-200 cursor-pointer min-w-44 appearance-none"
          >
            <option value="">Semua Kategori</option>
            {categories.map((c) => <option key={c.id_category} value={c.id_category}>{c.category_name}</option>)}
          </select>
        </div>

        {/* Results */}
        {loading ? <Spinner /> : books.length === 0 ? (
          <Empty message="Buku tidak ditemukan" />
        ) : (
          <>
            <p className="text-xs text-[#8a8070] mb-6 uppercase tracking-widest font-medium">
              {books.length} buku ditemukan
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {books.map((book) => (
                <BookCard key={book.id} book={book} onNavigate={onNavigate} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
