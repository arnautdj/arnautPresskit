# Estrategia de precios 2027 — notas fuera de la web

Lo que no aparece en las tarjetas de arnaut.ec pero forma parte de la estrategia. Acordado el 8 de diciembre de 2026.

---

## 1. Lo que sí está en la web (referencia rápida)

| Formato | Precio |
|---|---|
| Show completo (3 h, único DJ, XDJ-AZ incluida) | $300 |
| Set de line-up (≤2 h, varios DJs), equipo del evento | $200 |
| Set de line-up con mi XDJ-AZ, abierta a todo el line-up | $300 |
| Evento Completo: Estándar / Avanzado / Premium | $450 / $520 / $550 |
| Mejora de Protocolo | +$100 |
| Gran formato | A cotizar |

---

## 2. Reglas de respuesta (por WhatsApp)

- **La regla para todos:** cuando llevo mi XDJ-AZ, son $300. Solo se paga menos en un set de hasta 2 horas, en un evento con varios DJs que ya tiene equipo ($200).
- **"¿Cuánto si cada DJ lleva su equipo?" (productor no aliado):**
  > "Si el evento tiene equipo, toco con ese y son $200. Si necesitan que lleve el mío, son $300 y queda disponible para todos los DJs sin costo extra. Si lo usan o no, depende de ustedes."
- **"¿Cobras menos si tocas menos horas?" (show completo):** no. El precio es la base y las 3 horas son el límite.
- **Show de 3 horas en un lugar que ya tiene equipo (bar, club, proveedor de sonido):** $300 igual, sin descuento.
  > "El precio del show es $300. Incluye mi equipo como estándar; si el lugar ya tiene uno, perfecto, pero el valor es el mismo."
- **Más de 2 horas en un line-up:** pasa a tarifa de show completo.
- **Fuera de Loja:** solo por WhatsApp, caso por caso. No se estandariza todavía.
- **Horas extra:** sin cambios, $50 por hora.

---

## 3. Tarifa aliado (privada)

**Nunca se publica.** Se envía por WhatsApp como PDF personalizado (plantilla: `Tarifa preferencial 2027 - ARNAUT.docx`).

| Formato | Público | Aliado |
|---|---|---|
| Set de line-up, equipo del evento | $200 | **$150** |
| Set de line-up, mi XDJ-AZ solo para mi set | $300 | **$200** |
| Set de line-up, mi XDJ-AZ abierta al line-up | $300 | **$250** |
| Show completo (3 h) | $300 | **$300 (sin descuento)** |

- **Quién califica:** productores recurrentes, o eventos con producción grande que me dan contenido. No cualquiera que pida rebaja.
- **Piso absoluto:** $150. Nunca menos.
- **Condición clave:** si otros DJs terminan usando mi XDJ-AZ, el precio pasa a $250. Se dice una vez, desde el principio.
- **El show completo no se negocia.**
- **Compensaciones por errores míos** (como A Tu Merced en 2026): se registran aparte y no cuentan como descuento.
- **El PDF:** uno por productor, con su nombre; vigente del 1 de enero al 31 de diciembre de 2027; muestra el precio público junto al suyo; nunca publicado en la web, ni con URL oculta. Antes de exportar, quitar el resaltado amarillo de los campos de nombre.
- **No es un programa con nombre público.** Es una regla interna.

---

## 4. Notion — base "Evento"

- Agregar una propiedad de selección **"Motivo descuento"** con las opciones: Aliado / Horario / Compensación / Otro.
- Objetivo: a fin de 2027, saber exactamente cuánto se descontó, a quién y por qué. Hoy eso solo vive en notas sueltas ("Precio Jeiko", "Descuento por horario").

---

## 5. Cómo comunicar la subida

1. **Web:** cambio silencioso el 1 de enero (merge de la rama `precios-2027`). Sin anuncio. El contenido sobre la llegada de la XDJ-AZ hace de justificación natural.
2. **Fechas con abono ya pagado:** se respeta el precio de 2026, sin excepción.
3. **Cotizados que aún no reservan:** se les mantiene el precio viejo si dejan el abono antes del 31 de diciembre.
   > "Te cuento que desde enero actualizo mis tarifas por la llegada de mi nueva consola. Si confirmas tu fecha con el abono antes del 31 de diciembre, te mantengo el precio que te coticé."
4. **Productores recurrentes:** mensaje personal, uno por uno, antes de enero. Primero el precio público y después el suyo, para que lo vean como un trato por la relación. Después, el PDF personalizado.
   > "Para 2027 actualizo tarifas: el set de line-up queda en $200, o $300 con mi XDJ-AZ para todo el line-up. Contigo mantengo una tarifa preferencial, porque llevamos tiempo trabajando juntos y sus producciones me suman mucho. Te paso el detalle."

---

## 6. Por qué estos números (datos de 2026)

- **61 eventos pagados**, $16.115 de ingreso y $12.498 de neto (78% de margen sobre gastos directos).
- **Productores:** 43% de los eventos, pero solo el 34% del ingreso. Precio medio de DJ Show: $170 (mediana $180), frente a ~$210 de familias y colegios. 11 de los 14 descuentos fueron a productores.
- **Backline:** se vendió 1 vez de 61 (VOID).
- **Sonido:** los paquetes con equipo propio dejaron $310–465 de neto. Los eventos a medida con alquileres grandes ($200+) dejaron $122–185, menos que un DJ Show sin sonido. Los cierres de campaña con dos cajas a $150 dejaron $110–128.
- **Señuelo en Evento Completo:** funcionó a principio de año ($400 / $480 / $500) y se rompió el 9 de mayo, cuando quedaron intervalos iguales ($350 / $400 / $450). Con $450 / $520 / $550, Premium deja el mayor margen (~$490 antes de ayudantes, con ~$60 de alquiler).

---

## 7. Pendientes

- Foto de la XDJ-AZ para la web (`images/xdjaz.webp`) cuando llegue la consola.
- Revisar en los primeros eventos Premium si se necesita un ayudante extra; eso reduciría su ventaja de margen sobre Estándar.
- Opcional: añadir condiciones de abono a la plantilla de aliado.
- Rediseño visual de la web: después de fusionar `precios-2027`, en una rama aparte creada desde ella.
