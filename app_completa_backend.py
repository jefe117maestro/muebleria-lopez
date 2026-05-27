import json
import os
from pathlib import Path
from datetime import datetime
import traceback

import joblib
import numpy as np
import pandas as pd
from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.utils import secure_filename

# Importar la Fase 3 y Fase 4
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.metrics import r2_score, mean_squared_error, mean_absolute_error

# ============================================================
# CONFIGURACIÓN
# ============================================================
app = Flask(__name__)

# Configurar CORS para permitir todas las peticiones
CORS(app, 
     resources={r"/api/*": {
         "origins": "*",
         "methods": ["GET", "POST", "OPTIONS", "PUT", "DELETE"],
         "allow_headers": ["Content-Type", "Authorization", "X-Requested-With"],
         "supports_credentials": False,
         "max_age": 3600
     }},
     supports_credentials=False)

BASE_DIR = Path(__file__).resolve().parent
UPLOAD_FOLDER = BASE_DIR / "uploads"
OUTPUT_FOLDER = BASE_DIR / "salidas_fase3_empresa"
MODELS_FOLDER = BASE_DIR / "salidas_fase4_empresa"

UPLOAD_FOLDER.mkdir(exist_ok=True)
OUTPUT_FOLDER.mkdir(exist_ok=True)
MODELS_FOLDER.mkdir(exist_ok=True)

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 50 * 1024 * 1024  # 50MB

RANDOM_STATE = 42
TARGET_COL = "precio_cop"
ALLOWED_EXTENSIONS = {'csv'}

# ============================================================
# FASE 3: LIMPIEZA DE DATOS
# ============================================================

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


def limpiar_dataset_crudo(df_crudo):
    """Procesa dataset crudo: filtra vendidos y limpia datos"""
    
    # Normalizar columnas
    df_crudo.columns = [c.strip().lower() for c in df_crudo.columns]
    
    # Filtrar solo productos vendidos
    # Normalizar la columna vendido para el filtrado
    if 'vendido' in df_crudo.columns:
        # Normalizar valores de la columna vendido
        df_crudo['vendido'] = (
            df_crudo['vendido'].astype(str)
            .str.strip()
            .str.lower()
            .str.replace('true', 'Si', regex=False)
            .str.replace('false', 'No', regex=False)
        )
        df = df_crudo[df_crudo['vendido'].isin(['Si', 'si', 'SI', 'true', 'True', '1', 'yes', 'Yes'])].copy()
    else:
        # Si no existe columna vendido, usar todos los registros
        df = df_crudo.copy()
    
    if len(df) == 0:
        raise ValueError("No hay productos vendidos en el dataset")
    
    df = df.drop_duplicates().reset_index(drop=True)
    
    # Limpiar columnas categóricas
    columnas_categoricas = [
        "tipo_mueble", "producto_modelo", "modelo_estilo", 
        "temporada", "canal_venta", "zona_cliente"
    ]
    
    for col in columnas_categoricas:
        if col in df.columns:
            df[col] = (
                df[col].astype("string")
                .fillna("Desconocido")
                .str.strip()
                .str.replace(r"\s+", " ", regex=True)
            )
    
    # Limpiar columnas numéricas
    columnas_numericas = ["precio_cop", "costo_cop", "dias_entrega"]
    
    for col in columnas_numericas:
        if col in df.columns:
            # Convertir a numérico, tratando los strings correctamente
            df[col] = pd.to_numeric(df[col], errors="coerce")
            # Si hay NaN después de la conversión, llenar con la mediana
            if df[col].isna().any():
                mediana = df[col].median()
                if pd.isna(mediana):
                    mediana = 0
                df[col] = df[col].fillna(mediana)
            # Asegurar que son números
            df[col] = df[col].astype(float)
    
    # Validar valores mínimos
    df["precio_cop"] = df["precio_cop"].clip(lower=10000)
    df["costo_cop"] = df["costo_cop"].clip(lower=5000)
    df["dias_entrega"] = df["dias_entrega"].clip(1, 30).round().astype(int)
    
    return df


# ============================================================
# FASE 4: ENTRENAMIENTO DE MODELOS
# ============================================================

