import Link from "next/link";

export default function Logo({ size = "normal", className = "" }) {
  const sizes = {
    small: { container: "h-8 w-8", text: "text-xs" },
    normal: { container: "h-10 w-10", text: "text-sm" },
    large: { container: "h-12 w-12", text: "text-base" }
  };

  const sizeConfig = sizes[size] || sizes.normal;

  return (
    <Link href="/" className={`group flex items-center gap-2 ${className}`}>
      <div className={`relative ${sizeConfig.container} flex items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600 shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:shadow-glow overflow-hidden`}>
        {/* Logo estilizado - diseño de barra de pesas con J&A */}
        <div className="relative">
          {/* Barra de pesas de fondo */}
          <svg 
            className="absolute inset-0 w-full h-full opacity-20" 
            viewBox="0 0 24 24" 
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M4 12h16" strokeLinecap="round" />
            <rect x="2" y="8" width="4" height="8" rx="1" fill="currentColor" />
            <rect x="18" y="8" width="4" height="8" rx="1" fill="currentColor" />
          </svg>
          
          {/* Texto J&A */}
          <span className={`${sizeConfig.text} font-black text-black leading-none relative z-10`}>
            J&A
          </span>
          
          {/* Brillo en el texto */}
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/20 to-transparent rounded-sm" />
        </div>
        
        {/* Efecto de gradiente superior */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/40 via-transparent to-transparent" />
        
        {/* Borde brillante */}
        <div className="absolute inset-0 rounded-xl border-2 border-white/30" />
      </div>
      
      <div className="flex flex-col">
        <span className="font-display text-xl font-bold tracking-wide text-white group-hover:text-brand-300 transition-colors">
          Supplements
        </span>
        <span className="text-xs font-medium text-brand-400">
          Importados
        </span>
      </div>
    </Link>
  );
}