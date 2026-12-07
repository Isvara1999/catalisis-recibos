import { describe, expect, it } from "vitest";
import { CATALOGO } from "./catalogo";
import { crearVarsIniciales, DIAS_VALIDEZ, ITEMS_EDICION_DEFAULT } from "./iniciales";
import { crearItemVacio } from "../lib/items";
import { sumarPrecios } from "../lib/format";

describe("crearVarsIniciales", () => {
  it("fija la fecha de hoy y el vencimiento a 15 días", () => {
    const vars = crearVarsIniciales(new Date("2026-12-07T12:00:00Z"));
    expect(DIAS_VALIDEZ).toBe(15);
    expect(vars.fecha_documento).toBe("2026-12-07");
    expect(vars.fecha_vencimiento).toBe("2026-12-22");
  });
});

describe("datos de ejemplo", () => {
  it("los ítems por defecto tienen ids únicos y precios válidos", () => {
    const ids = ITEMS_EDICION_DEFAULT.map((it) => it.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(sumarPrecios(ITEMS_EDICION_DEFAULT)).toBeGreaterThan(0);
  });

  it("el catálogo tiene un grupo 'conceptos' que suma al total", () => {
    const conceptos = CATALOGO.find((g) => g.id === "conceptos");
    expect(conceptos?.tipo).toBe("incluido");
  });

  it("los grupos de tipo 'opcion' traen precio numérico o texto", () => {
    for (const grupo of CATALOGO.filter((g) => g.tipo === "opcion")) {
      for (const it of grupo.items) {
        expect(it.precio !== null || it.precioTexto).toBeTruthy();
      }
    }
  });
});

describe("crearItemVacio", () => {
  it("genera ítems con ids distintos", () => {
    expect(crearItemVacio().id).not.toBe(crearItemVacio().id);
  });
});