def entrenar_modelos(df_limpio):
    """Entrena múltiples modelos y retorna el mejor"""
    
    feature_cols = ["costo_cop", "dias_entrega", 
                   "tipo_mueble", "producto_modelo", "modelo_estilo",
                   "temporada", "canal_venta", "zona_cliente"]
    
    # Verificar que existan las columnas
    columnas_faltantes = [c for c in feature_cols if c not in df_limpio.columns]
    if columnas_faltantes:
        raise ValueError(f"Columnas faltantes: {columnas_faltantes}")
    
    # Preparar datos
    X = df_limpio[feature_cols].copy()
    y = df_limpio[TARGET_COL].copy()
    
    # Asegurar que las columnas numéricas sean float
    cols_numericas = ["costo_cop", "dias_entrega"]
    for col in cols_numericas:
        X[col] = pd.to_numeric(X[col], errors="coerce").astype(float)
    
    # Codificar variables categóricas
    label_encoders = {}
    columnas_cat = [c for c in feature_cols if c not in cols_numericas]
    
    for col in columnas_cat:
        le = LabelEncoder()
        X[col] = le.fit_transform(X[col].astype(str))
        label_encoders[col] = le
    
    # Split datos
    X_train, X_temp, y_train, y_temp = train_test_split(
        X, y, test_size=0.30, random_state=RANDOM_STATE
    )
    X_valid, X_test, y_valid, y_test = train_test_split(
        X_temp, y_temp, test_size=0.50, random_state=RANDOM_STATE
    )
    
    # Normalizar
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_valid_scaled = scaler.transform(X_valid)
    X_test_scaled = scaler.transform(X_test)
    
    # Entrenar múltiples modelos
    resultados = {}
    
    # 1. Linear Regression
    modelo_lr = LinearRegression()
    modelo_lr.fit(X_train_scaled, y_train)
    y_pred_test_lr = modelo_lr.predict(X_test_scaled)
    r2_lr = r2_score(y_test, y_pred_test_lr)
    resultados['Linear Regression'] = {
        'modelo': modelo_lr,
        'r2': r2_lr,
        'rmse': np.sqrt(mean_squared_error(y_test, y_pred_test_lr)),
        'mae': mean_absolute_error(y_test, y_pred_test_lr)
    }
    
    # 2. Random Forest
    modelo_rf = RandomForestRegressor(n_estimators=100, random_state=RANDOM_STATE, n_jobs=-1)
    modelo_rf.fit(X_train, y_train)
    y_pred_test_rf = modelo_rf.predict(X_test)
    r2_rf = r2_score(y_test, y_pred_test_rf)
    resultados['Random Forest'] = {
        'modelo': modelo_rf,
        'r2': r2_rf,
        'rmse': np.sqrt(mean_squared_error(y_test, y_pred_test_rf)),
        'mae': mean_absolute_error(y_test, y_pred_test_rf)
    }
    
    # 3. Gradient Boosting
    modelo_gb = GradientBoostingRegressor(n_estimators=100, random_state=RANDOM_STATE)
    modelo_gb.fit(X_train, y_train)
    y_pred_test_gb = modelo_gb.predict(X_test)
    r2_gb = r2_score(y_test, y_pred_test_gb)
    resultados['Gradient Boosting'] = {
        'modelo': modelo_gb,
        'r2': r2_gb,
        'rmse': np.sqrt(mean_squared_error(y_test, y_pred_test_gb)),
        'mae': mean_absolute_error(y_test, y_pred_test_gb)
    }
    
    # Encontrar mejor modelo
    mejor_modelo_name = max(resultados.keys(), key=lambda x: resultados[x]['r2'])
    mejor_modelo_data = resultados[mejor_modelo_name]
    
    return {
        'feature_cols': feature_cols,
        'label_encoders': label_encoders,
        'scaler': scaler,
        'resultados_entrenamiento': resultados,
        'mejor_modelo_name': mejor_modelo_name,
        'mejor_modelo': mejor_modelo_data['modelo'],
        'r2_test': mejor_modelo_data['r2'],
        'rmse_test': mejor_modelo_data['rmse'],
        'mae_test': mejor_modelo_data['mae'],
        'registros_train': len(X_train),
        'registros_valid': len(X_valid),
        'registros_test': len(X_test)
    }


