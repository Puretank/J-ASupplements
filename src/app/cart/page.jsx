"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "../../context/CartContext";
import { formatCOP } from "../../lib/format";
import { ShoppingCart, Plus, Minus, Trash2, User, MessageCircle, CheckCircle } from "lucide-react";

export default function CartPage() {
  const {
    cart,
    cartTotal,
    updateQuantity,
    removeFromCart,
    clearCart
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [selectedContact, setSelectedContact] = useState("julian");
  const [loading, setLoading] = useState(false);

  const CONTACTS = [
    { id: "julian", name: "Julián", phone: "573192572657" },
    { id: "angie", name: "Angie", phone: "573115630074" }
  ];

  async function enviarPedido() {
    if (!customerName || !customerName.trim()) {
      alert("Por favor ingresa tu nombre");
      return;
    }

    if (cart.length === 0) {
      alert("El carrito está vacío");
      return;
    }

    setLoading(true);

    try {
      const selectedContactData = CONTACTS.find(c => c.id === selectedContact);
      const phone = selectedContactData ? selectedContactData.phone : "573192572657";

      const orderRes = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          items: cart.map((item) => ({
            product_id: item.id,
            nombre: item.nombre,
            marca: item.marca,
            quantity: item.quantity,
            precio_unitario: item.precio_final
          }))
        })
      });

      const orderData = await orderRes.json();

      if (orderData.error) {
        alert(orderData.error);
        setLoading(false);
        return;
      }

      let mensaje = `*NUEVO PEDIDO - Supplements J&A Importados*\n\n`;
      mensaje += `*Cliente:* ${customerName}\n\n`;
      mensaje += `*PRODUCTOS:*\n`;

      cart.forEach((item) => {
        // Simplificar nombre del producto para evitar caracteres especiales
        const nombreSimple = item.nombre.replace(/[™®©]/g, '').substring(0, 50);
        mensaje += `• ${nombreSimple}\n`;
        mensaje += `  ${item.marca} | Cant: ${item.quantity}\n`;
        mensaje += `  ${formatCOP(item.precio_final)} c/u = ${formatCOP(item.precio_final * item.quantity)}\n\n`;
      });

      mensaje += `*TOTAL: ${formatCOP(cartTotal)}*`;

      // Verificar que el mensaje no esté vacío
      if (!mensaje || mensaje.length < 50) {
        console.error("Mensaje vacío o muy corto:", mensaje);
        alert("Error al generar el mensaje del pedido");
        setLoading(false);
        return;
      }

      const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(mensaje)}`;
      window.open(whatsappUrl, "_blank");

      clearCart();
      setCustomerName("");
    } catch {
      alert("Error al procesar el pedido");
    } finally {
      setLoading(false);
    }
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="flex justify-center">
          <div className="rounded-full bg-surface-700 p-6">
            <ShoppingCart className="h-16 w-16 text-gray-600" />
          </div>
        </div>
        <h1 className="mt-6 font-display text-3xl font-bold text-white">
          Tu carrito está vacío
        </h1>
        <p className="mt-2 text-gray-400">
          Agrega suplementos para comenzar tu pedido
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-8 py-3 font-semibold text-black transition hover:bg-brand-400 hover:shadow-glow"
        >
          <ShoppingCart className="h-5 w-5" />
          Ir a la tienda
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-8 flex items-center gap-3">
        <div className="rounded-full bg-brand-500/10 p-3">
          <ShoppingCart className="h-6 w-6 text-brand-400" />
        </div>
        <h1 className="font-display text-3xl font-bold text-white">
          Tu Carrito
        </h1>
      </div>

      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex gap-4 rounded-2xl border border-white/5 bg-surface-700 p-4 transition-all duration-300 hover:border-brand-500/30"
          >
            {item.imagen && (
              <img
                src={item.imagen}
                alt={item.nombre}
                className="h-20 w-20 rounded-xl object-contain bg-surface-600"
              />
            )}

            <div className="flex flex-1 flex-col">
              <h3 className="font-medium text-white">{item.nombre}</h3>
              <p className="text-sm text-gray-400">{item.marca}</p>
              <p className="mt-1 font-semibold text-brand-400">
                {formatCOP(item.precio_final)}
              </p>
            </div>

            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    updateQuantity(item.id, item.quantity - 1)
                  }
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-600 text-white transition hover:bg-surface-500 hover:scale-110"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-medium">
                  {item.quantity}
                </span>
                <button
                  onClick={() =>
                    updateQuantity(item.id, item.quantity + 1)
                  }
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-600 text-white transition hover:bg-surface-500 hover:scale-110"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <p className="text-sm font-semibold text-white">
                {formatCOP(item.precio_final * item.quantity)}
              </p>

              <button
                onClick={() => removeFromCart(item.id)}
                className="flex items-center gap-1 text-xs text-red-400 transition hover:text-red-300"
              >
                <Trash2 className="h-3 w-3" />
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-white/5 bg-surface-700 p-6">
        <h2 className="mb-4 font-display text-xl font-bold text-white">
          Datos de contacto
        </h2>

        <div>
          <div className="relative">
            <User className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Tu nombre"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="admin-input w-full pl-10"
            />
          </div>
        </div>

        <div className="mt-4">
          <p className="mb-3 text-sm font-medium text-gray-300">¿Con quién deseas comunicarte?</p>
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
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-6">
          <div>
            <p className="text-sm text-gray-400">Total del pedido</p>
            <p className="font-display text-3xl font-bold text-white">
              {formatCOP(cartTotal)}
            </p>
          </div>

          <button
            onClick={enviarPedido}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl bg-brand-500 px-8 py-3 font-semibold text-black transition hover:bg-brand-400 hover:shadow-glow disabled:opacity-50"
          >
            {loading ? (
              <>
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-black border-t-transparent" />
                Procesando...
              </>
            ) : (
              <>
                <MessageCircle className="h-5 w-5" />
                Pedir por WhatsApp
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
