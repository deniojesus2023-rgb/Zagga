"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Palpite = {
  id: string;
  user_id: string;
  bolao_id: string;
  prediction: "home" | "draw" | "away";
  is_correct: boolean | null;
  points_earned: number;
  created_at: string;
  profiles: { username: string | null };
  jogos: { home_team: string; away_team: string };
  boloes: { name: string };
};

const PRED_LABEL: Record<string, string> = { home: "🏠 Casa", draw: "🤝 Empate", away: "✈️ Fora" };

export default function PalpitesPage() {
  const [palpites, setPalpites] = useState<Palpite[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const PAGE_SIZE = 20;

  const load = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("palpites")
      .select("*, profiles(username), jogos(home_team,away_team), boloes(name)")
      .order("created_at", { ascending: false })
      .range(page * PAGE_SIZE, (page + 1) * PAGE_SIZE - 1);
    setPalpites((data as Palpite[]) ?? []);
    setLoading(false);
  };

  useEffect(() => { load(); }, [page]);

  const correctCount = palpites.filter((p) => p.is_correct === true).length;
  const wrongCount = palpites.filter((p) => p.is_correct === false).length;
  const pendingCount = palpites.filter((p) => p.is_correct === null).length;
  const fmt = (d: string) => new Date(d).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Palpites</h1>
        <p className="text-gray-400 text-sm mt-1">Histórico de palpites dos usuários</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card border border-neon-green/10 bg-neon-green/5">
          <div className="text-2xl font-black text-neon-green">{correctCount}</div>
          <div className="text-xs text-gray-500 mt-1">✓ Acertos nesta página</div>
        </div>
        <div className="card border border-red-500/10 bg-red-500/5">
          <div className="text-2xl font-black text-neon-red">{wrongCount}</div>
          <div className="text-xs text-gray-500 mt-1">✗ Erros nesta página</div>
        </div>
        <div className="card border border-white/8">
          <div className="text-2xl font-black text-gray-400">{pendingCount}</div>
          <div className="text-xs text-gray-500 mt-1">⏳ Pendentes</div>
        </div>
      </div>

      <div className="card overflow-hidden p-0">
        {loading ? (
          <div className="p-8 text-center text-neon-green animate-pulse">Carregando...</div>
        ) : palpites.length === 0 ? (
          <div className="p-8 text-center text-gray-500">Nenhum palpite ainda.</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/8 bg-dark-200">
                {["Usuário", "Jogo", "Bolão", "Palpite", "Resultado", "Pontos", "Data"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-gray-400 font-medium text-xs">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {palpites.map((p) => (
                <tr key={p.id} className="table-row">
                  <td className="px-4 py-3 font-medium text-white">{p.profiles?.username ?? "—"}</td>
                  <td className="px-4 py-3 text-gray-300 text-xs">{p.jogos?.home_team} vs {p.jogos?.away_team}</td>
                  <td className="px-4 py-3 text-gray-400 text-xs">{p.boloes?.name ?? "—"}</td>
                  <td className="px-4 py-3 text-white font-medium">{PRED_LABEL[p.prediction]}</td>
                  <td className="px-4 py-3">
                    {p.is_correct === null
                      ? <span className="text-gray-500 text-xs">Pendente</span>
                      : p.is_correct
                      ? <span className="badge-active">✓ Acerto</span>
                      : <span className="text-xs bg-red-500/10 text-red-400 border border-red-500/30 px-2 py-0.5 rounded-full">✗ Erro</span>}
                  </td>
                  <td className="px-4 py-3">
                    <span className={p.points_earned > 0 ? "text-neon-green font-bold" : "text-gray-500"}>
                      {p.points_earned > 0 ? `+${p.points_earned}` : "0"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{fmt(p.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <button
          onClick={() => setPage(Math.max(0, page - 1))}
          disabled={page === 0}
          className="text-sm text-gray-400 hover:text-white disabled:opacity-30 transition-colors"
        >← Anterior</button>
        <span className="text-sm text-gray-500">Página {page + 1}</span>
        <button
          onClick={() => setPage(page + 1)}
          disabled={palpites.length < PAGE_SIZE}
          className="text-sm text-gray-400 hover:text-white disabled:opacity-30 transition-colors"
        >Próxima →</button>
      </div>
    </div>
  );
}
