# Project Architecture

## Overview

This document explains how the Latency Topology Visualizer is structured and how all components work together.

## Technology Stack

```
┌─────────────────────────────────────────┐
│            Next.js 14 (App Router)      │
│              TypeScript                  │
└─────────────────────────────────────────┘
                    │
        ┌───────────┼───────────┐
        │           │           │
    ┌───▼───┐  ┌───▼───┐  ┌───▼────┐
    │ React │  │Three.js│  │Tailwind│
    │       │  │ @r3f   │  │  CSS   │
    └───────┘  └───────┘  └────────┘
```

## Component Hierarchy

```
app/page.tsx (Main Container)
├── Scene.tsx (3D Canvas)
│   └── Globe.tsx (3D World)
│       ├── Sphere (Earth)
│       ├── Exchange Markers
│       └── Latency Lines
├── ControlPanel.tsx
│   ├── Search Input
│   ├── Provider Filters
│   ├── Exchange List
│   └── Legend
├── MetricsDashboard.tsx
│   └── Performance Stats
└── LatencyChart.tsx
    ├── Time Range Selector
    ├── Statistics
    └── Line Chart (Recharts)
```

## Data Flow

### 1. Initial Load
```
User opens app
    │
    ▼
app/page.tsx loads
    │
    ├─► Load exchanges from lib/data.ts
    ├─► Generate initial latency data
    └─► Generate historical data
    │
    ▼
Render all components with data
```

### 2. Real-time Updates
```
Every 5 seconds:
    │
    ▼
generateLatencyData()
    │
    ▼
Update latencyData state
    │
    ▼
Re-render Globe with new connections
```

### 3. User Interactions
```
User clicks exchange
    │
    ▼
onExchangeSelect() called
    │
    ▼
Update selectedExchange state
    │
    ├─► Highlight marker in Globe
    └─► Update chart title
```

## Key Components Explained

### 1. Globe.tsx
**Purpose**: Renders the 3D Earth with markers and connections

**Key Functions**:
- `latLonToVector3()`: Converts latitude/longitude to 3D coordinates
- `getLatencyColor()`: Returns color based on latency value
- `getProviderColor()`: Returns color based on cloud provider

**3D Objects**:
- Main sphere (Earth): radius 2.0
- Atmosphere: radius 2.1, transparent
- Markers: radius 0.03, positioned on surface
- Lines: connect marker pairs

### 2. Scene.tsx
**Purpose**: Wraps Globe in Three.js Canvas with controls

**Features**:
- OrbitControls for camera manipulation
- Lighting setup (ambient + directional)
- Camera positioning

### 3. ControlPanel.tsx
**Purpose**: UI for filtering and controlling visualization

**State Management**:
- Search query filtering
- Provider toggle filtering
- Connection visibility
- Exchange selection

### 4. LatencyChart.tsx
**Purpose**: Historical latency visualization

**Features**:
- Time range selection (1h, 24h, 7d, 30d)
- Statistics calculation (min, max, avg)
- Responsive line chart

### 5. MetricsDashboard.tsx
**Purpose**: Real-time performance metrics

**Tracked Metrics**:
- FPS (frames per second)
- Average latency
- Active connections count
- Total exchanges count

## State Management

### Main State (app/page.tsx)
```typescript
const [selectedExchange, setSelectedExchange] = useState<string | null>(null);
const [showConnections, setShowConnections] = useState(true);
const [providerFilter, setProviderFilter] = useState<string[]>([]);
const [searchQuery, setSearchQuery] = useState('');
const [theme, setTheme] = useState<'light' | 'dark'>('dark');
const [latencyData, setLatencyData] = useState({});
const [historicalData, setHistoricalData] = useState([]);
const [timeRange, setTimeRange] = useState('24h');
```

