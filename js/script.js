// --- MENU RESPONSIVE ---
function toggleMenu(button) {
  button.classList.toggle("active");
  document.getElementById("navEnlaces").classList.toggle("activo");
}

function resetMenuOnResize() {
  const menuBtn = document.querySelector('.menu');
  const navEnlaces = document.getElementById('navEnlaces');
  if (window.innerWidth > 768) {
    menuBtn.classList.remove('active');
    navEnlaces.classList.remove('activo');
  }
}

window.addEventListener('resize', resetMenuOnResize);

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#navEnlaces a').forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('navEnlaces').classList.remove('activo');
      document.querySelector('.menu').classList.remove('active');
    });
  });
});

// Scroll animation
document.addEventListener("DOMContentLoaded", () => {
  const elementos = document.querySelectorAll('.scroll-anim');

  const mostrarElementos = () => {
    elementos.forEach(el => {
      const pos = el.getBoundingClientRect().top;
      if (pos < window.innerHeight - 100) {
        el.classList.add('visible');
      }
    });
  };

  window.addEventListener('scroll', mostrarElementos);
  mostrarElementos();
});

// --- CARRITO ---
let carrito = [];
const carritoDiv = document.getElementById("carrito");
const carritoCount = document.getElementById("carrito-count");
const carritoItems = document.getElementById("carrito-items");
const carritoTotal = document.getElementById("carrito-total");

// Abrir/cerrar carrito
function toggleCarrito() {
  carritoDiv.classList.toggle("abierto");
}

// Agregar productos
document.querySelectorAll(".agregar-carrito").forEach(btn => {
  btn.addEventListener("click", e => {
    const productoEl = e.target.closest(".producto"); // sigue buscando el contenedor
    if (!productoEl) return; // seguridad extra

    const id = productoEl.getAttribute("data-id");
    const nombre = productoEl.querySelector("h3").textContent;
    const precio = parseFloat(productoEl.getAttribute("data-precio"));
    let stock = parseInt(productoEl.getAttribute("data-stock"));

    if (stock <= 0) {
      alert("Sin stock disponible");
      return;
    }

    let productoCarrito = carrito.find(p => p.id === id);

    if (productoCarrito) {
      productoCarrito.cantidad++;
    } else {
      carrito.push({ id, nombre, precio, cantidad: 1 });
    }

    productoEl.setAttribute("data-stock", stock - 1);
    const stockSpan = productoEl.querySelector(".stock");
    if (stockSpan) stockSpan.textContent = "Stock: " + (stock - 1);

    actualizarCarrito();
  });
});

// Actualizar carrito visualmente
function actualizarCarrito() {
  carritoItems.innerHTML = "";
  let total = 0;
  let count = 0;

  carrito.forEach(prod => {
    total += prod.precio * prod.cantidad;
    count += prod.cantidad;

    carritoItems.innerHTML += `
      <div>
        ${prod.nombre} x${prod.cantidad} — $${(prod.precio * prod.cantidad).toFixed(2)}
      </div>
    `;
  });

  carritoTotal.textContent = total.toFixed(2);
  carritoCount.textContent = count;
}

// Vaciar carrito
function vaciarCarrito() {
  carrito = [];
  actualizarCarrito();
}