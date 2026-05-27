import json
import os

import joblib
import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import GradientBoostingRegressor, RandomForestRegressor
from sklearn.impute import SimpleImputer
from sklearn.linear_model import Ridge
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler


# ==============================
# CONFIG
# ==============================
INPUT_DIR = "salidas_fase3_empresa"
OUTPUT_DIR = "salidas_fase4_empresa"
os.makedirs(OUTPUT_DIR, exist_ok=True)


def log(msg: str) -> None:
    print(f"[INFO] {msg}")


def cargar_config_fase3() -> tuple[list[str], str]:
    feature_file = os.path.join(INPUT_DIR, "feature_cols_fase3.json")
    resumen_file = os.path.join(INPUT_DIR, "resumen_fase3.json")

    with open(feature_file, "r", encoding="utf-8") as f:
        feature_cols = json.load(f)

    with open(resumen_file, "r", encoding="utf-8") as f:
        resumen = json.load(f)

    target = resumen.get("target", "precio_cop")
    return feature_cols, target


def cargar_datos() -> tuple[pd.DataFrame, pd.DataFrame, pd.DataFrame]:
    train = pd.read_csv(os.path.join(INPUT_DIR, "train_empresa.csv"))
    valid = pd.read_csv(os.path.join(INPUT_DIR, "valid_empresa.csv"))
    test = pd.read_csv(os.path.join(INPUT_DIR, "test_empresa.csv"))
    return train, valid, test


def separar_X_y(df: pd.DataFrame, feature_cols: list[str], target_col: str) -> tuple[pd.DataFrame, pd.Series]:
    return df[feature_cols].copy(), df[target_col].copy()


def construir_pipeline(modelo, num_cols: list[str], cat_cols: list[str]) -> Pipeline:
    numeric_pipeline = Pipeline(
        [
            ("imputer", SimpleImputer(strategy="median")),
            ("scaler", StandardScaler()),
        ]
    )
    categorical_pipeline = Pipeline(
        [
            ("imputer", SimpleImputer(strategy="most_frequent")),
            ("onehot", OneHotEncoder(handle_unknown="ignore")),
        ]
    )

    preprocessor = ColumnTransformer(
        [
            ("num", numeric_pipeline, num_cols),
            ("cat", categorical_pipeline, cat_cols),
        ]
    )

    return Pipeline([("preprocessor", preprocessor), ("model", modelo)])


def evaluar(y_true: pd.Series, y_pred: np.ndarray) -> dict:
    return {
        "rmse": float(np.sqrt(mean_squared_error(y_true, y_pred))),
        "mae": float(mean_absolute_error(y_true, y_pred)),
        "r2": float(r2_score(y_true, y_pred)),
    }


def evaluar_cv(pipe: Pipeline, X: pd.DataFrame, y: pd.Series) -> tuple[float, float]:
    scores = cross_val_score(pipe, X, y, cv=3, scoring="r2", n_jobs=1)
    return float(scores.mean()), float(scores.std())


def entrenar_y_seleccionar(
    X_train: pd.DataFrame,
    y_train: pd.Series,
    X_valid: pd.DataFrame,
    y_valid: pd.Series,
    num_cols: list[str],
    cat_cols: list[str],
) -> tuple[str, Pipeline, pd.DataFrame]:
    modelos = {
        "Ridge": Ridge(alpha=1.0),
        "RandomForest": RandomForestRegressor(
            n_estimators=80,
            max_depth=10,
            min_samples_leaf=2,
            random_state=42,
            n_jobs=1,
        ),
        "GradientBoosting": GradientBoostingRegressor(
            n_estimators=150,
            learning_rate=0.05,
            max_depth=3,
            random_state=42,
        ),
    }

    resultados = []
    mejor_nombre = ""
    mejor_modelo = None
    mejor_r2_cv = -np.inf

    for nombre, modelo in modelos.items():
        log(f"Entrenando {nombre}...")
        pipe = construir_pipeline(modelo, num_cols, cat_cols)

        r2_cv_mean, r2_cv_std = evaluar_cv(pipe, X_train, y_train)

        pipe.fit(X_train, y_train)

        pred_valid = pipe.predict(X_valid)
        m = evaluar(y_valid, pred_valid)

        resultados.append(
            {
                "modelo": nombre,
                "r2_cv_mean": r2_cv_mean,
                "r2_cv_std": r2_cv_std,
                "rmse_valid": m["rmse"],
                "mae_valid": m["mae"],
                "r2_valid": m["r2"],
            }
        )
        log(
            f"{nombre}: R2_CV={r2_cv_mean:.4f} ± {r2_cv_std:.4f} | "
            f"R2_valid={m['r2']:.4f}"
        )

        if r2_cv_mean > mejor_r2_cv:
            mejor_r2_cv = r2_cv_mean
            mejor_nombre = nombre
            mejor_modelo = pipe

    resultados_df = pd.DataFrame(resultados).sort_values(
        ["r2_cv_mean", "r2_valid"],
        ascending=False,
    )
    return mejor_nombre, mejor_modelo, resultados_df


