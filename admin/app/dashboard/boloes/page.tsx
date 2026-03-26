"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Bolao = {
  id: string;
  name: string;
  prize: string;
  prize_amount: number;
  type: "public" | "private";
  status: "draft" | "active" | "finished";
  starts_at: string;
  ends_at: string;
  max_participants: number | null;
};

const EMPTY: Omit<Bolao, "id"> = {
  name: "", prize: "", prize_amount: 0, type: "public",
  status: "draft", starts_at: "", ends_at: "", max_participants: null,
};

const STATUS_MAP = { draft: "badge-draft", active: "badge-active", finished: "badge-finished" };
const STATUS_LABEL = { draft: "Rascunho", active: "Ativo", finished: "Encerrado" };

export default function BoloesPage() {
  const [boloes, setBoloes] = useState<Bolao[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<Omit<Bolao, "id">>(EMPTY);
  const [editId, setEditId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const { data } = await supabase.from("boloes").select("*").order("created_at", { ascending: false });
    setBoloes((data as Bolao[]) ?? []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setForm(EMPTY); setEditId(null); setShowModal(true); };
  const openEdit = (b: Bolao) => {
    setForm({ name: b.name, prize: b.prize, prize_amount: b.prize_amount, type: b.type, status: b.status,
      starts_at: b.starts_at?.slice(0, 16) ?? "", ends_at: b.ends_at?.slice(0, 16) ?? "", max_participants: b.max_participants });
    setEditId(b.id); setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.name || !form.prize || !form.starts_at || !form.ends_at) return alert("Preencha os campos obrigatórios.");
    setSaving(true);
    if (editId) {
      await supabase.from("boloes").update(form).eq("id", editId);
    } else {
      await supabase.from("boloes").insert(form);
    }
    setSaving(false); setShowModal(false); load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Excluir este bolão?")) return;
    await supabase.from("boloes").delete().eq("id", id);
    load();
  };

  const fmt = (d: string) => d ? new Date(d).toLocaleDateString("pt-BR") : "—";

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Bolões</h1>
          <p className="text-gray-400 text-sm mt-1">{boloes.length} bolões cadastrados</p>
        </div>
        <button onClick={openCreate} className="btn-neon">+ Novo Bolão</button>
      </div>

      <div className="card overflow-hidden p-0">
        {loading ? (
          <div className="p-8 text-center text-neon-green animate-pulse">Carregando...</div>
        ) : boloes.length === 0 ? (
          <div className="p-8 text-center text-gray-500">Nenhum bolão ainda.</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/8 bg-dark-200">
                {["Nome", "Prêmio", "Tipo", "Status", "Início", "Fim", ""].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-gray-400 font-medium text-xs">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {boloes.map((b) => (
                <tr key={b.id} className="table-row">
                  <td className="px-4 py-3 font-medium text-white">{b.name}</td>
                  <td className="px-4 py-3 text-neon-yellow font-bold">{b.prize}</td>
                  <td className="px-4 py-3 text-gray-400">{b.type === "public" ? "🌐 Público" : "🔒 Privado"}</td>
                  <td className="px-4 py-3">
                    <span className={STATUS_MAP[b.status]}>{STATUS_LABEL[b.status]}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-400">{fmt(b.starts_at)}</td>
                  <td className="px-4 py-3 text-gray-400">{fmt(b.ends_at)}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(b)} className="text-xs text-neon-green hover:underline">Editar</button>
                      <button onClick={() => handleDelete(b.id)} className="text-xs text-red-400 hover:underline">Excluir</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-dark-100 border border-white/10 rounded-2xl w-full max-w-lg p-6 flex flex-col gap-4">
            <h2 className="text-lg font-bold text-white">{editId ? "Editar Bolão" : "Novo Bolão"}</h2>

            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 flex flex-col gap-1">
                <label className="text-xs text-gray-400">Nome *</label>
                <input className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Bolão da Semana" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-400">Prêmio (texto) *</label>
                <input className="input-field" value={form.prize} onChange={(e) => setForm({ ...form, prize: e.target.value })} placeholder="R$ 50.000" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-400">Valor do Prêmio</label>
                <input type="number" className="input-field" value={form.prize_amount} onChange={(e) => setForm({ ...form, prize_amount: Number(e.target.value) })} />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-400">Tipo</label>
                <select className="input-field" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as any })}>
                  <option value="public">Público</option>
                  <option value="private">Privado</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-400">Status</label>
                <select className="input-field" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as any })}>
                  <option value="draft">Rascunho</option>
                  <option value="active">Ativo</option>
                  <option value="finished">Encerrado</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-400">Início *</label>
                <input type="datetime-local" className="input-field" value={form.starts_at} onChange={(e) => setForm({ ...form, starts_at: e.target.value })} />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-400">Fim *</label>
                <input type="datetime-local" className="input-field" value={form.ends_at} onChange={(e) => setForm({ ...form, ends_at: e.target.value })} />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-400">Máx. participantes</label>
                <input type="number" className="input-field" value={form.max_participants ?? ""} onChange={(e) => setForm({ ...form, max_participants: e.target.value ? Number(e.target.value) : null })} placeholder="Sem limite" />
              </div>
            </div>

            <div className="flex gap-3 mt-2">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2 rounded-lg border border-white/10 text-gray-400 hover:text-white text-sm transition-all">Cancelar</button>
              <button onClick={handleSave} disabled={saving} className="flex-1 btn-neon py-2 disabled:opacity-50">{saving ? "Salvando..." : "Salvar"}</button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .input-field {
          background: #222;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px;
          padding: 8px 12px;
          color: white;
          font-size: 14px;
          outline: none;
          width: 100%;
        }
        .input-field:focus { border-color: rgba(57,255,20,0.4); }
      `}</style>
    </div>
  );
}
