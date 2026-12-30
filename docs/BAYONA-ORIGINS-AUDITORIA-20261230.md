# BAYONA Origins — auditoría operativa 30/12/2026

## Gmail
- Búsqueda individual y combinada de mensajes de Printful y los seis proveedores originales posteriores al 25/12/2026: sin nuevas respuestas comerciales localizadas.
- La búsqueda general devuelve 12 mensajes posteriores al 25/12 en la primera página; entre ellos sigue apareciendo el aviso de Google del 25/12/2026 10:25:48 UTC sobre cuota excedida. No hay aviso posterior que confirme recuperación ni lectura del almacenamiento actual.
- No se ha enviado seguimiento ni se han borrado mensajes/archivos.

## Fuentes públicas revisadas el 30/12/2026
- Printful confirma que el precio base de un artículo bordado incluye la prenda y un diseño en una ubicación estándar. Se facturan aparte envío, impuestos aplicables y digitalización; no duplicar el coste de bordado estándar.
- Tarifas EUR publicadas: digitalización estándar 5,75 €, texto Design Maker 3,70 €, ajuste 2,50 €; ubicación adicional 2,75 €. El coste del producto y transporte depende de referencia y destino.
- Printful publica bordado/gestión habitual de 2–5 días hábiles y entrega media de 5–8 días hábiles dentro de España. Muestras elegibles: un pedido al mes de hasta tres artículos, 20% de descuento y envío gratuito; requiere tienda conectada y cumplir requisitos. No se ha conectado tienda ni solicitado muestra.
- Shopify: Printful importa pedidos y puede cobrar automáticamente el método de facturación configurado; la opción manual depende de ajustes de importación. No se ha configurado ni probado en BAYONA.
- Muchacho Studio: FAQ confirma bordado desde 10 unidades, mezcla de tallas del mismo modelo/color con decoración idéntica y producción habitual de 2–3 semanas desde justificante de pago, con envío aparte y sujeto a stock.
- Fuentes: https://www.printful.com/es/bordados-personalizados ; https://www.printful.com/es/guia-precios ; https://help.printful.com/hc/es/articles/50263327450257--Cu%C3%A1les-son-las-tarifas-de-digitalizaci%C3%B3n-y-ajuste-para-bordados ; https://help.printful.com/hc/es/articles/50262313219985--C%C3%B3mo-cobra-Printful-los-pedidos-de-Shopify ; https://muchachostudio.com/faq.html

## GitHub y CI verificados
- Repositorio: sebasbayonacoach-del/SBAYONA-WEB-PRO. Permisos actuales del perfil conectado: lectura y escritura habilitadas.
- PR #12: abierta, no fusionada, sigue en borrador; GitHub API devuelve mergeable=true.
- HEAD comprobado antes de esta auditoría: dc97782bf20189c3e03368cb63df2469200af07e.
- GitHub Actions para ese HEAD: evento pull_request, ejecución #37, ID 52485115985, completed/success. Job test-and-build y todos sus pasos completados correctamente: npm ci, ESLint, Vitest, build y Playwright Chromium escritorio/móvil.
- Para evento push no aparece ejecución asociada a ese SHA. No es fallo de CI: el workflow solo se dispara en push si cambian rutas de código enumeradas; el commit documental no activó ese evento. No se ejecutó workflow_dispatch.
- La rama se mantuvo en el HEAD previo tras revertir el commit de auditoría inicial para preservar íntegro el histórico del documento principal. Este archivo separado contiene el informe del día.

## Decisión y próximos pasos
- Mantener candidatos de muestra STTU169, STSU177 y Yupoong 6245CM. La disponibilidad de STSU177 negra talla M en España está confirmada por correo anterior; el bordado específico de STSU177 sigue sin confirmación. No confundirla con STSU178.
- No hay precios finales por SKU, IVA, transporte a Gandía ni coste total de muestra confirmado; no calcular PVP ni margen todavía.
- Prioridad: recuperar recepción fiable de Gmail; después, gestionar la aclaración ya enviada a Printful y renovar cotización de Muchacho Studio.
- Sin compras, pagos, contratos, pedidos, conexión de facturación, checkout real, fusión ni publicación.
