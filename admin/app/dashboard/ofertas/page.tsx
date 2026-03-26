"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Oferta = {
  id: string;
  title: string;
  description: string;
  prize_text: string;
  badge_text: string;
  cta_text: string;
  url: string;
  is_main: boolean;
  is_active: boolean;
  order_index: number;
};

const EMPTY: Omit<Oferta, "id"> = {
  title: "", description: "", prize_text: "", badge_text: "",
  cta_text: "Depositar Agora", url: "", is_main: false, is_active: true, order_index: 0,
};

export default function OfertasPage() {
  const [ofertas, setOfertas] = useState<Oferta[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<Omit<Oferta, "id">>(EMPTY);
  const [editId, setEditId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const { data } = await supabase.from("ofertas").select("*").order("order_index");
    setOfertas((data as Oferta[]) ?? []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setForm(EMPTY); setEditId(null); setShowModal(true); };
  const openEdit = (o: Oferta) => {
    setForm({ title: o.title, description: o.description, prize_text: o.prize_text,
      badge_text: o.badge_text, cta_text: o.cta_text, url: o.url,
      is_main: o.is_main, is_active: o.is_active, order_index: o.order_index });
    setEditId(o.id); setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.title || !form.url) return alert("Preencha título e URL.");
    setSaving(true);
    if (editId) await supabase.from("ofertas").update(form).eq("id", editId);
    else await supabase.from("ofertas").insert(form);
    setSaving(false); setShowModal(false); load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Excluir esta oferta?")) return;
    await supabase.from("ofertas").delete().eq("id", id);
    load();
  };

  const toggleActive = async (o: Oferta) => {
    await supabase.from("ofertas").update({ is_active: !o.is_active }).eq("id", o.id);
    load();
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Ofertas / FTD</h1>
          <p className="text-gray-400 text-sm mt-1">{ofertas.filter((o) => o.is_active).length} ativas de {ofertas.length}</p>
        </div>
        <button onClick={openCreate} className="btn-neon">+ Nova Oferta</button>
      </div>

      {loading ? (
        <div className="card p-8 text-center text-neon-green animate-pulse">Carregando...</div>
      ) : (
        <div className="flex flex-col gap-4">
          {ofertas.length === 0 && (
            <div className="card p-8 text-center text-gray-500">Nenhuma oferta cadastrada.</div>
          )}
          {ofertas.map((o) => (
            <div key={o.id} className={`card flex gap-4 items-start border ${o.is_main ? "border-neon-yellow/30 bg-neon-yellow/5" : "border-white/8"} ${!o.is_active ? "opacity-50" : ""}`}>
              <div className="flex flex-col items-center gap-1 min-w-[48px]">
                <span className="text-2xl">{o.is_main ? "⭐" : "💰"}</span>
                <span className="text-xs text-gray-500">#{o.order_index}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h3 className="font-bold text-white">{o.title}</h3>
                  {o.is_main && <span className="text-xs bg-neon-yellow/10 text-neon-yellow border border-neon-yellow/30 px-2 py-0.5 rounded-full">Principal</span>}
                  {o.is_active
                    ? <span className="badge-active">Ativa</span>
                    : <span className="badge-finished">Inativa</span>}
                </div>
                <p className="text-sm text-gray-400 mb-2 line-clamp-2">{o.description}</p>
                <div className="flex gap-4 text-xs text-gray-500 flex-wrap">
                  <span>🏆 <span className="text-neon-yellow font-bold">{o.prize_text}</span></span>
                  <span>🏷️ {o.badge_text}</span>
                  <span>🔘 {o.cta_text}</span>
                  <span className="truncate max-w-[200px]">🔗 {o.url}</span>
                </div>
              </div>
              <div className="flex flex-col gap-2 min-w-[80px]">
                <button onClick={() => openEdit(o)} className="text-xs text-neon-green hover:underline text-right">Editar</button>
                <button onClick={() => toggleActive(o)} className="text-xs text-neon-yellow hover:underline text-right">
                  {o.is_active ? "Desativar" : "Ativar"}
                </button>
                <button onClick={() => handleDelete(o.id)} className="text-xs text-red-400 hover:underline text-right">Excluir</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-dark-100 border border-white/10 rounded-2xl w-full max-w-lg p-6 flex flex-col gap-4 my-4">
            <h2 className="text-lg font-bold text-white">{editId ? "Editar Oferta" : "Nova Oferta"}</h2>

            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 flex flex-col gap-1">
                <label className="text-xs text-gray-400">Título *</label>
                <input className="input-field" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Bolão VIP" />
              </div>
              <div className="col-span-2 flex flex-col gap-1">
                <label className="text-xs text-gray-400">Descrição</label>
                <textarea className="input-field resize-none" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Faça seu primeiro depósito e..." />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-400">Texto do Prêmio</label>
                <input className="input-field" value={form.prize_text} onChange={(e) => setForm({ ...form, prize_text: e.target.value })} placeholder="R$ 50.000" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-400">Badge</label>
                <input className="input-field" value={form.badge_text} onChange={(e) => setForm({ ...form, badge_text: e.target.value })} placeholder="⭐ OFERTA ESPECIAL" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-400">Texto do botão</label>
                <input className="input-field" value={form.cta_text} onChange={(e) => setForm({ ...form, cta_text: e.target.value })} placeholder="Depositar Agora" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-400">Ordem</label>
                <input type="number" className="input-field" value={form.order_index} onChange={(e) => setForm({ ...form, order_index: Number(e.target.value) })} />
              </div>
              <div className="col-span-2 flex flex-col gap-1">
                <label className="text-xs text-gray-400">URL de destino *</label>
                <input className="input-field" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://parceiro.com/ftd" />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="is_main" checked={form.is_main} onChange={(e) => setForm({ ...form, is_main: e.target.checked })} className="accent-neon-green" />
                <label htmlFor="is_main" className="text-sm text-gray-300">Oferta principal</label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="is_active" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} className="accent-neon-green" />
                <label htmlFor="is_active" className="text-sm text-gray-300">Ativa</label>
              </div>
            </div>

            <div className="flex gap-3 mt-2">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2 rounded-lg border border-white/10 text-gray-400 hover:text-white text-sm">Cancelar</button>
              <button onClick={handleSave} disabled={saving} className="flex-1 btn-neon py-2 disabled:opacity-50">{saving ? "Salvando..." : "Salvar"}</button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .input-field {
          background: #222; border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px; padding: 8px 12px; color: white;
          font-size: 14px; outline: none; width: 100%;
        }
        .input-field:focus { border-color: rgba(57,255,20,0.4); }
      `}</style>
    </div>
  );
}
