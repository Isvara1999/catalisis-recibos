import { describe, expect, it } from "vitest";
import { calcularPago, fmt$, fmtDate, nombreDocumento, sumarPrecios } from "./format";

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

describe("formatos en inglés", () => {
  it("usa ARS con comas de miles y punto decimal", () => {
    expect(fmt$(1234.5, "en")).toBe("ARS 1,234.50");
    expect(fmt$(330000, "en")).toBe("ARS 330,000.00");
  });

  it("muestra la fecha con el mes abreviado", () => {
    expect(fmtDate("2026-12-07", "en")).toBe("07 Dec 2026");
  });
});

describe("calcularPago", () => {
  it("un recibo sin monto se considera pagado por completo", () => {
    expect(calcularPago(1000, "", "recibo")).toEqual({ estado: "pagado", pagado: 1000, saldo: 0 });
  });

  it("un cobro sin monto queda pendiente", () => {
    expect(calcularPago(1000, "", "cobro")).toEqual({ estado: "pendiente", pagado: 0, saldo: 1000 });
  });

  it("un monto menor al total es pago parcial con saldo", () => {
    expect(calcularPago(1000, "400", "recibo")).toEqual({ estado: "parcial", pagado: 400, saldo: 600 });
    expect(calcularPago(1000, 250, "cobro")).toEqual({ estado: "parcial", pagado: 250, saldo: 750 });
  });

  it("un monto igual o mayor al total es pago completo", () => {
    expect(calcularPago(1000, "1000", "cobro").estado).toBe("pagado");
    expect(calcularPago(1000, "1500", "recibo")).toEqual({ estado: "pagado", pagado: 1000, saldo: 0 });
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
