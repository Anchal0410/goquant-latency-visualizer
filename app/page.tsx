"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import ControlPanel from "@/components/ControlPanel";
import LatencyChart from "@/components/LatencyChart";
import MetricsDashboard from "@/components/MetricsDashboard";
import ExportPanel from "@/components/ExportPanel";
import { exchanges, generateHistoricalData } from "@/lib/data";
import { latencyAPI } from "@/lib/latencyAPI";

// Dynamic import to avoid SSR issues with Three.js
const Scene = dynamic(() => import("@/components/Scene"), { ssr: false });

export default function Home() {
  const [selectedExchange, setSelectedExchange] = useState<string | null>(null);
  const [showConnections, setShowConnections] = useState(true);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [showDataFlow, setShowDataFlow] = useState(true);
  const [providerFilter, setProviderFilter] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [latencyData, setLatencyData] = useState<{ [key: string]: number }>({});
  const [historicalData, setHistoricalData] = useState(
    generateHistoricalData(24)
  );
  const [timeRange, setTimeRange] = useState("24h");
  const [isLoading, setIsLoading] = useState(true);

  // Real-time latency measurement using API
  useEffect(() => {
    const measureLatencies = async () => {
      setIsLoading(true);

      // Build connection list
      const connections = [];
      for (let i = 0; i < exchanges.length; i++) {
        for (let j = i + 1; j < exchanges.length; j++) {
          connections.push({
            fromId: exchanges[i].id,
            toId: exchanges[j].id,
            fromLat: exchanges[i].lat,
            fromLon: exchanges[i].lon,
            toLat: exchanges[j].lat,
            toLon: exchanges[j].lon,
          });
        }
      }

      // Measure latencies using real API
      try {
        const measurements = await latencyAPI.batchMeasureLatencies(
          connections
        );
        const latencyObj: { [key: string]: number } = {};

        measurements.forEach((latency, key) => {
          latencyObj[key] = latency;
        });

        setLatencyData(latencyObj);
      } catch (error) {
        console.error("Error measuring latencies:", error);
        // Fallback to simulated data
        const fallbackData: { [key: string]: number } = {};
        connections.forEach((conn) => {
          const key = `${conn.fromId}-${conn.toId}`;
          const distance = latencyAPI["calculateDistance"](
            conn.fromLat,
            conn.fromLon,
            conn.toLat,
            conn.toLon
          );
          fallbackData[key] = Math.max(10, distance * 5 + Math.random() * 20);
        });
        setLatencyData(fallbackData);
      }

      setIsLoading(false);
    };

    // Initial measurement
    measureLatencies();

    // Update every 10 seconds (real-time)
    const interval = setInterval(() => {
      measureLatencies();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  // Update historical data when time range changes
  useEffect(() => {
    const hours =
      {
        "1h": 1,
        "24h": 24,
        "7d": 168,
        "30d": 720,
      }[timeRange] || 24;

    setHistoricalData(generateHistoricalData(hours));
  }, [timeRange]);

  const filteredExchanges = exchanges.filter((exchange) => {
    const matchesSearch = exchange.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesProvider =
      providerFilter.length === 0 || providerFilter.includes(exchange.provider);
    return matchesSearch && matchesProvider;
  });

  const activeConnections = showConnections
    ? (filteredExchanges.length * (filteredExchanges.length - 1)) / 2
    : 0;

  const selectedPair = selectedExchange
    ? exchanges.find((e) => e.id === selectedExchange)?.name || ""
    : "Global Average";

  return (
    <main
      className={`w-screen h-screen ${
        theme === "dark"
          ? "bg-slate-900 text-white"
          : "bg-gray-50 text-gray-900"
      }`}
    >
      {/* 3D Scene */}
      <div className="w-full h-full">
        <Scene
          exchanges={filteredExchanges}
          selectedExchange={selectedExchange}
          onExchangeSelect={setSelectedExchange}
          latencyData={latencyData}
          showConnections={showConnections}
          showHeatmap={showHeatmap}
          showDataFlow={showDataFlow}
        />
      </div>

      {/* Control Panel */}
      <ControlPanel
        exchanges={exchanges}
        selectedExchange={selectedExchange}
        onExchangeSelect={setSelectedExchange}
        showConnections={showConnections}
        onToggleConnections={() => setShowConnections(!showConnections)}
        showHeatmap={showHeatmap}
        onToggleHeatmap={() => setShowHeatmap(!showHeatmap)}
        showDataFlow={showDataFlow}
        onToggleDataFlow={() => setShowDataFlow(!showDataFlow)}
        providerFilter={providerFilter}
        onProviderFilterChange={setProviderFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        theme={theme}
        onThemeToggle={() => setTheme(theme === "dark" ? "light" : "dark")}
      />

      {/* Metrics Dashboard */}
      <MetricsDashboard
        theme={theme}
        activeConnections={activeConnections}
        totalExchanges={filteredExchanges.length}
      />

      {/* Export Panel */}
      <ExportPanel
        theme={theme}
        exchanges={filteredExchanges}
        latencyData={latencyData}
        historicalData={historicalData}
      />

      {/* Latency Chart */}
      <LatencyChart
        data={historicalData}
        theme={theme}
        selectedPair={selectedPair}
        onTimeRangeChange={setTimeRange}
        timeRange={timeRange}
      />

      {/* Loading/Live indicator */}
      <div
        className={`absolute bottom-4 left-4 ${
          theme === "dark" ? "bg-slate-800" : "bg-white"
        } rounded-lg shadow-lg px-4 py-2 text-sm`}
      >
        <div className="flex items-center gap-2">
          <div
            className={`w-2 h-2 ${
              isLoading ? "bg-yellow-500" : "bg-green-500"
            } rounded-full ${isLoading ? "animate-pulse" : "animate-pulse"}`}
          ></div>
          <span>
            {isLoading ? "Measuring Latencies..." : "Live Monitoring Active"}
          </span>
        </div>
        <div className="text-xs text-gray-500 mt-1">
          Updates every 10 seconds
        </div>
      </div>
    </main>
  );
}
