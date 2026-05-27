#!/usr/bin/env python
"""
Ejemplos de uso de la API con SQLite
"""

import requests
import json

API_BASE = "http://127.0.0.1:8000"

def test_health():
    """Prueba endpoint de salud"""
    response = requests.get(f"{API_BASE}/health")
    print("Health:", response.json())

def test_predict():
    """Ejemplo de predicción"""
    payload = {
        "records": [
            {
                "feature1": 100,
                "feature2": 200,
                "precio_cop": 50000,
            },
            {
                "feature1": 150,
                "feature2": 250,
                "precio_cop": 60000,
            }
        ]
    }
    response = requests.post(f"{API_BASE}/predict", json=payload)
    print("Predicción:", json.dumps(response.json(), indent=2))

def test_get_predicciones():
    """Obtiene historial de predicciones"""
    response = requests.get(f"{API_BASE}/predicciones?limit=10")
    print("Predicciones guardadas:", json.dumps(response.json(), indent=2))

def test_registrar_entrenamiento():
    """Registra un entrenamiento"""
    payload = {
        "version": "1.0",
        "accuracy": 0.92,
        "mse": 1500.5,
        "rmse": 38.7,
        "r2_score": 0.88,
        "cantidad_muestras": 500,
        "archivo_modelo": "modelo_final.pkl"
    }
    response = requests.post(f"{API_BASE}/entrenamientos", json=payload)
    print("Entrenamiento registrado:", response.json())

def test_get_entrenamientos():
    """Obtiene historial de entrenamientos"""
    response = requests.get(f"{API_BASE}/entrenamientos")
    print("Entrenamientos:", json.dumps(response.json(), indent=2))

if __name__ == "__main__":
    print("=== Pruebas de API ===\n")
    
    try:
        test_health()
        print("\n" + "="*50 + "\n")
        
        test_get_predicciones()
        print("\n" + "="*50 + "\n")
        
        test_get_entrenamientos()
        print("\n" + "="*50 + "\n")
        
        test_registrar_entrenamiento()
        print("\n" + "="*50 + "\n")
        
    except Exception as e:
        print(f"Error: {e}")
        print("Asegúrate de que el servidor está corriendo: python backend_fase4_api.py")
