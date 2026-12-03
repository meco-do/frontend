/* Voy a linkear este js con index.html */

import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";
import { agregarAlCarrito } from "./funcionesCarrito.js";


// Esta funcion crea las tarjetas de productos en el index
const renderizarProductos = () => {
    const contenedor = document.getElementById("contenedor-tarjetas")

    // agarra el json, transforma los datos a js, hace operacion deseada, capta errores
    fetch("./data/productos.json")
    .then((response) => response.json())
    .then((data)=>{
        data.forEach((producto) => {

            // Para cada producto en los datos, guardar esta info en memoria
            const tarjeta = document.createElement("article");
            tarjeta.classList.add("producto__card")

            const img = document.createElement("img");
            img.src = `./${producto.img}`;
            img.alt = producto.nombre;
            img.classList.add("producto__img");

            const titulo = document.createElement("h3");
            titulo.textContent = producto.nombre;

            const precio = document.createElement("h4");
            precio.textContent = `$${producto.precio}`;

            const boton = document.createElement("button");
            boton.classList.add("producto__btn");
            boton.textContent = "Agregar a carrito";
            boton.addEventListener("click",() => {
                agregarAlCarrito(producto);
            });

            // Ahora creo la tarjeta del producto en el html
            tarjeta.appendChild(titulo);
            tarjeta.appendChild(img);
            tarjeta.appendChild(precio);
            tarjeta.appendChild(boton);

            // Ahora metemos la tarjeta en el DOM
            contenedor.appendChild(tarjeta);
        });
    })
    .catch((error) => console.log(error));
};


// 
document.addEventListener("DOMContentLoaded", () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);
    renderizarProductos();
});