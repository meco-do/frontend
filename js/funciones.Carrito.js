import {
    guardarCarrito,
    obtenerCarrito,
    vaciarCarritoStorage
} from "./storage.js";

import {
    actualizarContador,
    mostrarMensaje
} from "./ui.js";


// Agregar item al carrito y lo volvemos a guardar en local storage
export const agregarAlCarrito = (producto) => {
    const carrito = obtenerCarrito();
    carrito.push(producto);

    guardarCarrito(carrito);
    actualizarContador(carrito);
    mostrarMensaje("Agregaste un producto a tu carrito");
};


// Eliminar item del carrito 
export const eliminarProducto = (indice) => {
    const carrito = obtenerCarrito();
    carrito.splice(indice,1);

    guardarCarrito(carrito);
    actualizarContador(carrito);
    mostrarMensaje("Eliminaste un producto a tu carrito");
};


// Eliminar todos los items del carrito 
export const vaciarCarrito = () => {
    vaciarCarritoStorage();
    actualizarContador([]]);
    mostrarMensaje("Vaciaste tu carrito");
};