# ============================================================
# RUTAS API
# ============================================================

@app.route('/api/health', methods=['GET'])
def health():
    """Verificar que el servidor está activo"""
    return jsonify({'status': 'ok', 'timestamp': datetime.now().isoformat()})


@app.route('/api/procesar-dataset', methods=['POST'])
def procesar_dataset():
    """
    Recibe archivo crudo, lo limpia (Fase 3) y entrena modelos (Fase 4)
    """
    try:
        # Validar que haya archivo
        if 'file' not in request.files:
            return jsonify({'error': 'No file provided'}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({'error': 'Empty filename'}), 400
        
        if not allowed_file(file.filename):
            return jsonify({'error': 'Only CSV files allowed'}), 400
        
        # Guardar archivo
        filename = secure_filename(file.filename)
        filepath = UPLOAD_FOLDER / filename
        file.save(filepath)
        
        # Paso 1: Cargar dataset crudo
        df_crudo = pd.read_csv(filepath)
        
        # Paso 2: FASE 3 - Limpiar
        df_limpio = limpiar_dataset_crudo(df_crudo)
        
        # Paso 3: FASE 4 - Entrenar
        resultados_entrenamiento = entrenar_modelos(df_limpio)
        
        # Guardar artefactos
        joblib.dump(resultados_entrenamiento['mejor_modelo'], 
                   MODELS_FOLDER / 'modelo_final.pkl')
        joblib.dump(resultados_entrenamiento['scaler'], 
                   MODELS_FOLDER / 'scaler.pkl')
        joblib.dump(resultados_entrenamiento['label_encoders'], 
                   MODELS_FOLDER / 'label_encoders.pkl')
        
        with open(OUTPUT_FOLDER / 'feature_cols_fase3.json', 'w') as f:
            json.dump(resultados_entrenamiento['feature_cols'], f)
        
        # Convertir datos limpios a lista de diccionarios para enviar al frontend
        datos_procesados = df_limpio.to_dict('records')
        
        # Preparar respuesta
        respuesta = {
            'status': 'success',
            'fase3': {
                'registros_entrada': len(df_crudo),
                'registros_vendidos': len(df_limpio),
                'registros_no_vendidos': len(df_crudo) - len(df_limpio),
                'mensaje': f'Dataset limpiado exitosamente: {len(df_limpio)} registros válidos',
                'datos_procesados': datos_procesados
            },
            'fase4': {
                'mejor_modelo': resultados_entrenamiento['mejor_modelo_name'],
                'r2_test': round(resultados_entrenamiento['r2_test'], 4),
                'rmse_test': round(resultados_entrenamiento['rmse_test'], 2),
                'mae_test': round(resultados_entrenamiento['mae_test'], 2),
                'registros_train': resultados_entrenamiento['registros_train'],
                'registros_valid': resultados_entrenamiento['registros_valid'],
                'registros_test': resultados_entrenamiento['registros_test'],
                'todos_modelos': {
                    nombre: {
                        'r2': round(data['r2'], 4),
                        'rmse': round(data['rmse'], 2),
                        'mae': round(data['mae'], 2)
                    }
                    for nombre, data in resultados_entrenamiento['resultados_entrenamiento'].items()
                }
            }
        }
        
        return jsonify(respuesta), 200
    
    except Exception as e:
        return jsonify({'error': str(e), 'traceback': traceback.format_exc()}), 500


@app.route('/api/predecir', methods=['POST'])
def predecir():
    """
    Realiza predicción con nuevo dataset
    Espera JSON con los features
    """
    try:
        # Cargar artefactos
        modelo = joblib.load(MODELS_FOLDER / 'modelo_final.pkl')
        scaler = joblib.load(MODELS_FOLDER / 'scaler.pkl')
        label_encoders = joblib.load(MODELS_FOLDER / 'label_encoders.pkl')
        
        with open(OUTPUT_FOLDER / 'feature_cols_fase3.json', 'r') as f:
            feature_cols = json.load(f)
        
        # Obtener datos de predicción
        data = request.get_json()
        
        if isinstance(data, list):
            # Múltiples predicciones
            df_pred = pd.DataFrame(data)
        else:
            # Una sola predicción
            df_pred = pd.DataFrame([data])
        
        # Preparar features
        X_pred = df_pred[feature_cols].copy()
        
        # Asegurar que las columnas numéricas sean float
        cols_numericas = ["costo_cop", "dias_entrega"]
        for col in cols_numericas:
            if col in X_pred.columns:
                X_pred[col] = pd.to_numeric(X_pred[col], errors="coerce").astype(float)
        
        # Codificar variables categóricas
        for col in label_encoders.keys():
            if col in X_pred.columns:
                X_pred[col] = label_encoders[col].transform(X_pred[col].astype(str))
        
        # Normalizar
        X_pred_scaled = scaler.transform(X_pred)
        
        # Predicción
        predicciones = modelo.predict(X_pred_scaled)
        
        return jsonify({
            'predicciones': predicciones.tolist(),
            'cantidad': len(predicciones)
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e), 'traceback': traceback.format_exc()}), 500


