"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Package, Link2, Settings, ArrowLeft, LayoutDashboard } from "lucide-react";
import Logo from "./Logo";

const links = [
  { href: "/admin/products", label: "Productos", icon: Package },
  { href: "/admin/import", label: "Importar", icon: Link2 },
  { href: "/admin/settings", label: "Configuración", icon: Settings }
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-white/5 bg-surface-800">
      <div className="border-b border-white/5 p-6">
        <Link href="/" className="group">
          <div className="flex items-center gap-2">
            <div className="relative h-8 w-8 flex items-center justify-center rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 shadow-lg transition-transform group-hover:scale-105">
              <svg 
                viewBox="0 0 24 24" 
                fill="none" 
                className="text-sm text-black"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 5v14" stroke="currentColor" strokeWidth="3" />
                <path d="M18 5v14" stroke="currentColor" strokeWidth="3" />
                <path d="M6 8h12" stroke="currentColor" strokeWidth="2" />
                <path d="M6 16h12" stroke="currentColor" strokeWidth="2" />
                <rect x="4" y="3" width="4" height="4" rx="1" fill="currentColor" />
                <rect x="4" y="17" width="4" height="4" rx="1" fill="currentColor" />
                <rect x="16" y="3" width="4" height="4" rx="1" fill="currentColor" />
                <rect x="16" y="17" width="4" height="4" rx="1" fill="currentColor" />
              </svg>
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-white/20 to-transparent" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white">J&A Supplements</p>
              <p className="text-xs text-gray-500">Panel Admin</p>
            </div>
          </div>
        </Link>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {links.map((link) => {
          const isActive = pathname.startsWith(link.href);
          const Icon = link.icon;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-brand-500/10 text-brand-400 border border-brand-500/20"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon className={`h-5 w-5 ${isActive ? "text-brand-400" : ""}`} />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/5 p-4">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a la tienda
        </Link>
      </div>
    </aside>
  );
}
