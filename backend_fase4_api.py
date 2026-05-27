import json
from datetime import date
from pathlib import Path

import joblib
import pandas as pd
from flask import Flask, jsonify, request
from flask_cors import CORS

from models import init_db, SessionLocal, Prediccion, ModeloEntrenamiento


BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "salidas_fase4_empresa" / "modelo_final.pkl"
FEATURES_PATH = BASE_DIR / "salidas_fase3_empresa" / "feature_cols_fase3.json"


app = Flask(__name__)
CORS(app)

# Inicializar base de datos
init_db()


def load_artifacts():
    model = joblib.load(MODEL_PATH)
    with open(FEATURES_PATH, "r", encoding="utf-8") as f:
        feature_cols = json.load(f)
    return model, feature_cols


MODEL, FEATURE_COLS = load_artifacts()


def build_row(raw_record):
    row = {}
    for column in FEATURE_COLS:
        row[column] = raw_record.get(column)
    return row


def to_prediction_row(raw_record):
    row = build_row(raw_record)
    return pd.DataFrame([row], columns=FEATURE_COLS)


def normalize_numeric(value, default=0):
    try:
        if value is None:
            return default
        numeric = float(value)
        if pd.isna(numeric):
            return default
        return numeric
    except Exception:
        return default


@app.get("/health")
def health():
    return jsonify(
        {
            "status": "ok",
            "model_path": str(MODEL_PATH.name),
            "features": FEATURE_COLS,
        }
    )


@app.post("/predict")
def predict():
    db = SessionLocal()
    try:
        payload = request.get_json(silent=True) or {}
        records = payload.get("records") or payload.get("record")

        if isinstance(records, dict):
            records = [records]

        if not isinstance(records, list) or not records:
            return jsonify({"error": "Se requiere una lista de registros en 'records'."}), 400

        rows = []
        y_true = []

        for item in records:
            if not isinstance(item, dict):
                continue
            rows.append(to_prediction_row(item))
            y_true.append(normalize_numeric(item.get("precio_cop"), None))

        if not rows:
            return jsonify({"error": "No se encontraron registros validos para predecir."}), 400

        X = pd.concat(rows, ignore_index=True)
        y_pred = MODEL.predict(X)

        predicted_list = [float(v) for v in y_pred]
        predicted_total = float(sum(predicted_list))

        actual_values = [v for v in y_true if v is not None]
        actual_total = float(sum(actual_values)) if actual_values else 0.0

        if actual_total > 0:
            growth_pct = ((predicted_total - actual_total) / actual_total) * 100.0
        else:
            growth_pct = 0.0

        alerts = []
        if predicted_total < actual_total:
            alerts.append("La prediccion esta por debajo del historico de los registros enviados.")
        if len(records) < 20:
            alerts.append("La muestra enviada es pequena; la prediccion puede variar al cargar mas datos.")

        # Guardar predicciones en la BD
        for idx, valor_pred in enumerate(predicted_list):
            prediccion = Prediccion(
                valor_predicho=valor_pred,
                valor_actual=actual_values[idx] if idx < len(actual_values) else None,
                datos_entrada=json.dumps(records[idx] if idx < len(records) else {}),
            )
            db.add(prediccion)
        db.commit()

        return jsonify(
            {
                "source": "fase4_model",
                "generatedAt": date.today().isoformat(),
                "predicted": round(predicted_total),
                "growthPct": round(growth_pct, 2),
                "alerts": alerts,
                "predictions": [
                    {
                        "index": idx,
                        "predicted": round(value, 2),
                    }
                    for idx, value in enumerate(predicted_list)
                ],
                "actual_total": round(actual_total, 2),
                "records_used": len(rows),
                "model": str(MODEL.named_steps["model"].__class__.__name__),
            }
        )
    finally:
        db.close()



@app.get("/predicciones")
def obtener_predicciones():
    """Obtiene el historial de predicciones"""
    db = SessionLocal()
    try:
        limit = request.args.get("limit", default=100, type=int)
        predicciones = db.query(Prediccion).order_by(Prediccion.fecha_prediccion.desc()).limit(limit).all()
        
        return jsonify([
            {
                "id": p.id,
                "fecha": p.fecha_prediccion.isoformat(),
                "valor_predicho": p.valor_predicho,
                "valor_actual": p.valor_actual,
                "error": p.error,
            }
            for p in predicciones
        ])
    finally:
        db.close()


@app.get("/predicciones/<int:prediccion_id>")
def obtener_prediccion(prediccion_id):
    """Obtiene los detalles de una predicción específica"""
    db = SessionLocal()
    try:
        prediccion = db.query(Prediccion).filter(Prediccion.id == prediccion_id).first()
        if not prediccion:
            return jsonify({"error": "Predicción no encontrada"}), 404
        
        return jsonify({
            "id": prediccion.id,
            "fecha": prediccion.fecha_prediccion.isoformat(),
            "valor_predicho": prediccion.valor_predicho,
            "valor_actual": prediccion.valor_actual,
            "error": prediccion.error,
            "datos_entrada": json.loads(prediccion.datos_entrada) if prediccion.datos_entrada else {},
        })
    finally:
        db.close()


@app.post("/entrenamientos")
def registrar_entrenamiento():
    """Registra un nuevo entrenamiento del modelo"""
    db = SessionLocal()
    try:
        payload = request.get_json(silent=True) or {}
        
        entrenamiento = ModeloEntrenamiento(
            version=payload.get("version", "1.0"),
            accuracy=float(payload.get("accuracy", 0)),
            mse=float(payload.get("mse", 0)),
            rmse=float(payload.get("rmse", 0)),
            r2_score=float(payload.get("r2_score", 0)),
            cantidad_muestras=int(payload.get("cantidad_muestras", 0)),
            archivo_modelo=payload.get("archivo_modelo"),
        )
        
        db.add(entrenamiento)
        db.commit()
        
        return jsonify({
            "id": entrenamiento.id,
            "version": entrenamiento.version,
            "fecha": entrenamiento.fecha_entrenamiento.isoformat(),
        }), 201
    finally:
        db.close()


@app.get("/entrenamientos")
def obtener_entrenamientos():
    """Obtiene el historial de entrenamientos"""
    db = SessionLocal()
    try:
        entrenamientos = db.query(ModeloEntrenamiento).order_by(ModeloEntrenamiento.fecha_entrenamiento.desc()).all()
        
        return jsonify([
            {
                "id": e.id,
                "version": e.version,
                "fecha": e.fecha_entrenamiento.isoformat(),
                "accuracy": e.accuracy,
                "mse": e.mse,
                "rmse": e.rmse,
                "r2_score": e.r2_score,
                "cantidad_muestras": e.cantidad_muestras,
            }
            for e in entrenamientos
        ])
    finally:
        db.close()


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=8000, debug=True)