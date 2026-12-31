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


## Actualización operativa 31/12/2026

### Gmail: comprobación conectada
- La búsqueda Gmail y lectura de hilos funcionan en esta ejecución; por tanto, no se puede afirmar que la cuenta siga totalmente bloqueada. El aviso de cuota excedida del 25/12 continúa como antecedente, pero no se ha verificado el almacenamiento actual ni la recepción de un nuevo mensaje entrante de proveedores.
- No se localizaron respuestas comerciales de proveedores posteriores a la última respuesta conocida. El mensaje más reciente de Printful sigue siendo el del 22/12/2026; el 24/12 se envió una aclaración sobre bordado específico STSU177, precio EUR y aprobación manual Shopify.
- Se envió un único seguimiento a Muchacho Studio el 31/12/2026, respondiendo al hilo P263812 (mensaje Gmail 1a2081bae687b8b3; respuesta enviada 1a2cb4a0be97d2d5). Se pidió renovar la oferta vencida, separar muestra y lote de 10 unidades por referencia, confirmar disponibilidad, IVA, transporte, picaje/preparación y documentación. Se indicó expresamente que no autoriza pedido, pago ni reserva.

### Presupuesto Muchacho Studio recuperado desde adjuntos
- Presupuesto de muestras P263706, fecha 19/11/2026, vencimiento 19/12/2026: total 301,44 € IVA incluido (base 249,12 €, IVA 52,32 €). Incluye envío peninsular 8,18 € base; STTU169 M negro: 73,77 €; STSU177 M negro: 96,57 €; Atlantis Dad Hat-S negra: 70,60 €. En las prendas se incluyen bordado plano frontal 6,40 €, picaje 38 €, etiqueta interior 3,37 €, plegado/bolsa 1,10 € y preparación estándar 14,90 € por muestra; en gorra bordado 7 €, picaje 38 € y preparación 14,90 €.
- Presupuesto producción P263812, fecha 23/11/2026, vencimiento 23/12/2026: total 797,61 € IVA incluido (base 659,18 €, IVA 138,43 €). Para 10 unidades por referencia: Creator STTU169 148 €; Cruiser STSU177 376 €; Dad Hat-S 127 €; envío peninsular 8,18 € base. Los importes de prenda incluyen bordado, etiqueta interior y embolsado según el detalle del PDF. El proveedor indica que, si el diseño de camiseta y sudadera es exactamente igual, puede reutilizarse el picaje y descontar 38 € + IVA.
- Ambos presupuestos están vencidos; se registran solo como referencia histórica, no como oferta aceptable actual. El seguimiento del 31/12 solicita nueva cotización.

### Estado GitHub comprobado el 31/12/2026
- PR #12 sigue abierta, no fusionada y en borrador. La API devuelve ahora mergeable=true; esto corrige el estado anterior mergeable=false. No se ha fusionado.
- HEAD actual de PR: 976f7ced1d5b6c04b1dd922d67c18fff6d7cb6dd.
- Para ese SHA, GitHub Actions evento pull_request: run #40, ID 52715194411, completed/success. Para evento push no aparece ejecución asociada. No se interpreta la ausencia de push como fallo.
- Repositorio conectado informa permisos pull y push habilitados.

### Decisión
- Mantener STTU169, STSU177 y gorra ajustable como shortlist. No comparar como equivalentes la Atlantis Dad Hat-S presupuestada por Muchacho y la Yupoong 6245CM de Printful sin confirmar equivalencia de modelo.
- Muchacho ofrece un coste histórico de muestra conjunto de 301,44 € IVA incluido y un lote de 10 unidades por SKU de 797,61 € IVA incluido; ambos caducados. No calcular margen ni PVP hasta renovar y comprobar condiciones actuales.
- Printful sigue sin precio final escrito de STSU177 ni confirmación explícita de bordado para esa referencia. No se ha hecho pedido, pago, reserva, conexión de facturación, checkout, fusión ni publicación.
