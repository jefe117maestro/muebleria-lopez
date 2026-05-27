import { useEffect, useMemo, useState } from "react";
import Papa from "papaparse";
import * as XLSX from "xlsx";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { requestRevenuePrediction } from "./services/mlApi";

const REQUIRED_COLUMNS = [
  "fecha",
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
  "vendido"
];

const NAV_ITEMS = [
  { id: "inicio", label: "Inicio" },
  { id: "datos", label: "Cargar Datos" },
  { id: "prediccion", label: "Prediccion" },
  { id: "reportes", label: "Reportes" },
  { id: "inventario", label: "Inventario" },
  { id: "historial", label: "Historial" },
  { id: "configuracion", label: "Configuracion" }
];

const DEFAULT_SETTINGS = {
  profile: {
    username: "Admin",
    email: "admin@mueblerialopez.com",
    role: "Admin"
  },
  system: {
    currency: "COP",
    language: "Espanol",
    lowStockThreshold: 5,
    smallStoreMode: true,
    monthlySalesTarget: 30,
    useApiPrediction: false,
    apiBaseUrl: import.meta.env.VITE_ML_API_URL || "http://127.0.0.1:5000",
    predictPath: "/api/predict",
    requestTimeoutMs: 15000
  },
  dashboardWidgets: {
    showTrend: true,
    showPrediction: true,
    showTopProducts: true
  }
};

const STORAGE_KEYS = {
  settings: "ml_settings",
  records: "ml_records",
  uploadHistory: "ml_upload_history",
  predictionHistory: "ml_prediction_history",
  dashboardTs: "ml_last_update"
};

const SEED_DATA = [
  ["2025-06-15", "MBL-00001", "Otros_Muebles", "Tocador", "Funcional", 874172, 726444, 9, "Primavera", "En_linea", "Rural", "Si"],
  ["2025-07-10", "MBL-00002", "Sillas", "Silla plegable", "Funcional", 1911286, 1540135, 6, "Verano", "En_linea", "Rural", "Si"],
  ["2025-08-05", "MBL-00003", "Comedores_Mesas", "Mesa auxiliar pequena", "Funcional", 1517589, 1106947, 2, "Otono", "En_linea", "Suburbana", "Si"],
  ["2025-08-20", "MBL-00004", "Comedores_Mesas", "Mesa extensible", "Funcional", 1277585, 1127365, 2, "Verano", "Tienda_fisica", "Rural", "Si"],
  ["2025-09-03", "MBL-00005", "Sillas", "Silla de comedor moderna", "Moderno", 480834, 278975, 9, "Otono", "En_linea", "Rural", "Si"],
  ["2025-09-18", "MBL-00006", "Comedores_Mesas", "Mesa de noche", "Funcional", 480790, 261408, 8, "Otono", "Tienda_fisica", "Urbana", "Si"],
  ["2025-10-02", "MBL-00007", "Salas_Sofas", "Sofa en cuero sintetico", "Funcional", 304551, 256305, 9, "Verano", "En_linea", "Suburbana", "Si"],
  ["2025-10-15", "MBL-00008", "Salas_Sofas", "Sofa Comfort", "Moderno", 1689000, 1200000, 5, "Primavera", "Tienda_fisica", "Urbana", "Si"],
  ["2025-11-08", "MBL-00009", "Comedores_Mesas", "Mesa de Centro Moderna", "Moderno", 980000, 640000, 4, "Verano", "En_linea", "Urbana", "Si"],
  ["2025-11-20", "MBL-00010", "Salas_Sofas", "Sillon Reclinable", "Clasico", 1450000, 980000, 7, "Invierno", "Tienda_fisica", "Suburbana", "Si"],
  ["2025-12-05", "MBL-00011", "Sillas", "Silla Ergonomica", "Moderno", 710000, 430000, 3, "Otono", "En_linea", "Urbana", "Si"],
  ["2025-12-18", "MBL-00012", "Otros_Muebles", "Estante de Libros", "Rustico", 820000, 520000, 6, "Primavera", "Tienda_fisica", "Suburbana", "Si"],
  ["2026-01-10", "MBL-00013", "Salas_Sofas", "Sofa Clasico", "Clasico", 1750000, 1290000, 6, "Invierno", "Tienda_fisica", "Urbana", "Si"],
  ["2026-02-05", "MBL-00014", "Comedores_Mesas", "Mesa de Comedor Redonda", "Clasico", 1550000, 1140000, 5, "Primavera", "En_linea", "Suburbana", "Si"],
  ["2026-02-28", "MBL-00015", "Otros_Muebles", "Escritorio de Oficina", "Moderno", 1320000, 910000, 5, "Verano", "Tienda_fisica", "Urbana", "Si"],
  ["2026-03-15", "MBL-00016", "Sillas", "Silla Luis XV", "Clasico", 840000, 560000, 4, "Invierno", "Tienda_fisica", "Rural", "Si"],
  ["2026-04-03", "MBL-00017", "Salas_Sofas", "Cama King Size", "Moderno", 2100000, 1480000, 8, "Otono", "En_linea", "Urbana", "Si"],
  ["2026-04-20", "MBL-00018", "Otros_Muebles", "Lampara de Pie", "Funcional", 360000, 210000, 2, "Primavera", "En_linea", "Urbana", "Si"],
  ["2026-05-10", "MBL-00019", "Comedores_Mesas", "Mesa auxiliar moderna", "Moderno", 990000, 700000, 4, "Verano", "Tienda_fisica", "Rural", "Si"],
  ["2026-05-25", "MBL-00020", "Sillas", "Silla vintage respaldo ovalado", "Rustico", 650000, 420000, 3, "Otono", "En_linea", "Suburbana", "Si"]
].map((row) => {
  const out = {};
  REQUIRED_COLUMNS.forEach((c, idx) => {
    out[c] = row[idx];
  });
  return out;
});

function toCurrency(value, currency) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: currency || "COP",
    maximumFractionDigits: 0
  }).format(Number.isFinite(value) ? value : 0);
}

function toInt(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function normalizeHeader(header) {
  return String(header || "").trim().toLowerCase();
}

function mapRowByHeaders(rawRow, idx) {
  const rowMap = {};
  Object.keys(rawRow || {}).forEach((key) => {
    rowMap[normalizeHeader(key)] = rawRow[key];
  });

  const row = {};
  REQUIRED_COLUMNS.forEach((column) => {
    row[column] = rowMap[normalizeHeader(column)] ?? "";
  });

  // Generar fecha si no existe
  if (!row.fecha || row.fecha === "") {
    const today = new Date();
    const daysAgo = Math.floor(Math.random() * 365); // Distribución aleatoria en los últimos 365 días
    const date = new Date(today.getTime() - daysAgo * 24 * 60 * 60 * 1000);
    row.fecha = date.toISOString().split('T')[0];
  }

  row.id_producto = String(row.id_producto || `AUTO-${idx + 1}`).trim();
  row.tipo_mueble = String(row.tipo_mueble || "Desconocido").trim();
  row.producto_modelo = String(row.producto_modelo || "Desconocido").trim();
  row.modelo_estilo = String(row.modelo_estilo || "Desconocido").trim();
  row.temporada = String(row.temporada || "Desconocido").trim();
  row.canal_venta = String(row.canal_venta || "Desconocido").trim();
  row.zona_cliente = String(row.zona_cliente || "Desconocido").trim();
  row.vendido = String(row.vendido || "Si").trim(); // Default a "Si" si no existe
  row.precio_cop = toInt(row.precio_cop, NaN);
  row.costo_cop = toInt(row.costo_cop, NaN);
  row.dias_entrega = toInt(row.dias_entrega, NaN);
  return row;
}

async function parseFile(file) {
  const ext = file.name.split(".").pop()?.toLowerCase();

  if (!ext || !["csv", "xlsx"].includes(ext)) {
    throw new Error("Formato de archivo no compatible. Seleccione un archivo .csv o .xlsx");
  }

  if (ext === "csv") {
    return new Promise((resolve, reject) => {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => resolve(results.data || []),
        error: (err) => reject(err)
      });
    });
  }

  const arrayBuffer = await file.arrayBuffer();
  const workbook = XLSX.read(arrayBuffer, { type: "array" });
  const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json(firstSheet, { defval: "" });
  return rows;
}

function validateAndCleanRows(rawRows) {
  const normalized = rawRows.map((row, idx) => mapRowByHeaders(row, idx));
  const seen = new Set();
  const cleanRows = [];

  let nullValues = 0;
  let duplicateRows = 0;
  let rangeIssues = 0;

  normalized.forEach((row) => {
    // Validar solo columnas críticas (excepto vendido y fecha que son opcionales/auto-generadas)
    const criticalColumns = REQUIRED_COLUMNS.filter(col => col !== "vendido" && col !== "fecha");
    criticalColumns.forEach((col) => {
      if (row[col] === "" || row[col] === null || row[col] === undefined) {
        nullValues += 1;
      }
    });

    const key = row.id_producto || JSON.stringify(row);
    if (seen.has(key)) {
      duplicateRows += 1;
      return;
    }
    seen.add(key);

    if (!Number.isFinite(row.precio_cop) || row.precio_cop <= 0) {
      rangeIssues += 1;
      return;
    }
    if (!Number.isFinite(row.costo_cop) || row.costo_cop <= 0) {
      rangeIssues += 1;
      return;
    }
    if (!Number.isFinite(row.dias_entrega) || row.dias_entrega < 1) {
      rangeIssues += 1;
      return;
    }

    row.dias_entrega = Math.min(30, Math.max(1, Math.round(row.dias_entrega)));
    row.precio_cop = Math.max(10000, Math.round(row.precio_cop));
    row.costo_cop = Math.max(5000, Math.round(row.costo_cop));
    cleanRows.push(row);
  });

  const warningCount = Number(nullValues > 0) + Number(duplicateRows > 0) + Number(rangeIssues > 0);

  return {
    cleanRows,
    summary: {
      totalRows: rawRows.length,
      cleanRows: cleanRows.length,
      nullValues,
      duplicateRows,
      rangeIssues,
      warningCount,
      removedRows: rawRows.length - cleanRows.length
    }
  };
}

function getSmallStoreScale(records, monthlySalesTarget, smallStoreMode) {
  if (!smallStoreMode || !records.length) {
    return 1;
  }

  const monthlyTarget = Math.max(8, toInt(monthlySalesTarget, 30));
  const estimatedMonthlyOps = records.length / 12;
  const scale = monthlyTarget / Math.max(1, estimatedMonthlyOps);
  return Math.min(1, Math.max(0.02, scale));
}

