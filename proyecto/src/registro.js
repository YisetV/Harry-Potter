// src/registro.js
import { supabase } from './supabase.js';

export function mostrarRegistro() {
  const app = document.getElementById('app');

  app.innerHTML = `
    <section class="insta-container">
      <div class="insta-card">
        <h2 class="insta-title">Instagram</h2>

        <form id="registro-form" class="insta-form">
          <input type="text" name="nombre" placeholder="Nombre completo" required />
          <input type="email" name="correo" placeholder="Correo electrónico" required />
          <input type="password" name="password" placeholder="Contraseña" required />
          <input type="text" name="telefono" placeholder="Número de teléfono" required />

          <button type="submit" class="insta-btn">Registrarse</button>
        </form>

        <p id="error" class="insta-error"></p>

        <p class="insta-footer">
          ¿Ya tienes cuenta? <a href="#" id="ir-login">Inicia sesión</a>
        </p>
      </div>
    </section>
  `;

  // Redirección a login
  document.getElementById("ir-login").addEventListener("click", (e) => {
    e.preventDefault();
    import('./login.js').then(m => m.mostrarLogin());
  });

  // Captura del formulario
  const form = document.getElementById('registro-form');
  const errorMsg = document.getElementById('error');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorMsg.textContent = '';

    const nombre = form.nombre.value.trim();
    const correo = form.correo.value.trim();
    const password = form.password.value.trim();
    const telefono = form.telefono.value.trim();

    if (!nombre || !correo || !password || !telefono) {
      errorMsg.textContent = "Completa todos los campos.";
      return;
    }

    // 1️⃣ Crear usuario en Supabase Auth
    const { data: dataAuth, error: errorAuth } = await supabase.auth.signUp({
      email: correo,
      password: password,
    });

    if (errorAuth) {
      errorMsg.textContent = 'Error: ' + errorAuth.message;
      return;
    }

    const uid = dataAuth.user?.id;

 // Insertar datos en la tabla perfil
const { error: errorInsert } = await supabase
  .from('perfil')
  .insert([
    { 
      id: uid,
      nombre: nombre, 
      usuario: nombre,  // o como tú lo quieras generar
      correo: correo
    }
  ]);

if (errorInsert) {
  errorMsg.textContent = 'Error guardando datos: ' + errorInsert.message;
  return;
}

alert("Registro exitoso 🎉 Ahora inicia sesión.");

import('./login.js').then(m => m.mostrarLogin());
  });
}
