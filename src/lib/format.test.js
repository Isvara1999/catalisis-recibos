import { describe, expect, it } from "vitest";
import { fmt$, fmtDate, nombreDocumento, sumarPrecios } from "./format";

describe("fmt$", () => {
  it("formatea con puntos de miles y coma decimal", () => {
    expect(fmt$(1234.5)).toBe("$ 1.234,50");
    expect(fmt$(330000)).toBe("$ 330.000,00");
    expect(fmt$(0)).toBe("$ 0,00");
  });

  it("devuelve un guion cuando no hay valor", () => {
    expect(fmt$(null)).toBe("—");
    expect(fmt$(undefined)).toBe("—");
    expect(fmt$("")).toBe("—");
  });
});

describe("fmtDate", () => {
  it("convierte AAAA-MM-DD a DD/MM/AAAA", () => {
    expect(fmtDate("2026-12-07")).toBe("07/12/2026");
  });

  it("devuelve un guion si la fecha está vacía", () => {
    expect(fmtDate("")).toBe("—");
    expect(fmtDate(undefined)).toBe("—");
  });
});

describe("sumarPrecios", () => {
  it("suma los precios de los ítems", () => {
    expect(sumarPrecios([{ precio: 25000 }, { precio: 40000 }])).toBe(65000);
  });

  it("ignora precios vacíos o inválidos", () => {
    expect(sumarPrecios([{ precio: 100 }, { precio: "" }, { precio: undefined }, { precio: "abc" }])).toBe(100);
  });

  it("devuelve 0 para una lista vacía", () => {
    expect(sumarPrecios([])).toBe(0);
  });
});

describe("nombreDocumento", () => {
  it("arma el nombre con modo, id, cliente y fecha", () => {
    expect(
      nombreDocumento({ modo: "Recibo", id: "CAT-005", cliente: "Ana  Pérez", fecha: "2026-12-07" })
    ).toBe("Catalisis_Recibo_CAT-005_Ana_Pérez_20261207");
  });

  it("usa 'Cliente' y omite el id cuando faltan", () => {
    expect(nombreDocumento({ modo: "Cobro", id: " ", cliente: "", fecha: "2026-01-02" })).toBe(
      "Catalisis_Cobro_Cliente_20260102"
    );
  });
});
