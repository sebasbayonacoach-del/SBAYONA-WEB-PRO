# BAYONA VII — Sistema maestro de dirección de arte (10-12-2026)

> Principio: **NO HAGAS QUE TODO SEA IGUAL. HAZ QUE TODO PERTENEZCA AL MISMO MUNDO.**

## Alcance y punto de restauración

Base examinada: commit `abaa2afbfcad741fd8e9a257f89656a54f880191`, rama `feature/web7-desktop-mobile-3d-20261207`, cuyo despliegue estaba asociado a `bayona-jet.vercel.app`. La intervención se realiza en **`feature/web7-maestro-design-system-20261210`**, sin reescribir ni borrar el estado original.

Inspeccionados: inventario Git (634 archivos bajo src), rutas declaradas en `src/App.jsx`, dependencias en `package.json`, portada `HomeAtelier`, escena `HeroV7Scene`, tokens CSS y JS, shell `Layout`, sistema de acompañante y pruebas existentes. Hay un sistema real de diseño anterior; la intervención es una **migración incremental**, no un sitio nuevo.

## Hallazgos con evidencia de código

| Componente | Conservar | Ajustar | Riesgo |
| --- | --- | --- | --- |
| Portada / HeroV7 | Titular propio, composición editorial, modos Órbita/Impulso/Flujo | Tipografía legible y reflow a <=520px | Medio |
| Motor 3D | React Three Fiber + Drei, canvas real, DPR limitado, pausa al salir de vista, fallback de WebGL | Probar falla WebGL en CI y conservar interactividad | Bajo |
| Color | Edición pública ya monocromática en reset final | `theme.js` y tokens DS todavía naranja/hueso cálido | Medio |
| Tarjetas / imágenes | Material real ya renderizado en los componentes | Una regla transversal de `bayona-visual-unity.css` ocultaba las imágenes/vídeos/canvas de muchas cards | Medio |
| Navegación / rutas | Shell único, rutas diferidas, estado de transición | No duplicar navbar ni reemplazar destinos | Bajo |
| Acompañante | `CompanionChat` con contenido y WhatsApp real; estados de teclado y lector de pantalla | Revisar en próximas pasadas coexistencia con 3D y dock | Medio |
| Responsive | Versión 7 preserva exactamente los elementos, controles y 3D | La reproducción literal de dos columnas hasta 320px producía fuentes menores a 10px | Alto |
| SEO | Meta, Open Graph y rutas ya presentes | Vigilar regresiones, no fabricar contenido | Bajo |

## ADN visual acordado

- **Paleta**: negro `#050505`, capas `#0c0c0c`/`#151515`, blanco `#ffffff`, grises neutros. Ningún nuevo naranja, dorado ni beige. Los nombres `orange`/`gold` se conservan solo como alias de compatibilidad; las nuevas integraciones usan `accent`, `background`, `surface`, `text`, `border`, `focus`.
- **Tipografía**: Montserrat para grandes títulos, Inter para lectura y DM Mono para etiquetas/datos; no achicar rótulos hasta hacerlos ilegibles para imitar escritorio.
- **Profundidad**: sombra y líneas sobrias, sin efectos gratuitos; CTA y texto siempre por encima de ornamentos.
- **Media**: preservar fotografía, vídeos y canvas auténticos. Grayscale global como tratamiento de marca sin eliminar los nodos multimedia.
- **3D**: tiene función narrativa, modos elegibles y fallback; nunca bloquea lectura o contacto.
- **Cards**: permitir variantes para fotografía, producto, comunidad y recursos; la coherencia viene de tipografía, bordes y ritmo.
- **Responsive**: el mismo contenido y la misma escena; a <=520px se cambia a una columna para evitar titulares e interacciones minúsculas. Se conservan las dos columnas en pantallas mayores.
- **Motion**: respetar `prefers-reduced-motion`; evitar forzar carga de nuevas bibliotecas de animación.

## Cambios realizados en esta pasada

1. Alineación de los tokens JavaScript de Experience Engine a los colores neutros de producción.
2. Ajuste de líneas de señal, superficies y elevaciones del Design System sin calidez residual.
3. Eliminación de la regla global que ocultaba medios `img`, `picture`, `video`, `canvas` e `iframe` en la mayoría de las cards.
4. Reflow del hero y tarjetas de España/Colombia en teléfonos pequeños, preservando la escena 3D interactiva y sus botones.
5. Tests Playwright: tamaño legible, medidas de toque, sin overflow, modos 3D, fallo WebGL y continuidad entre desktop/móvil.

## Pruebas y definición de terminado

Las pruebas de código y navegador viven en `e2e/bayona-web5-home-20261119.spec.js` y en la acción `.github/workflows/web5-flagship-check.yml`. El test no equivale por sí solo a una auditoría visual humana completa. La próxima revisión debe mirar capturas de todas las rutas y estados (bot abierto, elementos sticky, formularios, fondos y escenas 3D), idealmente comparadas antes/después, antes de afirmar una unificación integral.

No se han creado backends de IA inexistentes, fotografías ficticias, modelos de terceros ni integraciones de pago. El acompañante actual funciona con reglas y rutas verificadas; **no** debe presentarse como IA generativa conectada si no lo está.

## Reglas de evolución

- Preservar navegación, contenido, media, biblioteca PDF y flujos reales.
- No añadir otro motor 3D si Three.js existente cubre la función.
- Priorizar un problema que pueda demostrarse sobre un efecto estético de moda.
- Registrar cambio, test, resultado y rollback.
- Considerar **terminado** solamente tras QA técnico, funcional y visual real, no solo compilación.
