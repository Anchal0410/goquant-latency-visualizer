'use client';

import { Search, Filter, Settings } from 'lucide-react';

interface Exchange {
  id: string;
  name: string;
  provider: 'AWS' | 'GCP' | 'Azure';
}

interface ControlPanelProps {
  exchanges: Exchange[];
  selectedExchange: string | null;
  onExchangeSelect: (id: string | null) => void;
  showConnections: boolean;
  onToggleConnections: () => void;
  showHeatmap: boolean;
  onToggleHeatmap: () => void;
  showDataFlow: boolean;
  onToggleDataFlow: () => void;
  providerFilter: string[];
  onProviderFilterChange: (providers: string[]) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
}

export default function ControlPanel({
  exchanges,
  selectedExchange,
  onExchangeSelect,
  showConnections,
  onToggleConnections,
  showHeatmap,
  onToggleHeatmap,
  showDataFlow,
  onToggleDataFlow,
  providerFilter,
  onProviderFilterChange,
  searchQuery,
  onSearchChange,
  theme,
  onThemeToggle
}: ControlPanelProps) {
  const providers = ['AWS', 'GCP', 'Azure'];

  const toggleProvider = (provider: string) => {
    if (providerFilter.includes(provider)) {
      onProviderFilterChange(providerFilter.filter(p => p !== provider));
    } else {
      onProviderFilterChange([...providerFilter, provider]);
    }
  };

  const filteredExchanges = exchanges.filter(exchange => {
    const matchesSearch = exchange.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesProvider = providerFilter.length === 0 || providerFilter.includes(exchange.provider);
    return matchesSearch && matchesProvider;
  });

  return (
    <div className={`absolute top-4 left-4 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg shadow-lg p-4 w-80 max-h-[80vh] overflow-y-auto`}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Settings size={20} />
            Controls
          </h2>
          <button
            onClick={onThemeToggle}
            className="px-3 py-1 rounded bg-blue-500 text-white text-sm hover:bg-blue-600"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search exchanges..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className={`w-full pl-10 pr-3 py-2 rounded border ${
              theme === 'dark' 
                ? 'bg-slate-700 border-slate-600 text-white' 
                : 'bg-white border-gray-300'
            }`}
          />
        </div>

        {/* Provider Filters */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Filter size={16} />
            <span className="font-semibold text-sm">Cloud Providers</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {providers.map(provider => (
              <button
                key={provider}
                onClick={() => toggleProvider(provider)}
                className={`px-3 py-1 rounded text-sm ${
                  providerFilter.includes(provider)
                    ? provider === 'AWS' ? 'bg-orange-500 text-white'
                      : provider === 'GCP' ? 'bg-blue-500 text-white'
                      : 'bg-sky-600 text-white'
                    : theme === 'dark' ? 'bg-slate-700 text-gray-300' : 'bg-gray-200'
                }`}
              >
                {provider}
              </button>
            ))}
          </div>
        </div>

        {/* Visualization Options */}
        <div>
          <span className="font-semibold text-sm block mb-2">Visualization</span>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showConnections}
                onChange={onToggleConnections}
                className="w-4 h-4"
              />
              <span className="text-sm">Show Latency Connections</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showHeatmap}
                onChange={onToggleHeatmap}
                className="w-4 h-4"
              />
              <span className="text-sm">Show Heatmap Overlay</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showDataFlow}
                onChange={onToggleDataFlow}
                className="w-4 h-4"
              />
              <span className="text-sm">Animate Data Flow</span>
            </label>
          </div>
        </div>

        {/* Exchange List */}
        <div>
          <span className="font-semibold text-sm block mb-2">
            Exchanges ({filteredExchanges.length})
          </span>
          <div className="space-y-1 max-h-60 overflow-y-auto">
            {filteredExchanges.map(exchange => (
              <button
                key={exchange.id}
                onClick={() => onExchangeSelect(
                  selectedExchange === exchange.id ? null : exchange.id
                )}
                className={`w-full text-left px-3 py-2 rounded text-sm ${
                  selectedExchange === exchange.id
                    ? 'bg-blue-500 text-white'
                    : theme === 'dark' ? 'bg-slate-700 hover:bg-slate-600' : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                <div className="font-medium">{exchange.name}</div>
                <div className="text-xs opacity-75">{exchange.provider}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div>
          <span className="font-semibold text-sm block mb-2">Latency Legend</span>
          <div className="space-y-1 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span>&lt; 50ms (Low)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span>50-100ms (Medium)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span>&gt; 100ms (High)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
