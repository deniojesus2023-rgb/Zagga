import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zagga Admin",
  description: "Painel de controle - Zagga App de Bolão",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-dark-900 text-white antialiased">
        {children}
      </body>
    </html>
  );
}
