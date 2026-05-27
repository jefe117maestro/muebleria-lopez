release: mkdir -p salidas_fase4_empresa uploads && python -c "import os; os.makedirs('salidas_fase4_empresa', exist_ok=True); os.makedirs('uploads', exist_ok=True)"
web: gunicorn app_completa_backend:app --bind 0.0.0.0:$PORT --workers 2 --timeout 120
