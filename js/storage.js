const KEY = "carrito";

// Funcion para guardar algo en local storage del carrito
export const guardarCarrito = (carrito) => {
    localStorage.setItem(KEY,JSON.stringify(carrito));
};

// Funcion para ver lo que esta en local storage
export const obtenerCarrito = () => {
    return JSON.parse(localStorage.getItem(KEY)) || [];
};

// Funcion para vaciar carrito del local storage
export const vaciarCarritoStorage = () => {
    localStorage.removeItem(KEY);
};