@app.route('/api/info-modelo', methods=['GET'])
def info_modelo():
    """Obtiene información del modelo entrenado"""
    try:
        with open(OUTPUT_FOLDER / 'feature_cols_fase3.json', 'r') as f:
            feature_cols = json.load(f)
        
        return jsonify({
            'features': feature_cols,
            'cantidad_features': len(feature_cols)
        }), 200
    except:
        return jsonify({'error': 'Model not trained yet'}), 404


@app.route('/api/predict', methods=['POST'])
def predict():
    """
    Predicción real basada en ingresos históricos
    Espera JSON con estructura: { "records": [...] }
    """
    try:
        data = request.get_json()
        records = data.get('records', [])
        
        if not records:
            return jsonify({
                'predicted': 40000000,
                'growthPct': 5.0,
                'generatedAt': datetime.now().strftime('%Y-%m-%d'),
                'alerts': ['No hay datos para predicción']
            }), 200
        
        df_records = pd.DataFrame(records)
        
        # Encontrar columna de precio
        precio_col = None
        for col in ['precio_cop', 'precio', 'price']:
            if col in df_records.columns:
                precio_col = col
                break
        
        if precio_col is None:
            return jsonify({
                'predicted': 40000000,
                'growthPct': 5.0,
                'generatedAt': datetime.now().strftime('%Y-%m-%d'),
                'alerts': ['No se encontró columna de precios']
            }), 200
        
        # Convertir precio a numeric
        df_records[precio_col] = pd.to_numeric(df_records[precio_col], errors='coerce')
        df_records = df_records.dropna(subset=[precio_col])
        
        if len(df_records) == 0:
            return jsonify({
                'predicted': 40000000,
                'growthPct': 5.0,
                'generatedAt': datetime.now().strftime('%Y-%m-%d'),
                'alerts': ['No hay datos válidos']
            }), 200
        
        # Si hay columna de fecha, agrupar por mes
        if 'fecha' in df_records.columns:
            df_records['fecha'] = pd.to_datetime(df_records['fecha'], errors='coerce')
            df_records = df_records.dropna(subset=['fecha'])
            df_records['año_mes'] = df_records['fecha'].dt.to_period('M')
            ingresos_mensuales = df_records.groupby('año_mes')[precio_col].sum().reset_index()
            ingresos_array = ingresos_mensuales[precio_col].values
        else:
            # Si NO hay fecha, calcular como si fuera datos históricos
            # Asumir que los datos representan ~1 mes de historial
            # y calcular ingreso total como si fuera el mes completo
            ingresos_array = np.array([df_records[precio_col].sum()])
            
            # Para hacer tendencia, dividir en mitades (primera mitad vs segunda mitad del mes)
            mid_point = len(df_records) // 2
            if mid_point > 0:
                primera_mitad = df_records.iloc[:mid_point][precio_col].sum()
                segunda_mitad = df_records.iloc[mid_point:][precio_col].sum()
                # Crear serie con 2 "meses" hipotéticos para calcular tendencia
                ingresos_array = np.array([primera_mitad, segunda_mitad])
        
        if len(ingresos_array) == 0 or ingresos_array.sum() == 0:
            return jsonify({
                'predicted': 40000000,
                'growthPct': 5.0,
                'generatedAt': datetime.now().strftime('%Y-%m-%d'),
                'alerts': ['No hay ingresos válidos en los datos']
            }), 200
        
        # Calcular tendencia
        if len(ingresos_array) >= 2:
            crecimiento = ((ingresos_array[-1] - ingresos_array[0]) / ingresos_array[0] * 100) if ingresos_array[0] > 0 else 5.0
        else:
            crecimiento = 5.0
        
        # Limitar crecimiento
        crecimiento = max(-20, min(30, crecimiento))
        
        # Predicción: último mes * (1 + crecimiento)
        predicted_revenue = ingresos_array[-1] * (1 + crecimiento / 100)
        
        alerts_msg = []
        if 'fecha' in df_records.columns:
            alerts_msg.append(f'Análisis basado en {len(ingresos_array)} meses históricos')
        else:
            alerts_msg.append('Datos sin fechas: predicción basada en distribución proporcional')
        
        return jsonify({
            'predicted': int(round(predicted_revenue)),
            'growthPct': round(crecimiento, 1),
            'generatedAt': datetime.now().strftime('%Y-%m-%d'),
            'alerts': alerts_msg
        }), 200
        
    except Exception as e:
        print(f"Error en predict: {str(e)}")
        print(traceback.format_exc())
        return jsonify({
            'predicted': 40000000,
            'growthPct': 5.0,
            'generatedAt': datetime.now().strftime('%Y-%m-%d'),
            'alerts': [f'Error: {str(e)[:50]}']
        }), 200


