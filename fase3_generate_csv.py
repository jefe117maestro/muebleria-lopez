import pandas as pd
import numpy as np
import os
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, MinMaxScaler
from sklearn.impute import SimpleImputer
import joblib

print("\n" + "="*70)
print("CRISP-DM FASE 3: GENERACIÓN DE DATASETS EN CSV")
print("="*70)

# Crear carpeta de salida
OUTPUT_DIR = "salidas_fase3"
os.makedirs(OUTPUT_DIR, exist_ok=True)
print(f"\n📂 Carpeta de salida: {OUTPUT_DIR}")

# CARGAR DATASET
df = pd.read_csv("dataset_muebleria_lopez.csv")
print(f"\n[1] Dataset cargado: {df.shape}")
print(f"    Columnas: {list(df.columns)}")

# LIMPIEZA
df = df.drop_duplicates()
df['precio_cop'] = df['precio_cop'].clip(lower=10000)
df['costo_cop'] = df['costo_cop'].clip(lower=5000)
df['dias_entrega'] = df['dias_entrega'].clip(1, 30)
print("\n[2] Dataset limpio ✓")

# FEATURE ENGINEERING
df['ingreso_bruto'] = df['precio_cop'] - df['costo_cop']
df['margen_utilidad'] = (df['ingreso_bruto'] / df['precio_cop']) * 100
df['ratio_precio_costo'] = df['precio_cop'] / df['costo_cop']
df['margen_utilidad'] = df['margen_utilidad'].clip(0, 100)
print("[3] Features engineering completado ✓")

# VARIABLE OBJETIVO
y = df['ingreso_bruto']

# SELECCIONAR FEATURES
num_cols = ['precio_cop', 'costo_cop', 'dias_entrega', 'margen_utilidad', 'ratio_precio_costo']
cat_cols = ['tipo_mueble', 'modelo_estilo', 'canal_venta', 'zona_cliente']
X = df[num_cols + cat_cols]

# TRAIN/TEST SPLIT
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)
print(f"\n[4] Train/Test split:")
print(f"    Train: {X_train.shape[0]} registros (80%)")
print(f"    Test:  {X_test.shape[0]} registros (20%)")

# CREAR PIPELINE
numeric_transformer = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", MinMaxScaler())
])

categorical_transformer = Pipeline([
    ("imputer", SimpleImputer(strategy="most_frequent")),
    ("onehot", OneHotEncoder(handle_unknown='ignore', sparse_output=False))
])

preprocessor = ColumnTransformer([
    ("num", numeric_transformer, num_cols),
    ("cat", categorical_transformer, cat_cols)
])

# TRANSFORMAR DATOS
X_train_processed = preprocessor.fit_transform(X_train)
X_test_processed = preprocessor.transform(X_test)
print("\n[5] Pipeline aplicado ✓")

# OBTENER NOMBRES DE FEATURES
ohe = preprocessor.named_transformers_['cat']['onehot']
cat_feature_names = ohe.get_feature_names_out(cat_cols)
feature_names = num_cols + list(cat_feature_names)
print(f"    Features totales: {len(feature_names)}")

# CREAR DATAFRAMES
X_train_df = pd.DataFrame(X_train_processed, columns=feature_names)
X_test_df = pd.DataFrame(X_test_processed, columns=feature_names)

# GUARDAR CSV
print("\n[6] Guardando archivos CSV...")

paths = {
    "X_train_procesado.csv": X_train_df,
    "X_test_procesado.csv": X_test_df,
    "y_train.csv": y_train,
    "y_test.csv": y_test,
    "dataset_limpio.csv": df
}

for filename, data in paths.items():
    full_path = os.path.join(OUTPUT_DIR, filename)
    if isinstance(data, pd.Series):
        data.to_csv(full_path, index=False, header=['target'])
        print(f"    ✔ {filename}: {len(data)} filas")
    else:
        data.to_csv(full_path, index=False)
        print(f"    ✔ {filename}: {data.shape[0]} x {data.shape[1]}")

# GUARDAR PIPELINE Y ARTEFACTOS
joblib.dump(preprocessor, os.path.join(OUTPUT_DIR, "pipeline.pkl"))
joblib.dump(feature_names, os.path.join(OUTPUT_DIR, "feature_names.pkl"))
print(f"    ✔ pipeline.pkl")
print(f"    ✔ feature_names.pkl")

# RESUMEN
print("\n" + "="*70)
print("RESUMEN FINAL")
print("="*70)
print(f"Total registros: {len(df)}")
print(f"Features después encoding: {len(feature_names)}")
print(f"Target (ingreso_bruto):")
print(f"  Media:  ${y.mean():,.0f}")
print(f"  Min:    ${y.min():,.0f}")
print(f"  Max:    ${y.max():,.0f}")
print(f"\n✅ ARCHIVOS GENERADOS EN: {os.path.abspath(OUTPUT_DIR)}")
print("="*70 + "\n")
