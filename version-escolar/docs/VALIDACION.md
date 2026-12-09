# Verificación y alcance

## Alcance aprobado

Se copió el proyecto a `version-escolar/`. Se conservaron los frameworks, el estilo, todos los proyectos y sus capturas. El autor pidió omitir demos y enlaces individuales de repositorio. No se publicó el sitio ni se modificó LinkedIn.

## Comprobaciones realizadas

- TypeScript sin errores.
- Exportación estática de las rutas `/`, `/es/`, `/en/` y `/de/`.
- Revisión visual en navegador de escritorio (1440 × 900) y móvil (390 × 844).
- Hero, menú móvil y modal técnico visibles; cierre del modal con botón y Escape.
- Formulario vacío: aparecen cuatro errores y el foco vuelve al primer campo incorrecto.
- Sin imágenes sin atributo alt y sin desbordamiento horizontal en la vista móvil revisada.
- Sin errores de consola durante las pruebas del modal y el formulario.
- CV actualizado con correo, GitHub y LinkedIn: una página, renderizado e inspeccionado.
- Capturas reales en el README. Recursos raster de la interfaz convertidos a WebP.
- Sin copia de `.env` ni de la API con la clave antigua. El original conserva sus archivos sin cambios.

El envío real de correo requiere una aplicación de correo configurada. No se envió ningún mensaje durante las pruebas. Los enlaces a cuentas son los proporcionados por el autor; no se modificaron sus perfiles.

## Diferencias respecto a la consigna literal

- Se conservan Next.js, React y Tailwind por petición expresa, aunque la actividad pide HTML/CSS/JS sin frameworks.
- Se omiten enlaces de repositorio y demo por proyecto por petición expresa.
- Las insignias técnicas del caso Skimo.dev están respaldadas por el código. No se inventaron tecnologías de los demás proyectos: aún requieren confirmación para completar ese punto de la rúbrica.
- La página pública, el repositorio de entrega y los commits en GitHub están pendientes. La guía incluye un proceso para publicarlos.
- La estructura pública `/assets`, `/css`, `/js` y `/docs` se genera desde `public/`; el código fuente conserva la estructura de Next.js.
- Las nuevas secciones académicas permanecen en español al cambiar de idioma; las galerías mantienen sus traducciones originales.

## Ajuste de publicación · GitHub Pages

Se añadió un workflow en la raíz del repositorio para compilar `version-escolar` y publicar su carpeta `out/`. La ruta base de compilación `/skimo.dev` se aplica a paquetes Next.js, recursos públicos, enlaces de idioma, redirección inicial y CV. La publicación real requiere subir el commit y seleccionar GitHub Actions como fuente de Pages.
