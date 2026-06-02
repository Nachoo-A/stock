let productos = JSON.parse(localStorage.getItem("stock")) || [];

mostrarProductos();

function agregarProducto() {

    let nombre = document.getElementById("producto").value.trim();
    let cantidad = parseInt(document.getElementById("cantidad").value);

    if (nombre === "" || isNaN(cantidad)) {
        alert("Complete todos los campos");
        return;
    }

    let existente = productos.find(
        p => p.nombre.toLowerCase() === nombre.toLowerCase()
    );

    if (existente) {
        existente.cantidad += cantidad;
    } else {
        productos.push({
            nombre: nombre,
            cantidad: cantidad
        });
    }

    guardarDatos();
    mostrarProductos();

    document.getElementById("producto").value = "";
    document.getElementById("cantidad").value = "";
}

function sumarStock(index) {
    productos[index].cantidad++;
    guardarDatos();
    mostrarProductos();
}

function restarStock(index) {
    if (productos[index].cantidad > 0) {
        productos[index].cantidad--;
        guardarDatos();
        mostrarProductos();
    }
}

function eliminarProducto(index) {
    productos.splice(index, 1);
    guardarDatos();
    mostrarProductos();
}

function guardarDatos() {
    localStorage.setItem("stock", JSON.stringify(productos));
}

function mostrarProductos() {

    let tabla = document.getElementById("tablaStock");
    tabla.innerHTML = "";

    productos.forEach((producto, index) => {

        let estado = producto.cantidad <= 5
            ? '<span class="stock-bajo">Stock Bajo</span>'
            : 'Disponible';

        tabla.innerHTML += `
            <tr>
                <td>${producto.nombre}</td>
                <td>${producto.cantidad}</td>
                <td>${estado}</td>
                <td><button onclick="sumarStock(${index})">+</button></td>
                <td><button onclick="restarStock(${index})">-</button></td>
                <td><button onclick="eliminarProducto(${index})">X</button></td>
            </tr>
        `;
    });
}
