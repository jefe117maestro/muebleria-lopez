import json
import os

import pandas as pd
from sklearn.model_selection import train_test_split


# ============================================================
# CONFIG
# ============================================================
RUTA_DATASET_CRUDO = "dataset_muebleria_lopez_crudo.csv"  # Dataset crudo con productos NO vendidos
OUTPUT_DIR = os.path.join(os.getcwd(), "salidas_fase3_empresa")
os.makedirs(OUTPUT_DIR, exist_ok=True)

RANDOM_STATE = 42
TARGET_COL = "precio_cop"

REQUIRED_COLS = [
    "id_producto",
    "tipo_mueble",
    "producto_modelo",
    "modelo_estilo",
    "precio_cop",
    "costo_cop",
    "dias_entrega",
    "temporada",
    "canal_venta",
    "zona_cliente",
]

# Features de modelado con dataset real (sin sintetizar target).
NUM_FEATURE_COLS = ["costo_cop", "dias_entrega"]
CAT_FEATURE_COLS = [
    "tipo_mueble",
    "producto_modelo",
    "modelo_estilo",
    "temporada",
    "canal_venta",
    "zona_cliente",
]


def log(msg: str) -> None:
    print(f"[INFO] {msg}")


def validar_dataset(df: pd.DataFrame) -> None:
    if df.empty:
        raise ValueError("Dataset vacio")

    missing = [c for c in REQUIRED_COLS if c not in df.columns]
    if missing:
        raise ValueError(f"Faltan columnas requeridas: {missing}")


def limpiar_columnas(df: pd.DataFrame) -> pd.DataFrame:
    df = df.copy()
    df.columns = [c.strip() for c in df.columns]
    df = df.drop_duplicates().reset_index(drop=True)

    for col in [
        "tipo_mueble",
        "producto_modelo",
        "modelo_estilo",
        "temporada",
        "canal_venta",
        "zona_cliente",
    ]:
        df[col] = (
            df[col]
            .astype("string")
            .fillna("Desconocido")
            .str.strip()
            .str.replace(r"\s+", " ", regex=True)
        )

    for col in ["precio_cop", "costo_cop", "dias_entrega"]:
        df[col] = pd.to_numeric(df[col], errors="coerce")
        if df[col].isna().any():
            log(f"Rellenando {df[col].isna().sum()} valores faltantes en '{col}' con la mediana")
            df[col] = df[col].fillna(df[col].median())

    # Reglas minimas de calidad sin crear datos artificiales.
    df["precio_cop"] = df["precio_cop"].clip(lower=10000)
    df["costo_cop"] = df["costo_cop"].clip(lower=5000)
    df["dias_entrega"] = df["dias_entrega"].clip(1, 30).round().astype(int)
    return df


def split_estratificado(model_df: pd.DataFrame) -> tuple[pd.DataFrame, pd.DataFrame, pd.DataFrame]:
    strat_col = model_df["tipo_mueble"] if model_df["tipo_mueble"].nunique() > 1 else None

    train_df, temp_df = train_test_split(
        model_df,
        test_size=0.30,
        random_state=RANDOM_STATE,
        stratify=strat_col,
    )

    strat_temp = temp_df["tipo_mueble"] if temp_df["tipo_mueble"].nunique() > 1 else None
    valid_df, test_df = train_test_split(
        temp_df,
        test_size=0.50,
        random_state=RANDOM_STATE,
        stratify=strat_temp,
    )

    return train_df.reset_index(drop=True), valid_df.reset_index(drop=True), test_df.reset_index(drop=True)