def exportar_feature_importance(
    modelo_final: Pipeline,
    num_cols: list[str],
    cat_cols: list[str],
) -> None:
    model = modelo_final.named_steps["model"]

    if not hasattr(model, "feature_importances_"):
        return

    preprocessor = modelo_final.named_steps["preprocessor"]
    ohe = preprocessor.named_transformers_["cat"].named_steps["onehot"]
    cat_names = list(ohe.get_feature_names_out(cat_cols)) if cat_cols else []
    feature_names = num_cols + cat_names

    importances = model.feature_importances_
    if len(importances) != len(feature_names):
        return

    fi_df = pd.DataFrame(
        {
            "feature": feature_names,
            "importance": importances,
        }
    ).sort_values("importance", ascending=False)

    fi_df.to_csv(os.path.join(OUTPUT_DIR, "feature_importance.csv"), index=False)


def exportar_resultados(
    resultados_df: pd.DataFrame,
    y_test: pd.Series,
    y_pred: np.ndarray,
    modelo_final: Pipeline,
    target_col: str,
    feature_cols: list[str],
    nombre_modelo: str,
    metricas_test: dict,
    error_relativo_pct: float,
    num_cols: list[str],
    cat_cols: list[str],
) -> None:
    resultados_df.to_csv(os.path.join(OUTPUT_DIR, "resultados_modelos.csv"), index=False)

    pd.DataFrame(
        {
            "y_real": y_test,
            "y_pred": y_pred,
            "error": y_test - y_pred,
            "error_abs": np.abs(y_test - y_pred),
        }
    ).to_csv(os.path.join(OUTPUT_DIR, "predicciones_test.csv"), index=False)

    joblib.dump(modelo_final, os.path.join(OUTPUT_DIR, "modelo_final.pkl"))
    exportar_feature_importance(modelo_final, num_cols, cat_cols)

    resumen = {
        "target": target_col,
        "features_usadas": feature_cols,
        "n_features": len(feature_cols),
        "mejor_modelo": nombre_modelo,
        "r2_test": metricas_test["r2"],
        "rmse_test": metricas_test["rmse"],
        "mae_test": metricas_test["mae"],
        "error_porcentual_medio": error_relativo_pct,
        "target_r2_90": bool(metricas_test["r2"] >= 0.90),
    }

    with open(os.path.join(OUTPUT_DIR, "resumen_fase4.json"), "w", encoding="utf-8") as f:
        json.dump(resumen, f, indent=2, ensure_ascii=False)


if __name__ == "__main__":
    print("\n" + "=" * 70)
    print("FASE 4 - MODELADO")
    print("=" * 70)

    feature_cols, target_col = cargar_config_fase3()
    train_df, valid_df, test_df = cargar_datos()

    X_train, y_train = separar_X_y(train_df, feature_cols, target_col)
    X_valid, y_valid = separar_X_y(valid_df, feature_cols, target_col)
    X_test, y_test = separar_X_y(test_df, feature_cols, target_col)

    cat_cols = [
        c
        for c in X_train.columns
        if pd.api.types.is_object_dtype(X_train[c]) or pd.api.types.is_string_dtype(X_train[c])
    ]
    num_cols = [c for c in X_train.columns if c not in cat_cols]

    log(f"Train={len(X_train)} | Valid={len(X_valid)} | Test={len(X_test)}")
    log(f"Features={len(feature_cols)} | Num={len(num_cols)} | Cat={len(cat_cols)}")
    log(f"Target={target_col}")

    mejor_nombre, mejor_modelo, resultados_df = entrenar_y_seleccionar(
        X_train,
        y_train,
        X_valid,
        y_valid,
        num_cols,
        cat_cols,
    )

    # Reentrenar mejor modelo con Train+Valid
    X_train_full = pd.concat([X_train, X_valid], ignore_index=True)
    y_train_full = pd.concat([y_train, y_valid], ignore_index=True)
    mejor_modelo.fit(X_train_full, y_train_full)

    y_pred_test = mejor_modelo.predict(X_test)
    metricas_test = evaluar(y_test, y_pred_test)
    error_relativo_pct = float(
        np.mean(np.abs((y_test.to_numpy() - y_pred_test) / np.maximum(y_test.to_numpy(), 1e-9))) * 100
    )

    exportar_resultados(
        resultados_df,
        y_test,
        y_pred_test,
        mejor_modelo,
        target_col,
        feature_cols,
        mejor_nombre,
        metricas_test,
        error_relativo_pct,
        num_cols,
        cat_cols,
    )

    print("\n" + "=" * 70)
    print("RESULTADO FINAL")
    print("=" * 70)
    print(f"Mejor modelo:      {mejor_nombre}")
    print(f"R2 test:           {metricas_test['r2']:.4f}")
    print(f"Error % medio:     {error_relativo_pct:.2f}%")
    print(f"RMSE test:         {metricas_test['rmse']:,.2f}")
    print(f"MAE test:          {metricas_test['mae']:,.2f}")
    print(f"Cumple > 90% R2:   {metricas_test['r2'] >= 0.90}")
    print(f"Output:            {OUTPUT_DIR}")
    print("=" * 70)