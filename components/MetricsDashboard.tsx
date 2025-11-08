'use client';

import { Activity, Zap, TrendingUp, Server } from 'lucide-react';
import { useEffect, useState } from 'react';

interface MetricsDashboardProps {
  theme: 'light' | 'dark';
  activeConnections: number;
  totalExchanges: number;
}

export default function MetricsDashboard({ 
  theme, 
  activeConnections,
  totalExchanges 
}: MetricsDashboardProps) {
  const [fps, setFps] = useState(60);
  const [avgLatency, setAvgLatency] = useState(0);

  useEffect(() => {
    // Simulate FPS monitoring
    const fpsInterval = setInterval(() => {
      setFps(55 + Math.random() * 10);
    }, 1000);

    // Simulate average latency calculation
    const latencyInterval = setInterval(() => {
      setAvgLatency(40 + Math.random() * 40);
    }, 5000);

    return () => {
      clearInterval(fpsInterval);
      clearInterval(latencyInterval);
    };
  }, []);

  const metrics = [
    { 
      icon: Activity, 
      label: 'FPS', 
      value: fps.toFixed(0), 
      color: 'text-green-500',
      bgColor: theme === 'dark' ? 'bg-green-500/10' : 'bg-green-50'
    },
    { 
      icon: Zap, 
      label: 'Avg Latency', 
      value: `${avgLatency.toFixed(0)}ms`, 
      color: 'text-yellow-500',
      bgColor: theme === 'dark' ? 'bg-yellow-500/10' : 'bg-yellow-50'
    },
    { 
      icon: TrendingUp, 
      label: 'Connections', 
      value: activeConnections.toString(), 
      color: 'text-blue-500',
      bgColor: theme === 'dark' ? 'bg-blue-500/10' : 'bg-blue-50'
    },
    { 
      icon: Server, 
      label: 'Exchanges', 
      value: totalExchanges.toString(), 
      color: 'text-purple-500',
      bgColor: theme === 'dark' ? 'bg-purple-500/10' : 'bg-purple-50'
    }
  ];

  return (
    <div className={`absolute top-4 right-4 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg shadow-lg p-4`}>
      <h3 className="font-bold mb-3 flex items-center gap-2">
        <Activity size={18} />
        System Metrics
      </h3>
      <div className="grid grid-cols-2 gap-3">
        {metrics.map((metric, index) => (
          <div 
            key={index}
            className={`${metric.bgColor} rounded-lg p-3`}
          >
            <div className="flex items-center gap-2 mb-1">
              <metric.icon size={16} className={metric.color} />
              <span className="text-xs text-gray-500">{metric.label}</span>
            </div>
            <div className={`text-xl font-bold ${metric.color}`}>
              {metric.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
