# Cómo uso la IA para presupuestar más rápido

[🇬🇧 English](ai-workflow.md) · 🇦🇷 Español

Esta página describe **un método de trabajo**, no código. El flujo de chat de abajo no vive en este repositorio. Lo que sí contiene el repositorio es el resultado de ese método: la app que convierte un presupuesto ya decidido en un documento prolijo.

## Quién decide qué

| La IA ayuda con | Yo decido |
| --- | --- |
| El diseño y la estructura del código de esta app | Qué debe tener un presupuesto y cómo hacer más rápido el proceso |
| Comparar un presupuesto con el mercado | El precio final, con mi experiencia y lo que sé del cliente |
| Detectar huecos en alcance y límites | Qué entra y qué no, y los límites de correcciones |
| Armar el documento rápido | Si el documento es correcto antes de que llegue al cliente |

La IA propone y arma; yo juzgo y apruebo. Ningún número llega a un cliente sin que yo lo revise.

## El flujo

1. **Brief.** Le cuento a la IA el trabajo y mi presupuesto inicial.
2. **Contraste con el mercado.** Comparamos el presupuesto con rangos típicos y le pregunto qué tan competitivo es. Sus cifras son una referencia, no una verdad: las contrasto con lo que yo sé.
3. **Precio para este cliente.** Según el cliente, el tipo de trabajo y la relación, pensamos cuál es el mejor precio para ofrecer (por ejemplo, un precio de entrada menor o dividir en etapas).
4. **Alcance y límites.** Definimos con precisión qué incluye, qué no, cuántas rondas de correcciones hay y qué se cobra aparte. Esta parte evita discusiones después.
5. **Decisión.** Con mi experiencia y criterio cierro números y redacción.
6. **Documento.** La IA arma el presupuesto y yo genero el PDF con esta app. Cuando el cliente acepta, paso el mismo documento a solicitud de pago y después a recibo (marcado *pagado* o *pagado parcialmente*).

Lo que antes llevaba mucho tiempo ahora es una conversación corta, y el resultado es más consistente.

## Qué es público y qué no

- **Público:** el método (esta página), la app y una plantilla de prompt genérica (abajo).
- **No público:** clientes reales, precios reales cobrados, cifras reales de mercado y cualquier conversación con un cliente. Eso queda privado a propósito.

## Plantilla de prompt

Esta es una **plantilla** para adaptar, no el registro de una conversación real. Reemplazá lo que está entre `[corchetes]`.

```text
Necesito presupuestar un proyecto.

Contexto
- Servicio: [tipo de trabajo]
- Cliente: [tipo de cliente, tamaño, cómo nos conocemos]
- Mi presupuesto inicial: [monto y moneda]
- Plazo: [fecha o duración]

Ayudame con
1. ¿Este presupuesto es competitivo para [mercado/país]? Dame un rango y decime qué tan seguro estás.
2. Dado el cliente y el trabajo, ¿qué precio sugerís y por qué? Ofrecé 2 opciones.
3. Definí el alcance: qué incluye, qué NO incluye, rondas de correcciones y qué se cobra aparte.
4. Listá riesgos o huecos del brief que debería aclarar antes de enviar.

Reglas
- No inventes datos de mercado: si no estás seguro, decilo.
- La decisión final de precio y alcance es mía.
```

## Límites que conviene decir

- La IA puede equivocarse con los precios de mercado. Trato sus respuestas como insumo para mi criterio.
- El método depende de mi experiencia; acelera el trabajo, no reemplaza conocer el negocio.
- Esta app no llama a ninguna IA. La IA se usó para construir la app y se usa al preparar un presupuesto, fuera de ella.
