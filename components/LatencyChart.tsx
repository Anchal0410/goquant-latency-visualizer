"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface LatencyData {
  timestamp: string;
  latency: number;
}

interface LatencyChartProps {
  data: LatencyData[];
  theme: "light" | "dark";
  selectedPair: string;
  onTimeRangeChange: (range: string) => void;
  timeRange: string;
}

export default function LatencyChart({
  data,
  theme,
  selectedPair,
  onTimeRangeChange,
  timeRange,
}: LatencyChartProps) {
  const timeRanges = ["1h", "24h", "7d", "30d"];

  const stats = {
    min: Math.min(...data.map((d) => d.latency)),
    max: Math.max(...data.map((d) => d.latency)),
    avg: data.reduce((sum, d) => sum + d.latency, 0) / data.length,
  };

  return (
    <div
      className={`absolute bottom-4 right-4 ${
        theme === "dark" ? "bg-slate-800" : "bg-white"
      } rounded-lg shadow-lg p-4 w-[500px]`}
    >
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="font-bold">Historical Latency</h3>
          <div className="flex gap-1">
            {timeRanges.map((range) => (
              <button
                key={range}
                onClick={() => onTimeRangeChange(range)}
                className={`px-3 py-1 rounded text-sm ${
                  timeRange === range
                    ? "bg-blue-500 text-white"
                    : theme === "dark"
                    ? "bg-slate-700"
                    : "bg-gray-200"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Pair */}
        {selectedPair && (
          <div className="text-sm text-gray-500">{selectedPair}</div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <div className="text-gray-500">Min</div>
            <div className="font-bold text-green-500">
              {stats.min.toFixed(2)}ms
            </div>
          </div>
          <div>
            <div className="text-gray-500">Avg</div>
            <div className="font-bold text-yellow-500">
              {stats.avg.toFixed(2)}ms
            </div>
          </div>
          <div>
            <div className="text-gray-500">Max</div>
            <div className="font-bold text-red-500">
              {stats.max.toFixed(2)}ms
            </div>
          </div>
        </div>

        {/* Chart */}
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={theme === "dark" ? "#374151" : "#e5e7eb"}
            />
            <XAxis
              dataKey="timestamp"
              stroke={theme === "dark" ? "#9ca3af" : "#6b7280"}
              style={{ fontSize: "12px" }}
            />
            <YAxis
              stroke={theme === "dark" ? "#9ca3af" : "#6b7280"}
              style={{ fontSize: "12px" }}
              label={{
                value: "Latency (ms)",
                angle: -90,
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: theme === "dark" ? "#1e293b" : "#ffffff",
                border: `1px solid ${theme === "dark" ? "#334155" : "#e5e7eb"}`,
                borderRadius: "8px",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="latency"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
              name="Latency (ms)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
