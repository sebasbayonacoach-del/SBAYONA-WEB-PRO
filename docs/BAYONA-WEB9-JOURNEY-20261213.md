# BAYONA 9.0 · Viaje real en 3D

## Objetivo del usuario

Al entrar en la página, el visitante debe vivir un **recorrido tridimensional** en lugar de ver una portada tradicional con un único objeto girando. El scroll del ratón, el desplazamiento del dedo o los botones laterales atraviesan cinco escenarios: origen, fuerza, parkour, evolución y conexión.

## Arquitectura

- Ruta de inicio: src/pages/HomeV9.jsx. Sustituye sólo Inicio; todas las rutas internas conservan contenido, app, servicios, tienda, pagos, archivos y permisos originales.
- Mundo Three.js / React Three Fiber: src/components/home/BayonaJourneyScene.jsx, importado con lazy para no incluir el motor 3D en la descarga principal.
- Cámara real en movimiento: una progresión continua de Z = 9 a Z = -51. Cada escenario está situado en posiciones Z de 0, -15, -30, -45 y -60. La cámara responde al scroll nativo, con suavizado y ligera curvatura lateral.
- Nodos 3D diferentes: portal cromado, núcleo de fuerza, arquitectura de parkour, esfera geométrica de evolución y puerta final de conexión.
- Escenario persistente mediante sticky + capítulos con textos y enlaces reales.
- Navegación accesible de cinco paradas y control 3D ON/OFF. En navegadores sin WebGL se muestra una alternativa visual CSS con acceso a los mismos servicios. La preferencia de movimiento reducido elimina animaciones decorativas automáticas.
- Enlaces reales: /programs, /parkour-academy, /app, /resources, /about y WhatsApp. No se declaran clientes falsos ni funcionalidades de IA no desplegadas.

## Bugs encontrados y corregidos

1. Un reset heredado imponía un fondo negro opaco a todas las secciones. El fondo se hace transparente **sólo en los capítulos inmersivos**, para que la escena 3D no quede oculta.
2. Una regla heredada forzaba grayscale(1) en canvas. Se anula **sólo en el canvas de BAYONA 9**; las imágenes de las otras páginas siguen con su política de estilo.
3. El encabezado tiene un único H1 y el resto de capítulos usan H2 con aria-labelledby.
4. Se añade ancla #empieza para preservar el enlace del pie antiguo.
5. Se limita la resolución del render móvil y se conserva la navegación aunque falle WebGL.

## Verificación y límites

- npm run build, auditorías de JS inicial y Stripe.
- e2e/bayona-web9-journey.spec.js: entrada, navegador, cambio de capítulos, WebGL real, ON/OFF, alternativa sin WebGL, legibilidad 320-1440 px, siete rutas comerciales y capturas reales de capítulos 1/3/5 en desktop/móvil.
- Los capítulos son 3D procedimentales, **no** un avatar fotogramétrico de Sebastián ni un videojuego de movimiento libre. La navegación 3D actual responde a scroll, tacto y botones.
- Código aislado de producción WEB8 original: a3118058f06b1e06abf8c1e40868d70b40ebee34. Despliegue de producción WEB8 anterior: dpl_HZSaBMvviTgzGKkhqS9zfg8k4pZ7.
- Rama WEB9: feature/web9-immersive-journey-20261213. Archivos originales del ordenador sin modificar.

## Métricas prioritarias

1. El visitante percibe profundidad al entrar y cambios de escenario al desplazarse.
2. Puede llegar a un entrenador o parkour con una interacción desde el capítulo correspondiente.
3. La experiencia no bloquea la lectura, navegación ni contacto en teléfonos antiguos y usuarios con preferencia de movimiento reducido.
