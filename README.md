# Ruta Web3 — suplemento modular

Sube todos los archivos de este paquete (manteniendo sus nombres y carpetas) a la raíz del repositorio público. En Settings → Pages, selecciona Deploy from a branch, main, /(root). No necesita servidor, cuentas, npm ni compilación. Para una vista local, abre index.html con los demás archivos en la misma carpeta.

- `index.html`: estructura y navegación.
- `styles.css`: diseño adaptable.
- `curriculum.js`: fuente de datos de los 57 módulos; modifica aquí los enlaces y contenidos semanales.
- `app.js`: renderizado y controles del calendario.
- `calendar.js`: cálculo de fechas y creación de archivos ICS, sin dependencias.
- `tests/calendar.test.cjs`: pruebas opcionales para desarrolladores; ejecuta `node --test tests/calendar.test.cjs` (Node 18+). No se necesitan para publicar.
- `SOURCES.md`: procedencia de los datos y notas de verificación.

Notion es el espacio de seguimiento compartido. El sitio no guarda datos. Los archivos ICS contienen eventos de estudio y encuentros de 20 minutos. Importa en un calendario dedicado y añade invitados desde tu aplicación; la descarga no envía invitaciones. Las zonas seleccionables son desplazamientos UTC fijos; Colombia UTC−5 no cambia durante el año. Si cambias el plan, elimina primero los eventos anteriores.

Los datos semanales coinciden con la versión de 57 módulos de Notion utilizada para esta refactorización. Si se editan aquí, actualizar también el CSV de Notion; no hay sincronización automática.
