
let carrito = [];

function agregarProducto(nombre, precio) {
  carrito.push({ nombre, precio });
  mostrarCarrito();
}

function mostrarCarrito() {
  let html = "";

  carrito.forEach(p => {
    html += `<p>${p.nombre} - $${p.precio}</p>`;
  });

  document.getElementById("carrito").innerHTML = html;
}

let contador = localStorage.getItem("contador") || 0;

function actualizar() {
  document.getElementById("valor").textContent = contador;
  localStorage.setItem("contador", contador);
}

function incrementar() {
  contador++;
  actualizar();
}

function decrementar() {
  contador--;
  actualizar();
}

function resetear() {
  contador = 0;
  actualizar();
}

actualizar();


function filtrarProductos(productos) {
  return productos.filter(p => p.precio > 50000);
}

function detectarDispositivo() {
  const ancho = window.innerWidth;

  if (ancho < 600) return "Móvil";
  if (ancho < 1024) return "Tablet";
  return "Escritorio";
}

function validar(e) {
  e.preventDefault();

  let nombre = document.getElementById("nombre").value;
  let email = document.getElementById("email").value;
  let mensaje = document.getElementById("mensaje").value;

  let errores = [];

  if (!nombre) errores.push("Nombre obligatorio");

  if (!/^\S+@\S+\.\S+$/.test(email))
    errores.push("Email inválido");

  if (mensaje.length < 20)
    errores.push("Mensaje muy corto");

  document.getElementById("errores").innerHTML = errores.join("<br>");
}