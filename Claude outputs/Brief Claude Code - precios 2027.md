# Brief — Precios 2027 en arnaut.ec

**Repositorio:** `arnautPresskit` (sitio estático en GitHub Pages; `master` se publica automáticamente en arnaut.ec)
**Alcance:** solo la lógica y el contenido de precios de `/cotizacion/`. **No es un rediseño:** reutiliza las clases y estilos existentes.

---

## 0. Antes de empezar

1. Parte de `master` actualizado y crea la rama nueva:
   ```bash
   git checkout master && git pull
   git checkout -b precios-2027
   ```
2. Hay una carpeta sin seguimiento llamada `Claude outputs/` en la raíz. **No la agregues a ningún commit.**
3. `CLAUDE.md` está desactualizado: menciona `dj/index.html`, `styles/style-dj.css` y `js/script-dj.js`, que ya no existen. Ignora esas referencias. La estructura real es:
   - `cotizacion/index.html` — selección (DJ Show / Evento Completo)
   - `cotizacion/performance/index.html` — DJ Show
   - `cotizacion/equipos/index.html` — Evento Completo
   - `styles/style.css` — hoja de estilos compartida
   - `js/script.js` — script compartido (navbar)
4. **Antes de editar, lee los tres archivos de `cotizacion/`, resume tu plan y espera mi confirmación.**

---

## 1. Centralizar los precios en `js/precios.js` (archivo nuevo)

Hoy cada precio está escrito a mano en la tarjeta **y** en el mensaje de WhatsApp. Por eso hubo un bug con precios distintos entre ambos. Objetivo: una sola fuente de verdad.

### Datos

```js
window.ARNAUT_PRECIOS = {
  whatsapp: "593987093563",
  show:     { completo: 300 },
  lineup:   { equipoEvento: 200, conAZ: 300 },
  paquetes: { estandar: 450, avanzado: 520, premium: 550 },
  protocolo: 100
};
```

### Comportamiento esperado

- Cualquier elemento con `data-precio="ruta.en.objeto"` (por ejemplo `data-precio="paquetes.avanzado"`) recibe su texto como `$520`.
- Cualquier enlace de WhatsApp con `data-wa-msg="... {precio} ..."` y `data-precio="..."` arma su `href` como `https://wa.me/<whatsapp>?text=<mensaje codificado>`, reemplazando `{precio}` por el precio formateado (`$520`). Usa `encodeURIComponent`.
- **Respaldo sin JavaScript:** el HTML conserva el precio y el `href` completos escritos a mano, con los valores nuevos. El script solo los sobrescribe. Si el script falla, la página sigue mostrando precios correctos.
- Vanilla JS, sin dependencias, con `DOMContentLoaded`.
- Carga `precios.js` **antes** de `script.js` en `performance/index.html` y `equipos/index.html`.

---

## 2. `cotizacion/performance/index.html` — DJ Show

### Estructura nueva

La sección `#formatos-show` pasa de **3 tarjetas** (base $250, "Equipo Provisto" −$50 y "Equipo Compartido" +$50) a **2 formatos**:

| Formato | Condición | Opción | Precio |
|---|---|---|---|
| **Show completo** | Único DJ, 3 horas | XDJ-AZ incluida | $300 |
| **Set de line-up** | Eventos con varios DJs, hasta 2 horas | Con el equipo del evento | $200 |
| | | Con mi XDJ-AZ, disponible para todo el line-up | $300 |

### Tarjeta 1 — Show completo (principal)

- Reutiliza la tarjeta actual `.dj-price-card.dj-anchor-card`.
- Título: `SHOW COMPLETO`. Precio: `$300` (`data-precio="show.completo"`).
- Lista:
  - Hasta 3 horas continuas de performance.
  - Consola Pioneer XDJ-AZ incluida.
  - Arsenal VIP: mashups, edits y remixes exclusivos.
  - Personalización musical: reunión previa para definir la energía y el estilo del evento.
- Botón WhatsApp: `Hola Arnaut, me interesa reservar el Show completo ({precio}).`
- **Imagen:** si existe `images/xdjaz.webp`, úsala con `alt="Pioneer XDJ-AZ — Consola profesional de DJ"`. Si no existe, deja `xdjxz.webp` como está y avísame en el resumen final; yo subiré la imagen. No renombres la clase CSS `.xdjxz-card-img`.
- Debe seguir siendo la tarjeta visualmente dominante (los clientes privados son la mayoría).

### Tarjeta 2 — Set de line-up (reemplaza las dos tarjetas logísticas)

