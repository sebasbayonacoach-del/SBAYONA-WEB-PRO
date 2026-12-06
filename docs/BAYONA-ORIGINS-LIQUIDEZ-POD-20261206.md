# BAYONA Origins — control de liquidez POD · 06/12/2026

Revisión Gmail desde 04/12: sin nuevas respuestas de los siete proveedores ni avisos de entrega fallida relacionados. Consulta Printful del 05/12 registrada en [histórico](BAYONA-PRINTFUL-CONSULTA-20261205.md). No enviar seguimiento hoy. Referencia lote: [comparador](BAYONA-ORIGINS-COMPARADOR-POD-20261202.md).

## Reserva de caja antes de activar pedidos

POD elimina inventario anticipado, no el desfase entre cobro del proveedor y liquidación del comercio. Definir C como coste bruto por pedido (producto, personalización, envío e impuestos facturados), N como pedidos simultáneos sin liquidar, S como coste bruto de muestras, D como digitalización inicial y R como reserva para incidencias/reembolsos. Reserva inicial conservadora = N × C + S + D + R. Si hay varios SKU, sumar N_i × C_i. No descontar cobros pendientes ni IVA recuperable hasta disponibilidad efectiva.

Ejemplo puramente ilustrativo, no tarifa Printful: C=25 EUR, S=60 EUR, D=15 EUR, R=50 EUR.

| Pedidos sin liquidar | Reserva ilustrativa |
|---:|---:|
| 1 | 150 EUR |
| 5 | 250 EUR |
| 10 | 375 EUR |
| 20 | 625 EUR |

## Puertas de liberación

- Camiseta Origins, Hoodie Origins, Gorra BAYONA: coste bruto, muestra, digitalización, envío y plazo de liquidación reales pendientes; no calcular margen definitivo.
- Verificar saldo disponible antes de enviar cada pedido al proveedor. Límite de pedidos pendientes = máximo entre cero y parte entera de (saldo libre - reserva de incidencias - costes iniciales pendientes) / coste bruto máximo por pedido; para cestas mixtas comprobar suma real.
- Probar en entorno de prueba: pedido duplicado, fallo de pago al proveedor, cancelación antes de producción, defecto, reembolso y retraso de liquidación. No enviar órdenes reales.
- No confundir política de devolución B2B con obligaciones del vendedor frente al consumidor. Mantener reserva separada y validar condiciones legales antes del lanzamiento.
- Mantener checkout desactivado y confirmación manual como requisito hasta validar integración y financiación. Este documento no implementa ni activa controles en código.

Decisión operativa: no fijar volumen de lanzamiento hasta recibir cotización y comprobar liquidez. Próximo paso: completar costes por SKU y plazos de liquidación con evidencia. Compras/pagos: 0 EUR.
