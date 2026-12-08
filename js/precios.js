// Fuente única de precios para /cotizacion/.
// Para cambiar una tarifa, edita solo este objeto. El HTML conserva los
// precios y enlaces escritos a mano como respaldo sin JavaScript: si cambias
// un valor aquí, actualiza también ese respaldo en la página correspondiente.
window.ARNAUT_PRECIOS = {
  whatsapp: "593987093563",
  show:     { completo: 300 },
  lineup:   { equipoEvento: 200, conAZ: 300 },
  paquetes: { estandar: 450, avanzado: 520, premium: 550 },
  protocolo: 100
};

document.addEventListener("DOMContentLoaded", function () {
  const precios = window.ARNAUT_PRECIOS;

  // "paquetes.avanzado" -> 520 (o null si la ruta no existe)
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
    const valor = obtenerPrecio(ruta);

    if (valor === null) {
      console.warn("precios.js: ruta de precio desconocida \"" + ruta + "\"", el);
      return;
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
