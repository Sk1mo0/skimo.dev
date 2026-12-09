# Skimo.dev · Portafolio individual

Portafolio profesional de **Efrain Saavedra Herrera**, estudiante de Ingeniería en Sistemas Computacionales en el **ITESI**. Copia independiente de Skimo.dev, ampliada para la actividad escolar. Conserva Next.js, React, Tailwind CSS y la identidad visual original por petición expresa del autor.

## Capturas

### Escritorio

![Hero del portafolio en escritorio](public/assets/portfolio-desktop.webp)

### Celular

![Hero del portafolio en celular](public/assets/portfolio-mobile.webp)

## Contenido

- Hero con nombre completo, perfil frontend, propuesta de valor y descarga de CV.
- Proyectos originales: Utix, práctica Nike, Lando, Cleen, Sumiplas, Translate3D y BuenProvecho.
- Caso de estudio de Skimo.dev con tecnologías, arquitectura, retos y resultados funcionales verificables.
- Habilidades por área; trayectoria ITESI, experiencia en Nightly Software, idiomas, certificaciones y logro en robótica.
- Formulario con validación JavaScript y preparación de un borrador mediante `mailto:`. El visitante envía el correo desde su aplicación; el sitio no afirma que se haya enviado.
- Enlaces a GitHub, LinkedIn y correo. CV de una página con datos de contacto actualizados.
- Imágenes raster utilizadas en formato WebP, diálogo nativo con Escape, foco visible y etiquetas de formulario.

## Tecnologías

Next.js 15, React 18, TypeScript, Tailwind CSS, Framer Motion, GSAP, Swiper e i18next. Se conserva la galería multilingüe; las nuevas secciones académicas están en español en las tres rutas.

## Ejecutar

Con Node.js 20 o superior y npm instalados:

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000/es/`.

```bash
npm run build
npx serve out
```

`out/` contiene la exportación estática completa. Para publicar en `sk1mo0.github.io/skimo.dev/`, el workflow de la raíz compila con `NEXT_PUBLIC_BASE_PATH=/skimo.dev` y publica `out/`. En Settings → Pages se debe seleccionar GitHub Actions. No hay API privada ni credenciales en esta copia. El enlace local a `node_modules` solo reutiliza las dependencias del proyecto original en este equipo; en otra computadora ejecuta `npm install`.

## Estructura

```text
src/app/                     Rutas y estilos globales de Next.js
src/components/              Componentes React
locales/                     Traducciones originales de la galería
public/assets/               Imágenes e identidad visual en WebP
public/css/portfolio.css      Estilos adicionales de la versión escolar
public/js/contact-validation.js  Validación JavaScript utilizada por el formulario
public/docs/                 CV en PDF
public/.nojekyll              Publicación sin Jekyll
out/                         Sitio compilado, generado con npm run build
```

Los recursos de `public/` quedan disponibles en `/assets`, `/css`, `/js` y `/docs` al publicar. Next.js también genera sus propios paquetes CSS/JS en `/_next/`.

## Publicar y presentar

- [Guía de publicación y LinkedIn](docs/PUBLICACION.md).
- [Resumen para exponer en un minuto](docs/EXPOSICION.md).
- [Verificación y excepciones de la consigna](docs/VALIDACION.md).

## Contacto

- Correo: [3verfresh@gmail.com](mailto:3verfresh@gmail.com)
- GitHub: [sk1mo0](https://github.com/sk1mo0)
- LinkedIn: [sk1mo](https://www.linkedin.com/in/sk1mo/)

No se añadieron demos ni enlaces de repositorio por proyecto a petición del autor. Las tecnologías de los proyectos de terceros no se atribuyen sin confirmación. No se inventan métricas de tráfico ni resultados comerciales.
