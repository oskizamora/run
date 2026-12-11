# Revisión de coherencia — decisión de producto posterior al PRD
- REQ-01: único control, tocar para saltar (teclado: espacio o flecha arriba).
- REQ-02: cinco obstáculos terrestres; ninguno exige agacharse. Se conserva aparición de Comisión oculta y Tipo de cambio malo a partir de 250 puntos.
- Dificultad: distancia mínima entre obstáculos de 46 frames a la velocidad actual; garantiza completar un salto antes del siguiente. Cámara móvil con al menos 600 unidades visibles, de modo que se anticipen los obstáculos.
- REQ-03/04/15: puntaje, física temporal y límite anti-trampa permanecen iguales.
- REQ-05: pausa manual, al salir de pestaña y reanudación explícita; foco de teclado corregido.
- REQ-23: el estado del concurso usa la configuración de fechas en vez de texto fijo. Se cancela la suscripción al ranking si el concurso no está abierto.
- Pendientes de producción: validar Firebase/App Check, ranking y permisos reales, pruebas físicas y Lighthouse, bases y preguntas 3/7/10/11/12/14. Modo de práctica sin conexión antes de registrar, borrado de contactos y verificación manual de ganadores siguen pendientes operativamente. PRD original conservado para trazabilidad.

## Ajuste de dificultad aprobado
- Nivel objetivo 2,5/5. Velocidad inicial 7,5 (+25%), aceleración 0,002, máximo 15 (tope de validación de puntajes sin cambios).
- Comisión oculta y tipo de cambio malo aparecen elevados a partir de 150 puntos, con 65 unidades de altura libre; la altura del personaje en el suelo es 46. No requieren agacharse: basta con no saltar.
- Se mantienen la separación mínima entre obstáculos y el control táctil único; pruebas verifican 12 secuencias pseudoaleatorias.
