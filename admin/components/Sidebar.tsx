"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: "📊", exact: true },
  { href: "/dashboard/boloes", label: "Bolões", icon: "🏆" },
  { href: "/dashboard/jogos", label: "Jogos", icon: "⚽" },
  { href: "/dashboard/usuarios", label: "Usuários", icon: "👥" },
  { href: "/dashboard/palpites", label: "Palpites", icon: "🎯" },
  { href: "/dashboard/ofertas", label: "Ofertas / FTD", icon: "💰" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  return (
    <aside className="w-56 min-h-screen bg-dark-400 border-r border-white/5 flex flex-col">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/5">
        <div className="flex items-end gap-1">
          <span className="text-3xl font-black text-neon-green neon-text leading-none">Z</span>
          <span className="text-base font-extrabold text-white mb-0.5 tracking-widest">AGGA</span>
        </div>
        <p className="text-xs text-gray-500 mt-0.5">Painel Admin</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.href, item.exact);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                active
                  ? "bg-neon-green/10 text-neon-green border border-neon-green/20"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
              {active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-neon-green shadow-neon-sm" />}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-white/5">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-500 hover:text-red-400 hover:bg-red-500/5 transition-all"
        >
          <span>🚪</span> Sair
        </button>
      </div>
    </aside>
  );
}
