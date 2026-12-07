import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("se renderiza en modo presupuesto con los datos de ejemplo", () => {
    const html = renderToString(<App />);
    expect(html).toContain("Presupuesto");
    expect(html).toContain("Cliente Ejemplo");
    expect(html).toContain("$ 330.000,00");
  });
});
