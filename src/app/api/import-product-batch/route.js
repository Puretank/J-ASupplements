import { scrapeIHerbPriceOnlyBatch } from "../../../scraper/iherbScraper";
import { calcularPrecio, calcularPrecioCop } from "../../../lib/pricing";
import { createServerClient, getStoreSettings } from "../../../lib/supabase-server";

function cleanProductPayload(payload) {
  const cleaned = { ...payload };
  if (cleaned.categoria == null || cleaned.categoria === "") {
    delete cleaned.categoria;
  }
  return cleaned;
}

async function updateProductWithFallback(supabase, id, payload) {
  let attemptPayload = cleanProductPayload(payload);
  let result;
  let lastError;

  while (true) {
    result = await supabase.from("products").update(attemptPayload).eq("id", id).select().single();
    if (!result.error) {
      return result.data;
    }

    const missingColumn = result.error.message?.match(/column ["']?([^"']+)["']? does not exist/)?.[1];
    if (!missingColumn || !(missingColumn in attemptPayload)) {
      lastError = result.error;
      break;
    }
    delete attemptPayload[missingColumn];
  }

  throw lastError;
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { urls } = body;

    if (!urls || !Array.isArray(urls) || urls.length === 0) {
      return Response.json(
        { error: "Se requiere un array de URLs" },
        { status: 400 }
      );
    }

    const validUrls = urls.filter(url => url && url.includes("iherb"));
    if (validUrls.length === 0) {
      return Response.json(
        { error: "No hay URLs válidas de iHerb" },
        { status: 400 }
      );
    }

    const settings = await getStoreSettings();
    const scrapeResults = await scrapeIHerbPriceOnlyBatch(validUrls);

    const supabase = createServerClient();
    const results = [];

    for (const scrapeResult of scrapeResults) {
      if (!scrapeResult.success) {
        results.push({ success: false, error: scrapeResult.error, url: scrapeResult.url });
        continue;
      }

      const data = scrapeResult.data;

      if (!data.precioUSD && !data.precioCOP) {
        results.push({ success: false, error: "No se pudo extraer el precio", url: data.iherb_url });
        continue;
      }

      let pricing;
      if (data.moneda === "COP") {
        pricing = calcularPrecioCop(
          data.precioCOP,
          data.tienePromocion,
          settings.ganancia
        );
      } else {
        const usdPricing = calcularPrecio(
          data.precioUSD,
          data.tienePromocion,
          settings.trm,
          settings.ganancia
        );

        pricing = {
          ...usdPricing
        };
      }

      const { data: existing } = await supabase
        .from("products")
        .select("id")
        .eq("iherb_url", data.iherb_url)
        .maybeSingle();

      if (existing) {
        const priceUpdateData = {
          precio_usd: pricing.precio_usd,
          precio_cop: pricing.precio_cop || 0,
          costo_real: pricing.costo_real || 0,
          precio_final: pricing.precio_final,
          utilidad: pricing.utilidad || 0,
          tiene_promocion: pricing.tiene_promocion
        };

        try {
          const result = await updateProductWithFallback(supabase, existing.id, priceUpdateData);
          results.push({ success: true, product: result, url: data.iherb_url });
        } catch (error) {
          results.push({ success: false, error: error.message, url: data.iherb_url });
        }
      } else {
        results.push({ success: false, error: "Producto no encontrado en base de datos", url: data.iherb_url });
      }
    }

    return Response.json({
      success: true,
      results,
      total: results.length,
      successful: results.filter(r => r.success).length,
      failed: results.filter(r => !r.success).length
    });
  } catch (err) {
    console.error("Batch import error:", err);
    return Response.json(
      { error: err.message || "Error al importar productos en lote" },
      { status: 500 }
    );
  }
}