def guardar_salidas(
    df: pd.DataFrame,
    feature_cols: list[str],
    train_df: pd.DataFrame,
    valid_df: pd.DataFrame,
    test_df: pd.DataFrame,
) -> None:
    model_df = df[feature_cols + [TARGET_COL]].copy()

    df.to_csv(os.path.join(OUTPUT_DIR, "dataset_limpio_empresa.csv"), index=False)
    model_df.to_csv(os.path.join(OUTPUT_DIR, "dataset_modelado_empresa.csv"), index=False)
    train_df.to_csv(os.path.join(OUTPUT_DIR, "train_empresa.csv"), index=False)
    valid_df.to_csv(os.path.join(OUTPUT_DIR, "valid_empresa.csv"), index=False)
    test_df.to_csv(os.path.join(OUTPUT_DIR, "test_empresa.csv"), index=False)

    for name, split_df in [("train", train_df), ("valid", valid_df), ("test", test_df)]:
        split_df[feature_cols].to_csv(os.path.join(OUTPUT_DIR, f"X_{name}_empresa.csv"), index=False)
        split_df[[TARGET_COL]].to_csv(os.path.join(OUTPUT_DIR, f"y_{name}_empresa.csv"), index=False)

    with open(os.path.join(OUTPUT_DIR, "feature_cols_fase3.json"), "w", encoding="utf-8") as f:
        json.dump(feature_cols, f, indent=2, ensure_ascii=False)

    resumen = {
        "modo_dataset": "real_con_limpiezza_desde_crudo",
        "dataset_origen": "dataset_muebleria_lopez_crudo.csv",
        "target": TARGET_COL,
        "n_registros_totales": int(len(df)),
        "n_features_modelado": int(len(feature_cols)),
        "features_modelado": feature_cols,
        "registros_train": int(len(train_df)),
        "registros_valid": int(len(valid_df)),
        "registros_test": int(len(test_df)),
        "precio_media": float(df["precio_cop"].mean()),
        "precio_std": float(df["precio_cop"].std()),
        "costo_media": float(df["costo_cop"].mean()),
        "costo_std": float(df["costo_cop"].std()),
    }
    with open(os.path.join(OUTPUT_DIR, "resumen_fase3.json"), "w", encoding="utf-8") as f:
        json.dump(resumen, f, indent=2, ensure_ascii=False)


def preparar_dataset_empresa_real_desde_crudo(ruta_csv_crudo: str) -> None:
    log("Cargando dataset CRUDO...")
    df = pd.read_csv(ruta_csv_crudo)
    
    # Mostrar estado ANTES de filtrar
    log(f"Total registros en dataset crudo: {len(df)}")
    log(f"Productos vendidos: {len(df[df['vendido'] == 'Si'])}")
    log(f"Productos NO vendidos: {len(df[df['vendido'] == 'No'])}")
    
    # Filtrar SOLO productos vendidos
    log("Filtrando solo productos vendidos...")
    df = df[df['vendido'] == 'Si'].copy()
    log(f"Dataset después del filtrado: {len(df)} registros")
    
    # Validar que tiene las columnas requeridas
    validar_dataset(df)

    log("Limpiando dataset (rellenando valores faltantes, normalizando, etc)...")
    df_real = limpiar_columnas(df)

    feature_cols = NUM_FEATURE_COLS + CAT_FEATURE_COLS
    model_df = df_real[feature_cols + [TARGET_COL]].copy()

    log("Generando split estratificado Train/Valid/Test...")
    train_df, valid_df, test_df = split_estratificado(model_df)

    log("Guardando salidas Fase 3...")
    guardar_salidas(df_real, feature_cols, train_df, valid_df, test_df)

    print("\n" + "=" * 70)
    print("FASE 3 COMPLETADA - DATASET CRUDO PROCESADO")
    print("=" * 70)
    print(f"Archivo origen:    {ruta_csv_crudo}")
    print(f"Output:            {OUTPUT_DIR}")
    print("Modo dataset:      real_con_limpieza_desde_crudo")
    print("Filtrado:          Solo productos vendidos")
    print(f"Target Fase 4:     {TARGET_COL}")
    print(f"Registros totales: {len(df_real)}")
    print(f"Features modelado: {len(feature_cols)}")
    print("Split:             70% train / 15% valid / 15% test")
    print("=" * 70)


if __name__ == "__main__":
    preparar_dataset_empresa_real_desde_crudo(RUTA_DATASET_CRUDO)
