# BAYONA Origins — control de pedidos y tesorería

Fecha de verificación: 2026-12-16. Propuesta operativa, no configuración aplicada.

## Doble control antes de producción
- Shopify: Settings > General > Order processing: seleccionar gestión no automática de artículos. Asignar ubicación Printful únicamente a variantes homologadas. Solicitar gestión individual solo tras revisión autorizada.
- Printful: Settings > Store settings > Orders: activar confirmación manual de todos los pedidos importados; mantener desactivada importación automática alternativa de productos sincronizados para conservar el doble control. No habilitar recarga automática del monedero durante prelanzamiento.
- La confirmación en Printful puede generar cargo; nunca ejecutarla sin autorización. El cobro al cliente y la liquidación bancaria son eventos distintos.

## Criterios de aceptación (pendientes de prueba en entorno aislado)
| Caso | Resultado exigido |
|---|---|
| Pedido ficticio de variante válida | Sin producción ni cargo automático |
| Variante sin sincronizar | Bloqueo y revisión humana |
| Fondos disponibles inferiores al coste total más reserva | No autorizar fabricación |
| Cancelación antes de confirmación | Sin cargo de fabricación; comprobar estado en ambos sistemas |
| Pedido duplicado | No generar segunda solicitud |

No conectar proveedor real ni enviar solicitud de gestión durante pruebas sin autorización. Mantener checkout bloqueado. Verificar los ajustes efectivos y el comportamiento antes de comercializar; documentación pública no acredita configuración de BAYONA.

## Fuentes oficiales consultadas
- https://help.printful.com/hc/es/articles/50262235051153
- https://help.printful.com/hc/en-us/articles/50262336933137-How-do-I-manage-order-processing-and-fulfillment-in-Shopify
- https://help.printful.com/hc/en-us/articles/50262167491217-How-do-the-import-order-settings-for-my-integration-work

## Histórico 2026-12-16
Gmail: búsqueda de los siete proveedores y asunto BAYONA Origins después del 10/12 sin coincidencias. Sin seguimiento adicional. PR #12 abierta, borrador, mergeable, 37 commits antes de este documento; CI del SHA bc0e41ab3bc241dfb4e1ccfd9f10cc67878ccf98 correcta (run 49089145075). Sin compras ni pagos. Pendientes: cotización completa de camiseta, hoodie y gorra, referencia hoodie, transporte a Gandía, muestras y validación efectiva de integración.