# ============================================================
# SERVIR FRONTEND EN PRODUCCIÓN
# ============================================================

@app.route('/', methods=['GET'])
def serve_index():
    """Servir index.html del frontend compilado"""
    dist_path = BASE_DIR / 'dist' / 'index.html'
    if dist_path.exists():
        with open(dist_path, 'r', encoding='utf-8') as f:
            return f.read()
    return jsonify({'error': 'Frontend not found. Make sure to run: npm run build in src/'}), 404


@app.route('/<path:path>', methods=['GET'])
def serve_static(path):
    """Servir archivos estáticos del frontend (JS, CSS, etc)"""
    if path.startswith('api/'):
        # Las rutas /api/* ya están manejadas por las rutas arriba
        return jsonify({'error': 'Not found'}), 404
    
    dist_path = BASE_DIR / 'dist' / path
    
    # Si es un archivo que existe, servirlo
    if dist_path.exists() and dist_path.is_file():
        with open(dist_path, 'rb') as f:
            content = f.read()
        
        # Determinar MIME type
        mime_types = {
            '.js': 'application/javascript',
            '.css': 'text/css',
            '.json': 'application/json',
            '.png': 'image/png',
            '.jpg': 'image/jpeg',
            '.svg': 'image/svg+xml',
            '.woff': 'font/woff',
            '.woff2': 'font/woff2',
        }
        
        ext = dist_path.suffix
        mime_type = mime_types.get(ext, 'application/octet-stream')
        
        return content, 200, {'Content-Type': mime_type}
    
    # Si no existe el archivo, servir index.html (para rutas React)
    index_path = BASE_DIR / 'dist' / 'index.html'
    if index_path.exists():
        with open(index_path, 'r', encoding='utf-8') as f:
            return f.read()
    
    return jsonify({'error': f'File not found: {path}'}), 404


if __name__ == '__main__':
    # Configuración para Railway/Producción
    environment = os.getenv('ENVIRONMENT', 'development')
    debug = environment == 'development'
    port = int(os.getenv('PORT', 5000))
    host = '0.0.0.0' if environment == 'production' else '127.0.0.1'
    
    app.run(
        debug=debug,
        host=host,
        port=port,
        threaded=True
    )
