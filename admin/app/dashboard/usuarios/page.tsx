"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type User = {
  id: string;
  username: string | null;
  points: number;
  is_admin: boolean;
  created_at: string;
};

export default function UsuariosPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [saving, setSaving] = useState<string | null>(null);

  const load = async () => {
    const { data } = await supabase.from("profiles").select("*").order("points", { ascending: false });
    setUsers((data as User[]) ?? []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const toggleAdmin = async (user: User) => {
    setSaving(user.id);
    await supabase.from("profiles").update({ is_admin: !user.is_admin }).eq("id", user.id);
    setSaving(null);
    load();
  };

  const resetPoints = async (user: User) => {
    if (!confirm(`Zerar pontos de "${user.username ?? "usuário"}"?`)) return;
    setSaving(user.id);
    await supabase.from("profiles").update({ points: 0 }).eq("id", user.id);
    setSaving(null);
    load();
  };

  const filtered = search
    ? users.filter((u) => u.username?.toLowerCase().includes(search.toLowerCase()) || u.id.includes(search))
    : users;

  const fmt = (d: string) => new Date(d).toLocaleDateString("pt-BR");
  const medals = ["🥇", "🥈", "🥉"];

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Usuários</h1>
          <p className="text-gray-400 text-sm mt-1">{users.length} registrados</p>
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por nome..."
          className="bg-dark-100 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none w-56 focus:border-neon-green/40 transition-colors"
        />
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card border border-neon-green/10 bg-neon-green/5">
          <div className="text-2xl font-black text-neon-green">{users.length}</div>
          <div className="text-xs text-gray-500 mt-1">Total de usuários</div>
        </div>
        <div className="card border border-yellow-500/10 bg-yellow-500/5">
          <div className="text-2xl font-black text-neon-yellow">{users.filter((u) => u.is_admin).length}</div>
          <div className="text-xs text-gray-500 mt-1">Administradores</div>
        </div>
        <div className="card border border-white/8">
          <div className="text-2xl font-black text-white">{users.reduce((s, u) => s + u.points, 0).toLocaleString()}</div>
          <div className="text-xs text-gray-500 mt-1">Total de pontos</div>
        </div>
      </div>

      <div className="card overflow-hidden p-0">
        {loading ? (
          <div className="p-8 text-center text-neon-green animate-pulse">Carregando...</div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center text-gray-500">Nenhum usuário encontrado.</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/8 bg-dark-200">
                {["#", "Usuário", "Pontos", "Admin", "Desde", "Ações"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-gray-400 font-medium text-xs">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((u, i) => (
                <tr key={u.id} className="table-row">
                  <td className="px-4 py-3 text-gray-500">
                    {i < 3 ? <span className="text-base">{medals[i]}</span> : <span className="text-gray-600">#{i + 1}</span>}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-neon-green/10 border border-neon-green/20 flex items-center justify-center text-neon-green text-xs font-bold">
                        {(u.username ?? "?")[0].toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium text-white">{u.username ?? "—"}</p>
                        <p className="text-xs text-gray-600">{u.id.slice(0, 8)}…</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-neon-green font-bold">{u.points.toLocaleString()}</span>
                    <span className="text-gray-500 text-xs ml-1">pts</span>
                  </td>
                  <td className="px-4 py-3">
                    {u.is_admin
                      ? <span className="badge-active">Admin</span>
                      : <span className="badge-finished">Usuário</span>}
                  </td>
                  <td className="px-4 py-3 text-gray-400">{fmt(u.created_at)}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => toggleAdmin(u)}
                        disabled={saving === u.id}
                        className="text-xs text-neon-green hover:underline disabled:opacity-40"
                      >
                        {u.is_admin ? "Remover admin" : "Tornar admin"}
                      </button>
                      <button
                        onClick={() => resetPoints(u)}
                        disabled={saving === u.id}
                        className="text-xs text-red-400 hover:underline disabled:opacity-40"
                      >
                        Zerar pts
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
