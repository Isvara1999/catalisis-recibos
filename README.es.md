# Catálisis – Generador de Presupuestos, Cobros y Recibos

[🇬🇧 English](README.md) · 🇦🇷 Español

[![CI](https://github.com/Isvara1999/catalisis-recibos/actions/workflows/ci.yml/badge.svg)](https://github.com/Isvara1999/catalisis-recibos/actions/workflows/ci.yml)

Aplicación web que uso con mis clientes freelance (desarrollo web y producción audiovisual) para presupuestar, pedir el pago y confirmarlo, todo desde el mismo formulario. El resultado es un PDF prolijo y con marca. La app es **bilingüe (español / inglés)** y se ve bien en el celular.

**Demo:** https://catalisis-recibos.netlify.app

> Los nombres, correos, precios y datos bancarios de la demo y del código son ficticios. Los datos reales del emisor se cargan por variables de entorno y no están en el repositorio.

![Captura de la app](docs/captura.png)

Ejemplo del resultado: [`docs/ejemplo-presupuesto.pdf`](docs/ejemplo-presupuesto.pdf) (presupuesto generado con los datos ficticios de la demo).

## Por qué la hice

Presupuesto proyectos chicos todo el tiempo, y lo lento nunca fue el trabajo: era armar un documento que se viera profesional y que siempre dejara claro en qué estado está cada trato. La hice para:

- **Acelerar el presupuestado.** Elegir servicios de un catálogo, ajustar alcance y precios y exportar el PDF en minutos.
- **Mostrar el estado de un trato de un vistazo.** El mismo documento es *presupuesto*, *solicitud de pago* o *recibo*, y deja claro cuándo algo está **pagado**, **pendiente** o **pagado solo en parte** (con el saldo que falta).
- **Verse más formal y prolija.** Mismo diseño, numeración (`CAT-005`) y nombre de archivo siempre.
- **Llevar un registro.** Cada PDF queda numerado y con el nombre del cliente y la fecha, así los documentos anteriores son fáciles de encontrar.

> Alcance real: no hay base de datos. El "registro" es el conjunto de PDFs numerados. Guardar borradores y la numeración automática están en los próximos pasos.

## Cómo se usó la IA

La IA (Claude) me ayudó con el **diseño y la estructura** del código. Las decisiones sobre *cómo hacer más rápido el proceso de presupuestar* (qué debe tener un presupuesto, los estados pagado / pendiente / parcial, los límites de alcance y precio) las tomé yo. Los commits hechos con ayuda de IA llevan el trailer `Co-Authored-By`.

En el día a día además trabajo de forma más agéntica, por chat: le paso a la IA el presupuesto, lo comparamos con el mercado, vemos qué tan competitivos son mis precios, pensamos cuál es el mejor precio para ese cliente y ese trabajo, y definimos alcance y límites. Después mi experiencia y mi criterio deciden, y la IA arma el documento rápido. Ese flujo de chat **no es código de este repositorio**; el método está descrito en [`docs/ai-workflow.es.md`](docs/ai-workflow.es.md), con una plantilla de prompt genérica y sin datos reales de clientes ni de mercado.

## Características

- **Tres modos de documento:** presupuesto, solicitud de pago (con datos bancarios) y recibo (con QR).
- **Pagos parciales:** ingresás el monto pagado y el documento muestra *Pago parcial*, lo pagado hasta ahora y el **saldo pendiente**.
- **Español / inglés** con selector (se detecta del navegador). Los montos se formatean según el idioma (`$ 1.234,00` o `ARS 1,234.00`).
- **Responsive:** en celular y tablet el editor se apila debajo del documento.
- Catálogo de servicios por grupos: *opciones* (el cliente elige una) o *conceptos* (suman al total).
- Edición en vivo de conceptos, detalle y precios, con el documento actualizándose al lado.
- Fecha de emisión y vencimiento automáticas (15 días de validez por defecto).
- Nombre de archivo inteligente al guardar el PDF: `Catalisis_Recibo_CAT-005_Cliente_20261207`.
- Estilos de impresión pensados para A4, con cortes de página que evitan partir una fila.

## Stack

React 19 · Vite · Tailwind CSS 4 · Vitest · ESLint · GitHub Actions · Dependabot

## Cómo correrlo

```bash
npm install
cp .env.example .env.local   # opcional: completá tus datos de emisor
npm run dev
```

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
│   ├── TopBar.jsx     # barra superior: modos, idioma y botón de PDF
│   └── ui.jsx         # componentes y estilos compartidos
├── config/marca.js    # datos del emisor (leídos de variables de entorno)
├── data/              # catálogo de servicios, modos y valores iniciales
├── i18n/              # traducciones (es / en) y utilidades de idioma
├── lib/               # funciones puras: formato, totales, estado de pago, nombre de archivo
└── App.jsx            # estado y composición
```

## Decisiones de diseño

- **Lógica separada de la vista.** Los cálculos y formatos viven en `src/lib` como funciones puras, sin React, y por eso se testean fácil. Los componentes de documento solo reciben props.
- **Datos fuera del código.** El catálogo y los modos son datos (`src/data`), así que agregar un servicio o un modo no toca los componentes.
- **Bilingüe por datos.** Los textos son objetos `{ es, en }` que se resuelven con `tx(valor, idioma)`. Lo que el usuario escribe queda como lo escribió y no cambia con el idioma.
- **Datos sensibles por variables de entorno.** CBU, CUIT, teléfono y email del emisor se leen de `VITE_*` en `.env.local`, que no se versiona. Sin ese archivo la app muestra datos de ejemplo, que es lo que ves en la demo.
- **PDF con el diálogo de impresión del navegador.** Evita una librería pesada de generación de PDF: el documento tiene estilos `@media print` y el navegador se encarga del resto.
- **Sin estado global.** Es una app de una sola pantalla; `useState` en `App` alcanza.

## Pruebas y CI

Las pruebas cubren el formato de pesos y fechas en ambos idiomas, la suma de totales, la lógica de pago parcial, el nombre del archivo, los valores iniciales y el render completo de la app en español e inglés. En cada push y pull request, GitHub Actions corre lint, pruebas y build. Dependabot mantiene las dependencias al día y `npm audit` está limpio.

## Próximos pasos

- Guardar borradores en `localStorage` para no perder el trabajo al recargar.
- Exportar e importar un documento como JSON.
- Numeración automática de documentos (`CAT-006`, `CAT-007`…).
- Soporte para otras monedas e IVA.

## Licencia

El código se publica bajo licencia [MIT](LICENSE). El logo y la marca Catálisis (por ejemplo `public/logotipo-cropped.svg`) no están incluidos en esa licencia: no se pueden reutilizar fuera de este proyecto sin permiso.
