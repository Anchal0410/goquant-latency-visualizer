"use client";

import { Download, FileText, Image as ImageIcon } from "lucide-react";
import { useState } from "react";

interface Exchange {
  id: string;
  name: string;
  lat: number;
  lon: number;
  provider: "AWS" | "GCP" | "Azure";
  region: string;
}

interface ExportPanelProps {
  theme: "light" | "dark";
  exchanges: Exchange[];
  latencyData: { [key: string]: number };
  historicalData: Array<{ timestamp: string; latency: number }>;
}

export default function ExportPanel({
  theme,
  exchanges,
  latencyData,
  historicalData,
}: ExportPanelProps) {
  const [isExporting, setIsExporting] = useState(false);

  // Export latency report as CSV
  const exportCSV = () => {
    setIsExporting(true);
    try {
      let csv =
        "From Exchange,To Exchange,Latency (ms),From Provider,To Provider,From Region,To Region\n";

      Object.entries(latencyData).forEach(([key, latency]) => {
        const [fromId, toId] = key.split("-");
        const fromExchange = exchanges.find((e) => e.id === fromId);
        const toExchange = exchanges.find((e) => e.id === toId);

        if (fromExchange && toExchange) {
          csv += `${fromExchange.name},${toExchange.name},${latency.toFixed(
            2
          )},${fromExchange.provider},${toExchange.provider},${
            fromExchange.region
          },${toExchange.region}\n`;
        }
      });

      downloadFile(csv, "latency-report.csv", "text/csv");
    } finally {
      setIsExporting(false);
    }
  };

  // Export historical data as JSON
  const exportJSON = () => {
    setIsExporting(true);
    try {
      const report = {
        timestamp: new Date().toISOString(),
        exchanges: exchanges.map((e) => ({
          id: e.id,
          name: e.name,
          provider: e.provider,
          region: e.region,
          coordinates: { lat: e.lat, lon: e.lon },
        })),
        latencyData: Object.entries(latencyData).map(([key, latency]) => {
          const [fromId, toId] = key.split("-");
          return { from: fromId, to: toId, latency };
        }),
        historicalData,
        statistics: calculateStatistics(),
      };

      downloadFile(
        JSON.stringify(report, null, 2),
        "latency-report.json",
        "application/json"
      );
    } finally {
      setIsExporting(false);
    }
  };

  // Export detailed PDF-style report as HTML
  const exportHTMLReport = () => {
    setIsExporting(true);
    try {
      const stats = calculateStatistics();
      const html = `
<!DOCTYPE html>
<html>
<head>
  <title>Latency Report - ${new Date().toLocaleDateString()}</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 40px; background: #f5f5f5; }
    .container { max-width: 1200px; margin: 0 auto; background: white; padding: 40px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
    h1 { color: #2563eb; border-bottom: 3px solid #2563eb; padding-bottom: 10px; }
    h2 { color: #334155; margin-top: 30px; }
    .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin: 20px 0; }
    .stat-card { background: #f1f5f9; padding: 20px; border-radius: 8px; text-align: center; }
    .stat-value { font-size: 32px; font-weight: bold; color: #2563eb; }
    .stat-label { color: #64748b; margin-top: 5px; }
    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    th, td { padding: 12px; text-align: left; border-bottom: 1px solid #e2e8f0; }
    th { background: #f1f5f9; font-weight: bold; color: #334155; }
    tr:hover { background: #f8fafc; }
    .provider-badge { display: inline-block; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: bold; }
    .aws { background: #ff9900; color: white; }
    .gcp { background: #4285f4; color: white; }
    .azure { background: #0078d4; color: white; }
    .latency-good { color: #22c55e; font-weight: bold; }
    .latency-medium { color: #eab308; font-weight: bold; }
    .latency-bad { color: #ef4444; font-weight: bold; }
  </style>
</head>
<body>
  <div class="container">
    <h1>🌍 Latency Topology Report</h1>
    <p><strong>Generated:</strong> ${new Date().toLocaleString()}</p>
    <p><strong>Total Exchanges:</strong> ${exchanges.length}</p>
    <p><strong>Total Connections Measured:</strong> ${
      Object.keys(latencyData).length
    }</p>
    
    <h2>📊 Summary Statistics</h2>
    <div class="stats">
      <div class="stat-card">
        <div class="stat-value">${stats.min.toFixed(2)}ms</div>
        <div class="stat-label">Minimum Latency</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${stats.avg.toFixed(2)}ms</div>
        <div class="stat-label">Average Latency</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${stats.max.toFixed(2)}ms</div>
        <div class="stat-label">Maximum Latency</div>
      </div>
    </div>

    <h2>🏢 Exchange Locations</h2>
    <table>
      <thead>
        <tr>
          <th>Exchange</th>
          <th>Provider</th>
          <th>Region</th>
          <th>Coordinates</th>
        </tr>
      </thead>
      <tbody>
        ${exchanges
          .map(
            (e) => `
          <tr>
            <td>${e.name}</td>
            <td><span class="provider-badge ${e.provider.toLowerCase()}">${
              e.provider
            }</span></td>
            <td>${e.region}</td>
            <td>${e.lat.toFixed(2)}°, ${e.lon.toFixed(2)}°</td>
          </tr>
        `
          )
          .join("")}
      </tbody>
    </table>

    <h2>📈 Latency Measurements</h2>
    <table>
      <thead>
        <tr>
          <th>From</th>
          <th>To</th>
          <th>Latency</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        ${Object.entries(latencyData)
          .slice(0, 50)
          .map(([key, latency]) => {
            const [fromId, toId] = key.split("-");
            const fromExchange = exchanges.find((e) => e.id === fromId);
            const toExchange = exchanges.find((e) => e.id === toId);
            const statusClass =
              latency < 50
                ? "latency-good"
                : latency < 100
                ? "latency-medium"
                : "latency-bad";
            const status =
              latency < 50 ? "Good" : latency < 100 ? "Medium" : "High";

            return fromExchange && toExchange
              ? `
            <tr>
              <td>${fromExchange.name}</td>
              <td>${toExchange.name}</td>
              <td class="${statusClass}">${latency.toFixed(2)}ms</td>
              <td>${status}</td>
            </tr>
          `
              : "";
          })
          .join("")}
      </tbody>
    </table>

    <h2>📉 Provider Distribution</h2>
    <ul>
      <li><strong>AWS:</strong> ${
        exchanges.filter((e) => e.provider === "AWS").length
      } exchanges</li>
      <li><strong>GCP:</strong> ${
        exchanges.filter((e) => e.provider === "GCP").length
      } exchanges</li>
      <li><strong>Azure:</strong> ${
        exchanges.filter((e) => e.provider === "Azure").length
      } exchanges</li>
    </ul>

    <p style="margin-top: 40px; color: #64748b; font-size: 14px;">
      Report generated by Latency Topology Visualizer
    </p>
  </div>
</body>
</html>`;

      downloadFile(html, "latency-report.html", "text/html");
    } finally {
      setIsExporting(false);
    }
  };

  // Calculate statistics
  const calculateStatistics = () => {
    const values = Object.values(latencyData);
    return {
      min: Math.min(...values),
      max: Math.max(...values),
      avg: values.reduce((a, b) => a + b, 0) / values.length,
      count: values.length,
    };
  };

  // Helper to download file
  const downloadFile = (
    content: string,
    filename: string,
    mimeType: string
  ) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className={`absolute bottom-4 left-60 ${
        theme === "dark" ? "bg-slate-800" : "bg-white"
      } rounded-lg shadow-lg p-3 w-48`}
    >
      <div className="space-y-3">
        <h3 className="font-bold flex items-center gap-2">
          <Download size={18} />
          Export Reports
        </h3>

        <button
          onClick={exportCSV}
          disabled={isExporting}
          className="w-full flex items-center gap-2 px-2 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50 text-sm"
        >
          <FileText size={16} />
          Export CSV
        </button>

        <button
          onClick={exportJSON}
          disabled={isExporting}
          className="w-full flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 text-sm"
        >
          <FileText size={16} />
          Export JSON
        </button>

        <button
          onClick={exportHTMLReport}
          disabled={isExporting}
          className="w-full flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 disabled:opacity-50 text-sm"
        >
          <ImageIcon size={16} />
          Export as HTML
        </button>

        {isExporting && (
          <div className="text-sm text-gray-500 text-center">
            Generating export...
          </div>
        )}
      </div>
    </div>
  );
}
