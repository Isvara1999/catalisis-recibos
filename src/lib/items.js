export const PRECIO_MIN_EDICION = 0;

let ultimoId = 20;

/** Crea un concepto vacío con un id único dentro de la sesión. */
export function crearItemVacio() {
  ultimoId += 1;
  return { id: ultimoId, concepto: "", detalle: "", precio: PRECIO_MIN_EDICION };
}
