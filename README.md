# Zensy Run

Implementación de revisión del PRD de diciembre 2026, con Vite, JavaScript, Firebase modular, App Check y RudderStack. Repositorio público: oskizamora/run.

## Ejecutar
`npm ci && npm run dev`. Para una vista local, sin variables Firebase, se activa explícitamente la demostración: alias y récord locales, ranking ficticio identificado, sin guardar WhatsApp. No utilizar datos reales.
`npm test` prueba el motor y validación de formulario y fechas.
`npm run test:rules` inicia el emulador y prueba reglas (Java 21 y descarga del emulador requeridos).
`npm run build` genera `dist/`.

## Preparación del entorno real
1. Crear proyecto aislado Firebase (Spark), agregar app web y activar Authentication anónima y Google. Autorizar el dominio de GitHub Pages en Auth.
2. Crear Firestore, configurar reCAPTCHA v3 para App Check y registrar el dominio de GitHub Pages. **Activar enforcement de App Check para Cloud Firestore** en Firebase Console; no basta con inicializar el SDK. No usar debug tokens en público.
3. En consola, crear documentos vacíos en `admins/{correo Google exacto}` para admins verificados.
4. Crear `config/contest` con campos timestamp `startAt` = 2026-12-15 04:00 UTC y `endAt` = 2027-01-01 04:00 UTC. Fechas editables en admin; los premios se configuran en src/config.js.
5. Instalar Firebase CLI, seleccionar el proyecto y ejecutar `firebase deploy --only firestore:rules,firestore:indexes --project ID_DEL_PROYECTO`.
6. Copiar los nombres de `.env.example` a Settings > Secrets and variables > Actions > Variables del repo. Todas son configuraciones públicas de cliente; nunca agregar credenciales de servicio ni claves privadas. Configurar RudderStack con write key y data-plane URL del proyecto autorizado.
7. La base de Vite está configurada como `/run/`. En Settings > Pages, seleccionar GitHub Actions. El workflow ejecuta pruebas y build antes de publicar.
8. Ir a /admin.html (también /admin/ tras compilar). Login de Google y comprobación del allowlist. Exportar Top 50; revisar manualmente los candidatos, registrar estado de contacto/identidad/cuenta y escoger reemplazo del siguiente elegible. Solo administradores reciben contactos. No enviar contactos a terceros.
9. En producción, confirmar que la respuesta de una consulta de jugador no contiene teléfonos; intentar escribir sin App Check desde un cliente sin token. Probar Android, iPhone, portátil, Lighthouse móvil, tiempos de 60/90/120 Hz, modo offline, cuota y ranking. Antes de lanzamiento, aprobar bases con Legal e Instagram con Marketing.
10. Programar operativamente el borrado de `contacts` y `phones` 90 días después del cierre (no automático con Spark; exportar únicamente lo requerido). No reutilizar contactos sin autorización específica.

## TODO y límites de la revisión
- El archivo legado no se adjuntó ni apareció en los repositorios accesibles. Se reconstruyó el motor manteniendo 6–15 px/frame, aceleración 0,0012 y distancia/8; gravedad 0,65 y salto 12,6 son aproximaciones no comparadas con el original.
- #7 validar perfil Instagram; #3 documentar análisis legal; #10 confirmar metas; #11 resolver menores y cuenta Zensy; #12 resolver transparencia empleados; #14 confirmar piloto y responsable de monitoreo.
- La protección por duración y App Check no prueba que una partida sea genuina; se requiere verificación manual. App Check real requiere configuración; el emulador no valida tokens de reCAPTCHA.
- Las bases son un borrador, no aprobación legal. La marca usa el icono oficial descargado de zensyglobal.com y el magenta del PRD; tipografía de sistema hasta confirmar fuente.
- Los teléfonos son llaves privadas de unicidad; un intento de duplicado revela únicamente si el número ingresado ya fue registrado, como pide el PRD. Solo los admins pueden leer documentos de contactos; su marcador individual es consultable por el mismo admin autorizado para verificar acceso.
- Si App Check o red impiden el registro real, la escritura no sucede. Se permite jugar en modo práctica sin concurso mediante la vista previa sin Firebase; flujo real de práctica offline de primer acceso pendiente.
- Falta validar en dispositivos físicos, Lighthouse, telemetría en cuenta real y carga concurrente. El despliegue de GitHub Pages requiere activar GitHub Actions en Settings > Pages.

## Decisión de producto posterior a la revisión móvil
Oscar aprobó una mecánica de un toque para saltar. REQ-01 y REQ-02 quedan modificados respecto al documento original: se retira la acción de agacharse, los cinco obstáculos están a nivel del suelo (los dos últimos a partir de 250 puntos), la separación mínima garantiza volver al suelo entre saltos a cualquier velocidad, y la cámara móvil conserva al menos 600 unidades de ancho visible para anticipar obstáculos. Los valores de velocidad y distancia/puntaje se conservan. La prueba automatizada recorre los cinco tipos de obstáculos con una estrategia de salto a velocidad creciente hasta 15 px/frame. También se ajustó háptica solo en dispositivos compatibles, foco de teclado, reinicio de mensajes y pausa. No se ha validado aún en dispositivos físicos.
