# Publicar en el repositorio Sk1mo0/skimo.dev

## Por qué se mostraba el README

Pages estaba publicando la raíz del repositorio como un sitio de Jekyll. Allí no hay un `index.html` compilado. El código Next.js de la versión escolar está en una subcarpeta y debe compilarse antes de publicarse.

## Publicación automática con GitHub Actions

El archivo `.github/workflows/portfolio-pages.yml` compila únicamente `version-escolar/`, configura `NEXT_PUBLIC_BASE_PATH=/skimo.dev` y publica `version-escolar/out`. Se ejecuta al subir cambios a la rama `codex/portafolio-escolar` o manualmente desde Actions.

1. En GitHub abre **Sk1mo0/skimo.dev → Settings → Pages**.
2. En **Build and deployment → Source**, cambia **Deploy from a branch** por **GitHub Actions**.
3. En la terminal de la carpeta raíz `skimo.dev`, estando en `codex/portafolio-escolar`, registra estos archivos:

```bash
git add .github/workflows/portfolio-pages.yml version-escolar/
git commit -m "Configurar publicación de la versión escolar en GitHub Pages"
git push origin codex/portafolio-escolar
```

4. Abre **Actions → Publicar portafolio escolar** y revisa que los trabajos `build` y `deploy` terminen correctamente.
5. Si necesitas repetirlo, selecciona **Run workflow** y la rama `codex/portafolio-escolar`.
6. El sitio esperado es **https://sk1mo0.github.io/skimo.dev/**; el inicio conduce a `/skimo.dev/es/`.
7. Si el despliegue indica que la rama no está permitida, revisa **Settings → Environments → github-pages → Deployment branches and tags** y permite específicamente `codex/portafolio-escolar`. Es una regla de despliegue distinta a la selección de fuente de Pages.

No hace falta copiar `out/` a la raíz del repositorio ni modificar `main`. La acción genera y publica ese directorio; nunca publica la API o el entorno del proyecto original.

## Comprobar antes de entregar

Abre el sitio en celular y computadora. Revisa imágenes, menú, descarga del CV, modal y validación del formulario. Con datos válidos el formulario prepara un borrador en una aplicación de correo configurada; el visitante envía el mensaje desde esa aplicación.

## Compilación local

Para trabajar en localhost sin subruta, usa `npm run dev` dentro de `version-escolar`.

Para reproducir la publicación:

```bash
NEXT_PUBLIC_BASE_PATH=/skimo.dev npm run build
```

La ruta base es de compilación: si cambias de dirección de publicación, debes volver a compilar. Para el repositorio personal `sk1mo0.github.io` se compilaría sin el prefijo y se ajustaría el workflow al repositorio correspondiente.

Fuentes oficiales: [Exportación estática de Next.js](https://nextjs.org/docs/app/guides/static-exports) y [Workflows de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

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
