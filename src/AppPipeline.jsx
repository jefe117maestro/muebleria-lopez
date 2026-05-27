import React, { useState } from 'react';
import './AppPipeline.css';

const AppPipeline = () => {
  const [currentStep, setCurrentStep] = useState('upload'); // upload, processing, results, predict
  const [file, setFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [resultados, setResultados] = useState(null);
  const [predictData, setPredictData] = useState({});
  const [predictions, setPredictions] = useState(null);

  const API_URL = 'http://localhost:5000/api';

  // ====== PASO 1: UPLOAD ======
  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.name.endsWith('.csv')) {
      setFile(selectedFile);
      setError(null);
    } else {
      setError('Por favor selecciona un archivo CSV válido');
    }
  };

  const handleUploadAndProcess = async () => {
    if (!file) {
      setError('Por favor selecciona un archivo');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(`${API_URL}/procesar-dataset`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Error en el procesamiento');
      }

      const data = await response.json();
      setResultados(data);
      setCurrentStep('results');
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  // ====== PASO 2: RESULTADOS ======
  const ResultadosView = () => {
    if (!resultados) return null;

    const { fase3, fase4 } = resultados;

    return (
      <div className="resultados-container">
        <h2>🎉 Procesamiento Completado Exitosamente</h2>

        {/* FASE 3 */}
        <div className="fase-box fase3">
          <div className="fase-header">
            <h3>✅ FASE 3: Dataset Limpiado Exitosamente</h3>
            <div className="check-mark">✓</div>
          </div>
          <p className="success-message">{fase3.mensaje}</p>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-label">Registros de entrada</div>
              <div className="stat-value">{fase3.registros_entrada}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Registros vendidos (válidos)</div>
              <div className="stat-value green">{fase3.registros_vendidos}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Registros no vendidos (excluidos)</div>
              <div className="stat-value orange">{fase3.registros_no_vendidos}</div>
            </div>
          </div>
        </div>

        {/* FASE 4 */}
        <div className="fase-box fase4">
          <div className="fase-header">
            <h3>🤖 FASE 4: Entrenamiento de Modelos</h3>
            <div className="check-mark">✓</div>
          </div>
          
          {/* Modelos Entrenados */}
          <div className="models-trained-section">
            <h4>3️⃣ Modelos Entrenados</h4>
            <div className="models-list">
              {Object.keys(fase4.todos_modelos).map((modelo, index) => (
                <div key={modelo} className="model-trained-item">
                  <span className="model-number">{index + 1}</span>
                  <span className="model-text">{modelo}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mejor Modelo */}
          <div className="best-model">
            <div className="best-model-header">
              <h4>🏆 Mejor Modelo Seleccionado</h4>
              <span className="winner-badge">GANADOR</span>
            </div>
            <div className="best-model-card">
              <div className="model-name-large">{fase4.mejor_modelo}</div>
              <p className="selected-text">Este es el modelo con mejor desempeño (R² más alto)</p>
              <div className="metrics">
                <div className="metric">
                  <span className="metric-label">R² (Coeficiente de Determinación)</span>
                  <span className="metric-value r2">{fase4.r2_test}</span>
                  <span className="metric-desc">Explica el {(fase4.r2_test * 100).toFixed(1)}% de la varianza</span>
                </div>
                <div className="metric">
                  <span className="metric-label">RMSE (Error Cuadrático Medio)</span>
                  <span className="metric-value rmse">$ {fase4.rmse_test.toLocaleString()}</span>
                  <span className="metric-desc">Error promedio en pesos</span>
                </div>
                <div className="metric">
                  <span className="metric-label">MAE (Error Absoluto Medio)</span>
                  <span className="metric-value mae">$ {fase4.mae_test.toLocaleString()}</span>
                  <span className="metric-desc">Error medio absoluto</span>
                </div>
              </div>
            </div>
          </div>

          {/* Comparación de todos los modelos */}
          <div className="models-comparison">
            <h4>📊 Comparación Detallada de Todos los Modelos</h4>
            <div className="models-grid">
              {Object.entries(fase4.todos_modelos).map(([nombre, metricas]) => (
                <div key={nombre} className={`model-card ${nombre === fase4.mejor_modelo ? 'selected' : ''}`}>
                  <div className="model-name">{nombre}</div>
                  <div className="model-metrics">
                    <div className="model-metric">
                      <span>R²:</span>
                      <span>{metricas.r2}</span>
                    </div>
                    <div className="model-metric">
                      <span>RMSE:</span>
                      <span>$ {metricas.rmse.toLocaleString()}</span>
                    </div>
                    <div className="model-metric">
                      <span>MAE:</span>
                      <span>$ {metricas.mae.toLocaleString()}</span>
                    </div>
                  </div>
                  {nombre === fase4.mejor_modelo && <div className="best-badge">✓ Mejor Modelo</div>}
                </div>
              ))}
            </div>
          </div>

          {/* Split de datos */}
          <div className="data-split">
            <h4>📁 División de Datos para Entrenamiento</h4>
            <div className="split-bars">
              <div className="split-bar">
                <div className="split-segment train" style={{ width: '70%' }}>
                  Train: {fase4.registros_train} (70%)
                </div>
                <div className="split-segment valid" style={{ width: '15%' }}>
                  Valid: {fase4.registros_valid} (15%)
                </div>
                <div className="split-segment test" style={{ width: '15%' }}>
                  Test: {fase4.registros_test} (15%)
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Botón para predicciones */}
        <button className="btn btn-primary btn-large" onClick={() => setCurrentStep('predict')}>
          Siguiente: Hacer Predicciones →
        </button>
      </div>
    );
  };

  // ====== PASO 3: PREDICCIONES ======
  const PredictView = () => {
    const features = ['costo_cop', 'dias_entrega', 'tipo_mueble', 'producto_modelo', 
                     'modelo_estilo', 'temporada', 'canal_venta', 'zona_cliente'];

    const handlePredictChange = (field, value) => {
      setPredictData({ ...predictData, [field]: value });
    };

    const handlePredict = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(`${API_URL}/predecir`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(predictData),
        });

        if (!response.ok) throw new Error('Error en la predicción');

        const data = await response.json();
        setPredictions(data.predicciones[0]);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    return (
      <div className="predict-container">
        <h2>🔮 Hacer Predicciones</h2>
        <p className="predict-description">Ingresa los datos del producto para predecir su precio</p>

        <div className="form-grid">
          <div className="form-group">
            <label>Costo (COP)</label>
            <input
              type="number"
              placeholder="Ej: 500000"
              value={predictData.costo_cop || ''}
              onChange={(e) => handlePredictChange('costo_cop', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Días de Entrega</label>
            <input
              type="number"
              min="1"
              max="30"
              placeholder="Ej: 5"
              value={predictData.dias_entrega || ''}
              onChange={(e) => handlePredictChange('dias_entrega', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Tipo de Mueble</label>
            <select value={predictData.tipo_mueble || ''} onChange={(e) => handlePredictChange('tipo_mueble', e.target.value)}>
              <option value="">Seleccionar...</option>
              <option>Salas_Sofas</option>
              <option>Comedores_Mesas</option>
              <option>Sillas</option>
              <option>Otros_Muebles</option>
            </select>
          </div>

          <div className="form-group">
            <label>Estilo</label>
            <select value={predictData.modelo_estilo || ''} onChange={(e) => handlePredictChange('modelo_estilo', e.target.value)}>
              <option value="">Seleccionar...</option>
              <option>Funcional</option>
              <option>Moderno</option>
              <option>Clasico</option>
              <option>Rustico</option>
            </select>
          </div>

          <div className="form-group">
            <label>Temporada</label>
            <select value={predictData.temporada || ''} onChange={(e) => handlePredictChange('temporada', e.target.value)}>
              <option value="">Seleccionar...</option>
              <option>Primavera</option>
              <option>Verano</option>
              <option>Otono</option>
              <option>Invierno</option>
            </select>
          </div>

          <div className="form-group">
            <label>Canal de Venta</label>
            <select value={predictData.canal_venta || ''} onChange={(e) => handlePredictChange('canal_venta', e.target.value)}>
              <option value="">Seleccionar...</option>
              <option>Tienda_fisica</option>
              <option>En_linea</option>
            </select>
          </div>

          <div className="form-group">
            <label>Zona Cliente</label>
            <select value={predictData.zona_cliente || ''} onChange={(e) => handlePredictChange('zona_cliente', e.target.value)}>
              <option value="">Seleccionar...</option>
              <option>Urbana</option>
              <option>Suburbana</option>
              <option>Rural</option>
            </select>
          </div>

          <div className="form-group">
            <label>Modelo del Producto</label>
            <input
              type="text"
              placeholder="Ej: Sofa 3 puestos moderno"
              value={predictData.producto_modelo || ''}
              onChange={(e) => handlePredictChange('producto_modelo', e.target.value)}
            />
          </div>
        </div>

        {predictions !== null && (
          <div className="prediction-result">
            <h3>💰 Precio Predicho</h3>
            <div className="prediction-value">
              $ {predictions.toLocaleString('es-CO', { maximumFractionDigits: 0 })} COP
            </div>
          </div>
        )}

        <div className="button-group">
          <button className="btn btn-primary" onClick={handlePredict} disabled={isLoading}>
            {isLoading ? 'Prediciendo...' : 'Predecir Precio'}
          </button>
          <button className="btn btn-secondary" onClick={() => setCurrentStep('results')}>
            ← Volver a Resultados
          </button>
        </div>
      </div>
    );
  };

  // ====== RENDER PRINCIPAL ======
  return (
    <div className="app-pipeline">
      <header className="app-header">
        <h1>🛋️ Mueblería López - Predictor de Precios</h1>
        <p>Sistema inteligente de predicción basado en ML</p>
      </header>

      <div className="app-content">
        {error && <div className="error-box">{error}</div>}

        {currentStep === 'upload' && (
          <div className="upload-container">
            <div className="upload-box">
              <div className="upload-icon">📁</div>
              <h2>Paso 1: Sube tu Dataset Crudo</h2>
              <p>Formato: CSV con columnas de productos (vendidos y no vendidos)</p>
              
              <label className="file-input-label">
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleFileSelect}
                  className="file-input"
                />
                <span className="file-input-text">
                  {file ? `✓ ${file.name}` : 'Haz clic o arrastra tu archivo CSV'}
                </span>
              </label>

              <button
                className="btn btn-primary btn-large"
                onClick={handleUploadAndProcess}
                disabled={!file || isLoading}
              >
                {isLoading ? '⏳ Procesando...' : '▶ Procesar Dataset'}
              </button>

              <div className="help-text">
                <strong>Proceso automático:</strong>
                <ol>
                  <li>Filtra productos vendidos</li>
                  <li>Limpia y valida datos</li>
                  <li>Entrena 3 modelos ML</li>
                  <li>Selecciona el mejor</li>
                </ol>
              </div>
            </div>
          </div>
        )}

        {currentStep === 'results' && <ResultadosView />}
        {currentStep === 'predict' && <PredictView />}
      </div>

      <footer className="app-footer">
        <p>© 2026 Mueblería López | Sistema Predictivo Inteligente</p>
      </footer>
    </div>
  );
};

export default AppPipeline;
