import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import random

# SIN fijar semilla para mayor aleatoriedad real
print("[INFO] Generando dataset CON ALEATORIEDAD REAL (sin semilla fija)...")

# Leer el dataset original
df_original = pd.read_csv('dataset_muebleria_lopez.csv')

# Parámetros de configuración
start_date = datetime(2023, 10, 1)
end_date = datetime(2026, 3, 31)  # 2+ años: Oct 2023 - Mar 2026

# Crear un nuevo dataset con fechas y múltiples transacciones
records = []

# Generar fechas para cada día del período (EN ORDEN CRONOLÓGICO)
current_date = start_date
month_totals = {}
monthly_targets = {}

# Generar targets aleatorios para cada mes (15M-28M para más variabilidad)
temp_date = start_date
while temp_date <= end_date:
    month_key = temp_date.strftime('%Y-%m')
    if month_key not in monthly_targets:
        monthly_targets[month_key] = random.randint(15_000_000, 28_000_000)
    temp_date += timedelta(days=32)
    temp_date = temp_date.replace(day=1)

# PROCESAMIENTO POR FECHA EN ORDEN
print("[INFO] Procesando fechas en orden...")
while current_date <= end_date:
    month_key = current_date.strftime('%Y-%m')
    if month_key not in month_totals:
        month_totals[month_key] = 0
    
    # Variabilidad en transacciones por día: 0-4 (más realista)
    num_transactions = random.randint(0, 4)
    
    # Días sin ventas también son realistas
    if num_transactions == 0:
        current_date += timedelta(days=1)
        continue
    
    for _ in range(num_transactions):
        # Elegir producto aleatorio
        product = df_original.sample(1).iloc[0]
        sale_value = product['precio_cop']
        
        # Verificar que no supere el target mensual
        if month_totals[month_key] + sale_value <= monthly_targets[month_key]:
            # Hora más realista: 7am a 8pm (horario comercial) con variabilidad
            hour = random.randint(7, 20)
            minute = random.randint(0, 59)
            second = random.randint(0, 59)
            transaction_datetime = current_date.replace(hour=hour, minute=minute, second=second)
            
            # ALEATORIEDAD REAL:
            # - 70% de probabilidad de vendido, 30% no vendido
            vendido = 'Si' if random.random() < 0.7 else 'No'
            
            # Si no fue vendido, dias_entrega está vacío
            dias_entrega = int(product['dias_entrega']) if vendido == 'Si' else ''
            
            record = {
                'fecha': transaction_datetime.strftime('%Y-%m-%d'),
                'dia': transaction_datetime.day,
                'mes': transaction_datetime.month,
                'año': transaction_datetime.year,
                'hora': f"{hour:02d}:{minute:02d}:{second:02d}",
                'id_producto': product['id_producto'],
                'tipo_mueble': product['tipo_mueble'],
                'producto_modelo': product['producto_modelo'],
                'modelo_estilo': product['modelo_estilo'],
                'precio_cop': int(product['precio_cop']),
                'costo_cop': int(product['costo_cop']),
                'dias_entrega': dias_entrega,
                'temporada': product['temporada'],
                'canal_venta': product['canal_venta'],
                'zona_cliente': product['zona_cliente'],
                'en_stock': random.choice([True, False]),
                'vendido': vendido
            }
            
            records.append(record)
            if vendido == 'Si':
                month_totals[month_key] += sale_value
    
    current_date += timedelta(days=1)

# Crear DataFrame
df_new = pd.DataFrame(records)

# Ordenar por fecha para garantizar orden cronológico
df_new = df_new.sort_values('fecha').reset_index(drop=True)

# Mostrar estadísticas
print("=" * 80)
print("DATASET CRUDO CON ALEATORIEDAD REAL - PERÍODO COMPLETO (2023-2026)")
print("=" * 80)
print(f"Total de registros: {len(df_new):,}")
print(f"Productos vendidos: {len(df_new[df_new['vendido'] == 'Si']):,}")
print(f"Productos no vendidos: {len(df_new[df_new['vendido'] == 'No']):,}")
print(f"Porcentaje vendidos: {len(df_new[df_new['vendido'] == 'Si']) / len(df_new) * 100:.1f}%")
print(f"\nPeríodo: {df_new['fecha'].min()} a {df_new['fecha'].max()}")

vendidos = df_new[df_new['vendido'] == 'Si']
print(f"\nVentas totales (productos vendidos): ${vendidos['precio_cop'].sum():,.0f} COP")
print(f"Promedio por transacción: ${vendidos['precio_cop'].mean():,.0f} COP")

# Estadísticas por mes (solo primeros y últimos meses)
print(f"\nVentas por mes (muestreo):")
print("-" * 80)
months_list = sorted(month_totals.keys())
# Mostrar primeros 3 meses
for mes in months_list[:3]:
    total = month_totals[mes]
    target = monthly_targets[mes]
    records_in_month = len(df_new[(df_new['mes'] == int(mes.split('-')[1])) & 
                                   (df_new['año'] == int(mes.split('-')[0])) & 
                                   (df_new['vendido'] == 'Si')])
    print(f"{mes}: ${total:>15,.0f} COP (Target: ${target:>15,.0f} | {records_in_month:>3} transacciones)")

print("...")
# Mostrar últimos 3 meses
for mes in months_list[-3:]:
    total = month_totals[mes]
    target = monthly_targets[mes]
    records_in_month = len(df_new[(df_new['mes'] == int(mes.split('-')[1])) & 
                                   (df_new['año'] == int(mes.split('-')[0])) & 
                                   (df_new['vendido'] == 'Si')])
    print(f"{mes}: ${total:>15,.0f} COP (Target: ${target:>15,.0f} | {records_in_month:>3} transacciones)")

total_sales = sum(month_totals.values())
print(f"\nTotal período: ${total_sales:,.0f} COP")
print(f"Promedio por mes: ${total_sales / len(month_totals):,.0f} COP")

# Guardar el dataset CRUDO
output_file = 'dataset_muebleria_lopez_crudo.csv'
df_new.to_csv(output_file, index=False)
print(f"\n✓ Dataset CRUDO guardado en: {output_file}")

# Mostrar primeras filas
print("\n" + "=" * 80)
print("Primeras transacciones (en orden cronológico):")
print("=" * 80)
print(df_new.head(20).to_string())

print("\n" + "=" * 80)
print("Últimas transacciones:")
print("=" * 80)
print(df_new.tail(15).to_string())

# Análisis de variabilidad
print("\n" + "=" * 80)
print("ANÁLISIS DE ALEATORIEDAD REAL:")
print("=" * 80)
print(f"Rango de precios: ${df_new['precio_cop'].min():,.0f} - ${df_new['precio_cop'].max():,.0f}")
print(f"Desviación estándar de precios: ${df_new['precio_cop'].std():,.0f}")
print(f"Rango de días de entrega: {df_new[df_new['dias_entrega'] != '']['dias_entrega'].astype(int).min()} - {df_new[df_new['dias_entrega'] != '']['dias_entrega'].astype(int).max()}")
print(f"Distribución por tipo de mueble:\n{df_new['tipo_mueble'].value_counts()}")
print(f"\nDistribución por canal de venta:\n{df_new['canal_venta'].value_counts()}")
print(f"\nDistribución por zona:\n{df_new['zona_cliente'].value_counts()}")
