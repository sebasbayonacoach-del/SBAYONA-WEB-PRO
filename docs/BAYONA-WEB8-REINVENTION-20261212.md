# BAYONA WEB 8.0 — Rediseño de estudio de movimiento

## Decisión de producto

Inicio se ha rediseñado por completo como una página editorial de alto impacto, no como una landing genérica de DJ. La referencia estética de la colección de ropa BAYONA 2026 se interpreta en negro, cromado, geometría orbital y señal lima, aplicada al negocio real: entrenamiento personal, parkour, guía de movimiento, recursos y BAYONA+.

Las rutas interiores, documentos PDF, app integrada, tienda, configuración de permisos, pasarela de pago y contenidos históricos se preservan. No se declaran clientes falsos, certificaciones que no consten ni servicios de IA inexistentes.

## Implementación real

- Nueva página: src/pages/HomeV8.jsx; activada desde src/App.jsx sólo para Inicio.
- Diseño adaptativo, accesibilidad y estados visuales: src/pages/home-v8.css.
- Motor Three.js real con órbitas de cromo y acento lima, bajo carga diferida y con límite de resolución: src/components/home/HeroV8Scene.jsx.
- Identidad SB cromada renderizada mediante CSS de alto contraste para no depender de WebGL; el contenido comercial y los enlaces se mantienen si el dispositivo no admite gráficos 3D.
- Tres itinerarios comerciales enlazan a las rutas existentes de entrenamiento, parkour y movilidad.
- Biblioteca de tres PDF verificados; editor de 30 días y archivo real conservados.
- CTA en primer pliegue a programas, CTA secundario a parkour, CTA final a WhatsApp con mensaje preestablecido y aviso de condiciones.
- Se retira el chrome de recorrido de nueve etapas SOLO en Inicio porque duplicaba la navegación y ocupaba el primer pliegue en móvil. Sigue intacto en páginas interiores.
- La oferta contextual de traducción se conserva en las páginas interiores; se excluye del primer pliegue de Inicio para evitar que tape los CTA.

## Baseline, rollback y aislamiento

Producción previa: commit a11a091b55149a73e0131585f6320ce59e48a660 de feature/web7-maestro-design-system-20261210; despliegue Vercel previo: dpl_6RafoUvKjBVWg8dpK4Cq1otnF9gv. La versión WEB 8.0 vive en la rama nueva feature/web8-bayona-reinvention-20261212. El worktree original de trabajo, con sus ediciones no confirmadas, no se modifica.

## QA y límites

- npm ci; npm run build; auditorías Stripe / bundle; ESLint.
- npx playwright test e2e/bayona-web8-identity.spec.js e2e/bayona-web8-visual.spec.js.
- Verificación de acceso a rutas interiores, PDF, WhatsApp, legibilidad de copia, área táctil de CTA y ausencia de desbordamiento en 320, 360, 390, 620, 768, 1280 y 1440 píxeles.
- Capturas reales desktop/móvil en artefactos de CI, más revisión visual humana.
- No se ha reemplazado todavía toda la arquitectura visual de las páginas interiores ni integrado la imagen de camiseta como un producto a la venta. No afirmar lo contrario.
- Los diseños de portada derivados del logo son conceptuales, no un registro de marca ni un modelo 3D de la persona.

## Métricas que importan

Primera visita: comprender qué ofrece Sebastián y llegar a entrenamiento o parkour con un clic. Conversión: consulta por WhatsApp transparente, guía PDF útil y acceso a programas claros. Rendimiento: WebGL opcional bajo lazy import, imágenes webp comprimidas y tipografía legible en dispositivos reales.
