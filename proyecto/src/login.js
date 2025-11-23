import { supabase } from "./supabase.js";
import { mostrarRegistro } from "./registro.js";

export function mostrarLogin() {
  const app = document.getElementById('app');

  app.innerHTML = `
    <section style="max-width: 350px; margin: auto; text-align: center;">
      <h2 style="font-family: sans-serif;">Instagram</h2>

      <form id="login-form">
        <input type="email" name="correo" placeholder="Correo" required
        style="width: 100%; padding: 10px; margin: 8px 0;" />

        <input type="password" name="password" placeholder="Contraseña" required
        style="width: 100%; padding: 10px; margin: 8px 0;" />

        <button type="submit" 
        style="width: 100%; padding: 10px; background: #3897f0; border:none; color:white;">
          Ingresar
        </button>
      </form>

      <p id="error" style="color:red; margin-top:10px;"></p>

      <p style="margin-top:15px;">
        ¿No tienes cuenta?
        <button id="ir-registro" style="background:none; border:none; color:#3897f0; cursor:pointer;">
          Crear cuenta
        </button>
      </p>
    </section>
  `;

  const form = document.getElementById("login-form");
  const errorMsg = document.getElementById("error");
  const irRegistro = document.getElementById("ir-registro");

  // 👉 Ir al registro
  irRegistro.addEventListener("click", () => mostrarRegistro());

  // 👉 Enviar login
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorMsg.textContent = "";

    const correo = form.correo.value.trim();
    const password = form.password.value.trim();

    if (!correo || !password) {
      errorMsg.textContent = "Completa todos los campos.";
      return;
    }

    // 🔐 Login con Supabase Auth
    const { data, error } = await supabase.auth.signInWithPassword({
      email: correo,
      password: password,
    });

    if (error) {
      errorMsg.textContent = "Error al iniciar sesión: " + error.message;
      return;
    }

    const usuario = data.user;
    console.log("Usuario autenticado:", usuario);

    // 🔎 Buscar el perfil del usuario en la tabla perfil
    const { data: perfil, error: errPerfil } = await supabase
      .from("perfil")
      .select("*")
      .eq("id", usuario.id)     // mismo uid del auth
      .single();

    if (errPerfil) {
      errorMsg.textContent = "Error cargando perfil: " + errPerfil.message;
      return;
    }

    console.log("Perfil cargado:", perfil);

    // 👉 Ir al “home” tipo Instagram (tu mvp.js)
    mostrarMVP(perfil);
  });
}
