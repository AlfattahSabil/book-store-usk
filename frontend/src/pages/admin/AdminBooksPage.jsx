import { useState, useEffect } from "react";
import { bookAPI, categoryAPI } from "../../utils/api";
import { Input, Select, Modal, Table, Tr, Td, Badge, Spinner, Empty } from "../../components/UI";

const emptyForm = { title: "", author: "", description: "", price: "", stock: "", id_category: "", cover_image: null };

export default function AdminBooksPage() {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");

  const load = () => {
    setLoading(true);
    Promise.all([bookAPI.getAll({ search }), categoryAPI.getAll()])
      .then(([b, c]) => {
        setBooks(b.data.data || b.data);
        setCategories(c.data.data || c.data);
      }).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [search]);

  const openAdd  = () => { setEditing(null); setForm(emptyForm); setModal(true); };
  const openEdit = (b) => {
    setEditing(b);
    setForm({ title: b.title, author: b.author, description: b.description || "", price: b.price, stock: b.stock, id_category: b.id_category, cover_image: null });
    setModal(true);
  };
  const closeModal = () => { setModal(false); setEditing(null); };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((f) => ({ ...f, [name]: files ? files[0] : value }));
  };

  const handleSave = async () => {
    if (!form.title || !form.price || !form.stock) return alert("Lengkapi data wajib");
    setSaving(true);
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => { if (v !== null && v !== "") fd.append(k, v); });
    if (editing) fd.append("_method", "PUT");
    try {
      if (editing) await bookAPI.update(editing.id_book, fd);
      else await bookAPI.create(fd);
      load(); closeModal();
    } catch (err) {
      alert(err.response?.data?.message || "Gagal menyimpan");
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Hapus buku ini?")) return;
    await bookAPI.delete(id).then(load).catch(() => alert("Gagal menghapus"));
  };

  const catOptions = categories.map((c) => ({ value: c.id_category, label: c.category_name }));

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <p className="text-[#c9a84c] text-xs uppercase tracking-widest font-medium mb-2">Manajemen</p>
          <h1 className="font-display text-4xl font-semibold text-[#0f0e0c]">Buku</h1>
          <p className="text-[#8a8070] text-sm mt-1">Kelola katalog buku</p>
        </div>
        <button onClick={openAdd}
          className="px-5 py-2.5 bg-[#0f0e0c] text-[#faf8f4] rounded-xl font-medium text-sm hover:bg-[#c9a84c] hover:text-[#0f0e0c] transition-all duration-200 flex items-center gap-2">
          <span className="text-base leading-none">+</span> Tambah Buku
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-sm">
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#b8ae9e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
        </svg>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari buku..."
          className="w-full pl-11 pr-4 py-3 bg-[#f3efe8] border border-transparent rounded-xl text-sm text-[#0f0e0c] placeholder:text-[#b8ae9e] focus:outline-none focus:border-[#c9a84c] focus:bg-[#faf8f4] transition-all" />
      </div>

      {loading ? <Spinner /> : books.length === 0 ? <Empty /> : (
        <div className="bg-[#faf8f4] rounded-2xl border border-[rgba(201,168,76,0.15)] overflow-hidden shadow-sm">
          <Table heads={["Cover", "Judul & Penulis", "Kategori", "Harga", "Stok", "Aksi"]}>
            {books.map((b) => (
              <Tr key={b.id_book}>
                <Td>
                  <img src={b.cover_image ? `http://127.0.0.1:8000/storage/${b.cover_image}` : "https://placehold.co/40x55/f3efe8/c9a84c?text=B"}
                    alt={b.title} className="w-10 h-14 object-cover rounded-xl"
                    onError={(e) => { e.target.src = "https://placehold.co/40x55/f3efe8/c9a84c?text=B"; }} />
                </Td>
                <Td>
                  <p className="font-semibold text-[#0f0e0c] text-sm">{b.title}</p>
                  <p className="text-xs text-[#8a8070] mt-0.5">{b.author}</p>
                </Td>
                <Td><Badge color="stone">{b.category?.category_name || "—"}</Badge></Td>
                <Td className="text-sm font-semibold text-[#0f0e0c]">
                  Rp{Number(b.price).toLocaleString("id-ID")}
                </Td>
                <Td>
                  <Badge color={b.stock > 0 ? "green" : "red"}>{b.stock}</Badge>
                </Td>
                <Td>
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(b)}
                      className="text-xs px-3 py-1.5 border border-[rgba(201,168,76,0.3)] text-[#c9a84c] rounded-lg hover:bg-[#f5ead4] transition font-medium">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(b.id_book)}
                      className="text-xs px-3 py-1.5 border border-red-200 text-red-500 rounded-lg hover:bg-red-50 transition font-medium">
                      Hapus
                    </button>
                  </div>
                </Td>
              </Tr>
            ))}
          </Table>
        </div>
      )}

      <Modal open={modal} onClose={closeModal} title={editing ? "Edit Buku" : "Tambah Buku"}>
        <div className="flex flex-col gap-4 max-h-[65vh] overflow-y-auto pr-1">
          <Input label="Judul Buku *" name="title" placeholder="Judul buku" value={form.title} onChange={handleChange} />
          <Input label="Penulis *" name="author" placeholder="Nama penulis" value={form.author} onChange={handleChange} />
          <Select label="Kategori" name="id_category" options={catOptions} value={form.id_category} onChange={handleChange} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Harga (Rp) *" name="price" type="number" placeholder="50000" value={form.price} onChange={handleChange} />
            <Input label="Stok *" name="stock" type="number" placeholder="10" value={form.stock} onChange={handleChange} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium uppercase tracking-widest text-[#8a8070]">Deskripsi</label>
            <textarea name="description" rows={3} placeholder="Sinopsis singkat..."
              className="bg-[#f3efe8] border border-transparent rounded-lg px-4 py-2.5 text-sm text-[#0f0e0c] placeholder:text-[#b8ae9e] focus:outline-none focus:border-[#c9a84c] focus:bg-[#faf8f4] transition-all resize-none"
              value={form.description} onChange={handleChange} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium uppercase tracking-widest text-[#8a8070]">Cover Buku</label>
            <input name="cover_image" type="file" accept="image/*" onChange={handleChange}
              className="text-sm text-[#8a8070] file:mr-3 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:bg-[#f3efe8] file:text-[#8a6020] file:font-medium hover:file:bg-[#f5ead4] file:cursor-pointer" />
          </div>
          <div className="flex gap-3 justify-end pt-2 border-t border-[rgba(201,168,76,0.12)]">
            <button onClick={closeModal}
              className="px-5 py-2.5 border border-[rgba(201,168,76,0.25)] rounded-xl text-sm text-[#8a8070] hover:bg-[#f3efe8] transition">
              Batal
            </button>
            <button onClick={handleSave} disabled={saving}
              className="px-5 py-2.5 bg-[#c9a84c] text-[#0f0e0c] rounded-xl font-semibold text-sm hover:bg-[#e8c96a] transition disabled:opacity-50">
              {saving ? "Menyimpan..." : "Simpan Buku"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
