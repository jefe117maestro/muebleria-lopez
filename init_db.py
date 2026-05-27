#!/usr/bin/env python
"""
Script para inicializar la base de datos SQLite y cargar datos iniciales.
Ejecutar una sola vez: python init_db.py
"""

from pathlib import Path
from models import init_db, SessionLocal, ConfiguracionSistema, ModeloEntrenamiento
from datetime import datetime

BASE_DIR = Path(__file__).resolve().parent

def main():
    print("🔧 Inicializando base de datos SQLite...")
    
    # Crear tablas
    init_db()
    
    # Agregar configuración inicial
    db = SessionLocal()
    try:
        # Verificar si ya existe configuración
        config_existente = db.query(ConfiguracionSistema).filter(
            ConfiguracionSistema.clave == "db_version"
        ).first()
        
        if not config_existente:
            config = ConfiguracionSistema(
                clave="db_version",
                valor="1.0"
            )
            db.add(config)
            
            config2 = ConfiguracionSistema(
                clave="modelo_actual",
                valor="modelo_final.pkl"
            )
            db.add(config2)
            
            db.commit()
            print("✅ Configuración inicial agregada")
        
        # Agregar entrenamiento inicial si no existe
        entrenamientos = db.query(ModeloEntrenamiento).count()
        if entrenamientos == 0:
            print("📊 Agregando registro de entrenamiento inicial...")
            entrenamiento = ModeloEntrenamiento(
                version="1.0",
                accuracy=0.0,
                mse=0.0,
                rmse=0.0,
                r2_score=0.0,
                cantidad_muestras=0,
                archivo_modelo="modelo_final.pkl"
            )
            db.add(entrenamiento)
            db.commit()
            print("✅ Entrenamiento inicial registrado")
        
        print("\n✨ Base de datos lista para usar!")
        print(f"📁 Ubicación: {BASE_DIR / 'muebleria_lopez.db'}")
        
    except Exception as e:
        print(f"❌ Error: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    main()
