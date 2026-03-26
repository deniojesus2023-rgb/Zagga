"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;

      const { data: profile } = await supabase
        .from("profiles")
        .select("is_admin")
        .eq("id", data.user.id)
        .single();

      if (!profile?.is_admin) {
        await supabase.auth.signOut();
        throw new Error("Acesso restrito a administradores.");
      }
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Erro ao entrar.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-900 px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-end justify-center gap-1 mb-2">
            <span className="text-6xl font-black text-neon-green neon-text leading-none">Z</span>
            <span className="text-3xl font-extrabold text-white mb-1 tracking-widest">AGGA</span>
          </div>
          <p className="text-gray-400 text-sm">Painel Administrativo</p>
        </div>

        <form onSubmit={handleLogin} className="card gap-4 flex flex-col">
          <h1 className="text-lg font-bold text-white">Entrar</h1>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-3 py-2 rounded-lg">
              {error}
            </div>
          )}

          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400 font-medium">E-mail</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-dark-200 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-neon-green/50 focus:shadow-neon-sm transition-all"
              placeholder="admin@zagga.com"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400 font-medium">Senha</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="bg-dark-200 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-neon-green/50 focus:shadow-neon-sm transition-all"
              placeholder="••••••••"
            />
          </div>

          <button type="submit" disabled={loading} className="btn-neon w-full py-3 mt-1 disabled:opacity-50">
            {loading ? "Entrando..." : "Entrar no Painel"}
          </button>
        </form>
      </div>
    </div>
  );
}
