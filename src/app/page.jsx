"use client";

import { useEffect, useState, useMemo } from "react";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/products/ProductCard";
import { MessageCircle, User, Search, Gift } from "lucide-react";
import ScrollReveal from "../components/ui/ScrollReveal";

const CATEGORIAS = [
  "all",
  "Proteína limpia",
  "Proteína Hipercalórica",
  "Vitaminas, Minerales Y Antioxidantes",
  "Hidratantes y Electrolitos",
  "Pre-Entreno",
  "Creatina",
  "Omega-3",
  "Colágeno Y Resveratrol",
  "Salud Intestinal",
  "Refuerzos para la testosterona"
];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoria, setCategoria] = useState("all");
  const [marca, setMarca] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [selectedContact, setSelectedContact] = useState("julian");
  const { addToCart } = useCart();

  async function loadProducts() {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (categoria !== "all") params.set("categoria", categoria);
      if (marca !== "all") params.set("marca", marca);

      console.log('Fetching products with params:', params.toString());
      const res = await fetch(`/api/products?${params}`);
      
      if (!res.ok) {
        console.error('API response not ok:', res.status, res.statusText);
        throw new Error(`API error: ${res.status}`);
      }
      
      const data = await res.json();
      console.log('Products data received:', data);
      setProducts(data.products || []);
    } catch (error) {
      console.error('Error loading products:', error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(loadProducts, 300);
    return () => clearTimeout(timer);
  }, [search, categoria, marca]);

  const marcas = useMemo(() => {
    const unique = [...new Set(products.map((p) => p.marca).filter(Boolean))];
    return unique.sort();
  }, [products]);

  const sortedProducts = useMemo(() => {
    const list = [...products];
    switch (sortBy) {
      case "price-asc":
        return list.sort((a, b) => a.precio_final - b.precio_final);
      case "price-desc":
        return list.sort((a, b) => b.precio_final - a.precio_final);
      case "name":
        return list.sort((a, b) => a.nombre.localeCompare(b.nombre));
      default:
        return list;
    }
  }, [products, sortBy]);

  function enviarMensajeWhatsApp() {
    const phone = selectedContact === "julian" ? "573192572657" : "573115630074";
    const emoji = selectedContact === "julian" ? "👨‍💼" : "👩‍💼";
    const mensaje = `${emoji} Hola, no encontré el producto que buscaba en la tienda. ¿Me pueden ayudar a conseguirlo? 💪`;
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(mensaje)}`;
    window.open(whatsappUrl, "_blank");
  }

  const CONTACTS = [
    { id: "julian", name: "Julián", phone: "573192572657" },
    { id: "angie", name: "Angie", phone: "573115630074" }
  ];

  return (
    <div className="min-h-screen">
      <ScrollReveal>
        <section className="relative overflow-hidden border-b border-white/5 bg-gradient-to-b from-brand-500/5 to-transparent">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
            <div className="max-w-2xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-400">
                Edición Navidad • Productos Importados
              </p>
              <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-6xl">
                SUPLEMENTOS
                <br />
                <span className="text-brand-400">DE NAVIDAD</span>
              </h1>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-sm font-semibold text-brand-300">
                <Gift className="h-4 w-4" />
                Regalos fitness y ofertas por temporada
              </div>
              <p className="mt-4 text-lg text-gray-400">
                Proteínas, creatina, vitaminas y más. Calidad internacional
                con entrega en Colombia.
              </p>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <ScrollReveal delay={100}>
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 lg:max-w-md">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Buscar productos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-surface-700 py-3 pl-10 pr-4 text-white placeholder-gray-500 outline-none transition focus:border-brand-500/50"
              />
            </div>

          <div className="flex flex-wrap gap-3">
            <select
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              className="rounded-xl border border-white/10 bg-surface-700 px-4 py-2.5 text-sm text-white outline-none"
            >
              <option value="all">Todas las categorías</option>
              {CATEGORIAS.filter((c) => c !== "all").map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <select
              value={marca}
              onChange={(e) => setMarca(e.target.value)}
              className="rounded-xl border border-white/10 bg-surface-700 px-4 py-2.5 text-sm text-white outline-none"
            >
              <option value="all">Todas las marcas</option>
              {marcas.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-white/10 bg-surface-700 px-4 py-2.5 text-sm text-white outline-none"
            >
              <option value="newest">Más recientes</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
              <option value="name">Nombre A-Z</option>
            </select>
          </div>
        </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="mb-6 flex flex-wrap gap-2">
            {CATEGORIAS.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoria(cat)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  categoria === cat
                    ? "bg-brand-500 text-black"
                    : "bg-surface-700 text-gray-400 hover:text-white"
                }`}
              >
                {cat === "all" ? "Todos" : cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-surface-700"
              >
                <div className="aspect-square bg-surface-600">
                  <div className="h-full w-full animate-pulse bg-gradient-to-br from-surface-600 via-surface-500 to-surface-600" />
                </div>
                <div className="flex flex-1 flex-col p-4 space-y-3">
                  <div className="h-3 w-20 animate-pulse rounded bg-surface-600" />
                  <div className="h-4 w-full animate-pulse rounded bg-surface-600" />
                  <div className="h-4 w-3/4 animate-pulse rounded bg-surface-600" />
                  <div className="mt-auto space-y-2">
                    <div className="h-6 w-32 animate-pulse rounded bg-surface-600" />
                    <div className="h-10 w-full animate-pulse rounded-xl bg-surface-600" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : sortedProducts.length === 0 ? (
          <ScrollReveal delay={300}>
            <div className="py-20 text-center">
              <p className="text-xl text-gray-400">No se encontraron productos</p>
              <p className="mt-2 text-sm text-gray-500">
                Importa productos desde el panel admin
              </p>
            </div>
          </ScrollReveal>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sortedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        )}

        <ScrollReveal delay={400}>
          <section className="mt-16 rounded-2xl border border-white/5 bg-surface-700 p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex-1">
                <h3 className="font-display text-2xl font-bold text-white">
                  ¿No encontraste lo que buscabas?
                </h3>
                <p className="mt-2 text-lg text-gray-300">
                  ¡No te preocupes! Tenemos un catálogo enorme esperándote. Escríbenos y pregúntanos por el producto que necesitas, ¡nosotros te lo conseguimos!
                </p>
              </div>
              <div className="flex flex-col gap-4 lg:w-auto">
                <p className="text-sm font-medium text-gray-400">¿A quién deseas contactar?</p>
                <div className="flex gap-3">
                  {CONTACTS.map((contact) => (
                    <button
                      key={contact.id}
                      onClick={() => setSelectedContact(contact.id)}
                      className={`flex-1 flex items-center justify-center gap-2 rounded-lg px-4 py-2 font-semibold transition ${
                        selectedContact === contact.id
                          ? "bg-brand-500 text-black"
                          : "bg-surface-600 text-white hover:bg-surface-500"
                      }`}
                    >
                      <User className="h-4 w-4" />
                      {contact.name}
                    </button>
                  ))}
                </div>
                <button
                  onClick={enviarMensajeWhatsApp}
                  className="flex items-center justify-center gap-2 rounded-xl bg-green-500 px-6 py-3 font-semibold text-black transition hover:bg-green-400 hover:shadow-glow"
                >
                  <MessageCircle className="h-5 w-5" />
                  Enviar WhatsApp
                </button>
              </div>
            </div>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
}
