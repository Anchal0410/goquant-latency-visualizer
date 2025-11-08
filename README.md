# Latency Topology Visualizer

A Next.js application that displays a 3D world map visualizing cryptocurrency exchange server locations and real-time/historical latency data across AWS, GCP, and Azure co-location regions.

## Features

### ✅ Core Features
- **3D World Map Display**: Interactive globe with smooth camera controls (rotate, zoom, pan)
- **Exchange Server Locations**: 18 major crypto exchanges plotted on the map
- **Real-time Latency Visualization**: Animated connections with color-coded latency (green <50ms, yellow 50-100ms, red >100ms)
- **Historical Latency Trends**: Time-series charts with statistics (min, max, average)
- **Cloud Provider Regions**: Visual distinction between AWS, GCP, and Azure servers
- **Interactive Controls**: Search, filter by provider, toggle visualizations
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Dark/Light Theme**: Toggle between themes for better viewing experience

### 🎯 Bonus Features Implemented
- ✅ Dark/light theme toggle
- ✅ Performance metrics dashboard (FPS, latency, connections)
- ✅ Real-time data updates every 5 seconds
- ✅ Advanced filtering and search functionality
- ✅ Color-coded provider markers

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **3D Rendering**: Three.js with @react-three/fiber and @react-three/drei
- **Charts**: Recharts
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Prerequisites

- Node.js 18+ 
- npm or yarn package manager

## Installation

1. **Clone or create the project**:
```bash
npx create-next-app@latest latency-visualizer --typescript --tailwind --app --no-src-dir
cd latency-visualizer
```

2. **Install dependencies**:
```bash
npm install three @react-three/fiber @react-three/drei recharts lucide-react
```

3. **Copy all the component files** to their respective locations:
   - `components/Globe.tsx`
   - `components/Scene.tsx`
   - `components/ControlPanel.tsx`
   - `components/LatencyChart.tsx`
   - `components/MetricsDashboard.tsx`
   - `lib/data.ts`
   - `app/page.tsx`
   - `app/layout.tsx`

## Running the Project

1. **Development mode**:
```bash
npm run dev
```

2. **Open your browser** and navigate to:
```
http://localhost:3000
```

3. **Build for production**:
```bash
npm run build
npm start
```

## Project Structure

```
latency-visualizer/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles
├── components/
│   ├── Globe.tsx           # 3D globe with markers
│   ├── Scene.tsx           # Three.js canvas wrapper
│   ├── ControlPanel.tsx    # Filters and controls
│   ├── LatencyChart.tsx    # Historical data chart
│   └── MetricsDashboard.tsx # Performance metrics
├── lib/
│   └── data.ts             # Mock data and generators
├── package.json
└── README.md
```

## Usage Guide

### Navigation
- **Rotate**: Click and drag on the globe
- **Zoom**: Scroll wheel or pinch on mobile
- **Pan**: Right-click and drag (or two-finger drag on mobile)

### Controls
- **Search**: Find specific exchanges by name
- **Filter by Provider**: Toggle AWS, GCP, Azure buttons
- **Show Connections**: Toggle to display/hide latency lines
- **Select Exchange**: Click an exchange in the list to highlight it
- **Theme Toggle**: Switch between dark and light themes

### Charts
- **Time Ranges**: Select 1h, 24h, 7d, or 30d for historical data
- **Statistics**: View min, max, and average latency values

## Data Sources

### Mock Data Implementation
This demo uses **simulated data** for demonstration purposes:

- **Exchange Locations**: 18 hardcoded exchanges across major crypto platforms
- **Latency Data**: Algorithmically generated based on geographic distance
- **Real-time Updates**: Simulated with 5-second intervals
- **Historical Trends**: Generated with sinusoidal patterns and random noise

### Integration with Real APIs (Future Enhancement)
To integrate real latency data, consider these free/open APIs:

1. **Cloudflare Radar API**: Global network performance data
2. **IPinfo.io**: Geolocation and network data
3. **Fast.com API**: Speed test data
4. **Custom Ping Services**: Implement server-side latency measurements

## Performance Optimizations

- Dynamic import of Three.js components to avoid SSR issues
- Efficient connection line rendering (only visible connections)
- Debounced real-time updates (5-second intervals)
- Optimized 3D geometries (64 segments for globe)
- React memo and useMemo for expensive calculations

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Mobile Support

- Touch controls for rotation and zoom
- Responsive UI panels
- Optimized rendering for mobile GPUs

## Known Limitations

1. **Mock Data**: Uses simulated latency data instead of real API calls
2. **Limited Exchanges**: Hardcoded list of 18 exchanges
3. **Simplified Geography**: Basic globe without detailed country borders
4. **No WebGL Fallback**: Requires WebGL support

## Future Enhancements

- [ ] Integration with real latency measurement APIs
- [ ] Detailed country/region boundaries on globe
- [ ] Latency heatmap overlay
- [ ] Network topology visualization
- [ ] Trading volume data flow animation
- [ ] Export functionality for reports
- [ ] User authentication and saved configurations
- [ ] WebSocket for true real-time updates
- [ ] More detailed cloud region information

## Assumptions Made

1. **Latency Calculation**: Simplified based on geographic distance
2. **Exchange Locations**: Approximated based on known data center locations
3. **Cloud Providers**: Assigned based on typical exchange infrastructure
4. **Update Frequency**: 5-second intervals for demo purposes
5. **Data Retention**: Historical data generated on-the-fly (not persisted)

## Troubleshooting

### Three.js SSR Error
If you see errors related to Three.js during build:
- Ensure Scene component is dynamically imported with `{ ssr: false }`

### Performance Issues
- Disable connection lines if experiencing lag
- Reduce number of visible exchanges using filters
- Close other browser tabs/applications

### Build Errors
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run dev
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Author

Created as a demonstration project for cryptocurrency exchange infrastructure visualization.

## Acknowledgments

- Three.js community for excellent 3D rendering library
- Recharts for beautiful chart components
- Crypto exchanges for public infrastructure information
- Tailwind CSS for rapid UI development

---

**Note**: This is a demonstration project using simulated data. For production use, integrate with real latency measurement services and actual exchange API data.
