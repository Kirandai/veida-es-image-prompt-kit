#!/usr/bin/env node
import { PLANTILLAS_ES, compilarPrompt4Capas, validarPromptEs } from "./index.mjs";

const [cmd = "help", ...rest] = process.argv.slice(2);
if (cmd === "compilar") {
  const clave = rest[0] || "retrato_profesional";
  const p = PLANTILLAS_ES[clave];
  if (!p) {
    console.error(`Plantilla desconocida: ${clave}. Opciones: ${Object.keys(PLANTILLAS_ES).join(", ")}`);
    process.exit(1);
  }
  console.log(compilarPrompt4Capas(p));
} else if (cmd === "validar") {
  console.log(JSON.stringify(validarPromptEs(rest.join(" ")), null, 2));
} else {
  console.log("veida-es-prompt — Compilador de prompts en 4 capas (https://veida.ai/es)\nUso: compilar <retrato_profesional|producto_catalogo|rescate_flash> | validar \"<prompt>\"");
}
