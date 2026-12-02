"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "../../context/CartContext";
import { useState } from "react";
import { ShoppingCart, Menu, X, Home, Package, Settings, Snowflake, Gift } from "lucide-react";
import Logo from "./Logo";

const SNOWFLAKES = [...Array(18)].map((_, i) => ({
  left: (i * 53 + 7) % 100,
  delay: (i % 7) * 0.8,
  duration: 9 + (i % 5) * 2,
  size: 10 + (i % 3) * 5,
  opacity: 0.25 + (i % 4) * 0.15
}));

export default function Navbar() {
  const pathname = usePathname();
  const { cartCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <>
      <div className="bg-gradient-to-r from-brand-700 via-brand-600 to-brand-700 px-4 py-2 text-center text-xs font-semibold uppercase tracking-wider text-white sm:text-sm">
        <Gift className="mr-1 inline h-4 w-4 -translate-y-px" />
        Oferta Navidad: envíos especiales y descuentos por temporada
      </div>

      <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
        {SNOWFLAKES.map((flake, i) => (
          <Snowflake
            key={i}
            className="animate-snowfall absolute text-white"
            style={{
              left: `${flake.left}%`,
              top: 0,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              animationDelay: `${flake.delay}s`,
              animationDuration: `${flake.duration}s`
            }}
          />
        ))}
      </div>

      <nav className="sticky top-0 z-50 border-b border-white/5 bg-surface-900/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Logo />

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-gray-300 transition hover:text-brand-400"
          >
            <Home className="h-4 w-4" />
            Tienda
          </Link>
          <Link
            href="/cart"
            className="flex items-center gap-2 text-sm font-medium text-gray-300 transition hover:text-brand-400"
          >
            <ShoppingCart className="h-4 w-4" />
            Carrito
          </Link>
          <Link
            href="/admin"
            className="flex items-center gap-2 text-sm font-medium text-gray-400 transition hover:text-white"
          >
            <Settings className="h-4 w-4" />
            Admin
          </Link>
        </div>

        {/* Desktop Cart Button */}
        <div className="hidden md:block">
          <Link
            href="/cart"
            className="relative flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-brand-400 hover:shadow-glow"
          >
            <ShoppingCart className="h-5 w-5" />
            Carrito
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-bold text-black animate-pulse">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden rounded-lg p-2 text-gray-400 transition hover:bg-white/5 hover:text-white"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/5 bg-surface-800/95 backdrop-blur-xl">
          <div className="px-4 py-4 space-y-3">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-300 transition hover:bg-white/5 hover:text-white"
            >
              <Home className="h-5 w-5" />
              Tienda
            </Link>
            <Link
              href="/cart"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-300 transition hover:bg-white/5 hover:text-white"
            >
              <ShoppingCart className="h-5 w-5" />
              Carrito
              {cartCount > 0 && (
                <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-black">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-400 transition hover:bg-white/5 hover:text-white"
            >
              <Settings className="h-5 w-5" />
              Admin
            </Link>
          </div>
        </div>
      )}
      </nav>
    </>
  );
}