- Reutiliza los estilos de `.dj-logistics-card` y `.dj-logistics-price-badge`. Agrega CSS mínimo solo si es imprescindible.
- Título: `Set de line-up`. Subtítulo: `Para eventos con varios DJs · hasta 2 horas`.
- **Opción A — Con el equipo del evento: `$200`** (`data-precio="lineup.equipoEvento"`)
  - Nota: `El equipo debe cumplir con mi rider técnico.` y el enlace actual al PDF `../../docs/ARNAUT_Tech_Rider_2027.pdf` (lo trasladas desde la tarjeta "Equipo Provisto").
  - Botón WhatsApp: `Hola Arnaut, quiero cotizar un Set de line-up con el equipo del evento ({precio}).`
- **Opción B — Con mi XDJ-AZ: `$300`** (`data-precio="lineup.conAZ"`)
  - Nota: `Mi XDJ-AZ queda disponible para todos los DJs del line-up, sin costo adicional.`
  - Botón WhatsApp: `Hola Arnaut, quiero cotizar un Set de line-up con tu XDJ-AZ para el line-up ({precio}).`
- Línea final pequeña: `Sets de más de 2 horas se cotizan como show completo.`
- **Redacción:** presenta la opción B como un beneficio incluido ("disponible para todos sin costo adicional"), **nunca** como un recargo por backline. No uses las palabras "backline", "recargo" ni "+$100".

### Eliminar

- La tarjeta "Equipo Provisto" (−$50) y la tarjeta "Equipo Compartido" (+$50), junto con sus enlaces de WhatsApp.
- Cualquier mención a "XDJ-XZ" en esta página.

### Mantener

- El `id="formatos-show"` de la sección: `js/script.js` lo usa para la transparencia del navbar.
- La nota de disponibilidad (reservar con al menos 3 semanas de anticipación).
- El encabezado "Formatos de Show / Tu próximo evento con ARNAUT".

### Meta

- `meta name="description"`: `Cotización privada de ARNAUT: show completo de 3 horas o set de line-up para eventos con varios DJs.`

---

## 3. `cotizacion/equipos/index.html` — Evento Completo

### Precios nuevos

| Paquete | Antes | Ahora | `data-precio` |
|---|---|---|---|
| Estándar (hasta 150 personas) | $350 | **$450** | `paquetes.estandar` |
| Avanzado (hasta 200 personas) | $400 | **$520** | `paquetes.avanzado` |
| Premium (hasta 300 personas) | $450 | **$550** | `paquetes.premium` |
| Mejora de Protocolo | +$100 | **+$100** (sin cambio) | `protocolo` |

- Los tres botones de WhatsApp pasan a `data-wa-msg`, conservando el texto actual: `Hola Arnaut, me interesa el Paquete Estándar ({precio}) para mi evento.` (igual para Avanzado y Premium).
- **No cambies** el contenido de los paquetes (cajas, subs, luces, humo, láser) ni el orden de las tarjetas.
- Reemplaza las 3 menciones `Consola Pioneer XDJ-XZ` por `Consola Pioneer XDJ-AZ`.
- **No agregues** insignias de "más vendido" ni destaques ninguna tarjeta. Los intervalos de precio son intencionales: Avanzado funciona como señuelo hacia Premium.
- "Gran Formato" y la sección final de reserva quedan como están.

---

## 4. Fuera de alcance — no tocar

- `index.html` (presskit), `links/`, `cotizacion/index.html` (la página de selección queda igual).
- Cualquier cambio visual o de diseño general (habrá un rediseño aparte, más adelante).
- Tarifas especiales para productores o eventos fuera de Loja: **nunca** deben aparecer en la web.
- `CLAUDE.md` (no lo edites en esta rama).

---

## 5. Verificación antes de entregar

1. `python3 -m http.server 8000` y revisa `/cotizacion/performance/` y `/cotizacion/equipos/` en escritorio y en móvil (breakpoint de 991.98px).
2. **Para cada botón de WhatsApp:** el precio del mensaje coincide con el de su tarjeta. Lista en tu resumen cada mensaje final decodificado.
3. Desactiva JavaScript y confirma que los precios y enlaces del HTML de respaldo también son correctos.
4. Confirma que la transparencia del navbar sigue funcionando sobre `#formatos-show` y `#equipos-hero`.
5. Busca en todo el repo que no quede `XDJ-XZ` en `cotizacion/` ni precios viejos (`$250`, `$350`, `$400`, `$430`, `$480`) en esas páginas.
6. Sin errores en la consola.

---

## 6. Commits y entrega

- Commits pequeños y separados, en español. Sugerencia:
  1. `precios: centraliza tarifas en js/precios.js`
  2. `performance: show completo y set de line-up`
  3. `equipos: precios 2027 y XDJ-AZ`
- Haz push de la rama `precios-2027` a `origin`.
- **No hagas merge a `master`.** Yo lo fusiono el 1 de enero.
- Entrega un resumen con: archivos tocados, mensajes de WhatsApp finales, estado de la imagen de la XDJ-AZ y cualquier duda o decisión que hayas tomado por tu cuenta.
