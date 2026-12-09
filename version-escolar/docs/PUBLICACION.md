# Publicar la versión escolar

La copia está preparada para generar archivos estáticos con Next.js. Los enlaces que se indican a continuación son **destinos previstos**; esta tarea no creó un repositorio ni publicó el sitio.

## 1. Crear el repositorio

1. Entra en tu cuenta de GitHub `sk1mo0`.
2. Selecciona **New repository**.
3. Escribe exactamente **sk1mo0.github.io** y selecciona **Public**. Si ya existe, revisa primero lo que contiene y conserva su historial.
4. Créalo. La dirección esperada del repositorio es `https://github.com/sk1mo0/sk1mo0.github.io` y la de la página es `https://sk1mo0.github.io`.

## 2. Compilar esta copia

1. Abre una terminal dentro de `version-escolar`.
2. Ejecuta `npm install` y después `npm run build`.
3. Comprueba que existe `out/index.html`. La carpeta `out/` contiene el sitio que se publica. **No basta con subir los archivos TSX a la rama de publicación.**
4. Comprueba que `out/.nojekyll` está presente; los recursos `/_next/` lo necesitan al publicar desde una rama.

## 3. Subirlo con GitHub Desktop

1. En GitHub Desktop, usa **File → Clone repository** y elige `sk1mo0.github.io`.
2. Copia el contenido de `out/` a la raíz de ese clon, incluyendo `.nojekyll`, `_next`, `assets`, `css`, `js`, `docs` y las carpetas de idiomas. No copies únicamente la carpeta `out` como subcarpeta.
3. Para conservar también el código editable, copia esta versión en una carpeta `source/` dentro del clon, excluyendo `node_modules`, `.next` y `out`. Añade esos directorios al `.gitignore` del clon. No copies el proyecto original ni su historial, que contienen una credencial antigua.
4. Revisa los cambios en GitHub Desktop. Registra primero los archivos de `source/` con un mensaje como `Añadir código de la versión escolar del portafolio`.
5. Registra después el sitio generado en la raíz con `Añadir exportación estática para GitHub Pages`.
6. Añade el README y la guía de presentación en otro cambio real, por ejemplo `Documentar el portafolio y su publicación`. Adapta las rutas de las capturas del README a `assets/` si lo colocas en la raíz publicada.
7. Usa **Push origin** para subirlos. Continúa registrando las mejoras futuras cuando las realices; no es necesario fabricar un historial anterior.

## 4. Activar Pages

1. Abre el repositorio en GitHub.
2. Entra en **Settings → Pages**.
3. En **Source**, elige **Deploy from a branch**.
4. Selecciona **main** y **/ (root)**, y guarda.
5. Espera a que termine la publicación y usa **Visit site**. Abre también la página en tu celular.

Guía oficial consultada: [Crear un sitio de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site). GitHub requiere que el sitio personal use el nombre de repositorio correspondiente al usuario; esta copia ya incluye `.nojekyll` para publicar la exportación estática desde una rama.

## 5. Comprobar lo publicado

- El inicio abre `/es/` y muestra el hero.
- Las capturas cargan y las secciones se pueden recorrer en celular y computadora.
- El CV se descarga y tiene una página.
- El modal se abre y se cierra con su botón y con Escape.
- El formulario muestra errores al enviarlo vacío o con correo inválido.
- Con datos válidos se abre un borrador en una aplicación de correo configurada. Debes enviarlo manualmente; si no se abre, usa el enlace de correo directo.
- Los enlaces externos apuntan a tu GitHub y LinkedIn.

## Completar LinkedIn

Perfil proporcionado: https://www.linkedin.com/in/sk1mo/

1. Entra a tu perfil y edita la presentación. Usa una fotografía profesional propia.
2. Titular propuesto: **Estudiante de Ingeniería en Sistemas Computacionales en ITESI | Frontend Developer | React, Next.js y TypeScript**.
3. En **Acerca de**, puedes usar:

> Soy Efrain Saavedra Herrera, estudiante de séptimo semestre de Ingeniería en Sistemas Computacionales en el ITESI. Me especializo en desarrollo frontend y diseño de interfaces con React, Next.js y TypeScript. En Nightly Software he participado en desarrollo web, levantamiento de requerimientos y comunicación con clientes. Busco una oportunidad frontend o de prácticas para contribuir a proyectos útiles y seguir fortaleciendo mis habilidades técnicas.

4. En **Educación**, agrega el ITESI, Ingeniería en Sistemas Computacionales, inicio 2023 y egreso previsto 2027.
5. En **Experiencia**, registra tu participación real en Nightly Software desde 2023. Usa únicamente responsabilidades que puedas explicar.
6. En **Aptitudes**, prioriza JavaScript, TypeScript, React, Next.js, HTML, CSS, Git y diseño de interfaces.
7. Agrega proyectos con tu aportación, sus capturas y sus tecnologías confirmadas. Añade certificaciones con el nombre exacto y la fecha que figure en tus documentos. El alemán B2 debe presentarse como autoevaluado.
8. En **Información de contacto**, agrega el enlace de GitHub y el portafolio cuando esté publicado. En **Destacados**, agrega el portafolio y un proyecto representativo.
9. En la edición del perfil público, revisa la URL personalizada. La dirección que compartiste ya termina en `/in/sk1mo/`; puedes conservarla.

No se inició sesión ni se modificó el perfil de LinkedIn. Los nombres de los controles pueden variar según el idioma de la interfaz.
