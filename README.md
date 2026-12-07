# Catálisis – Generador de Presupuestos, Cobros y Recibos

**Demo:** https://willowy-kashata-4edf99.netlify.app (con datos de ejemplo)

Aplicación web para armar y enviar documentos comerciales de un servicio freelance (desarrollo web y producción audiovisual) en tres modos:

| Modo | Uso |
| --- | --- |
| **Presupuesto** | Propuesta con validez, antes de que el cliente apruebe. |
| **Solicitud de pago** | Incluye datos bancarios (CBU, alias) para transferir. |
| **Recibo** | Confirma el pago e incluye un QR a la web. |

![Captura de la app](docs/captura.jpg)

## Características

- Catálogo de servicios por grupos (opciones alternativas o ítems que suman al total).
- Edición de conceptos, detalle y precios en el momento.
- Totales con formato en pesos argentinos (`$ 1.234,00`).
- Fechas de emisión y vencimiento automáticas (15 días por defecto).
- Botón de contacto por WhatsApp y QR generado automáticamente.
- Diseño responsive y vista pensada para imprimir / guardar como PDF.

## Stack

React 19 · Vite · Tailwind CSS 4 · ESLint

## Cómo correrlo

```bash
npm install
cp .env.example .env.local   # completá tus datos de emisor
npm run dev
```

Los datos del emisor (razón social, contacto, CBU, etc.) se leen de variables de entorno `VITE_*` definidas en `.env.local`, que no se sube al repositorio. Si no existe, la app usa datos de ejemplo.

Para generar la versión de producción:

```bash
npm run build
```

## Licencia

MIT
