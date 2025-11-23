// main.js
import { supabase } from "./supabase.js";
import { mostrarRegistro } from "./registro.js";
import { mostrarLogin } from "./login.js";
import { mostrarMVP } from "./mvp.js";    // INSTAGRAM MVP (PUBLICACIONES)




const routes = {
  register: mostrarRegistro,
  login: mostrarLogin,
  actividades: mostrarMVP,   // <<--- AQUÍ llamas al módulo Instagram
  
};


async function CerrarSesion() {
  await supabase.auth.signOut();
  await cargarMenu();
  mostrarLogin(); // Después de cerrar sesión, va al login
}


export async function cargarMenu() {
  const menu = document.getElementById("menu");
  if (!menu) return;

  const {
    data: { user }
  } = await supabase.auth.getUser();

  // Usuario no autenticado
  if (!user) {
    menu.innerHTML = `
      <div>
        <button data-action="register">Registrarse</button>
        <button data-action="login">Iniciar sesión</button>
      </div>
    `;
  }

  // Usuario autenticado
  else {
    menu.innerHTML = `
      <div>
        <button data-action="actividades">Publicaciones</button>
        <button data-action="usuarios">Usuarios</button>
        <button data-action="logout">Cerrar sesión</button>
        ${
          user.email === "admin@mail.com"
            ? '<button data-action="admin">Admin</button>'
            : ""
        }
      </div>
    `;
  }

  // Listeners del menú
  menu.querySelectorAll("button").forEach((button) => {
    const action = button.getAttribute("data-action");

    if (action === "logout") {
      button.addEventListener("click", CerrarSesion);
    } else if (routes[action]) {
      button.addEventListener("click", () => routes[action]());
    }
  });
}

// =========================
// 🚀 Iniciar App
// =========================
document.addEventListener("DOMContentLoaded", async () => {
  await cargarMenu();

  const { data: { user } } = await supabase.auth.getUser();

  // Mostrar pantalla inicial según estado del usuario
  if (user) {
    mostrarMVP();  // Si está logueado, va directo al "Instagram MVP"
  } else {
    mostrarLogin();
  }
});
// 🌀 Llamamos la función apenas cargue la página
document.addEventListener("DOMContentLoaded", cargarMenu);