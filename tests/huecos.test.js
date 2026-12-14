import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { contarHuecos } from "../src/cerebro/conocimiento.js";

test("los huecos [RELLENAR] no cuentan las notas de ayuda (líneas con >)", () => {
  const texto = "# 00\n\n> Lo marcado con [RELLENAR] tienes que completarlo tú.\n\n- Nombre: Ana\n- Precio: [RELLENAR: precio]\n  > otra nota [RELLENAR]";
  assert.equal(contarHuecos(texto), 1);
  assert.equal(contarHuecos("> Lo marcado con [RELLENAR] tienes que completarlo tú.\n- Todo relleno"), 0);
});

test("la sección de reglas de la plantilla solo tiene huecos de verdad", () => {
  const reglas = fs.readFileSync(new URL("../conocimiento/00_reglas_del_asistente.md", import.meta.url), "utf8");
  // Si se rellenan todos los huecos de verdad, la nota de ayuda de arriba no debe impedir el tick verde
  const relleno = reglas.split("\n").map((l) => (l.trimStart().startsWith(">") ? l : l.replace(/\[RELLENAR[^\]]*\]/gi, "x"))).join("\n");
  assert.equal(contarHuecos(relleno), 0);
});
