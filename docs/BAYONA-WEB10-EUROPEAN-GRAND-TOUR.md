# BAYONA 10.0 · European Grand Tour

## Objetivo del usuario
Evolucionar WEB9 hacia un atelier europeo de lujo discreto y ampliar el viaje tridimensional a dos minutos.

## Implementación real
- Siete salones WebGL enlazados en un mundo continuo: Prólogo, Precisión, Fuerza, Parkour, Evolución, Colombia × España y Final.
- Estética editorial: piedra negra, platino, marfil y champán satinado. Titulares sans + serif cursiva en contraste.
- Escenarios de React Three Fiber con elementos cromados, sala de precisión, arcos y columnas, parkour y portal final. Cámara controlada por scroll.
- Visita privada guiada: duración exacta de 120.000 ms (02:00). Inicia con clic explícito; reproduce, pausa y permite reiniciar. Reloj y barra de progreso.
- La visita manual no tiene límite de tiempo: scroll, tacto y selector de salones. El modo guiado se pausa al detectar rueda, toque, teclado de navegación o pestaña oculta.
- Preferencia de movimiento reducido: la reproducción automática está deshabilitada; persiste el recorrido manual. Fallback accesible sin WebGL y control 3D ON/OFF.
- Accesos conservados a entrenamiento, parkour, BAYONA+, recursos, Nosotros, tienda y WhatsApp. No incluye música con derechos, testimonios inventados ni un clon humano inexistente.

## Hallazgo técnico
El HTML tiene scroll-behavior: smooth global. El uso de window.scrollTo(0, y) repetido por cuadro reiniciaba el desplazamiento suave e impedía avanzar durante la visita. El tour usa window.scrollTo con behavior: instant exclusivamente durante la reproducción guiada, preservando el desplazamiento normal fuera de ella.

## Verificación
- npm ci, ESLint, npm run build, auditorías de Stripe y JavaScript inicial.
- Playwright: salones, WebGL visible y en color, rutas, play/pause, reloj virtual de 120 s, fallback, 320-1440 px, capturas de cuatro salones en móvil y escritorio.
- Se han inspeccionado capturas reales desde el navegador del ordenador, no solo el código.

## Reversibilidad
Versión anterior WEB9: commit fc22007a378d9598ee84590d1591482c2ab43409, despliegue Vercel dpl_8xEhKh9DG9waff15EKteZEmuhMiu. WEB10 trabaja en feature/web10-european-grand-tour-20261213. Archivos sin confirmar de la carpeta original intactos.

## Alcance
Un recorrido 3D cinematográfico de 2 minutos, no un videojuego de exploración libre. Dos minutos aplica solo al modo guiado; el visitante puede pausar, saltar o ir a su propio ritmo. Las páginas internas mantienen sus contenidos y estilos anteriores.

## Corrección de robustez multibrowser
Los salones pueden ocupar alturas diferentes en Chromium/Ubuntu y en móviles. La cámara, reloj, etapa activa y reproducción guiada se sincronizan con los topes absolutos medidos de cada salón, no con un múltiplo fijo de la altura de ventana. Seleccionar un salón navega sin animación CSS residual y marca esa etapa de manera inmediata. El test de reloj virtual exige minuto 01 a mitad y 02:00 al terminar.
