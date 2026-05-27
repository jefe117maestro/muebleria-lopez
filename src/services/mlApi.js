import axios from "axios";

function toNumber(value) {
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

function pickNumber(source, keys) {
  for (const key of keys) {
    const value = toNumber(source?.[key]);
    if (value !== null) {
      return value;
    }
  }
  return null;
}

function normalizePath(path) {
  const safePath = String(path || "/predict").trim();
  if (!safePath) {
    return "/predict";
  }
  return safePath.startsWith("/") ? safePath : `/${safePath}`;
}

function normalizeAlerts(rawAlerts) {
  if (!rawAlerts) {
    return [];
  }

  if (Array.isArray(rawAlerts)) {
    return rawAlerts.map((item) => {
      if (typeof item === "string") {
        return item;
      }
      if (typeof item === "object") {
        return item.message || item.alert || JSON.stringify(item);
      }
      return String(item);
    });
  }

  if (typeof rawAlerts === "string") {
    return [rawAlerts];
  }

  return [String(rawAlerts)];
}

export async function requestRevenuePrediction({ baseUrl, predictPath, timeoutMs = 15000, records = [] }) {
  const cleanedBaseUrl = String(baseUrl || "").trim().replace(/\/+$/, "");
  if (!cleanedBaseUrl) {
    throw new Error("Configura la URL base de la API en la seccion de Configuracion.");
  }

  const endpoint = `${cleanedBaseUrl}${normalizePath(predictPath)}`;
  const safeTimeout = Math.max(1000, Number(timeoutMs) || 15000);

  const response = await axios.post(
    endpoint,
    { records },
    {
      timeout: safeTimeout,
      headers: {
        "Content-Type": "application/json"
      }
    }
  );

  const data = response?.data || {};
  const firstPrediction = Array.isArray(data.predictions) && data.predictions.length ? data.predictions[0] : {};

  const predicted =
    pickNumber(data, ["predicted", "predicted_revenue", "estimated_revenue", "revenue", "prediction"]) ??
    pickNumber(firstPrediction, ["predicted", "predicted_revenue", "estimated_revenue", "revenue", "prediction"]);

  if (predicted === null) {
    throw new Error("La API no retorno un valor de prediccion reconocido.");
  }

  const growthPct =
    pickNumber(data, ["growthPct", "growth_pct", "growth", "variation_pct"]) ??
    pickNumber(firstPrediction, ["growthPct", "growth_pct", "growth", "variation_pct"]);

  const generatedAt =
    data.generatedAt ||
    data.generated_at ||
    firstPrediction.generatedAt ||
    firstPrediction.generated_at ||
    new Date().toISOString().slice(0, 10);

  const alerts = normalizeAlerts(data.alerts || firstPrediction.alerts);

  return {
    predicted,
    growthPct,
    generatedAt,
    alerts
  };
}
