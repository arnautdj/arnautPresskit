// Fuente única de precios para /cotizacion/.
// Para cambiar una tarifa, edita solo este objeto. El HTML conserva los
// precios y enlaces escritos a mano como respaldo sin JavaScript: si cambias
// un valor aquí, actualiza también ese respaldo en la página correspondiente.
//
// Los paquetes de Evento Completo ya incluyen ambientación y protocolo
// (6 horas de servicio). soloFiesta es el descuento de la versión sin
// ambientación, aplicable a cualquier paquete.
//
// Atributos en el HTML:
//   data-precio="paquetes.estandar"   muestra ese precio ($550).
//   data-restar="soloFiesta"          opcional: resta esa ruta al precio
//                                     de data-precio ($550 - $100 = $450).
//   data-wa-msg="... {precio} ..."    en enlaces de WhatsApp: arma el href
//                                     con el precio en lugar de cambiar el texto.
window.ARNAUT_PRECIOS = {
  whatsapp:   "593987093563",
  show:       { completo: 300 },
  lineup:     { equipoEvento: 200, conAZ: 300 },
  paquetes:   { estandar: 550, avanzado: 620, premium: 650 },
  soloFiesta: 100
};

document.addEventListener("DOMContentLoaded", function () {
  const precios = window.ARNAUT_PRECIOS;

  // "paquetes.avanzado" -> 620 (o null si la ruta no existe)
  function obtenerPrecio(ruta) {
    const valor = ruta.split(".").reduce(function (obj, clave) {
      return obj != null ? obj[clave] : undefined;
    }, precios);
    return typeof valor === "number" ? valor : null;
  }

  function formatear(valor) {
    return "$" + valor;
  }

  document.querySelectorAll("[data-precio]").forEach(function (el) {
    const ruta = el.getAttribute("data-precio");
    let valor = obtenerPrecio(ruta);

    if (valor === null) {
      console.warn("precios.js: ruta de precio desconocida \"" + ruta + "\"", el);
      return;
    }

    const rutaRestar = el.getAttribute("data-restar");
    if (rutaRestar !== null) {
      const descuento = obtenerPrecio(rutaRestar);
      if (descuento === null) {
        console.warn("precios.js: ruta de data-restar desconocida \"" + rutaRestar + "\"", el);
        return;
      }
      valor -= descuento;
    }

    const precio = formatear(valor);
    const mensaje = el.getAttribute("data-wa-msg");

    if (mensaje !== null) {
      // Enlace de WhatsApp: solo se reescribe el href, el texto del botón no cambia.
      const texto = mensaje.replace(/\{precio\}/g, precio);
      el.href = "https://wa.me/" + precios.whatsapp + "?text=" + encodeURIComponent(texto);
    } else {
      el.textContent = precio;
    }
  });
});