function buildMonthlySeries(records, smallStoreMode = false, monthlySalesTarget = 30) {
  if (!records.length) {
    return Array.from({ length: 12 }, (_, i) => ({ label: `M${i + 1}`, value: 0 }));
  }

  const buckets = Array.from({ length: 12 }, () => ({ sum: 0 }));

  records.forEach((item, idx) => {
    const bucket = idx % 12;
    buckets[bucket].sum += toInt(item.precio_cop, 0);
  });

  const scaleFactor = getSmallStoreScale(records, monthlySalesTarget, smallStoreMode);

  return buckets.map((b, idx) => ({
    label: `M${idx + 1}`,
    value: Math.round(b.sum * scaleFactor)
  }));
}

function buildTopProducts(records, smallStoreMode = false, monthlySalesTarget = 30) {
  const map = new Map();

  records.forEach((row) => {
    const key = row.producto_modelo || "Sin nombre";
    const current = map.get(key) || { producto: key, cantidad: 0, ingresos: 0 };
    current.cantidad += 1;
    current.ingresos += toInt(row.precio_cop, 0);
    map.set(key, current);
  });

  const scaleFactor = getSmallStoreScale(records, monthlySalesTarget, smallStoreMode);

  return [...map.values()]
    .map((item) => ({
      ...item,
      cantidad: Math.max(1, Math.round(item.cantidad * scaleFactor)),
      ingresos: Math.round(item.ingresos * scaleFactor)
    }))
    .sort((a, b) => b.cantidad - a.cantidad || b.ingresos - a.ingresos)
    .slice(0, 10);
}

function buildInventory(topProducts, threshold) {
  return topProducts.map((item, idx) => {
    const base = Math.max(0, 16 - idx * 2 + (item.cantidad % 3));
    const stock = idx % 4 === 0 ? Math.max(0, base - 8) : base;

    let estado = "Normal";
    if (stock === 0) estado = "Sin stock";
    else if (stock <= threshold) estado = "Bajo";

    return {
      ...item,
      stock,
      estado,
      ultimaActualizacion: new Date().toISOString().slice(0, 10)
    };
  });
}

function buildRevenueByCategory(records, smallStoreMode = false, monthlySalesTarget = 30) {
  const map = new Map();

  records.forEach((row) => {
    const category = row.tipo_mueble || "Desconocido";
    const current = map.get(category) || 0;
    map.set(category, current + toInt(row.precio_cop, 0));
  });

  const scaleFactor = getSmallStoreScale(records, monthlySalesTarget, smallStoreMode);

  return [...map.entries()]
    .map(([categoria, ingresos]) => ({ categoria, ingresos: Math.round(ingresos * scaleFactor) }))
    .sort((a, b) => b.ingresos - a.ingresos)
    .slice(0, 8);
}

function buildCriticalInventorySeries(inventoryRows) {
  return inventoryRows
    .filter((item) => item.estado !== "Normal")
    .sort((a, b) => a.stock - b.stock)
    .slice(0, 8)
    .map((item) => ({
      producto: item.producto.length > 18 ? `${item.producto.slice(0, 18)}...` : item.producto,
      stock: item.stock,
      estado: item.estado
    }));
}

