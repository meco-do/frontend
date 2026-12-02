// Actualizar contador 

export const actualizarContador = (carrito) => {
    const contador = document.getElementById("contador-carrito")
    if (contador) {
        contador.textContent = carrito.length;
    }
};


// Mostrar mensajes 

export const mostrarMensaje = (texto) => {
alert(texto)
};