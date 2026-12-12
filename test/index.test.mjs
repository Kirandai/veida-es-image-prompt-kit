import test from "node:test";
import assert from "node:assert/strict";
import { PLANTILLAS_ES, compilarPrompt4Capas, validarPromptEs } from "../src/index.mjs";

test("compila las 4 capas en español correctamente", () => {
  const out = compilarPrompt4Capas(PLANTILLAS_ES.retrato_profesional);
  assert.match(out, /Mantener exactamente la misma persona/);
  assert.match(out, /85 mm/);
  assert.ok(out.endsWith("."));
});

test("valida con 100/100 una plantilla completa", () => {
  const res = validarPromptEs(compilarPrompt4Capas(PLANTILLAS_ES.producto_catalogo));
  assert.equal(res.puntuacion, 100);
  assert.equal(res.avisos.length, 0);
});

test("detecta prompts incompletos", () => {
  const res = validarPromptEs("haz una foto bonita");
  assert.ok(res.puntuacion < 60);
  assert.ok(res.avisos.some((a) => a.codigo === "SIN_INVARIANTES"));
});

test("lanza error si todas las capas están vacías", () => {
  assert.throws(() => compilarPrompt4Capas({}), /al menos una capa/);
});
