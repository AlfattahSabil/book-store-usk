import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { orderAPI } from "../../utils/api";
import { Button, Input } from "../../components/UI";

export default function CartPage({ onNavigate }) {
  const { items, removeFromCart, updateQty, clearCart, total } = useCart();
  const { user } = useAuth();
  const [checkout, setCheckout] = useState(false);
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleCheckout = async () => {
    if (!address.trim() || !phone.trim())
      return alert("Lengkapi alamat dan nomor telepon!");
    setLoading(true);
    try {
      const totalQuantity = items.reduce((sum, item) => sum + item.qty, 0);

      console.log("Cart items:", items);

      // await orderAPI.create({
      //   id_user: user.id,
      //   order_date: new Date().toISOString().slice(0, 10),
      //   total_price: String(total),
      //   status: "pending",
      //   quantity: totalQuantity,
      //   address,
      //   phone,
      // });

      await orderAPI.create({
        id_user: user.id,
        order_date: new Date().toISOString().slice(0, 10),
        total_price: String(total),
        status: "pending",
        address,
        phone,
        items: items.map((item) => ({
          id_book: item.id_book,
          qty: item.qty,
        })),
      });
      clearCart();
      setSuccess(true);
    } catch (err) {
      alert(err.response?.data?.message || "Checkout gagal, coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center bg-[#faf8f4]">
        <div className="w-20 h-20 bg-[#f3efe8] border border-[rgba(201,168,76,0.3)] rounded-full flex items-center justify-center mb-6">
          <svg
            className="w-9 h-9 text-[#c9a84c]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h2 className="font-display text-3xl font-semibold text-[#0f0e0c] mb-3">
          Pesanan Berhasil!
        </h2>
        <p className="text-[#8a8070] text-sm mb-8 max-w-xs leading-relaxed">
          Pesananmu sedang diproses. Pembayaran dilakukan saat buku tiba (COD).
        </p>
        <button
          onClick={() => onNavigate("books")}
          className="px-7 py-3 bg-[#0f0e0c] text-[#faf8f4] rounded-xl font-medium text-sm hover:bg-[#c9a84c] hover:text-[#0f0e0c] transition-all duration-200"
        >
          Lanjut Belanja
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#faf8f4] min-h-screen">
      <div className="bg-[#0f0e0c] pt-12 pb-10 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-[#c9a84c] text-xs uppercase tracking-widest font-medium mb-2">
            Belanja
          </p>
          <h1 className="font-display text-4xl font-light text-[#faf8f4]">
            Keranjang
          </h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-[#f3efe8] border border-[rgba(201,168,76,0.2)] rounded-2xl flex items-center justify-center mx-auto mb-5">
              <svg
                className="w-7 h-7 text-[#c9a84c]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17"
                />
              </svg>
            </div>
            <h3 className="font-display text-2xl text-[#0f0e0c] mb-2">
              Keranjang kosong
            </h3>
            <p className="text-[#8a8070] text-sm mb-6">
              Belum ada buku yang ditambahkan
            </p>
            <button
              onClick={() => onNavigate("books")}
              className="px-6 py-2.5 bg-[#0f0e0c] text-[#faf8f4] rounded-xl text-sm font-medium hover:bg-[#c9a84c] hover:text-[#0f0e0c] transition"
            >
              Lihat Buku
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {/* Item List */}
            <div className="md:col-span-2 space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-[rgba(201,168,76,0.12)] p-4 flex gap-4 hover:border-[rgba(201,168,76,0.25)] transition-colors"
                >
                  <img
                    src={
                      item.cover_image
                        ? `http://localhost:8000/storage/${item.cover_image}`
                        : "https://placehold.co/60x80/f3efe8/c9a84c?text=Buku"
                    }
                    alt={item.title}
                    className="w-14 h-20 object-cover rounded-xl"
                    onError={(e) => {
                      e.target.src =
                        "https://placehold.co/60x80/f3efe8/c9a84c?text=Buku";
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold text-[#0f0e0c] text-sm leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#8a8070] mt-0.5 mb-2">
                      {item.author}
                    </p>
                    <p className="text-[#c9a84c] font-semibold text-sm">
                      Rp{Number(item.price).toLocaleString("id-ID")}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-[#b8ae9e] hover:text-red-400 transition p-1 rounded-lg hover:bg-red-50"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                    <div className="flex items-center gap-1 bg-[#f3efe8] rounded-xl overflow-hidden border border-[rgba(201,168,76,0.15)]">
                      <button
                        onClick={() => updateQty(item.id, item.qty - 1)}
                        className="px-2.5 py-1.5 text-[#8a8070] hover:bg-[#e8c96a] hover:text-[#0f0e0c] text-sm transition font-medium"
                      >
                        −
                      </button>
                      <span className="text-sm font-semibold text-[#0f0e0c] w-7 text-center tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, item.qty + 1)}
                        className="px-2.5 py-1.5 text-[#8a8070] hover:bg-[#e8c96a] hover:text-[#0f0e0c] text-sm transition font-medium"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-[rgba(201,168,76,0.15)] p-5">
                <h2 className="font-display font-semibold text-[#0f0e0c] text-lg mb-5">
                  Ringkasan Pesanan
                </h2>
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm text-[#8a8070]">
                    <span>
                      Subtotal ({items.reduce((s, i) => s + i.qty, 0)} item)
                    </span>
                    <span className="text-[#0f0e0c] font-medium">
                      Rp{total.toLocaleString("id-ID")}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-[#8a8070]">
                    <span>Ongkos kirim</span>
                    <span className="text-emerald-600 font-medium">Gratis</span>
                  </div>
                </div>
                <div className="divider-gold mb-4" />
                <div className="flex justify-between font-semibold text-[#0f0e0c] mb-4">
                  <span className="font-display text-base">Total</span>
                  <span>Rp{total.toLocaleString("id-ID")}</span>
                </div>
                <div className="bg-[#f5ead4] rounded-xl px-4 py-2.5 text-xs text-[#8a6020] flex items-center gap-2 mb-4 border border-[rgba(201,168,76,0.25)]">
                  <span>💳</span> Pembayaran dilakukan saat buku tiba (COD)
                </div>
                <button
                  onClick={() => setCheckout(true)}
                  className="w-full py-3 bg-[#0f0e0c] text-[#faf8f4] rounded-xl font-medium text-sm hover:bg-[#c9a84c] hover:text-[#0f0e0c] transition-all duration-200"
                >
                  Lanjut ke Checkout
                </button>
              </div>

              {checkout && (
                <div className="bg-white rounded-2xl border border-[rgba(201,168,76,0.15)] p-5 animate-fade-in">
                  <h2 className="font-display font-semibold text-[#0f0e0c] text-lg mb-5">
                    Detail Pengiriman
                  </h2>
                  <div className="space-y-4">
                    <Input
                      label="Nama Penerima"
                      value={user?.name || ""}
                      readOnly
                      className="bg-[#f3efe8] opacity-70 cursor-not-allowed"
                    />
                    <Input
                      label="No. Telepon"
                      placeholder="08xxxxxxxxxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-medium uppercase tracking-widest text-[#8a8070]">
                        Alamat Lengkap
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Jl. ..."
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="bg-[#f3efe8] border border-transparent rounded-lg px-4 py-2.5 text-sm text-[#0f0e0c] placeholder:text-[#b8ae9e] focus:outline-none focus:border-[#c9a84c] focus:bg-[#faf8f4] transition-all duration-200 resize-none"
                      />
                    </div>
                    <button
                      onClick={handleCheckout}
                      disabled={loading}
                      className="w-full py-3 bg-[#c9a84c] text-[#0f0e0c] rounded-xl font-semibold text-sm hover:bg-[#e8c96a] transition-all duration-200 disabled:opacity-50"
                    >
                      {loading ? (
                        <span className="flex items-center justify-center gap-2">
                          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                          Memproses...
                        </span>
                      ) : (
                        "Konfirmasi Pesanan"
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
