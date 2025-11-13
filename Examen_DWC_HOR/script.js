// Clase Usuario
class Usuario {
    constructor(nombre, edad, email, activo) {
        this.nombre = nombre;   // string
        this.edad = edad;       // number
        this.email = email;     // string
        this.activo = activo;   // boolean
        this.fechaCreacion = new Date(); // Nueva propiedad: fecha de creación
    }
}

// Evento del botón
document.getElementById("generar-btn").addEventListener("click", generarUsuarios);

// Función para generar usuarios
function generarUsuarios() {

    let cantidad = prompt("¿Cuántos usuarios deseas generar?");
    cantidad = parseInt(cantidad);

    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Introduce un número válido.");
        return;
    }

    const contenedor = document.getElementById("contenedor-tarjetas");
    contenedor.innerHTML = "";

    const usuarios = [];

    const nombresBase = ["Mario", "Juan Bernal", "Daniel Barrera", "Carlos", "Iker", "Caballo", "Clara", "Alonsito"];

    for (let i = 0; i < cantidad; i++) {

        let nombre = nombresBase[Math.floor(Math.random() * nombresBase.length)];
        let edad = Math.floor(Math.random() * 50) + 18;
        let email = nombre.toLowerCase() + i + "@correo.com";
        let activo = Math.random() > 0.5;

        const nuevoUsuario = new Usuario(nombre, edad, email, activo);

        usuarios.push(nuevoUsuario);
    }

    mostrarTarjetas(usuarios);
}

// Función que muestra las tarjetas
function mostrarTarjetas(usuarios) {

    const contenedor = document.getElementById("contenedor-tarjetas");

    usuarios.forEach((usuario) => {

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta");

        const titulo = document.createElement("h2");
        titulo.textContent = usuario.nombre;

        const pEdad = document.createElement("p");
        pEdad.textContent = "Edad: " + usuario.edad;

        const pEmail = document.createElement("p");
        pEmail.textContent = "Email: " + usuario.email;

        const pEstado = document.createElement("p");
        pEstado.textContent = usuario.activo ? "Estado: Activo" : "Estado: Inactivo";

        // Nueva línea: fecha de creación
        const pFecha = document.createElement("p");
        pFecha.textContent = "Creado el: " + usuario.fechaCreacion.toLocaleString();

        tarjeta.appendChild(titulo);
        tarjeta.appendChild(pEdad);
        tarjeta.appendChild(pEmail);
        tarjeta.appendChild(pEstado);
        tarjeta.appendChild(pFecha);

        contenedor.appendChild(tarjeta);
    });
}