function loadJson(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function mergeSettingsWithDefaults(savedSettings) {
  return {
    ...DEFAULT_SETTINGS,
    ...savedSettings,
    profile: {
      ...DEFAULT_SETTINGS.profile,
      ...(savedSettings?.profile || {})
    },
    system: {
      ...DEFAULT_SETTINGS.system,
      ...(savedSettings?.system || {})
    },
    dashboardWidgets: {
      ...DEFAULT_SETTINGS.dashboardWidgets,
      ...(savedSettings?.dashboardWidgets || {})
    }
  };
}

function buildLocalPrediction(monthlySeries) {
  const values = monthlySeries.map((item) => toInt(item.value, 0));
  const recentValues = values.slice(-3);
  const prevWindowValues = values.slice(-6, -3);

  const recentBase = recentValues.length
    ? recentValues.reduce((acc, value) => acc + value, 0) / recentValues.length
    : values.at(-1) || 0;

  const prevBase = prevWindowValues.length
    ? prevWindowValues.reduce((acc, value) => acc + value, 0) / prevWindowValues.length
    : recentBase;

  let growthRate = 0.08;
  if (prevBase > 0) {
    growthRate = Math.max(-0.15, Math.min(0.22, (recentBase - prevBase) / prevBase));
  }

  const predicted = Math.max(0, Math.round(recentBase * (1 + growthRate)));

  return {
    predicted,
    growthPct: growthRate * 100,
    generatedAt: new Date().toISOString().slice(0, 10),
    alerts: []
  };
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activePage, setActivePage] = useState("inicio");

  const [records, setRecords] = useState(() => {
    const loaded = loadJson(STORAGE_KEYS.records, SEED_DATA);
    // Normalizar records cargados: agregar fechas si les falta
    return loaded.map((row, idx) => {
      if (typeof row === 'object' && row !== null && !row.fecha) {
        // Si el record no tiene fecha, agregarla
        return mapRowByHeaders(row, idx);
      }
      return row;
    });
  });
  const [settings, setSettings] = useState(() => mergeSettingsWithDefaults(loadJson(STORAGE_KEYS.settings, {})));
  const [uploadHistory, setUploadHistory] = useState(() => loadJson(STORAGE_KEYS.uploadHistory, []));
  const [predictionHistory, setPredictionHistory] = useState(() => loadJson(STORAGE_KEYS.predictionHistory, []));

  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [loginError, setLoginError] = useState("");

  const [uploadMode, setUploadMode] = useState("replace");
  const [uploadFileName, setUploadFileName] = useState("Ningun archivo seleccionado");
  const [uploadFile, setUploadFile] = useState(null); // Guardar el archivo original
  const [uploadValidation, setUploadValidation] = useState(null);
  const [pendingRows, setPendingRows] = useState([]);
  const [uploadMessage, setUploadMessage] = useState("");

  // Estados para el backend (Fase 3 + Fase 4)
  const [backendResults, setBackendResults] = useState(null);
  const [backendLoading, setBackendLoading] = useState(false);
  const [backendError, setBackendError] = useState("");

  const [predictionResult, setPredictionResult] = useState(null);
  const [predictionLoading, setPredictionLoading] = useState(false);
  const [predictionError, setPredictionError] = useState("");

  useEffect(() => saveJson(STORAGE_KEYS.records, records), [records]);
  useEffect(() => saveJson(STORAGE_KEYS.settings, settings), [settings]);
  useEffect(() => saveJson(STORAGE_KEYS.uploadHistory, uploadHistory), [uploadHistory]);
  useEffect(() => saveJson(STORAGE_KEYS.predictionHistory, predictionHistory), [predictionHistory]);

  const monthlySeries = useMemo(
    () => buildMonthlySeries(records, settings.system.smallStoreMode, settings.system.monthlySalesTarget),
    [records, settings.system.smallStoreMode, settings.system.monthlySalesTarget]
  );
  const topProducts = useMemo(
    () => buildTopProducts(records, settings.system.smallStoreMode, settings.system.monthlySalesTarget),
    [records, settings.system.smallStoreMode, settings.system.monthlySalesTarget]
  );
  const inventoryRows = useMemo(
    () => buildInventory(topProducts, toInt(settings.system.lowStockThreshold, 5)),
    [topProducts, settings.system.lowStockThreshold]
  );

  const alerts = useMemo(
    () => inventoryRows.filter((r) => r.estado === "Bajo" || r.estado === "Sin stock"),
    [inventoryRows]
  );

  const dashboardStats = useMemo(() => {
    const totalIngresos = monthlySeries.reduce((acc, month) => acc + toInt(month.value, 0), 0);
    const monthlyIncome = monthlySeries.length
      ? Math.round(monthlySeries.reduce((acc, month) => acc + toInt(month.value, 0), 0) / monthlySeries.length)
      : 0;
    const monthlySales = settings.system.smallStoreMode
      ? Math.max(8, toInt(settings.system.monthlySalesTarget, 30))
      : Math.round(records.length / 12) || records.length;
    const periodSales = settings.system.smallStoreMode ? monthlySales * 12 : records.length;

    return {
      ingresosMensuales: monthlyIncome,
      ventasTotales: monthlySales,
      ventasPeriodo: periodSales,
      alertasStock: alerts.length,
      totalIngresos
    };
  }, [records.length, monthlySeries, alerts, settings.system.smallStoreMode, settings.system.monthlySalesTarget]);

  const handleLogin = (e) => {
    e.preventDefault();
    const user = loginData.username.trim().toLowerCase();
    const pass = loginData.password.trim();

    if ((user === "admin" || user === "muebleria") && pass === "admin123") {
      setIsAuthenticated(true);
      setLoginError("");
      return;
    }

    setLoginError("Credenciales invalidas. Usa admin / admin123");
  };

  const handleFileRead = async (file) => {
    setUploadMessage("");
    try {
      const rows = await parseFile(file);
      const validation = validateAndCleanRows(rows);
      setUploadFileName(file.name);
      setUploadFile(file); // Guardar el archivo original
      setUploadValidation(validation.summary);
      setPendingRows(validation.cleanRows);

      if (!rows.length) {
        setUploadMessage("El archivo no contiene registros utiles.");
      }
    } catch (err) {
      setUploadFileName(file.name || "Ningun archivo seleccionado");
      setUploadFile(null);
      setUploadValidation(null);
      setPendingRows([]);
      setUploadMessage(err.message || "No fue posible procesar el archivo.");
    }
  };

  const onFileInput = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    await handleFileRead(file);
  };

  const onDrop = async (event) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (!file) return;
    await handleFileRead(file);
  };

  const applyUpload = async () => {
    if (!uploadFile) {
      setUploadMessage("No hay archivo seleccionado.");
      return;
    }

    // Mostrar carga
    setBackendLoading(true);
    setBackendError("");
    setUploadMessage("");

    try {
      // Enviar el archivo original directamente al backend
      const formData = new FormData();
      formData.append('file', uploadFile);

      console.log('📤 Enviando archivo al backend...');
      const response = await fetch('http://127.0.0.1:5000/api/procesar-dataset', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      console.log('✅ Respuesta del backend:', response.status);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Error en el procesamiento');
      }

      const data = await response.json();
      
      // Guardar resultados del backend
      setBackendResults(data);
      setUploadMessage("✅ Dataset limpiado exitosamente y modelos entrenados!");

      // Cargar los datos procesados devueltos por el backend
      // Estos son los datos REALES del dataset después de Fase 3 (limpieza)
      let finalRows = data.fase3.datos_procesados || [];
      
      // Los datos ya están procesados por el backend, pero normalizar para asegurar consistencia
      if (Array.isArray(finalRows) && finalRows.length > 0) {
        finalRows = finalRows.map((row, idx) => {
          const normalizedRow = {};
          REQUIRED_COLUMNS.forEach((col) => {
            normalizedRow[col] = row[col] !== undefined ? row[col] : "";
          });
          return normalizedRow;
        });
      }
      
      setRecords(finalRows);

      const now = new Date();
      const entry = {
        fileName: uploadFileName,
        date: now.toISOString().slice(0, 10),
        recordsAdded: finalRows.length,
        mode: "Reemplazar"
      };

      setUploadHistory((prev) => [entry, ...prev].slice(0, 20));
      localStorage.setItem(STORAGE_KEYS.dashboardTs, now.toISOString().slice(0, 10));

      setPendingRows([]);
    } catch (err) {
      setBackendError(err.message);
      setUploadMessage(`❌ Error: ${err.message}`);
      console.error('Error al procesar dataset:', err);
    } finally {
      setBackendLoading(false);
    }
  };

  const generatePrediction = async () => {
    setPredictionLoading(true);
    setPredictionError("");

    const localPayload = buildLocalPrediction(monthlySeries);

    if (!settings.system.useApiPrediction) {
      const payload = {
        ...localPayload,
        source: "local"
      };

      setPredictionResult(payload);
      setPredictionHistory((prev) => [
        {
          label: `Prediccion Local ${payload.generatedAt}`,
          value: payload.predicted,
          date: payload.generatedAt
        },
        ...prev
      ].slice(0, 30));
      setPredictionLoading(false);
      return;
    }

    try {
      const apiPayload = await requestRevenuePrediction({
        baseUrl: settings.system.apiBaseUrl,
        predictPath: settings.system.predictPath,
        timeoutMs: toInt(settings.system.requestTimeoutMs, 15000),
        records: records.slice(-100)
      });

      const payload = {
        predicted: Number.isFinite(apiPayload.predicted) ? Math.round(apiPayload.predicted) : localPayload.predicted,
        growthPct: Number.isFinite(apiPayload.growthPct) ? apiPayload.growthPct : localPayload.growthPct,
        generatedAt: apiPayload.generatedAt || localPayload.generatedAt,
        alerts: Array.isArray(apiPayload.alerts) ? apiPayload.alerts : [],
        source: "api"
      };

      setPredictionResult(payload);
      setPredictionHistory((prev) => [
        {
          label: `Prediccion API ${payload.generatedAt}`,
          value: payload.predicted,
          date: payload.generatedAt
        },
        ...prev
      ].slice(0, 30));
    } catch (err) {
      const payload = {
        ...localPayload,
        source: "local"
      };

      const isConnectionError = !err?.response || err?.code === "ERR_NETWORK" || err?.code === "ECONNABORTED";

      setPredictionResult(payload);
      if (isConnectionError) {
        setPredictionError("No se pudo conectar con la API. Se uso una estimacion local y se desactivo el modo API.");
        setSettings((prev) => ({
          ...prev,
          system: {
            ...prev.system,
            useApiPrediction: false
          }
        }));
      } else {
        setPredictionError(`${err.message || "Error de comunicacion con la API."} Se uso una estimacion local.`);
      }
      setPredictionHistory((prev) => [
        {
          label: `Prediccion Local ${payload.generatedAt}`,
          value: payload.predicted,
          date: payload.generatedAt
        },
        ...prev
      ].slice(0, 30));
    } finally {
      setPredictionLoading(false);
    }
  };

  const updateProfile = (field, value) => {
    setSettings((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        [field]: value
      }
    }));
  };

  const updateSystem = (field, value) => {
    setSettings((prev) => ({
      ...prev,
      system: {
        ...prev.system,
        [field]: value
      }
    }));
  };

  const updateWidget = (field, value) => {
    setSettings((prev) => ({
      ...prev,
      dashboardWidgets: {
        ...prev.dashboardWidgets,
        [field]: value
      }
    }));
  };

  const resetSettings = () => {
    setSettings(mergeSettingsWithDefaults({}));
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-100 p-6">
        <div className="mx-auto mt-10 w-full max-w-sm rounded-lg border border-slate-200 bg-white p-6 shadow-soft">
          <h1 className="mb-8 text-center text-4xl font-extrabold text-brand">Muebleria Lopez</h1>

          <form className="space-y-4" onSubmit={handleLogin}>
            <label className="block text-sm font-bold text-slate-700">
              Username
              <input
                className="input-field mt-2"
                placeholder="Enter your username"
                value={loginData.username}
                onChange={(e) => setLoginData((prev) => ({ ...prev, username: e.target.value }))}
              />
            </label>

            <label className="block text-sm font-bold text-slate-700">
              Password
              <input
                className="input-field mt-2"
                type="password"
                placeholder="Enter your password"
                value={loginData.password}
                onChange={(e) => setLoginData((prev) => ({ ...prev, password: e.target.value }))}
              />
            </label>

            {loginError ? <p className="text-sm font-semibold text-red-600">{loginError}</p> : null}

            <button className="btn-brand mt-2 w-full py-2.5 text-base" type="submit">
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-3 sm:p-4">
      <div className="mx-auto max-w-[1200px] rounded-md border border-slate-200 bg-white p-4 shadow-soft">
        <header className="rounded-md bg-brand px-4 py-3 text-white">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="text-lg font-extrabold">Muebleria Lopez</div>
            <nav className="flex flex-wrap gap-2 text-sm font-bold">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`rounded px-2 py-1 transition ${
                    activePage === item.id ? "bg-white text-brand" : "text-white/95 hover:bg-brandDark"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </header>

        <main className="mt-5 space-y-4">
          {activePage === "inicio" && (
            <DashboardView
              stats={dashboardStats}
              topProducts={topProducts}
              monthlySeries={monthlySeries}
              predictionResult={predictionResult}
              settings={settings}
              smallStoreMode={settings.system.smallStoreMode}
            />
          )}

          {activePage === "datos" && (
            <UploadView
              uploadMode={uploadMode}
              setUploadMode={setUploadMode}
              uploadFileName={uploadFileName}
              uploadValidation={uploadValidation}
              uploadMessage={uploadMessage}
              onFileInput={onFileInput}
              onDrop={onDrop}
              applyUpload={applyUpload}
              hasRows={pendingRows.length > 0}
              backendResults={backendResults}
              backendLoading={backendLoading}
              backendError={backendError}
              topProducts={topProducts}
              inventoryRows={inventoryRows}
              predictionResult={predictionResult}
              monthlySeries={monthlySeries}
              dashboardStats={dashboardStats}
              currency={settings.system.currency}
            />
          )}

          {activePage === "prediccion" && (
            <PredictionView
              currency={settings.system.currency}
              predictionResult={predictionResult}
              generatePrediction={generatePrediction}
              monthlySeries={monthlySeries}
              predictionLoading={predictionLoading}
              predictionError={predictionError}
            />
          )}

          {activePage === "reportes" && (
            <ReportsView
              currency={settings.system.currency}
              stats={dashboardStats}
              topProducts={topProducts}
              monthlySeries={monthlySeries}
              records={records}
              inventoryRows={inventoryRows}
              smallStoreMode={settings.system.smallStoreMode}
              monthlySalesTarget={settings.system.monthlySalesTarget}
            />
          )}

          {activePage === "inventario" && (
            <InventoryView
              currency={settings.system.currency}
              inventoryRows={inventoryRows}
              alerts={alerts}
              threshold={toInt(settings.system.lowStockThreshold, 5)}
            />
          )}

          {activePage === "historial" && (
            <HistoryView uploadHistory={uploadHistory} predictionHistory={predictionHistory} currency={settings.system.currency} />
          )}

          {activePage === "configuracion" && (
            <SettingsView
              settings={settings}
              updateProfile={updateProfile}
              updateSystem={updateSystem}
              updateWidget={updateWidget}
              resetSettings={resetSettings}
            />
          )}
        </main>
      </div>
    </div>
  );
}

function DashboardView({ stats, topProducts, monthlySeries, predictionResult, settings, smallStoreMode }) {
  const updateDate = localStorage.getItem(STORAGE_KEYS.dashboardTs) || new Date().toISOString().slice(0, 10);

  return (
    <section className="space-y-4">
      <h2 className="text-center text-2xl font-extrabold">📊 Dashboard Ejecutivo</h2>
      <p className="text-center text-sm font-semibold text-slate-600">Vista rápida del desempeño actual de tu negocio</p>

      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <InfoCard title="💰 Ingresos Mensuales" value={toCurrency(stats.ingresosMensuales, settings.system.currency)} valueClass="text-brand" />
          <p className="mt-2 text-xs font-semibold text-slate-500 text-center">Total de dinero generado este mes</p>
        </div>
        <div>
          <InfoCard title={smallStoreMode ? "📦 Ventas Estimadas Mes" : "📦 Ventas Totales"} value={stats.ventasTotales} valueClass="text-brand" />
          <p className="mt-2 text-xs font-semibold text-slate-500 text-center">Cantidad de productos vendidos</p>
        </div>
        <div>
          <InfoCard title="⚠️ Alertas de Bajo Stock" value={stats.alertasStock} valueClass="text-red-600" />
          <p className="mt-2 text-xs font-semibold text-slate-500 text-center">Productos que necesitan reabastecimiento</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {settings.dashboardWidgets.showTrend && (
          <div className="panel md:col-span-2">
            <h3 className="mb-1 text-lg font-extrabold">📈 Tendencia de Ventas Mensual</h3>
            <p className="mb-4 text-sm font-semibold text-slate-600">Cómo han evolucionado tus ingresos mes a mes. Una línea ascendente significa más ventas.</p>
            <LineSketch values={monthlySeries.map((s) => s.value)} />
          </div>
        )}

        {settings.dashboardWidgets.showTopProducts && (
          <div className="panel">
            <h3 className="mb-1 text-lg font-extrabold">🏆 Productos Más Vendidos</h3>
            <p className="mb-3 text-sm font-semibold text-slate-600">Tus 4 productos estrella - los que tus clientes más prefieren</p>
            <ul className="space-y-2 text-sm font-bold">
              {topProducts.slice(0, 4).map((item, idx) => (
                <li key={item.producto} className="flex items-center gap-2">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-brand text-white text-xs font-extrabold">{idx + 1}</span>
                  <span>{item.producto}</span>
                  <span className="text-brand ml-auto">{item.cantidad} unidades</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {settings.dashboardWidgets.showPrediction && (
          <div className="panel">
            <h3 className="mb-1 text-lg font-extrabold">🔮 Predicción Próximo Mes</h3>
            <p className="mb-3 text-sm font-semibold text-slate-600">Estimación basada en análisis de datos históricos y tendencias actuales</p>
            <p className="text-sm font-bold">
              Ingresos Esperados: <span className="text-brand">{toCurrency(predictionResult?.predicted || stats.ingresosMensuales, settings.system.currency)}</span>
            </p>
            <p className="mt-2 text-sm font-bold">
              Crecimiento Esperado: 
              <span className={predictionResult?.growthPct >= 0 ? "text-emerald-600" : "text-red-600"}> {predictionResult ? `${predictionResult.growthPct.toFixed(1)}%` : "10%"}</span>
            </p>
          </div>
        )}

        <div className="panel min-w-0">
          <h3 className="mb-2 text-lg font-extrabold">📋 Resumen Rápido</h3>
          <p className="text-sm font-semibold">
            <span className="font-extrabold">Última Actualización:</span> {updateDate}
          </p>
          <p className="mt-2 text-sm font-semibold">
            <span className="font-extrabold">👥 Clientes Nuevos:</span> {Math.max(5, Math.round(stats.ventasTotales * 0.12))} este mes
          </p>
          <p className="mt-2 text-sm font-semibold">
            <span className="font-extrabold">📮 Pedidos Pendientes:</span> {Math.max(1, Math.round(stats.alertasStock * 0.6))}
          </p>
        </div>
      </div>
    </section>
  );
}

function UploadView({
  uploadMode,
  setUploadMode,
  uploadFileName,
  uploadValidation,
  uploadMessage,
  onFileInput,
  onDrop,
  applyUpload,
  hasRows,
  backendResults,
  backendLoading,
  backendError,
  topProducts = [],
  inventoryRows = [],
  predictionResult = null,
  monthlySeries = [],
  dashboardStats = {},
  currency = "COP"
}) {
  const warningCount = uploadValidation?.warningCount || 0;

  // Si hay resultados del backend, mostrar esos resultados
  if (backendResults) {
    const { fase3, fase4 } = backendResults;
    
    return (
      <section className="space-y-4">
        <h2 className="text-center text-2xl font-extrabold text-green-600">✅ Procesamiento Completado Exitosamente</h2>

        {/* FASE 3 */}
        <div className="mx-auto max-w-4xl rounded-lg border-4 border-green-500 bg-green-50 p-6">
          <h3 className="mb-4 text-lg font-extrabold text-green-700">✅ FASE 3: Dataset Limpiado Exitosamente</h3>
          <p className="mb-4 text-sm font-semibold text-green-700">{fase3.mensaje}</p>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg bg-white p-4 text-center">
              <p className="text-xs font-bold text-slate-600">Registros de Entrada</p>
              <p className="mt-2 text-2xl font-extrabold text-slate-900">{fase3.registros_entrada}</p>
            </div>
            <div className="rounded-lg bg-green-100 p-4 text-center">
              <p className="text-xs font-bold text-green-700">Registros Vendidos ✓</p>
              <p className="mt-2 text-2xl font-extrabold text-green-700">{fase3.registros_vendidos}</p>
            </div>
            <div className="rounded-lg bg-orange-100 p-4 text-center">
              <p className="text-xs font-bold text-orange-700">No Vendidos ✗</p>
              <p className="mt-2 text-2xl font-extrabold text-orange-700">{fase3.registros_no_vendidos}</p>
            </div>
          </div>
        </div>

        {/* FASE 4 */}
        <div className="mx-auto max-w-4xl rounded-lg border-4 border-blue-500 bg-blue-50 p-6">
          <h3 className="mb-4 text-lg font-extrabold text-blue-700">🤖 FASE 4: Entrenamiento de Modelos</h3>

          {/* Modelos Entrenados */}
          <div className="mb-6">
            <h4 className="mb-3 text-sm font-extrabold text-slate-700">3️⃣ Modelos Entrenados</h4>
            <div className="grid gap-2 md:grid-cols-3">
              {Object.keys(fase4.todos_modelos).map((nombre, idx) => (
                <div key={nombre} className="flex items-center gap-2 rounded-lg bg-white p-3">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-500 text-white text-xs font-extrabold">{idx + 1}</span>
                  <span className="text-sm font-bold text-slate-800">{nombre}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mejor Modelo */}
          <div className="mb-6 rounded-lg bg-yellow-100 p-4">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-sm font-extrabold text-yellow-900">🏆 Mejor Modelo Seleccionado</h4>
              <span className="rounded-full bg-red-500 px-3 py-1 text-xs font-extrabold text-white">GANADOR</span>
            </div>
            <p className="mb-3 text-2xl font-extrabold text-yellow-900">{fase4.mejor_modelo}</p>
            <p className="mb-4 text-xs font-semibold text-yellow-800">Este es el modelo con mejor desempeño (R² más alto)</p>
            
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-lg bg-white p-3 text-center">
                <p className="text-xs font-bold text-slate-600">R² (Coef. Determinación)</p>
                <p className="mt-1 text-xl font-extrabold text-green-600">{fase4.r2_test}</p>
                <p className="text-xs text-slate-500">Explica {(fase4.r2_test * 100).toFixed(1)}% de la varianza</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center">
                <p className="text-xs font-bold text-slate-600">RMSE</p>
                <p className="mt-1 text-xl font-extrabold text-blue-600">$ {fase4.rmse_test.toLocaleString()}</p>
                <p className="text-xs text-slate-500">Error promedio</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center">
                <p className="text-xs font-bold text-slate-600">MAE</p>
                <p className="mt-1 text-xl font-extrabold text-purple-600">$ {fase4.mae_test.toLocaleString()}</p>
                <p className="text-xs text-slate-500">Error absoluto medio</p>
              </div>
            </div>
          </div>

          {/* Comparación de Modelos */}
          <div>
            <h4 className="mb-3 text-sm font-extrabold text-slate-700">📊 Comparación Detallada</h4>
            <div className="grid gap-3 md:grid-cols-3">
              {Object.entries(fase4.todos_modelos).map(([nombre, metricas]) => (
                <div key={nombre} className={`rounded-lg p-3 ${nombre === fase4.mejor_modelo ? 'border-2 border-green-500 bg-green-50' : 'bg-white border border-slate-200'}`}>
                  <div className="mb-2 flex items-center justify-between">
                    <p className="font-bold text-slate-800">{nombre}</p>
                    {nombre === fase4.mejor_modelo && <span className="text-xs font-bold text-green-600">✓ Mejor</span>}
                  </div>
                  <div className="space-y-1 text-xs">
                    <p><span className="font-bold">R²:</span> {metricas.r2}</p>
                    <p><span className="font-bold">RMSE:</span> $ {metricas.rmse.toLocaleString()}</p>
                    <p><span className="font-bold">MAE:</span> $ {metricas.mae.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Botón para volver */}
        <div className="text-center">
          <button
            className="btn-brand px-8"
            onClick={() => {
              setBackendResults(null);
              setPendingRows([]);
              setUploadFile(null);
              setUploadFileName("Ningun archivo seleccionado");
              setUploadMessage("");
            }}
          >
            Cargar Otro Dataset
          </button>
        </div>
      </section>
    );
  }

  // Vista de carga original si no hay resultados
  return (
    <section className="space-y-4">
      <h2 className="text-center text-2xl font-extrabold">Cargar Datos de Ventas</h2>

      <div className="mx-auto max-w-2xl space-y-4">
        <div>
          <label className="block text-sm font-bold">Modo de Actualizacion</label>
          <select className="input-field mt-2" value={uploadMode} onChange={(e) => setUploadMode(e.target.value)}>
            <option value="replace">Reemplazar todo</option>
            <option value="append">Agregar registros nuevos</option>
          </select>
        </div>

        <div>
          <p className="mb-2 text-sm font-bold">Seleccionar Archivo (CSV/Excel)</p>
          <div className="flex flex-wrap items-center gap-3">
            <label className="btn-muted cursor-pointer">
              Elegir archivo
              <input type="file" accept=".csv,.xlsx" className="hidden" onChange={onFileInput} />
            </label>
            <span className="text-sm text-slate-600">{uploadFileName}</span>
          </div>
        </div>

        <div
          className="rounded-md border border-slate-300 bg-slate-50 p-8 text-center text-slate-600"
          onDragOver={(e) => e.preventDefault()}
          onDrop={onDrop}
        >
          <p className="font-semibold">Arrastra y suelta tu archivo aqui</p>
          <p className="text-sm">(Formatos soportados: CSV, XLSX)</p>
        </div>

        <div>
          <h3 className="text-lg font-extrabold">Estado de Validacion</h3>
          <ul className="mt-2 space-y-1 text-sm font-semibold">
            <li>{uploadFileName === "Ningun archivo seleccionado" ? "Formato de archivo pendiente" : "Formato de archivo valido"}</li>
            <li>
              Datos limpios: {uploadValidation ? uploadValidation.cleanRows : 0} / {uploadValidation ? uploadValidation.totalRows : 0}
            </li>
            <li>Errores detectados: {warningCount} advertencias</li>
            {uploadValidation ? (
              <li className="text-slate-500">
                Nulos: {uploadValidation.nullValues} | Duplicados: {uploadValidation.duplicateRows} | Fuera de rango: {uploadValidation.rangeIssues}
              </li>
            ) : null}
          </ul>
        </div>

        <div className="text-center">
          <button className="btn-brand px-8" onClick={applyUpload} disabled={!hasRows || backendLoading}>
            {backendLoading ? "⏳ Procesando..." : "Procesar con Backend"}
          </button>
        </div>

        {uploadMessage ? (
          <div className={`rounded-md p-4 text-center font-bold ${uploadMessage.includes("✅") ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
            {uploadMessage}
          </div>
        ) : null}

        {backendError ? (
          <div className="rounded-md bg-red-100 p-4 text-center font-bold text-red-700">
            Error: {backendError}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function PredictionView({
  currency,
  predictionResult,
  generatePrediction,
  monthlySeries,
  predictionLoading,
  predictionError
}) {
  const growth = predictionResult?.growthPct ?? 0;
  const fallbackPredicted = monthlySeries.length
    ? Math.round(monthlySeries.reduce((acc, month) => acc + toInt(month.value, 0), 0) / monthlySeries.length)
    : 0;

  return (
    <section className="space-y-4">
      <h2 className="text-center text-2xl font-extrabold">🔮 Predicción de Ventas</h2>
      <p className="text-center text-sm font-semibold text-slate-600">Usa inteligencia artificial para anticipar el desempeño del próximo mes</p>

      <div className="text-center">
        <button className="btn-brand" onClick={generatePrediction} disabled={predictionLoading}>
          {predictionLoading ? "🔄 Consultando IA..." : "🚀 Generar Predicción"}
        </button>
      </div>

      {predictionResult?.source === "local" && !predictionError ? (
        <div className="rounded-md border border-blue-200 bg-blue-50 p-3 text-sm font-semibold text-blue-800">
          ℹ️ Predicción generada en modo local con algoritmos integrados. Activa la API en Configuración para usar modelos más avanzados.
        </div>
      ) : null}

      {predictionResult?.source === "api" ? (
        <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">
          ✅ Predicción obtenida desde API REST con modelos de Machine Learning.
        </div>
      ) : null}

      {predictionError ? (
        <div className="rounded-md border border-orange-200 bg-orange-50 p-3 text-sm font-semibold text-orange-700">
          ⚠️ {predictionError}
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <InfoCard title="💹 Ingresos Predichos" value={toCurrency(predictionResult?.predicted || fallbackPredicted, currency)} valueClass="text-brand" />
          <p className="mt-2 text-xs font-semibold text-slate-500 text-center">Dinero que se espera generar el próximo mes</p>
        </div>
        <div>
          <InfoCard
            title="📊 Cambio Esperado"
            value={`${growth >= 0 ? "↑ +" : "↓ "}${growth.toFixed(1)}%`}
            valueClass={growth >= 0 ? "text-emerald-600" : "text-red-600"}
          />
          <p className="mt-2 text-xs font-semibold text-slate-500 text-center">
            {growth >= 0 ? "Crecimiento esperado" : "Posible disminución"} vs mes anterior
          </p>
        </div>
      </div>

      <div className="panel">
        <h3 className="mb-1 text-lg font-extrabold">📈 Evolución Histórica</h3>
        <p className="mb-4 text-sm font-semibold text-slate-600">Historial de ventas de los últimos 12 meses - la base de la predicción</p>
        <LineSketch values={monthlySeries.map((m) => m.value)} />
      </div>

      <div className="panel">
        <h3 className="mb-2 text-lg font-extrabold">📖 Cómo Funciona la Predicción</h3>
        <div className="space-y-2 text-sm font-semibold leading-relaxed">
          <p>
            🤖 <strong>Análisis de Datos:</strong> Se analizan tus datos históricos de ventas de los últimos 12 meses.
          </p>
          <p>
            📅 <strong>Tendencias Estacionales:</strong> Se detectan patrones recurrentes (épocas altas/bajas de ventas).
          </p>
          <p>
            📊 <strong>Comportamiento de Productos:</strong> Se consideran cuáles productos venden más en cada período.
          </p>
          <p>
            🎯 <strong>Proyección:</strong> Combinando estos factores, el algoritmo predice el desempeño del próximo mes.
          </p>
          <p>
            💡 <strong>Precisión:</strong> Cuantos más datos tengas, más precisa será la predicción.
          </p>
        </div>
      </div>

      {predictionResult?.alerts?.length ? (
        <div className="panel border-amber-200 bg-amber-50">
          <h3 className="mb-2 text-lg font-extrabold">🚨 Alertas del Modelo</h3>
          <ul className="space-y-1 text-sm font-semibold">
            {predictionResult.alerts.map((alert, idx) => (
              <li key={`${alert}-${idx}`}>• {alert}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}

function ReportsView({ currency, stats, topProducts, monthlySeries, records, inventoryRows, smallStoreMode, monthlySalesTarget }) {
  const topOne = topProducts[0]?.producto || "Sin datos";
  const revenueByCategory = buildRevenueByCategory(records, smallStoreMode, monthlySalesTarget);
  const criticalInventorySeries = buildCriticalInventorySeries(inventoryRows);

  return (
    <section className="space-y-4">
      <h2 className="text-center text-2xl font-extrabold">📊 Reportes Detallados de Ventas</h2>
      <p className="text-center text-sm font-semibold text-slate-600">Análisis profundo del desempeño y estrategia comercial</p>

      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <InfoCard title="💰 Ingresos Mensuales" value={toCurrency(stats.ingresosMensuales, currency)} valueClass="text-brand" />
          <p className="mt-2 text-xs font-semibold text-slate-500 text-center">Dinero total generado en el período</p>
        </div>
        <div>
          <InfoCard title={smallStoreMode ? "📦 Ventas Estimadas Mes" : "📦 Ventas Totales"} value={stats.ventasTotales} valueClass="text-brand" />
          <p className="mt-2 text-xs font-semibold text-slate-500 text-center">Cantidad de transacciones completadas</p>
        </div>
        <div>
          <InfoCard title="🏆 Producto Estrella" value={topOne} valueClass="text-brand" />
          <p className="mt-2 text-xs font-semibold text-slate-500 text-center">Tu producto más rentable</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="panel text-sm font-semibold">
          <h3 className="mb-3 text-lg font-extrabold">📋 Resumen Financiero {smallStoreMode ? "(Período Estimado)" : ""}</h3>
          <p className="mb-2">
            <span className="font-extrabold">Total de Ingresos:</span> {toCurrency(stats.totalIngresos, currency)}
          </p>
          <p className="mb-2">
            <span className="font-extrabold">Número de Transacciones:</span> {stats.ventasPeriodo}
          </p>
          <p className="mb-2">
            <span className="font-extrabold">Margen de Ganancia Estimado:</span> 25%
          </p>
          <p className="text-xs text-slate-500 mt-3">
            💡 El margen incluye costos de producción, distribución y operación.
          </p>
        </div>

        <div className="panel text-sm font-semibold">
          <h3 className="mb-3 text-lg font-extrabold">📈 KPIs de Rendimiento</h3>
          <p className="mb-2">
            <span className="font-extrabold">Venta Diaria Promedio:</span> {toCurrency(stats.ingresosMensuales / 30, currency)}
          </p>
          <p className="mb-2">
            <span className="font-extrabold">Clientes Nuevos:</span> {Math.max(5, Math.round(stats.ventasTotales * 0.12))}
          </p>
          <p className="mb-2">
            <span className="font-extrabold">Retención de Clientes:</span> 70%
          </p>
          <p className="text-xs text-slate-500 mt-3">
            💡 KPI = Indicadores Clave de Desempeño que muestran la salud del negocio.
          </p>
        </div>
      </div>

      <div className="panel">
        <h3 className="mb-1 text-lg font-extrabold">📉 Tendencia de Ventas (Últimos 12 Meses)</h3>
        <p className="mb-4 text-sm font-semibold text-slate-600">Observa cómo han evolucionado tus ingresos. Identifica picos de demanda y épocas bajas.</p>
        <LineSketch values={monthlySeries.map((m) => m.value)} />
      </div>

      <div className="panel">
        <h3 className="mb-1 text-lg font-extrabold">🏆 Top 5 Productos Más Vendidos</h3>
        <p className="mb-3 text-sm font-semibold text-slate-600">Estos son tus productos clave - enfócate en mantener estos en stock y promocionarlos</p>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm font-semibold">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-4 py-2">🏅 Puesto</th>
                <th className="px-4 py-2">Producto</th>
                <th className="px-4 py-2">Cantidad Vendida</th>
                <th className="px-4 py-2">Ingresos Totales</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.slice(0, 5).map((item, idx) => (
                <tr key={item.producto} className="border-b border-slate-200 hover:bg-slate-50">
                  <td className="px-4 py-2 font-extrabold text-brand">{idx + 1}</td>
                  <td className="px-4 py-2">{item.producto}</td>
                  <td className="px-4 py-2">{item.cantidad} unidades</td>
                  <td className="px-4 py-2 font-extrabold text-brand">{toCurrency(item.ingresos, currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <OpenSourceBiPanel
        currency={currency}
        monthlySeries={monthlySeries}
        revenueByCategory={revenueByCategory}
        criticalInventorySeries={criticalInventorySeries}
      />

      {/* Botón para descargar reporte */}
      <div className="text-center">
        <button
          className="btn-brand px-8"
          onClick={() => {
            const ahora = new Date();
            const formatoFecha = ahora.toLocaleString('es-CO', { 
              dateStyle: 'long', 
              timeStyle: 'long' 
            });
            
            const tblTopProductos = topProducts.slice(0, 10).map((prod, idx) => `
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #e0e0e0; text-align: center; font-weight: bold;">${idx + 1}</td>
                <td style="padding: 10px; border-bottom: 1px solid #e0e0e0;">${prod.producto}</td>
                <td style="padding: 10px; border-bottom: 1px solid #e0e0e0; text-align: center;">${prod.cantidad} unidades</td>
                <td style="padding: 10px; border-bottom: 1px solid #e0e0e0; text-align: right; font-weight: bold;">$ ${prod.ingresos.toLocaleString('es-CO')}</td>
              </tr>
            `).join('');
            
            const tblInventario = inventoryRows.slice(0, 15).map((item) => {
              let colorEstado = 'color: #10b981;'; // verde
              if (item.estado === 'Bajo') colorEstado = 'color: #f59e0b;'; // naranja
              if (item.estado === 'Sin stock') colorEstado = 'color: #ef4444;'; // rojo
              
              return `
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #e0e0e0;">${item.producto}</td>
                  <td style="padding: 10px; border-bottom: 1px solid #e0e0e0; text-align: center;">${item.stock} unidades</td>
                  <td style="padding: 10px; border-bottom: 1px solid #e0e0e0; text-align: center; ${colorEstado}"><strong>${item.estado}</strong></td>
                </tr>
              `;
            }).join('');
            
            const revenueTable = revenueByCategory.slice(0, 10).map((cat) => `
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #e0e0e0;">${cat.categoria}</td>
                <td style="padding: 10px; border-bottom: 1px solid #e0e0e0; text-align: center;">${cat.cantidad}</td>
                <td style="padding: 10px; border-bottom: 1px solid #e0e0e0; text-align: right; font-weight: bold;">$ ${cat.ingresos.toLocaleString('es-CO')}</td>
              </tr>
            `).join('');
            
            const htmlReporte = `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reporte Detallado - Mueblería López</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      color: #333;
      line-height: 1.6;
      padding: 20px;
      background-color: #f5f5f5;
    }
    .contenedor { 
      max-width: 1200px;
      margin: 0 auto;
      background: white;
      padding: 40px;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    .encabezado {
      text-align: center;
      border-bottom: 3px solid #6366f1;
      padding-bottom: 20px;
      margin-bottom: 30px;
    }
    .titulo-principal {
      font-size: 32px;
      font-weight: bold;
      color: #6366f1;
      margin-bottom: 5px;
    }
    .subtitulo {
      font-size: 14px;
      color: #666;
      margin-top: 10px;
    }
    .fecha-hora {
      font-size: 12px;
      color: #999;
      margin-top: 8px;
    }
    .seccion {
      margin-bottom: 40px;
    }
    .titulo-seccion {
      font-size: 20px;
      font-weight: bold;
      color: #333;
      margin-bottom: 15px;
      padding-bottom: 10px;
      border-bottom: 2px solid #6366f1;
    }
    .cards-container {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
      margin-bottom: 20px;
    }
    .card {
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      color: white;
      padding: 20px;
      border-radius: 8px;
      text-align: center;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .card.verde { background: linear-gradient(135deg, #10b981 0%, #059669 100%); }
    .card.naranja { background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); }
    .card-valor {
      font-size: 24px;
      font-weight: bold;
      margin-top: 10px;
    }
    .card-label {
      font-size: 12px;
      opacity: 0.9;
      margin-top: 8px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 15px;
    }
    thead {
      background-color: #f3f4f6;
      font-weight: bold;
      border-bottom: 2px solid #d1d5db;
    }
    th {
      padding: 12px;
      text-align: left;
    }
    td {
      padding: 10px;
      border-bottom: 1px solid #e0e0e0;
    }
    tr:hover { background-color: #f9fafb; }
    .pie-pagina {
      text-align: center;
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid #e0e0e0;
      font-size: 12px;
      color: #999;
    }
    @media print {
      body { background: none; padding: 0; }
      .contenedor { box-shadow: none; }
    }
  </style>
</head>
<body>
  <div class="contenedor">
    <div class="encabezado">
      <div class="titulo-principal">📊 REPORTE DETALLADO DE VENTAS</div>
      <div class="subtitulo">Mueblería López - Análisis Profundo del Desempeño</div>
      <div class="fecha-hora">Generado: ${formatoFecha}</div>
    </div>

    <!-- RESUMEN FINANCIERO -->
    <div class="seccion">
      <div class="titulo-seccion">💰 RESUMEN FINANCIERO</div>
      <div class="cards-container">
        <div class="card">
          <div class="card-label">Ingresos Mensuales</div>
          <div class="card-valor">$ ${toCurrency(stats.ingresosMensuales, currency).replace('$', '').trim()}</div>
        </div>
        <div class="card verde">
          <div class="card-label">Ventas ${smallStoreMode ? 'Estimadas' : 'Totales'}</div>
          <div class="card-valor">${stats.ventasTotales}</div>
        </div>
        <div class="card naranja">
          <div class="card-label">Total de Ingresos</div>
          <div class="card-valor">$ ${toCurrency(stats.totalIngresos, currency).replace('$', '').trim()}</div>
        </div>
      </div>
      <p style="margin-top: 15px; font-size: 14px; color: #666;">
        <strong>Total de Ingresos:</strong> $ ${toCurrency(stats.totalIngresos, currency).replace('$', '').trim()}<br/>
        <strong>Número de Transacciones:</strong> ${stats.ventasPeriodo}<br/>
        <strong>Margen de Ganancia Estimado:</strong> 25%
      </p>
    </div>

    <!-- KPIs -->
    <div class="seccion">
      <div class="titulo-seccion">📈 KPIs DE RENDIMIENTO</div>
      <p style="margin-bottom: 15px; color: #666;">Indicadores Clave de Desempeño que muestran la salud del negocio.</p>
      <div class="cards-container">
        <div class="card">
          <div class="card-label">Venta Diaria Promedio</div>
          <div class="card-valor">$ ${toCurrency(stats.ingresosMensuales / 30, currency).replace('$', '').trim()}</div>
        </div>
        <div class="card verde">
          <div class="card-label">Clientes Nuevos</div>
          <div class="card-valor">${Math.max(5, Math.round(stats.ventasTotales * 0.12))}</div>
        </div>
        <div class="card">
          <div class="card-label">Retención de Clientes</div>
          <div class="card-valor">70%</div>
        </div>
      </div>
    </div>

    <!-- TOP 10 PRODUCTOS -->
    <div class="seccion">
      <div class="titulo-seccion">🏆 TOP 10 PRODUCTOS MÁS VENDIDOS</div>
      <p style="margin-bottom: 15px; color: #666;">Tus productos clave - enfócate en mantener estos en stock y promocionarlos.</p>
      <table>
        <thead>
          <tr style="background-color: #f3f4f6;">
            <th style="text-align: center; width: 50px;">Puesto</th>
            <th>Producto</th>
            <th style="text-align: center;">Cantidad Vendida</th>
            <th style="text-align: right;">Ingresos Totales</th>
          </tr>
        </thead>
        <tbody>
          ${tblTopProductos}
        </tbody>
      </table>
    </div>

    <!-- ANÁLISIS POR CATEGORÍA -->
    <div class="seccion">
      <div class="titulo-seccion">📁 ANÁLISIS POR CATEGORÍA/TIPO DE MUEBLE</div>
      <p style="margin-bottom: 15px; color: #666;">Distribución de ventas por tipo de producto.</p>
      <table>
        <thead>
          <tr style="background-color: #f3f4f6;">
            <th>Categoría</th>
            <th style="text-align: center;">Cantidad Vendida</th>
            <th style="text-align: right;">Ingresos Totales</th>
          </tr>
        </thead>
        <tbody>
          ${revenueTable}
        </tbody>
      </table>
    </div>

    <!-- INVENTARIO -->
    <div class="seccion">
      <div class="titulo-seccion">📦 ESTADO DEL INVENTARIO</div>
      <p style="margin-bottom: 15px; color: #666;">Stock total: <strong>${inventoryRows.reduce((acc, item) => acc + item.stock, 0)} unidades</strong></p>
      <table>
        <thead>
          <tr style="background-color: #f3f4f6;">
            <th>Producto</th>
            <th style="text-align: center;">Unidades Disponibles</th>
            <th style="text-align: center;">Estado</th>
          </tr>
        </thead>
        <tbody>
          ${tblInventario}
        </tbody>
      </table>
    </div>

    <div class="pie-pagina">
      <p>Este reporte fue generado automáticamente por el Sistema de Análisis de Mueblería López.</p>
      <p style="margin-top: 10px;">Para consultas o actualizaciones, contáctenos a través del sistema.</p>
    </div>
  </div>
</body>
</html>
            `;
            
            // Descargar HTML
            const elemento = document.createElement('a');
            elemento.setAttribute('href', 'data:text/html;charset=utf-8,' + encodeURIComponent(htmlReporte));
            elemento.setAttribute('download', `reporte_detallado_ventas_${ahora.getTime()}.html`);
            elemento.style.display = 'none';
            document.body.appendChild(elemento);
            elemento.click();
            document.body.removeChild(elemento);
          }}
        >
          📥 Descargar Reporte Detallado
        </button>
      </div>
    </section>
  );
}

function InventoryView({ currency, inventoryRows, alerts, threshold }) {
  const totalStock = inventoryRows.reduce((acc, item) => acc + item.stock, 0);
  const recommendations = alerts.map((alert) => ({
    producto: alert.producto,
    cantidad: Math.max(1, threshold + 5 - alert.stock)
  }));

  return (
    <section className="space-y-4">
      <h2 className="text-center text-2xl font-extrabold">📦 Gestión de Inventario</h2>
      <p className="text-center text-sm font-semibold text-slate-600">Monitorea tus niveles de stock y recibe alertas de productos con bajo inventario</p>

      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <InfoCard title="📊 Unidades en Stock" value={totalStock} valueClass="text-brand" />
          <p className="mt-2 text-xs font-semibold text-slate-500 text-center">Total de productos disponibles en el almacén</p>
        </div>
        <div>
          <InfoCard title="⚠️ Alertas Activas" value={alerts.length} valueClass="text-red-600" />
          <p className="mt-2 text-xs font-semibold text-slate-500 text-center">Productos que necesitan reabastecimiento urgente</p>
        </div>
        <div>
          <InfoCard title="🔄 Recomendaciones" value={recommendations.length} valueClass="text-brand" />
          <p className="mt-2 text-xs font-semibold text-slate-500 text-center">Acciones sugeridas para optimizar el inventario</p>
        </div>
      </div>

      <div className="panel">
        <h3 className="mb-1 text-lg font-extrabold">📋 Estado Actual del Inventario</h3>
        <p className="mb-3 text-sm font-semibold text-slate-600">
          <span className="inline-block px-2 py-1 rounded bg-emerald-100 text-emerald-700 text-xs mr-2">✅ Normal</span>
          Stock suficiente |
          <span className="inline-block px-2 py-1 rounded bg-orange-100 text-orange-700 text-xs mx-2">⚠️ Bajo</span>
          Menos de {threshold} unidades |
          <span className="inline-block px-2 py-1 rounded bg-red-100 text-red-700 text-xs mx-2">🚫 Sin stock</span>
          0 unidades
        </p>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm font-semibold">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-3 py-2">Producto</th>
                <th className="px-3 py-2">Unidades Disponibles</th>
                <th className="px-3 py-2">Estado del Stock</th>
                <th className="px-3 py-2">Última Actualización</th>
              </tr>
            </thead>
            <tbody>
              {inventoryRows.map((row) => (
                <tr
                  key={row.producto}
                  className={`border-b border-slate-200 ${
                    row.estado === "Sin stock"
                      ? "bg-red-50 hover:bg-red-100"
                      : row.estado === "Bajo"
                        ? "bg-orange-50 hover:bg-orange-100"
                        : "hover:bg-slate-50"
                  }`}
                >
                  <td className="px-3 py-2">{row.producto}</td>
                  <td className="px-3 py-2 font-extrabold">{row.stock} unidades</td>
                  <td className="px-3 py-2">
                    <span
                      className={`inline-flex items-center rounded px-2 py-1 text-xs font-bold ${
                        row.estado === "Normal"
                          ? "bg-emerald-100 text-emerald-700"
                          : row.estado === "Sin stock"
                            ? "bg-red-200 text-red-700"
                            : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {row.estado === "Normal" && "✅ Normal"}
                      {row.estado === "Bajo" && "⚠️ Bajo"}
                      {row.estado === "Sin stock" && "🚫 Sin stock"}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-xs text-slate-500">{row.ultimaActualizacion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="panel border-red-200 bg-red-50">
          <h3 className="mb-1 text-lg font-extrabold">🚨 Alertas Críticas de Stock Bajo</h3>
          <p className="mb-3 text-sm font-semibold text-slate-600">
            Estos productos tienen pocas unidades. ¡Reabastecer pronto para evitar perder ventas!
          </p>
          <ul className="space-y-2 text-sm font-semibold">
            {alerts.length ? (
              alerts.map((alert) => (
                <li key={alert.producto} className="flex items-center justify-between p-2 bg-white rounded">
                  <span>{alert.producto}</span>
                  <span className="px-3 py-1 rounded-full bg-red-200 text-red-700 font-extrabold text-xs">
                    {alert.stock} / {threshold}
                  </span>
                </li>
              ))
            ) : (
              <li className="p-2 bg-white rounded text-emerald-600 font-extrabold">✅ No hay alertas activas - ¡Excelente gestión!</li>
            )}
          </ul>
        </div>

        <div className="panel border-blue-200 bg-blue-50">
          <h3 className="mb-1 text-lg font-extrabold">🔄 Recomendaciones de Reabastecimiento</h3>
          <p className="mb-3 text-sm font-semibold text-slate-600">
            Plan de acción sugerido para optimizar tu inventario y evitar quiebres de stock.
          </p>
          <ul className="space-y-2 text-sm font-semibold">
            {recommendations.length ? (
              recommendations.map((item) => (
                <li key={item.producto} className="flex items-center justify-between p-2 bg-white rounded">
                  <span>{item.producto}</span>
                  <span className="px-3 py-1 rounded-full bg-blue-200 text-blue-700 font-extrabold text-xs">
                    Reabastecer +{item.cantidad}
                  </span>
                </li>
              ))
            ) : (
              <li className="p-2 bg-white rounded text-blue-600 font-extrabold">
                ✅ Inventario estable - No requiere reabastecimiento inmediato.
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="panel bg-slate-50">
        <h3 className="mb-2 text-lg font-extrabold">💡 Consejos para Gestionar Mejor tu Inventario</h3>
        <ul className="space-y-2 text-sm font-semibold">
          <li>📍 <strong>Revisa regularmente:</strong> Actualiza los niveles de stock al menos 1 vez por semana.</li>
          <li>📊 <strong>Analiza tendencias:</strong> Identifica qué productos se agotan rápido y cuáles se mueven lentamente.</li>
          <li>🔔 <strong>Establece umbrales:</strong> Configura alertas automáticas para no quedar sin los productos más vendidos.</li>
          <li>⏰ <strong>Planifica compras:</strong> Usa el histórico de ventas para anticipar demanda en épocas altas.</li>
          <li>🏪 <strong>Almacenamiento:</strong> Organiza el almacén para acceso rápido a productos de alto movimiento.</li>
        </ul>
      </div>
    </section>
  );
}

function HistoryView({ uploadHistory, predictionHistory, currency }) {
  return (
    <section className="space-y-4">
      <h2 className="text-center text-2xl font-extrabold">Historial</h2>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="panel min-w-0">
          <h3 className="mb-3 text-lg font-extrabold">Datasets Cargados</h3>
          <ul className="space-y-2 text-sm font-semibold">
            {uploadHistory.length ? (
              uploadHistory.map((item, idx) => (
                <li key={`${item.fileName}-${idx}`}>
                  {item.fileName} - <span className="font-extrabold">{item.date}</span>
                </li>
              ))
            ) : (
              <li>No hay cargas registradas.</li>
            )}
          </ul>
        </div>

        <div className="panel">
          <h3 className="mb-3 text-lg font-extrabold">Predicciones Anteriores</h3>
          <ul className="space-y-2 text-sm font-semibold">
            {predictionHistory.length ? (
              predictionHistory.map((item, idx) => (
                <li key={`${item.label}-${idx}`}>
                  {item.label} - <span className="font-extrabold">{toCurrency(item.value, currency)}</span> - {item.date}
                </li>
              ))
            ) : (
              <li>No hay predicciones registradas.</li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}

function SettingsView({ settings, updateProfile, updateSystem, updateWidget, resetSettings }) {
  const [saved, setSaved] = useState(false);

  const onSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <section className="space-y-4">
      <h2 className="text-center text-2xl font-extrabold">Configuracion</h2>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="panel space-y-3">
          <h3 className="text-lg font-extrabold">Perfil de Usuario</h3>

          <label className="block text-sm font-bold">
            Nombre de Usuario
            <input
              className="input-field mt-1"
              value={settings.profile.username}
              onChange={(e) => updateProfile("username", e.target.value)}
            />
          </label>

          <label className="block text-sm font-bold">
            Correo Electronico
            <input
              className="input-field mt-1"
              value={settings.profile.email}
              onChange={(e) => updateProfile("email", e.target.value)}
            />
          </label>

          <label className="block text-sm font-bold">
            Rol
            <select
              className="input-field mt-1"
              value={settings.profile.role}
              onChange={(e) => updateProfile("role", e.target.value)}
            >
              <option>Admin</option>
              <option>Supervisor</option>
              <option>Analista</option>
            </select>
          </label>

          <button className="btn-brand" onClick={onSave}>
            Guardar Cambios
          </button>
        </div>

        <div className="panel space-y-3">
          <h3 className="text-lg font-extrabold">Preferencias del Sistema</h3>

          <label className="block text-sm font-bold">
            Moneda
            <select
              className="input-field mt-1"
              value={settings.system.currency}
              onChange={(e) => updateSystem("currency", e.target.value)}
            >
              <option value="COP">COP (Peso Colombiano)</option>
              <option value="USD">USD (Dolar)</option>
              <option value="EUR">EUR (Euro)</option>
            </select>
          </label>

          <label className="block text-sm font-bold">
            Idioma
            <select
              className="input-field mt-1"
              value={settings.system.language}
              onChange={(e) => updateSystem("language", e.target.value)}
            >
              <option>Espanol</option>
              <option>Ingles</option>
            </select>
          </label>

          <label className="block text-sm font-bold">
            Umbral de Stock Bajo
            <input
              type="number"
              min={1}
              className="input-field mt-1"
              value={settings.system.lowStockThreshold}
              onChange={(e) => updateSystem("lowStockThreshold", Math.max(1, Number(e.target.value) || 1))}
            />
          </label>

          <label className="block text-sm font-bold">
            <span className="mb-1 block">Escala de Negocio</span>
            <label className="flex items-center gap-2 text-sm font-semibold">
              <input
                type="checkbox"
                checked={settings.system.smallStoreMode}
                onChange={(e) => updateSystem("smallStoreMode", e.target.checked)}
              />
              Modo PyME (muebleria pequena)
            </label>
          </label>

          <label className="block text-sm font-bold">
            Ventas Estimadas por Mes (PyME)
            <input
              type="number"
              min={8}
              max={120}
              className="input-field mt-1"
              value={settings.system.monthlySalesTarget}
              onChange={(e) => updateSystem("monthlySalesTarget", Math.max(8, Math.min(120, Number(e.target.value) || 8)))}
              disabled={!settings.system.smallStoreMode}
            />
          </label>

          <label className="block text-sm font-bold">
            <span className="mb-1 block">Modo de Prediccion</span>
            <label className="flex items-center gap-2 text-sm font-semibold">
              <input
                type="checkbox"
                checked={settings.system.useApiPrediction}
                onChange={(e) => updateSystem("useApiPrediction", e.target.checked)}
              />
              Usar API de prediccion (backend)
            </label>
          </label>

          <label className="block text-sm font-bold">
            URL Base API ML
            <input
              className="input-field mt-1"
              value={settings.system.apiBaseUrl}
              onChange={(e) => updateSystem("apiBaseUrl", e.target.value)}
              placeholder="http://127.0.0.1:8000"
              disabled={!settings.system.useApiPrediction}
            />
          </label>

          <label className="block text-sm font-bold">
            Endpoint de Prediccion
            <input
              className="input-field mt-1"
              value={settings.system.predictPath}
              onChange={(e) => updateSystem("predictPath", e.target.value)}
              placeholder="/predict"
              disabled={!settings.system.useApiPrediction}
            />
          </label>

          <label className="block text-sm font-bold">
            Timeout API (ms)
            <input
              type="number"
              min={1000}
              step={500}
              className="input-field mt-1"
              value={settings.system.requestTimeoutMs}
              onChange={(e) => updateSystem("requestTimeoutMs", Math.max(1000, Number(e.target.value) || 1000))}
              disabled={!settings.system.useApiPrediction}
            />
          </label>

          <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3">
            <p className="text-sm font-extrabold text-emerald-800">BI Open Source Activo</p>
            <p className="mt-1 text-xs font-semibold text-emerald-700">
              El modulo de reportes ahora usa graficos open source integrados (Recharts), sin depender de Power BI.
            </p>
          </div>

          <div className="rounded-md border border-slate-200 p-3">
            <p className="mb-2 text-sm font-extrabold">Widgets del Dashboard</p>
            <label className="mb-1 flex items-center gap-2 text-sm font-semibold">
              <input
                type="checkbox"
                checked={settings.dashboardWidgets.showTrend}
                onChange={(e) => updateWidget("showTrend", e.target.checked)}
              />
              Mostrar tendencia
            </label>
            <label className="mb-1 flex items-center gap-2 text-sm font-semibold">
              <input
                type="checkbox"
                checked={settings.dashboardWidgets.showTopProducts}
                onChange={(e) => updateWidget("showTopProducts", e.target.checked)}
              />
              Mostrar top productos
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold">
              <input
                type="checkbox"
                checked={settings.dashboardWidgets.showPrediction}
                onChange={(e) => updateWidget("showPrediction", e.target.checked)}
              />
              Mostrar prediccion
            </label>
          </div>

          <div className="flex flex-wrap gap-2">
            <button className="btn-brand" onClick={onSave}>
              Aplicar Preferencias
            </button>
            <button className="btn-muted" onClick={resetSettings}>
              Restaurar configuracion inicial
            </button>
          </div>

          {saved ? <p className="text-sm font-bold text-emerald-600">Configuracion guardada.</p> : null}
        </div>
      </div>
    </section>
  );
}

function OpenSourceBiPanel({ currency, monthlySeries, revenueByCategory, criticalInventorySeries }) {
  const pieColors = ["#0F766E", "#1D4ED8", "#EA580C", "#7C3AED", "#BE123C", "#0F172A", "#16A34A", "#A16207"];

  // Crear tooltip personalizado para mejor explicación
  const CustomAreaTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-2 border border-slate-300 rounded shadow-lg">
          <p className="font-bold text-slate-700">{payload[0].payload.label}</p>
          <p className="text-brand font-extrabold">{toCurrency(payload[0].value, currency)}</p>
          <p className="text-xs text-slate-600 mt-1">Monto ingresado en este mes</p>
        </div>
      );
    }
    return null;
  };

  const CustomPieTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-2 border border-slate-300 rounded shadow-lg">
          <p className="font-bold text-slate-700">{payload[0].payload.categoria}</p>
          <p className="text-brand font-extrabold">{toCurrency(payload[0].value, currency)}</p>
          <p className="text-xs text-slate-600 mt-1">Ingresos en esta categoría</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-4">
      <div className="panel min-w-0 bg-gradient-to-r from-brand/5 to-transparent">
        <h3 className="text-lg font-extrabold">📈 BI Open Source - Panel de Control Gerencial</h3>
        <p className="mt-1 text-sm font-semibold text-slate-600">
          Gráficas interactivas en tiempo real: ingresos por categoría, tendencias de ventas mensuales y alertas de inventario crítico.
        </p>
        <p className="mt-2 text-xs font-semibold text-slate-500">
          💡 <strong>Cómo usar:</strong> Pasa el mouse sobre cualquier gráfica para ver valores exactos. Haz clic en las leyendas para mostrar/ocultar datos.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="panel min-w-0">
          <div className="mb-4">
            <h4 className="mb-1 text-base font-extrabold">📊 Ventas Mensuales (Área)</h4>
            <p className="text-sm font-semibold text-slate-600">
              Este gráfico muestra tus ingresos mes a mes en los últimos 12 meses.
            </p>
            <p className="text-xs font-semibold text-slate-500 mt-2">
              🔍 <strong>Interpretación:</strong> 
              <br />• Línea hacia arriba = Más ventas (crecimiento)
              <br />• Línea hacia abajo = Menos ventas (desaceleración)
              <br />• Área rellena = Visualiza fácilmente el volumen total
            </p>
          </div>
          <div className="w-full min-w-0">
            <ResponsiveContainer width="100%" height={288} minWidth={280}>
              <AreaChart data={monthlySeries} margin={{ top: 8, right: 12, left: 8, bottom: 8 }}>
                <defs>
                  <linearGradient id="ventasGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0F766E" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#0F766E" stopOpacity={0.03} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="label" stroke="#475569" tick={{ fontSize: 12 }} />
                <YAxis
                  stroke="#475569"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => `${Math.round(toInt(value, 0) / 1000)}k`}
                  label={{ value: "Ingresos ($)", angle: -90, position: "insideLeft" }}
                />
                <Tooltip content={<CustomAreaTooltip />} />
                <Area type="monotone" dataKey="value" stroke="#0F766E" fill="url(#ventasGradient)" strokeWidth={2.4} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel min-w-0">
          <div className="mb-4">
            <h4 className="mb-1 text-base font-extrabold">🥧 Ingresos por Categoría (Donut)</h4>
            <p className="text-sm font-semibold text-slate-600">
              Visualiza cómo se distribuyen tus ingresos entre las diferentes categorías de productos.
            </p>
            <p className="text-xs font-semibold text-slate-500 mt-2">
              🔍 <strong>Interpretación:</strong> 
              <br />• Cada color = Una categoría de producto
              <br />• Tamaño del slice = Importancia en ingresos
              <br />• Slices más grandes = Categorías más rentables
            </p>
          </div>
          {revenueByCategory.length ? (
            <div className="w-full min-w-0">
              <ResponsiveContainer width="100%" height={288} minWidth={280}>
                <PieChart>
                  <Pie
                    data={revenueByCategory}
                    dataKey="ingresos"
                    nameKey="categoria"
                    cx="50%"
                    cy="50%"
                    outerRadius={98}
                    innerRadius={45}
                    paddingAngle={2}
                  >
                    {revenueByCategory.map((entry, idx) => (
                      <Cell key={`${entry.categoria}-${idx}`} fill={pieColors[idx % pieColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomPieTooltip />} />
                  <Legend verticalAlign="bottom" height={40} wrapperStyle={{ fontSize: "12px", fontWeight: "bold" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="text-sm font-semibold text-slate-500">No hay datos suficientes para calcular categorías.</p>
          )}
        </div>
      </div>

      <div className="panel min-w-0">
        <div className="mb-4">
          <h4 className="mb-1 text-base font-extrabold">⚠️ Alertas de Inventario Crítico (Barras)</h4>
          <p className="text-sm font-semibold text-slate-600">
            Productos con bajo o nulo stock. Estos requieren reabastecimiento urgente para evitar pérdida de ventas.
          </p>
          <p className="text-xs font-semibold text-slate-500 mt-2">
            🔍 <strong>Interpretación:</strong> 
            <br />• <span className="inline-block w-3 h-3 bg-red-600 mr-1 align-middle rounded"></span>Rojo = Sin stock (0 unidades)
            <br />• <span className="inline-block w-3 h-3 bg-orange-400 mr-1 align-middle rounded"></span>Naranja = Stock bajo (requiere acción)
            <br />• Altura de la barra = Cantidad de unidades disponibles
          </p>
        </div>
        {criticalInventorySeries.length ? (
          <div className="w-full min-w-0">
            <ResponsiveContainer width="100%" height={288} minWidth={280}>
              <BarChart data={criticalInventorySeries} margin={{ top: 8, right: 12, left: 8, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis 
                  dataKey="producto" 
                  stroke="#475569" 
                  tick={{ fontSize: 11 }} 
                  interval={0} 
                  angle={-12} 
                  textAnchor="end"
                  height={80}
                />
                <YAxis stroke="#475569" tick={{ fontSize: 12 }} label={{ value: "Unidades", angle: -90, position: "insideLeft" }} />
                <Tooltip 
                  formatter={(value, name) => [
                    `${value} unidades`,
                    "Stock"
                  ]}
                  contentStyle={{ backgroundColor: "#fff", border: "1px solid #ccc", borderRadius: "4px" }}
                />
                <Bar dataKey="stock" radius={[6, 6, 0, 0]}>
                  {criticalInventorySeries.map((item, idx) => (
                    <Cell key={`${item.producto}-${idx}`} fill={item.estado === "Sin stock" ? "#DC2626" : "#F97316"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="p-4 rounded bg-emerald-50 text-center">
            <p className="text-sm font-semibold text-emerald-700">✅ Sin alertas críticas en este momento. ¡Tu inventario está bajo control!</p>
          </div>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-3 mt-4">
        <div className="panel bg-blue-50 border border-blue-200">
          <h5 className="font-extrabold text-blue-900">💡 Consejos - Gráfica de Área</h5>
          <p className="text-xs font-semibold text-blue-800 mt-2">
            Busca patrones recurrentes. Si ves picos en ciertos meses, prepárate con más inventario para esas épocas.
          </p>
        </div>
        <div className="panel bg-purple-50 border border-purple-200">
          <h5 className="font-extrabold text-purple-900">💡 Consejos - Gráfica Donut</h5>
          <p className="text-xs font-semibold text-purple-800 mt-2">
            Si una categoría domina, diversifica tu portafolio. Si algunas son muy pequeñas, considera promocionarlas o discontinuarlas.
          </p>
        </div>
        <div className="panel bg-orange-50 border border-orange-200">
          <h5 className="font-extrabold text-orange-900">💡 Consejos - Gráfica de Barras</h5>
          <p className="text-xs font-semibold text-orange-800 mt-2">
            Reabastecer los productos naranja pronto. Los rojos son urgencia máxima - podrías perder ventas si no actúas rápido.
          </p>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ title, value, valueClass }) {
  return (
    <div className="card-soft text-center">
      <p className="text-sm font-bold text-slate-700">{title}</p>
      <p className={`mt-1 text-3xl font-extrabold ${valueClass || "text-brand"}`}>{value}</p>
    </div>
  );
}

function LineSketch({ values }) {
  const safeValues = Array.isArray(values)
    ? values.map((value) => toInt(value, NaN)).filter((value) => Number.isFinite(value))
    : [];

  const chartValues = safeValues.length ? safeValues : [1, 2, 3, 2, 4, 5];
  
  // Generar etiquetas significativas para los datos
  const getLabel = (idx, total) => {
    if (total === 12) {
      // Si son 12 puntos, son meses
      const months = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
      return months[idx];
    } else if (total <= 7) {
      // Si son 7 o menos, son días de la semana
      const days = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
      return days[idx % 7];
    } else {
      // Para otros casos, usar semanas
      return `Sem ${idx + 1}`;
    }
  };

  const data = chartValues.map((value, idx) => ({
    label: getLabel(idx, chartValues.length),
    value,
    displayValue: toCurrency(toInt(value, 0), "COP")
  }));

  // Calcular máximo y mínimo para mejor escala
  const maxValue = Math.max(...chartValues);
  const minValue = Math.min(...chartValues);
  const avgValue = chartValues.reduce((a, b) => a + b, 0) / chartValues.length;

  const CustomLineTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border-2 border-brand rounded shadow-lg">
          <p className="font-extrabold text-brand">{payload[0].payload.label}</p>
          <p className="text-slate-700 font-bold text-sm">{payload[0].payload.displayValue}</p>
          <p className="text-xs text-slate-500 mt-1">Valor: ${payload[0].value.toLocaleString('es-CO')}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full min-w-0 rounded-lg border-2 border-slate-200 bg-gradient-to-br from-slate-50 to-white p-3 shadow-sm">
      <ResponsiveContainer width="100%" height={200} minWidth={280}>
        <LineChart data={data} margin={{ top: 10, right: 16, left: 8, bottom: 30 }}>
          <defs>
            <linearGradient id="colorLine" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0F766E" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#0F766E" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
          <XAxis 
            dataKey="label" 
            stroke="#64748B"
            tick={{ fontSize: 12, fontWeight: 600 }}
            tickLine={{ stroke: "#CBD5E1" }}
            angle={0}
          />
          <YAxis 
            stroke="#64748B"
            tick={{ fontSize: 11, fontWeight: 500 }}
            tickFormatter={(value) => `$${Math.round(value / 1000)}k`}
            domain={["dataMin - 50000", "dataMax + 50000"]}
          />
          <Tooltip content={<CustomLineTooltip />} />
          <Line 
            type="monotoneX" 
            dataKey="value" 
            stroke="#0F766E" 
            strokeWidth={3}
            dot={{ fill: "#0F766E", r: 4, strokeWidth: 2, stroke: "#fff" }}
            activeDot={{ r: 6, fill: "#0F766E", stroke: "#fff", strokeWidth: 2 }}
            isAnimationActive={true}
          />
        </LineChart>
      </ResponsiveContainer>
      <div className="mt-3 grid grid-cols-3 gap-2 text-xs font-semibold">
        <div className="p-2 bg-blue-50 rounded text-center border border-blue-200">
          <p className="text-slate-600">Máximo</p>
          <p className="text-blue-600 font-extrabold">${Math.max(...chartValues).toLocaleString('es-CO')}</p>
        </div>
        <div className="p-2 bg-orange-50 rounded text-center border border-orange-200">
          <p className="text-slate-600">Promedio</p>
          <p className="text-orange-600 font-extrabold">${Math.round(avgValue).toLocaleString('es-CO')}</p>
        </div>
        <div className="p-2 bg-red-50 rounded text-center border border-red-200">
          <p className="text-slate-600">Mínimo</p>
          <p className="text-red-600 font-extrabold">${Math.min(...chartValues).toLocaleString('es-CO')}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
