import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import App from "./App";
import Documento from "./components/Documento";
import { crearVarsIniciales, ITEMS_EDICION_DEFAULT } from "./data/iniciales";
import { LangContext } from "./i18n/lang";
import { T } from "./i18n/translations";
import { calcularPago, sumarPrecios } from "./lib/format";

describe("App", () => {
  it("se renderiza en español con los datos de ejemplo", () => {
    const html = renderToString(<App initialLang="es" />);
    expect(html).toContain("Presupuesto");
    expect(html).toContain("Cliente Ejemplo");
    expect(html).toContain("$ 330.000,00");
  });

  it("se renderiza en inglés con los datos de ejemplo", () => {
    const html = renderToString(<App initialLang="en" />);
    expect(html).toContain("Quote");
    expect(html).toContain("Sample Client");
    expect(html).toContain("ARS 330,000.00");
    expect(html).not.toContain("Cliente Ejemplo");
  });
});

describe("pago parcial", () => {
  const render = (lang, modo, montoPagado) => {
    const vars = { ...crearVarsIniciales(new Date("2026-12-07T12:00:00Z")), monto_pagado: montoPagado };
    const total = sumarPrecios(ITEMS_EDICION_DEFAULT);
    return renderToString(
      <LangContext.Provider value={{ lang, t: T[lang] }}>
        <Documento
          modo={modo}
          vars={vars}
          gruposActivos={["conceptos"]}
          items={ITEMS_EDICION_DEFAULT}
          total={total}
          pago={calcularPago(total, montoPagado, modo)}
        />
      </LangContext.Provider>
    );
  };

  it("el recibo parcial muestra lo pagado y el saldo", () => {
    const html = render("es", "recibo", "100000");
    expect(html).toContain("Pago parcial");
    expect(html).toContain("$ 100.000,00");
    expect(html).toContain("$ 230.000,00");
    expect(html).toContain("Saldo pendiente");
  });

  it("el cobro parcial muestra el saldo a pagar (en inglés)", () => {
    const html = render("en", "cobro", "100000");
    expect(html).toContain("Partial payment");
    expect(html).toContain("Balance due");
    expect(html).toContain("ARS 230,000.00");
  });

  it("el recibo sin monto figura como pagado y sin resumen", () => {
    const html = render("es", "recibo", "");
    expect(html).toContain("Pagado");
    expect(html).not.toContain("Pago parcial");
    expect(html).not.toContain("Resumen de pago");
  });
});
