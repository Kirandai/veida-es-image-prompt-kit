export const VEIDA_ES_URL = "https://veida.ai/es";
export const VEIDA_MCP_URL = "https://veida.ai/api/mcp";

export const PLANTILLAS_ES = {
  retrato_profesional: {
    titulo: "Retrato profesional desde foto de móvil",
    invariantes: "Mantener exactamente la misma persona, rasgos faciales, gafas, peinado y ángulo de la foto subida",
    escena: "Sustituir el fondo por un estudio arquitectónico luminoso en tonos piedra cálida y añadir una chaqueta azul marino estructurada",
    iluminacion: "Luz suave de ventana a 45 grados con ligera luz de recorte y óptica de retrato de 85 mm",
    calidad: "Textura natural de piel, bordes nítidos en cuello y cabello, manos correctas, sin texto ni artefactos"
  },
  producto_catalogo: {
    titulo: "Fotografía de producto para catálogo",
    invariantes: "Conservar exactamente la forma del frasco, proporciones y tipografía de la etiqueta original",
    escena: "Colocar el producto sobre un pedestal mate de piedra caliza con sombra vegetal suave y fondo crema limpio",
    iluminacion: "Softbox superior equilibrado con brillo limpio en el vidrio y lente de 50 mm",
    calidad: "Etiqueta completamente legible, sombra de contacto realista, sin texto inventado ni distorsiones"
  },
  rescate_flash: {
    titulo: "Corrección de flash duro en interiores",
    invariantes: "Conservar intactas a todas las personas, la ropa, las expresiones y la distribución de la habitación original",
    escena: "Eliminar los brillos duros del flash directo sobre la piel y la pared manteniendo el ambiente natural",
    iluminacion: "Iluminación interior cálida y uniforme, recuperación suave de sombras y grano fotográfico sutil",
    calidad: "Tonos de piel naturales, detalle conservado en sombras, sin efecto plástico"
  }
};

export function compilarPrompt4Capas({ invariantes = "", escena = "", iluminacion = "", calidad = "" } = {}) {
  const bloques = [invariantes, escena, iluminacion, calidad]
    .map((s) => String(s || "").trim().replace(/\.+$/, ""))
    .filter(Boolean);
  if (bloques.length === 0) {
    throw new Error("Debe proporcionar al menos una capa de texto.");
  }
  return bloques.join(". ") + ".";
}

export function validarPromptEs(texto) {
  const limpio = String(texto || "").trim();
  const avisos = [];
  let puntuacion = 100;

  if (limpio.length < 40) {
    avisos.push({ nivel: "error", codigo: "MUY_CORTO", mensaje: "Prompt menor de 40 caracteres; agrega invariantes e iluminación." });
    puntuacion -= 35;
  }
  if (!/(mantener|conservar|exactamente|mismo|misma|intact|original)/i.test(limpio)) {
    avisos.push({ nivel: "warn", codigo: "SIN_INVARIANTES", mensaje: "Falta declarar qué elementos de la foto original no deben cambiar." });
    puntuacion -= 20;
  }
  if (!/(luz|iluminaci|softbox|ventana|sombra|flash|cálid|calid|día|dia)/i.test(limpio)) {
    avisos.push({ nivel: "warn", codigo: "SIN_ILUMINACION", mensaje: "Falta dirección de luz o temperatura de color." });
    puntuacion -= 20;
  }
  if (!/(mm|lente|óptica|optica|textura|natural|nítid|nitid|sin texto|legible)/i.test(limpio)) {
    avisos.push({ nivel: "info", codigo: "SIN_CALIDAD", mensaje: "Conviene añadir distancia focal (50 mm / 85 mm) o límites de calidad." });
    puntuacion -= 10;
  }

  return { puntuacion: Math.max(0, puntuacion), palabras: limpio ? limpio.split(/\s+/).length : 0, avisos };
}
