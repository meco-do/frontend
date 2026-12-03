/* Voy a linkear este js con contacto.html */

import {obtenerCarrito} from "./storage.js"
import {actualizarCarrito, actualizarContador} from "./ui.js"


// Para que el carrito muestre el numero correcto en la pagina contacto
document.addEventListener("DOMContentLoaded", () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);
});