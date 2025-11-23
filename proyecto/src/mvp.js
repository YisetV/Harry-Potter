// src/mvp.js
import { supabase } from './supabase.js';

export function mostrarMVP() {
    const app = document.getElementById('app');

    app.innerHTML = `
    <section>
        <h2>📸 Crear publicación</h2>

        <form id="post-form" class="post-form">
            <input type="text" name="titulo" placeholder="Título" required />
            <textarea name="descripcion" placeholder="Escribe una descripción..."></textarea>
            <input type="text" name="imagen" placeholder="URL de imagen (requerida)" required />
            <button type="submit">Subir publicación</button>
        </form>

        <p id="mensaje" style="text-align:center;"></p>

        <h3>🖼 Mis publicaciones</h3>
        <div id="feed"></div>
    </section>`;

    const form = document.getElementById('post-form');
    const mensaje = document.getElementById('mensaje');
    const feed = document.getElementById('feed');

    // ============================================================
    // 📌 Cargar publicaciones del usuario
    // ============================================================
    async function cargarFeed() {
        feed.innerHTML = "Cargando publicaciones...";

        const { data: userData } = await supabase.auth.getUser();
        const user = userData?.user;

        if (!user) {
            feed.innerHTML = "<p>Debes iniciar sesión.</p>";
            return;
        }

        const { data, error } = await supabase
            .from("publicaciones")
            .select("id, imagen_url, descripcion, creado_en, usuario_id")
            .eq("usuario_id", user.id)
            .order("creado_en", { ascending: false });

        if (error) {
            feed.innerHTML = "Error al cargar publicaciones.";
            return;
        }

        if (!data.length) {
            feed.innerHTML = "<p>No has subido publicaciones aún.</p>";
            return;
        }

        feed.innerHTML = "";

        data.forEach(post => {
            const div = document.createElement("div");
            div.className = "post-card";

            div.innerHTML = `
                <div class="post-header">
                    <img src="https://cdn-icons-png.flaticon.com/512/847/847969.png" class="avatar">
                    <b>Usuario</b>
                </div>

                <img src="${post.imagen_url}" class="post-img">

                <p class="descripcion"><b>${post.descripcion || ""}</b></p>
            `;

            feed.appendChild(div);
        });
    }

    // ============================================================
    // 📌 Subir nueva publicación
    // ============================================================
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        mensaje.textContent = "";

        const { data: userData } = await supabase.auth.getUser();
        const user = userData?.user;

        if (!user) {
            mensaje.textContent = "Debes iniciar sesión.";
            return;
        }

        const titulo = form.titulo.value.trim();
        const descripcion = form.descripcion.value.trim();
        const imagen = form.imagen.value.trim();

        if (!imagen) {
            mensaje.textContent = "La imagen es obligatoria.";
            return;
        }

        const { error } = await supabase
            .from("publicaciones")
            .insert({
                usuario_id: user.id,
                titulo,
                descripcion,
                imagen_url: imagen
            });

        if (error) {
            mensaje.textContent = "❌ Error al subir publicación: " + error.message;
            return;
        }

        mensaje.textContent = "✅ Publicación subida correctamente";
        form.reset();
        cargarFeed();
    });

    // Inicializar feed
    cargarFeed();
}
