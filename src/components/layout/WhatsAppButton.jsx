"use client";

import { useState } from "react";
import { MessageCircle, X, HeadphonesIcon, User } from "lucide-react";
import { usePathname } from "next/navigation";

export default function WhatsAppButton() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  
  // No mostrar en admin
  if (pathname?.startsWith("/admin")) return null;

  const CONTACTS = [
    { 
      id: "julian", 
      name: "Julián", 
      phone: "573192572657",
      emoji: "👨‍💼",
      message: "💪 Hola Julián! Quiero información sobre suplementos para lograr mis objetivos fitness 🏋️‍♂️"
    },
    { 
      id: "angie", 
      name: "Angie", 
      phone: "573115630074",
      emoji: "👩‍💼",
      message: "💪 Hola Angie! Quiero información sobre suplementos para mi transformación fitness 🏋️‍♀️"
    }
  ];

  const handleWhatsAppClick = (contact) => {
    const whatsappUrl = `https://wa.me/${contact.phone}?text=${encodeURIComponent(contact.message)}`;
    window.open(whatsappUrl, "_blank");
    setIsOpen(false);
  };

  return (
    <>
      {/* Botón flotante principal */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isOpen ? (
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center justify-center w-14 h-14 rounded-full bg-green-500 text-white shadow-lg transition-all duration-300 hover:bg-green-400 hover:scale-110 hover:shadow-green-500/50 animate-bounce"
            aria-label="Contactar por WhatsApp"
          >
            <MessageCircle className="h-7 w-7" />
          </button>
        ) : (
          <div className="flex flex-col items-end gap-2">
            {/* Panel de opciones */}
            <div className="bg-surface-800 rounded-2xl p-4 shadow-2xl border border-white/10 mb-2 animate-in fade-in slide-in-from-bottom-4 duration-300 w-72">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                  <HeadphonesIcon className="h-6 w-6 text-black" />
                </div>
                <div>
                  <p className="font-bold text-white text-base">🚀 ¡Ayuda Inmediata!</p>
                  <p className="text-xs text-gray-400">Elige tu asesor fitness</p>
                </div>
              </div>
              
              <div className="space-y-2">
                {CONTACTS.map((contact) => (
                  <button
                    key={contact.id}
                    onClick={() => handleWhatsAppClick(contact)}
                    className="w-full flex items-center gap-3 bg-surface-700 hover:bg-surface-600 border border-white/10 rounded-xl p-3 transition-all duration-300 hover:scale-105 hover:border-green-500/30 group"
                  >
                    <div className="text-2xl">{contact.emoji}</div>
                    <div className="flex-1 text-left">
                      <p className="font-semibold text-white text-sm group-hover:text-green-400 transition-colors">
                        {contact.name}
                      </p>
                      <p className="text-xs text-gray-400">Asesor Personal</p>
                    </div>
                    <MessageCircle className="h-5 w-5 text-green-500 group-hover:scale-110 transition-transform" />
                  </button>
                ))}
              </div>
              
              <div className="mt-3 text-center">
                <p className="text-xs text-gray-500">⏰ Respuesta inmediata</p>
              </div>
            </div>
            
            {/* Botón de cerrar */}
            <button
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center w-14 h-14 rounded-full bg-surface-700 text-white shadow-lg transition-all duration-300 hover:bg-surface-600 hover:scale-110"
              aria-label="Cerrar"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        )}
      </div>
    </>
  );
}