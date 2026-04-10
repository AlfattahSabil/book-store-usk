// ─── Button ──────────────────────────────────────────
export function Button({ children, onClick, type = "button", variant = "primary", className = "", disabled = false }) {
  const base = "inline-flex items-center justify-center font-body font-medium tracking-wide transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed select-none";
  const variants = {
    primary:   "px-5 py-2.5 rounded-lg bg-[#0f0e0c] text-[#faf8f4] hover:bg-[#1e1c18] active:scale-[0.98] shadow-sm",
    gold:      "px-5 py-2.5 rounded-lg bg-[#c9a84c] text-[#0f0e0c] hover:bg-[#e8c96a] active:scale-[0.98] font-semibold shadow-sm",
    secondary: "px-5 py-2.5 rounded-lg bg-[#f3efe8] text-[#1e1c18] hover:bg-[#ece6dc] active:scale-[0.98]",
    danger:    "px-5 py-2.5 rounded-lg bg-red-600 text-white hover:bg-red-700 active:scale-[0.98]",
    outline:   "px-5 py-2.5 rounded-lg border border-[rgba(201,168,76,0.35)] text-[#1e1c18] hover:bg-[#f5ead4] hover:border-[#c9a84c] active:scale-[0.98]",
    ghost:     "px-4 py-2 rounded-lg text-[#8a8070] hover:bg-[#f3efe8] hover:text-[#0f0e0c] active:scale-[0.98]",
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled}
      className={`${base} ${variants[variant] ?? variants.primary} ${className}`}>
      {children}
    </button>
  );
}

// ─── Input ───────────────────────────────────────────
export function Input({ label, id, error, className = "", ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-xs font-medium uppercase tracking-widest text-[#8a8070]">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`bg-[#f3efe8] border border-transparent rounded-lg px-4 py-2.5 text-sm text-[#0f0e0c] placeholder:text-[#b8ae9e] focus:outline-none focus:border-[#c9a84c] focus:bg-[#faf8f4] transition-all duration-200 ${error ? "border-red-400 bg-red-50/50" : ""} ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-red-500 mt-0.5">{error}</p>}
    </div>
  );
}

// ─── Card ────────────────────────────────────────────
export function Card({ children, className = "" }) {
  return (
    <div className={`bg-[#faf8f4] rounded-2xl border border-[rgba(201,168,76,0.15)] shadow-[0_2px_20px_rgba(15,14,12,0.06)] ${className}`}>
      {children}
    </div>
  );
}

// ─── Badge ───────────────────────────────────────────
export function Badge({ children, color = "gold" }) {
  const colors = {
    gold:   "bg-[#f5ead4] text-[#8a6020] border border-[rgba(201,168,76,0.3)]",
    green:  "bg-emerald-50 text-emerald-700 border border-emerald-200",
    red:    "bg-red-50 text-red-700 border border-red-200",
    stone:  "bg-[#f3efe8] text-[#8a8070] border border-[rgba(201,168,76,0.15)]",
    blue:   "bg-sky-50 text-sky-700 border border-sky-200",
    amber:  "bg-[#f5ead4] text-[#8a6020] border border-[rgba(201,168,76,0.3)]",
    purple: "bg-violet-50 text-violet-700 border border-violet-200",
  };
  return (
    <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium font-body ${colors[color] ?? colors.stone}`}>
      {children}
    </span>
  );
}

// ─── Modal ───────────────────────────────────────────
export function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#0f0e0c]/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#faf8f4] rounded-2xl shadow-2xl w-full max-w-lg animate-fade-in border border-[rgba(201,168,76,0.2)] overflow-hidden">
        <div className="bg-[#0f0e0c] px-6 py-4 flex justify-between items-center">
          <h2 className="font-display text-lg font-semibold text-[#faf8f4]">{title}</h2>
          <button onClick={onClose} className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70 hover:text-white transition text-sm leading-none">
            ×
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

// ─── Table ───────────────────────────────────────────
export function Table({ heads, children }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm font-body">
        <thead>
          <tr className="bg-[#f3efe8]">
            {heads.map((h) => (
              <th key={h} className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-widest text-[#8a8070]">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function Tr({ children, className = "" }) {
  return <tr className={`border-b border-[rgba(201,168,76,0.1)] hover:bg-[#f5ead4]/40 transition-colors ${className}`}>{children}</tr>;
}

export function Td({ children, className = "" }) {
  return <td className={`py-3.5 px-4 text-[#1e1c18] ${className}`}>{children}</td>;
}

// ─── Loading Spinner ─────────────────────────────────
export function Spinner() {
  return (
    <div className="flex justify-center items-center py-16">
      <div className="relative w-10 h-10">
        <div className="absolute inset-0 rounded-full border-2 border-[rgba(201,168,76,0.2)]" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#c9a84c] animate-spin" />
      </div>
    </div>
  );
}

// ─── Empty State ─────────────────────────────────────
export function Empty({ message = "Tidak ada data" }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-[#b8ae9e]">
      <div className="w-14 h-14 rounded-2xl bg-[#f3efe8] border border-[rgba(201,168,76,0.2)] flex items-center justify-center mb-4">
        <svg className="w-6 h-6 text-[#c9a84c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0H4" />
        </svg>
      </div>
      <p className="text-sm font-medium text-[#8a8070]">{message}</p>
    </div>
  );
}

// ─── Select ──────────────────────────────────────────
export function Select({ label, id, options = [], error, className = "", ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label htmlFor={id} className="text-xs font-medium uppercase tracking-widest text-[#8a8070]">{label}</label>}
      <select
        id={id}
        className={`bg-[#f3efe8] border border-transparent rounded-lg px-4 py-2.5 text-sm text-[#0f0e0c] focus:outline-none focus:border-[#c9a84c] focus:bg-[#faf8f4] transition-all duration-200 cursor-pointer appearance-none ${error ? "border-red-400" : ""} ${className}`}
        {...props}
      >
        <option value="">— Pilih —</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      {error && <p className="text-xs text-red-500 mt-0.5">{error}</p>}
    </div>
  );
}

// ─── Textarea ────────────────────────────────────────
export function Textarea({ label, id, error, rows = 4, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label htmlFor={id} className="text-xs font-medium uppercase tracking-widest text-[#8a8070]">{label}</label>}
      <textarea
        id={id}
        rows={rows}
        className={`bg-[#f3efe8] border border-transparent rounded-lg px-4 py-2.5 text-sm text-[#0f0e0c] placeholder:text-[#b8ae9e] focus:outline-none focus:border-[#c9a84c] focus:bg-[#faf8f4] transition-all duration-200 resize-none ${error ? "border-red-400" : ""}`}
        {...props}
      />
      {error && <p className="text-xs text-red-500 mt-0.5">{error}</p>}
    </div>
  );
}
