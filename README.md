# Catálisis – Generador de Presupuestos, Cobros y Recibos

[![CI](https://github.com/Isvara1999/catalisis-recibos/actions/workflows/ci.yml/badge.svg)](https://github.com/Isvara1999/catalisis-recibos/actions/workflows/ci.yml)

Aplicación web que uso con mis clientes para armar y enviar documentos comerciales de un servicio freelance (desarrollo web y producción audiovisual). Un mismo formulario genera tres documentos, listos para guardar como PDF:

| Modo | Uso |
| --- | --- |
| **Presupuesto** | Propuesta con fecha de validez, antes de que el cliente apruebe. |
| **Solicitud de pago** | Incluye los datos bancarios (CBU, alias) para transferir. |
| **Recibo** | Confirma el pago e incluye un QR a la web. |

**Demo:** https://catalisis-recibos.netlify.app

Los nombres, correos, precios y datos bancarios de la demo y del código son ficticios. Los datos reales del emisor se cargan por variables de entorno y no están en el repositorio.

![Captura de la app](docs/captura.png)

Ejemplo del resultado: [`docs/ejemplo-presupuesto.pdf`](docs/ejemplo-presupuesto.pdf) (presupuesto generado con los datos ficticios de la demo).

## Caso de uso

Un cliente pide una cotización. En modo **Presupuesto** cargo sus datos, elijo los servicios del catálogo, ajusto conceptos y precios, y guardo el PDF con un nombre ya armado. Cuando acepta, cambio a **Solicitud de pago** para sumar los datos bancarios. Al cobrar, paso a **Recibo**. Es el mismo formulario y el mismo documento en las tres etapas, así que no se reescribe nada entre una y otra.

## Características

- Catálogo de servicios por grupos: *opciones* (el cliente elige una) o *conceptos* (suman al total).
- Edición en vivo de conceptos, detalle y precios, con el documento actualizándose al lado.
- Totales con formato en pesos argentinos (`$ 1.234,00`).
- Fecha de emisión y vencimiento automáticas (15 días de validez por defecto).
- Nombre de archivo inteligente al guardar el PDF: `Catalisis_Recibo_CAT-005_Cliente_20261207`.
- Estilos de impresión pensados para A4, con cortes de página que evitan partir una fila.
- Botón de contacto por WhatsApp y QR generado automáticamente.

## Stack

React 19 · Vite · Tailwind CSS 4 · Vitest · ESLint · GitHub Actions

## Cómo correrlo

```bash
npm install
cp .env.example .env.local   # opcional: completá tus datos de emisor
npm run dev
```

Otros comandos:

```bash
npm run lint    # ESLint
npm test        # pruebas unitarias con Vitest
npm run build   # versión de producción en dist/
```

## Estructura

```
src/
├── components/
│   ├── documento/     # piezas del documento: encabezado, banner, grupos, datos de pago, pie
│   ├── Documento.jsx  # arma el documento (solo presentación, todo llega por props)
│   ├── Editor.jsx     # panel lateral con el formulario
│   ├── TopBar.jsx     # barra superior: modos y botón de PDF
│   └── ui.jsx         # componentes y estilos compartidos
├── config/marca.js    # datos del emisor (leídos de variables de entorno)
├── data/              # catálogo de servicios, modos y valores iniciales
├── lib/               # funciones puras: formato, totales, nombre de archivo
└── App.jsx            # estado y composición
```

## Decisiones de diseño

- **Lógica separada de la vista.** Los cálculos y formatos viven en `src/lib` como funciones puras, sin React, y por eso se testean fácil. Los componentes de documento solo reciben props.
- **Datos fuera del código.** El catálogo de servicios y los modos son datos (`src/data`), así que agregar un servicio o un modo no toca los componentes.
- **Datos sensibles por variables de entorno.** CBU, CUIT, teléfono y email del emisor se leen de `VITE_*` en `.env.local`, que no se versiona. Sin ese archivo la app muestra datos de ejemplo, que es lo que ves en la demo.
- **PDF con el diálogo de impresión del navegador.** Evita una librería pesada de generación de PDF: el documento tiene estilos `@media print` y el navegador se encarga del resto.
- **Sin estado global.** Es una app de una sola pantalla; `useState` en `App` alcanza y se pasa por props.

## Pruebas y CI

Las pruebas cubren el formato de pesos y fechas, la suma de totales, el nombre del archivo, los valores iniciales y un render de la app completa. En cada push y pull request, GitHub Actions corre lint, pruebas y build.

## Próximos pasos

- Guardar borradores en `localStorage` para no perder el trabajo al recargar.
- Exportar e importar un documento como JSON.
- Numeración automática de documentos (`CAT-006`, `CAT-007`…).
- Soporte para otras monedas e IVA.

## Licencia

El código se publica bajo licencia [MIT](LICENSE). El logo y la marca Catálisis (por ejemplo `public/logotipo-cropped.svg`) no están incluidos en esa licencia: no se pueden reutilizar fuera de este proyecto sin permiso.
