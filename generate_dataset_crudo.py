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
start_date = datetime(2023, 10, 1)
end_date = datetime(2026, 3, 31)  # ~2.5 años: Oct 2023 - Mar 2026
min_monthly_sales = 18_000_000
max_monthly_sales = 25_000_000

# Crear un nuevo dataset con fechas y múltiples transacciones
records = []

# Generar fechas para cada día del período
current_date = start_date
month_totals = {}
monthly_targets = {}

# Generar targets aleatorios para cada mes
temp_date = start_date
while temp_date <= end_date:
    month_key = temp_date.strftime('%Y-%m')
    if month_key not in monthly_targets:
        monthly_targets[month_key] = random.randint(min_monthly_sales, max_monthly_sales)
    temp_date += timedelta(days=32)
    temp_date = temp_date.replace(day=1)

# PRODUCTOS VENDIDOS
print("[INFO] Generando productos vendidos...")
while current_date <= end_date:
    month_key = current_date.strftime('%Y-%m')
    if month_key not in month_totals:
        month_totals[month_key] = 0
    
    num_transactions = random.randint(0, 3)
    
    for _ in range(num_transactions):
        product = df_original.sample(1).iloc[0]
        sale_value = product['precio_cop']
        
        if month_totals[month_key] + sale_value <= monthly_targets[month_key]:
            hour = random.randint(8, 18)
            minute = random.randint(0, 59)
            transaction_datetime = current_date.replace(hour=hour, minute=minute)
            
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
                'dias_entrega': int(product['dias_entrega']),  # TIENE VALOR
                'temporada': product['temporada'],
                'canal_venta': product['canal_venta'],
                'zona_cliente': product['zona_cliente'],
                'en_stock': random.choice([True, False]),
                'vendido': 'Si'
            }
            
            records.append(record)
            month_totals[month_key] += sale_value
    
    current_date += timedelta(days=1)

# PRODUCTOS NO VENDIDOS (sin dias_entrega)
print("[INFO] Agregando productos no vendidos...")
current_date = start_date
mientras_count = 0
while current_date <= end_date and mientras_count < 400:  # Agregar ~400 productos no vendidos (más para período largo)
    num_no_vendidos = random.randint(0, 2)
    
    for _ in range(num_no_vendidos):
        if mientras_count >= 80:
            break
        
        product = df_original.sample(1).iloc[0]
        hour = random.randint(8, 18)
        minute = random.randint(0, 59)
        transaction_datetime = current_date.replace(hour=hour, minute=minute)
        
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
            'dias_entrega': '',  # VACÍO - NO VENDIDO
            'temporada': product['temporada'],
            'canal_venta': product['canal_venta'],
            'zona_cliente': product['zona_cliente'],
            'en_stock': random.choice([True, False]),
            'vendido': 'No'
        }
        
        records.append(record)
        mientras_count += 1
    
    current_date += timedelta(days=1)

# Crear DataFrame
df_new = pd.DataFrame(records)

# Mostrar estadísticas
print("=" * 70)
print("DATASET CRUDO (SIN LIMPIAR) - COMO SI FUERA ESCRITO EN EXCEL")
print("=" * 70)
print(f"Total de registros: {len(df_new):,}")
print(f"Productos vendidos: {len(df_new[df_new['vendido'] == 'Si']):,}")
print(f"Productos no vendidos: {len(df_new[df_new['vendido'] == 'No']):,}")
print(f"Período: {df_new['fecha'].min()} a {df_new['fecha'].max()}")

vendidos = df_new[df_new['vendido'] == 'Si']
print(f"\nVentas totales (productos vendidos): ${vendidos['precio_cop'].sum():,.0f} COP")
print(f"Promedio por transacción: ${vendidos['precio_cop'].mean():,.0f} COP")

# Guardar el dataset CRUDO (sin limpiar)
output_file = 'dataset_muebleria_lopez_crudo.csv'
df_new.to_csv(output_file, index=False)
print(f"\n✓ Dataset CRUDO guardado en: {output_file}")

# Mostrar primeras filas
print("\n" + "=" * 70)
print("Primeras filas del dataset (VENDIDOS Y NO VENDIDOS):")
print("=" * 70)
print(df_new.head(15).to_string())

print("\n" + "=" * 70)
print("Últimas filas del dataset (PRODUCTOS NO VENDIDOS):")
print("=" * 70)
print(df_new.tail(10).to_string())
