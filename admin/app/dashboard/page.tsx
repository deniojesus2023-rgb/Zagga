"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Stats = {
  totalUsers: number;
  totalBoloes: number;
  activeBoloes: number;
  totalPalpites: number;
  totalJogos: number;
  totalOfertas: number;
};

type RecentBolao = {
  id: string;
  name: string;
  status: string;
  prize: string;
  ends_at: string;
};

type TopUser = {
  id: string;
  username: string;
  points: number;
};

function StatCard({ icon, label, value, sub, color = "neon" }: {
  icon: string; label: string; value: string | number; sub?: string; color?: "neon" | "yellow" | "red";
}) {
  const colors = {
    neon: "text-neon-green border-neon-green/20 bg-neon-green/5",
    yellow: "text-neon-yellow border-neon-yellow/20 bg-neon-yellow/5",
    red: "text-neon-red border-neon-red/20 bg-neon-red/5",
  };
  return (
    <div className={`card border ${colors[color]} flex flex-col gap-2`}>
      <div className="flex items-center justify-between">
        <span className="text-2xl">{icon}</span>
        <span className="text-xs text-gray-500">{label}</span>
      </div>
      <div className="text-3xl font-black">{value}</div>
      {sub && <div className="text-xs text-gray-500">{sub}</div>}
    </div>
  );
}

const STATUS_BADGE: Record<string, string> = {
  active: "badge-active",
  finished: "badge-finished",
  draft: "badge-draft",
};
const STATUS_LABEL: Record<string, string> = {
  active: "Ativo",
  finished: "Encerrado",
  draft: "Rascunho",
};

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({
    totalUsers: 0, totalBoloes: 0, activeBoloes: 0,
    totalPalpites: 0, totalJogos: 0, totalOfertas: 0,
  });
  const [recentBoloes, setRecentBoloes] = useState<RecentBolao[]>([]);
  const [topUsers, setTopUsers] = useState<TopUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [
        { count: users },
        { count: boloes },
        { count: activeBoloes },
        { count: palpites },
        { count: jogos },
        { count: ofertas },
        { data: recentBoloesData },
        { data: topUsersData },
      ] = await Promise.all([
        supabase.from("profiles").select("*", { count: "exact", head: true }),
        supabase.from("boloes").select("*", { count: "exact", head: true }),
        supabase.from("boloes").select("*", { count: "exact", head: true }).eq("status", "active"),
        supabase.from("palpites").select("*", { count: "exact", head: true }),
        supabase.from("jogos").select("*", { count: "exact", head: true }),
        supabase.from("ofertas").select("*", { count: "exact", head: true }).eq("is_active", true),
        supabase.from("boloes").select("id,name,status,prize,ends_at").order("created_at", { ascending: false }).limit(5),
        supabase.from("profiles").select("id,username,points").order("points", { ascending: false }).limit(5),
      ]);

      setStats({
        totalUsers: users ?? 0,
        totalBoloes: boloes ?? 0,
        activeBoloes: activeBoloes ?? 0,
        totalPalpites: palpites ?? 0,
        totalJogos: jogos ?? 0,
        totalOfertas: ofertas ?? 0,
      });
      setRecentBoloes((recentBoloesData as RecentBolao[]) ?? []);
      setTopUsers((topUsersData as TopUser[]) ?? []);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-neon-green animate-pulse text-lg font-bold">Carregando...</div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">Visão geral do Zagga</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        <StatCard icon="👥" label="Usuários" value={stats.totalUsers} sub="registrados" />
        <StatCard icon="🏆" label="Bolões" value={stats.totalBoloes} sub={`${stats.activeBoloes} ativos`} color="yellow" />
        <StatCard icon="⚽" label="Jogos" value={stats.totalJogos} sub="cadastrados" />
        <StatCard icon="🎯" label="Palpites" value={stats.totalPalpites} sub="total" color="neon" />
        <StatCard icon="💰" label="Ofertas Ativas" value={stats.totalOfertas} sub="FTD" color="yellow" />
        <StatCard icon="📊" label="Bolões Ativos" value={stats.activeBoloes} sub="em andamento" color="neon" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Bolões Recentes */}
        <div className="card">
          <h2 className="font-bold text-white mb-4">Bolões Recentes</h2>
          {recentBoloes.length === 0 ? (
            <p className="text-gray-500 text-sm">Nenhum bolão cadastrado ainda.</p>
          ) : (
            <div className="flex flex-col gap-2">
              {recentBoloes.map((b) => (
                <div key={b.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-white">{b.name}</p>
                    <p className="text-xs text-gray-500">{b.prize}</p>
                  </div>
                  <span className={STATUS_BADGE[b.status] ?? "badge-draft"}>
                    {STATUS_LABEL[b.status] ?? b.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Top Usuários */}
        <div className="card">
          <h2 className="font-bold text-white mb-4">Top Usuários</h2>
          {topUsers.length === 0 ? (
            <p className="text-gray-500 text-sm">Nenhum usuário ainda.</p>
          ) : (
            <div className="flex flex-col gap-2">
              {topUsers.map((u, i) => (
                <div key={u.id} className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
                  <span className="text-lg">{["🥇", "🥈", "🥉", "4️⃣", "5️⃣"][i]}</span>
                  <span className="flex-1 text-sm font-medium text-white">{u.username ?? "—"}</span>
                  <span className="text-neon-green font-bold text-sm">{u.points} pts</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