### Props Flow
```
page.tsx
  ├─► Scene: exchanges, selectedExchange, latencyData, showConnections
  ├─► ControlPanel: all filter states + setters
  ├─► MetricsDashboard: activeConnections, totalExchanges
  └─► LatencyChart: historicalData, timeRange, selectedPair
```

## Data Models

### Exchange Interface
```typescript
interface Exchange {
  id: string;          // Unique identifier
  name: string;        // Display name
  lat: number;         // Latitude
  lon: number;         // Longitude
  provider: 'AWS' | 'GCP' | 'Azure';
  region: string;      // Cloud region code
}
```

### Latency Data Structure
```typescript
{
  "exchange1-id-exchange2-id": 45.2,  // latency in ms
  "exchange2-id-exchange3-id": 98.7,
  // ... more pairs
}
```

### Historical Data Point
```typescript
interface LatencyData {
  timestamp: string;   // Formatted time
  latency: number;     // Latency value in ms
}
```

## Performance Optimizations

### 1. Dynamic Import
```typescript
const Scene = dynamic(() => import('@/components/Scene'), { 
  ssr: false  // Prevents SSR issues with Three.js
});
```

### 2. Memoization
- `useMemo` for connection calculations in Globe.tsx
- Prevents recalculation on every render

### 3. Efficient Rendering
- Only render visible connections
- Limited geometry complexity (64 segments)
- Throttled updates (5-second intervals)

### 4. Conditional Rendering
- Connections only render when toggled on
- Filtered exchanges reduce rendering load

## Styling Approach

### Tailwind Classes
- Utility-first approach
- Responsive modifiers (md:, lg:, etc.)
- Theme-aware classes (dark:)

### Custom CSS
- Global styles in globals.css
- Scrollbar styling
- Smooth transitions

### Theme System
```typescript
theme === 'dark' 
  ? 'bg-slate-800 text-white' 
  : 'bg-white text-gray-900'
```

## Build Process

### Development
```bash
npm run dev
# Next.js dev server with:
# - Hot reload
# - Fast refresh
# - TypeScript checking
```

### Production
```bash
npm run build
# Creates optimized build:
# - Minified JS/CSS
# - Image optimization
# - Static generation where possible

npm start
# Runs production server
```

## Extension Points

### Adding Real API Integration
1. Replace `generateLatencyData()` with API calls
2. Add API client in `lib/api.ts`
3. Implement error handling and loading states
4. Add data caching layer

### Adding More Exchanges
1. Add entries to `exchanges` array in `lib/data.ts`
2. Include coordinates and provider info
3. System automatically includes them

### Adding New Visualizations
1. Create new component in `components/`
2. Import in `app/page.tsx`
3. Pass necessary data as props
4. Position with absolute positioning

## Testing Considerations

### Component Testing
- Test exchange filtering logic
- Test coordinate conversion
- Test color mapping functions

### Integration Testing
- Test state updates flow correctly
- Test user interactions trigger correct updates
- Test theme switching

### E2E Testing
- Test full user workflows
- Test 3D interaction
- Test responsiveness

## Deployment

### Vercel (Recommended)
```bash
# Push to GitHub
git push

# Connect to Vercel
# Automatic deployments on push
```

### Other Platforms
- Build: `npm run build`
- Output: `.next/` directory
- Serve with Node.js server

## Common Issues & Solutions

### Issue: Three.js SSR Error
**Solution**: Use dynamic import with `ssr: false`

### Issue: Performance Lag
**Solution**: 
- Reduce visible exchanges
- Disable connections
- Lower globe segment count

### Issue: Missing Dependencies
**Solution**: `rm -rf node_modules && npm install`

## Future Architecture Improvements

1. **WebSocket Integration**: Real-time data without polling
2. **State Management Library**: Redux/Zustand for complex state
3. **API Layer**: Separate concerns with dedicated API module
4. **Testing Suite**: Jest + React Testing Library
5. **Storybook**: Component documentation and testing

---

This architecture provides a solid foundation for the current features and allows for easy extension with additional functionality.
