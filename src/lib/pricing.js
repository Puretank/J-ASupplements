const DESCUENTO_PROVEEDOR = 0.20;
const GANANCIA_DEFAULT = 45000;

export function redondearAMil(valor) {
  return Math.round(valor / 1000) * 1000;
}

export function calcularPrecio(
  precioUsd,
  tienePromocion,
  trm,
  ganancia = GANANCIA_DEFAULT
) {
  const precio_usd = Number(precioUsd) || 0;
  const precio_cop = Math.round(precio_usd * (Number(trm) || 0));
  const tiene_promocion = Boolean(tienePromocion);
  const costo_real = tiene_promocion
    ? precio_cop
    : precio_cop * (1 - DESCUENTO_PROVEEDOR);
  const precio_final = redondearAMil(costo_real + Number(ganancia));
  const utilidad = Math.round(precio_final - costo_real);

  return {
    precio_usd: Math.round(precio_usd * 100) / 100,
    precio_cop,
    costo_real,
    precio_final,
    utilidad,
    tiene_promocion
  };
}

export function calcularPrecioCop(
  precioCop,
  tienePromocion,
  ganancia = GANANCIA_DEFAULT
) {
  const precio_cop = Math.round(Number(precioCop) || 0);
  const tiene_promocion = Boolean(tienePromocion);
  const costo_real = tiene_promocion
    ? precio_cop
    : precio_cop * (1 - DESCUENTO_PROVEEDOR);
  const precio_final = redondearAMil(costo_real + Number(ganancia));
  const utilidad = Math.round(precio_final - costo_real);

  return {
    precio_usd: 0,
    precio_cop,
    costo_real,
    precio_final,
    utilidad,
    tiene_promocion
  };
}

export function recalcularConPrecioFinal(
  precio_inicial,
  precio_final
) {
  const precio = Number(precio_inicial) || 0;

  // Siempre aplicar 20% de descuento
  const costo_real = precio * (1 - DESCUENTO_PROVEEDOR);

  const final = redondearAMil(Number(precio_final) || 0);

  return {
    precio_inicial: Math.round(precio),
    costo_real: Math.round(costo_real),
    precio_final: final,
    utilidad: Math.round(final - costo_real),
  };
}
