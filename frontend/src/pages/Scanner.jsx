import { useState } from "react";
import axios from "axios";

export default function Scanner() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const scanURL = async () => {
    if (!url.trim()) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await axios.post(
        "http://localhost:8000/api/scan-url",
        { url }
      );
      setResult(res.data);
    } catch (err) {
      setError("Backend connection failed.");
    }

    setLoading(false);
  };

  const riskTextColor =
    result?.risk_level === "Malicious"
      ? "text-red-400"
      : "text-green-400";

  const riskBarColor =
    result?.risk_level === "Malicious"
      ? "bg-red-500"
      : "bg-green-500";

  return (
    <div className="w-full">

      <h1 className="text-2xl sm:text-3xl font-bold mb-6">
        URL Threat Scanner
      </h1>

      {/* Input Section */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8 max-w-3xl">
        <input
          className="flex-1 p-3 rounded-lg bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter suspicious URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <button
          onClick={scanURL}
          className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-lg text-white"
        >
          {loading ? "Scanning..." : "Scan"}
        </button>
      </div>

      {error && (
        <p className="text-red-400 mb-4">{error}</p>
      )}

      {/* Result Section */}
      {result && (
        <div className="bg-slate-800 p-6 rounded-xl shadow-lg max-w-3xl">

          <p className="mb-2">
            <span className="font-semibold text-slate-400">URL:</span>{" "}
            <span className="break-all">{result.url}</span>
          </p>

          <p className="mb-2">
            <span className="font-semibold text-slate-400">
              Risk Level:
            </span>{" "}
            <span className={`font-bold ${riskTextColor}`}>
              {result.risk_level}
            </span>
          </p>

          <p className="mb-2">
            <span className="font-semibold text-slate-400">
              ML Prediction:
            </span>{" "}
            {result.ml_prediction}
          </p>

          <p className="mb-4">
            <span className="font-semibold text-slate-400">
              Confidence:
            </span>{" "}
            {(result.confidence * 100).toFixed(2)}%
          </p>

          {/* Risk Score Bar */}
          <div>
            <p className="font-semibold text-slate-400 mb-1">
              Risk Score
            </p>
            <div className="w-full bg-slate-700 h-3 rounded-full overflow-hidden">
              <div
                className={`${riskBarColor} h-3 transition-all duration-500`}
                style={{ width: `${result.risk_score}%` }}
              />
            </div>
          </div>

          <p className="mt-4">
            <span className="font-semibold text-slate-400">
              Keywords:
            </span>{" "}
            {result.keywords.length > 0
              ? result.keywords.join(", ")
              : "None"}
          </p>

          <p className="mt-3 text-sm text-slate-500">
            Scanned at:{" "}
            {new Date(result.timestamp).toLocaleString()}
          </p>
        </div>
      )}
    </div>
  );
}
