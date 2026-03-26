"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Bolao = { id: string; name: string };
type Jogo = {
  id: string; bolao_id: string; home_team: string; away_team: string;
  match_date: string; result_home: number | null; result_away: number | null;
  status: "scheduled" | "live" | "finished";
};

const STATUS_BADGE: Record<string, string> = {
  scheduled: "bg-blue-500/10 text-blue-400 border border-blue-500/30 text-xs px-2 py-0.5 rounded-full font-semibold",
  live: "bg-neon-red/10 text-neon-red border border-neon-red/30 text-xs px-2 py-0.5 rounded-full font-semibold animate-pulse",
  finished: "badge-finished",
};
const STATUS_LABEL: Record<string, string> = { scheduled: "Agendado", live: "🔴 Ao Vivo", finished: "Finalizado" };

const EMPTY_FORM = { bolao_id: "", home_team: "", away_team: "", match_date: "", status: "scheduled" as const };

export default function JogosPage() {
  const [jogos, setJogos] = useState<Jogo[]>([]);
  const [boloes, setBoloes] = useState<Bolao[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showResult, setShowResult] = useState<Jogo | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState<string | null>(null);
  const [result, setResult] = useState({ home: "", away: "" });
  const [saving, setSaving] = useState(false);
  const [filterBolao, setFilterBolao] = useState("");

  const load = async () => {
    const [{ data: j }, { data: b }] = await Promise.all([
      supabase.from("jogos").select("*").order("match_date"),
      supabase.from("boloes").select("id,name").eq("status", "active"),
    ]);
    setJogos((j as Jogo[]) ?? []);
    setBoloes((b as Bolao[]) ?? []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setForm(EMPTY_FORM); setEditId(null); setShowModal(true); };
  const openEdit = (j: Jogo) => {
    setForm({ bolao_id: j.bolao_id, home_team: j.home_team, away_team: j.away_team,
      match_date: j.match_date?.slice(0, 16) ?? "", status: j.status });
    setEditId(j.id); setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.bolao_id || !form.home_team || !form.away_team || !form.match_date)
      return alert("Preencha os campos obrigatórios.");
    setSaving(true);
    if (editId) await supabase.from("jogos").update(form).eq("id", editId);
    else await supabase.from("jogos").insert(form);
    setSaving(false); setShowModal(false); load();
  };

  const handleResult = async () => {
    if (!showResult || result.home === "" || result.away === "") return alert("Preencha o placar.");
    setSaving(true);
    await supabase.rpc("processar_resultado", {
      p_jogo_id: showResult.id,
      p_result_home: Number(result.home),
      p_result_away: Number(result.away),
    });
    setSaving(false); setShowResult(null); setResult({ home: "", away: "" }); load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Excluir este jogo?")) return;
    await supabase.from("jogos").delete().eq("id", id);
    load();
  };

  const filtered = filterBolao ? jogos.filter((j) => j.bolao_id === filterBolao) : jogos;
  const bolaoName = (id: string) => boloes.find((b) => b.id === id)?.name ?? id.slice(0, 8) + "…";
  const fmt = (d: string) => d ? new Date(d).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "—";

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Jogos</h1>
          <p className="text-gray-400 text-sm mt-1">{filtered.length} jogos</p>
        </div>
        <div className="flex gap-3">
          <select
            className="bg-dark-100 border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-300 outline-none"
            value={filterBolao}
            onChange={(e) => setFilterBolao(e.target.value)}
          >
            <option value="">Todos os bolões</option>
            {boloes.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
          <button onClick={openCreate} className="btn-neon">+ Novo Jogo</button>
        </div>
      </div>

      <div className="card overflow-hidden p-0">
        {loading ? (
          <div className="p-8 text-center text-neon-green animate-pulse">Carregando...</div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center text-gray-500">Nenhum jogo cadastrado.</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/8 bg-dark-200">
                {["Bolão", "Jogo", "Data", "Placar", "Status", ""].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-gray-400 font-medium text-xs">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((j) => (
                <tr key={j.id} className="table-row">
                  <td className="px-4 py-3 text-gray-400 text-xs">{bolaoName(j.bolao_id)}</td>
                  <td className="px-4 py-3 font-medium text-white">{j.home_team} <span className="text-gray-500">vs</span> {j.away_team}</td>
                  <td className="px-4 py-3 text-gray-400">{fmt(j.match_date)}</td>
                  <td className="px-4 py-3">
                    {j.status === "finished" && j.result_home !== null
                      ? <span className="font-bold text-neon-green">{j.result_home} × {j.result_away}</span>
                      : <span className="text-gray-600">—</span>}
                  </td>
                  <td className="px-4 py-3">
                    <span className={STATUS_BADGE[j.status]}>{STATUS_LABEL[j.status]}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(j)} className="text-xs text-neon-green hover:underline">Editar</button>
                      {j.status !== "finished" && (
                        <button onClick={() => { setShowResult(j); setResult({ home: "", away: "" }); }} className="text-xs text-neon-yellow hover:underline">Resultado</button>
                      )}
                      <button onClick={() => handleDelete(j.id)} className="text-xs text-red-400 hover:underline">Excluir</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal Criar/Editar */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-dark-100 border border-white/10 rounded-2xl w-full max-w-md p-6 flex flex-col gap-4">
            <h2 className="text-lg font-bold text-white">{editId ? "Editar Jogo" : "Novo Jogo"}</h2>
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 flex flex-col gap-1">
                <label className="text-xs text-gray-400">Bolão *</label>
                <select className="input-field" value={form.bolao_id} onChange={(e) => setForm({ ...form, bolao_id: e.target.value })}>
                  <option value="">Selecione...</option>
                  {boloes.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-400">Time da Casa *</label>
                <input className="input-field" value={form.home_team} onChange={(e) => setForm({ ...form, home_team: e.target.value })} placeholder="Flamengo" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-400">Time Visitante *</label>
                <input className="input-field" value={form.away_team} onChange={(e) => setForm({ ...form, away_team: e.target.value })} placeholder="Palmeiras" />
              </div>
              <div className="col-span-2 flex flex-col gap-1">
                <label className="text-xs text-gray-400">Data/Hora *</label>
                <input type="datetime-local" className="input-field" value={form.match_date} onChange={(e) => setForm({ ...form, match_date: e.target.value })} />
              </div>
              <div className="col-span-2 flex flex-col gap-1">
                <label className="text-xs text-gray-400">Status</label>
                <select className="input-field" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as any })}>
                  <option value="scheduled">Agendado</option>
                  <option value="live">Ao Vivo</option>
                  <option value="finished">Finalizado</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-2">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2 rounded-lg border border-white/10 text-gray-400 hover:text-white text-sm">Cancelar</button>
              <button onClick={handleSave} disabled={saving} className="flex-1 btn-neon py-2 disabled:opacity-50">{saving ? "Salvando..." : "Salvar"}</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Resultado */}
      {showResult && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-dark-100 border border-white/10 rounded-2xl w-full max-w-sm p-6 flex flex-col gap-4">
            <h2 className="text-lg font-bold text-white">Registrar Resultado</h2>
            <p className="text-sm text-gray-400">{showResult.home_team} vs {showResult.away_team}</p>
            <div className="flex gap-4 items-center">
              <div className="flex-1 flex flex-col gap-1">
                <label className="text-xs text-gray-400">{showResult.home_team}</label>
                <input type="number" min="0" className="input-field text-center text-xl font-bold" value={result.home} onChange={(e) => setResult({ ...result, home: e.target.value })} placeholder="0" />
              </div>
              <span className="text-2xl font-black text-gray-500 mt-4">×</span>
              <div className="flex-1 flex flex-col gap-1">
                <label className="text-xs text-gray-400">{showResult.away_team}</label>
                <input type="number" min="0" className="input-field text-center text-xl font-bold" value={result.away} onChange={(e) => setResult({ ...result, away: e.target.value })} placeholder="0" />
              </div>
            </div>
            <p className="text-xs text-gray-500">Ao salvar, os palpites serão corrigidos e pontos distribuídos automaticamente.</p>
            <div className="flex gap-3">
              <button onClick={() => setShowResult(null)} className="flex-1 py-2 rounded-lg border border-white/10 text-gray-400 hover:text-white text-sm">Cancelar</button>
              <button onClick={handleResult} disabled={saving} className="flex-1 btn-neon py-2 disabled:opacity-50">{saving ? "Processando..." : "Confirmar"}</button>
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
