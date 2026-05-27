import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import random

# Configurar semilla para reproducibilidad
np.random.seed(42)
random.seed(42)

# Leer el dataset original
df_original = pd.read_csv('dataset_muebleria_lopez.csv')

# Parámetros de configuración
start_date = datetime(2025, 10, 1)
end_date = datetime(2026, 3, 31)  # 6 meses: Oct 2025 - Mar 2026
min_monthly_sales = 18_000_000  # 18 millones mínimo por mes
max_monthly_sales = 25_000_000  # 25 millones máximo por mes

# Crear un nuevo dataset con fechas y múltiples transacciones
records = []

# Generar fechas para cada día del período
current_date = start_date
month_totals = {}
monthly_targets = {}

# Primero, generar targets aleatorios para cada mes
temp_date = start_date
while temp_date <= end_date:
    month_key = temp_date.strftime('%Y-%m')
    if month_key not in monthly_targets:
        # Generar un objetivo aleatorio entre 18 y 25 millones para cada mes
        monthly_targets[month_key] = random.randint(min_monthly_sales, max_monthly_sales)
    
    temp_date += timedelta(days=32)
    temp_date = temp_date.replace(day=1)

while current_date <= end_date:
    month_key = current_date.strftime('%Y-%m')
    if month_key not in month_totals:
        month_totals[month_key] = 0
    
    # Determinar cuántas transacciones por día (0-3)
    num_transactions = random.randint(0, 3)
    
    for _ in range(num_transactions):
        # Seleccionar un producto aleatorio del dataset original
        product = df_original.sample(1).iloc[0]
        
        # Calcular el valor de la venta
        sale_value = product['precio_cop']
        
        # Verificar que no supere el límite mensual objetivo
        if month_totals[month_key] + sale_value <= monthly_targets[month_key]:
            # Agregar hora aleatoria
            hour = random.randint(8, 18)
            minute = random.randint(0, 59)
            transaction_datetime = current_date.replace(hour=hour, minute=minute)
            
            # Crear el nuevo registro
            record = {
                'fecha': transaction_datetime.strftime('%Y-%m-%d'),
                'dia': transaction_datetime.day,
                'mes': transaction_datetime.month,
                'año': transaction_datetime.year,
                'hora': f"{hour:02d}:{minute:02d}",
                'id_producto': product['id_producto'],
                'tipo_mueble': product['tipo_mueble'],
                'producto_modelo': product['producto_modelo'],
                'modelo_estilo': product['modelo_estilo'],
                'precio_cop': int(product['precio_cop']),
                'costo_cop': int(product['costo_cop']),
                'dias_entrega': int(product['dias_entrega']),
                'temporada': product['temporada'],
                'canal_venta': product['canal_venta'],
                'zona_cliente': product['zona_cliente'],
                'en_stock': random.choice([True, False]),
                'vendido': True  # Si está en el dataset, fue vendido
            }
            
            records.append(record)
            month_totals[month_key] += sale_value
    
    current_date += timedelta(days=1)

# Crear DataFrame
df_new = pd.DataFrame(records)

# Mostrar estadísticas
print("=" * 60)
print("ESTADÍSTICAS DEL DATASET GENERADO")
print("=" * 60)
print(f"Total de registros: {len(df_new):,}")
print(f"Período: {df_new['fecha'].min()} a {df_new['fecha'].max()}")
print(f"\nVentas por mes:")
print("-" * 60)

for mes in sorted(month_totals.keys()):
    total = month_totals[mes]
    target = monthly_targets[mes]
    records_in_month = len(df_new[df_new['mes'] == int(mes.split('-')[1])])
    print(f"{mes}: ${total:>15,.0f} COP (Target: ${target:>15,.0f} | {records_in_month:>2} transacciones)")

total_sales = sum(month_totals.values())
print(f"\nTotal período: ${total_sales:,.0f} COP")
print(f"Promedio por mes: ${total_sales / len(month_totals):,.0f} COP")
print(f"Promedio por transacción: ${df_new['precio_cop'].mean():,.0f} COP")

# Guardar el nuevo dataset
output_file = 'dataset_muebleria_lopez_con_fechas.csv'
df_new.to_csv(output_file, index=False)
print(f"\n✓ Dataset guardado en: {output_file}")

# Mostrar primeras filas
print("\n" + "=" * 60)
print("Primeras transacciones del dataset:")
print("=" * 60)
print(df_new.head(10).to_string())
