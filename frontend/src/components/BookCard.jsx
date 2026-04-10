import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { Badge } from "./UI";

const PLACEHOLDER = "https://placehold.co/200x280/f3efe8/c9a84c?text=Buku";

export default function BookCard({ book, onNavigate }) {
  const { addToCart } = useCart();
  const { user } = useAuth();

  const handleAdd = (e) => {
    e.stopPropagation();
    if (!user) { onNavigate("login"); return; }
    addToCart(book);
  };

  return (
    <div
      className="group bg-[#faf8f4] rounded-2xl border border-[rgba(201,168,76,0.15)] overflow-hidden cursor-pointer card-lift shadow-[0_2px_12px_rgba(15,14,12,0.06)]"
      onClick={() => onNavigate("book-detail", book)}
    >
      {/* Cover */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#f3efe8]">
        <img
          src={book.cover_image ? `http://localhost:8000/storage/${book.cover_image}` : PLACEHOLDER}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-[1.04] transition duration-500"
          onError={(e) => { e.target.src = PLACEHOLDER; }}
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e0c]/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {book.stock === 0 && (
          <div className="absolute inset-0 bg-[#0f0e0c]/55 flex items-center justify-center backdrop-blur-[2px]">
            <span className="text-xs font-semibold text-[#faf8f4] tracking-widest uppercase px-4 py-1.5 border border-white/30 rounded-full">
              Habis
            </span>
          </div>
        )}

        {/* Category pill */}
        {book.category?.name && (
          <div className="absolute top-2.5 left-2.5">
            <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[#0f0e0c]/80 text-[#c9a84c] backdrop-blur-sm tracking-wide uppercase">
              {book.category.name}
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-display font-semibold text-[#0f0e0c] text-base leading-snug line-clamp-2 mb-1">
          {book.title}
        </h3>
        <p className="text-xs text-[#8a8070] mb-3 font-medium">{book.author}</p>

        <div className="flex items-center justify-between gap-2">
          <span className="font-semibold text-[#0f0e0c] text-sm">
            Rp{Number(book.price).toLocaleString("id-ID")}
          </span>
          <button
            onClick={handleAdd}
            disabled={book.stock === 0}
            className="text-xs px-3 py-1.5 bg-[#0f0e0c] text-[#faf8f4] rounded-lg font-medium hover:bg-[#c9a84c] hover:text-[#0f0e0c] transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed active:scale-95"
          >
            + Keranjang
          </button>
        </div>
      </div>
    </div>
  );
}
