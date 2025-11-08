# Quick Start Guide

## Setup Instructions

### Option 1: Automatic Setup (Recommended)

1. Make the setup script executable:
```bash
chmod +x setup.sh
./setup.sh
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to: http://localhost:3000

### Option 2: Manual Setup

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open http://localhost:3000 in your browser

## What to Expect

When you open the application, you'll see:

1. **3D Globe** - Interactive world map in the center
2. **Control Panel** (left side) - Search, filters, and exchange list
3. **Metrics Dashboard** (top right) - Real-time system performance
4. **Latency Chart** (bottom right) - Historical data visualization
5. **Live Status** (bottom left) - Connection status indicator

## Features to Try

### Basic Navigation
- **Rotate Globe**: Click and drag
- **Zoom**: Scroll wheel
- **Pan**: Right-click and drag

### Filtering
1. Click on provider buttons (AWS, GCP, Azure) to filter
2. Use the search box to find specific exchanges
3. Toggle "Show Latency Connections" to see/hide lines

### View Historical Data
1. Click any exchange in the list to select it
2. View its historical latency in the chart
3. Change time ranges: 1h, 24h, 7d, 30d

### Theme Toggle
- Click the sun/moon icon to switch between dark and light themes

## Understanding the Visualization

### Marker Colors
- 🟠 **Orange** = AWS
- 🔵 **Blue** = GCP  
- 🔷 **Light Blue** = Azure

### Connection Colors
- 🟢 **Green** = Low latency (<50ms)
- 🟡 **Yellow** = Medium latency (50-100ms)
- 🔴 **Red** = High latency (>100ms)

### Metrics
- **FPS**: Rendering performance
- **Avg Latency**: Average connection latency
- **Connections**: Active connection count
- **Exchanges**: Visible exchange count

## Troubleshooting

### Blank Screen
- Check browser console for errors
- Ensure WebGL is enabled in your browser
- Try a different browser (Chrome/Firefox recommended)

### Performance Issues
- Disable connections (uncheck "Show Latency Connections")
- Filter to fewer providers
- Close unnecessary browser tabs

### Installation Issues
```bash
# Clear everything and start fresh
rm -rf node_modules .next
npm install
npm run dev
```

## Building for Production

```bash
npm run build
npm start
```

The production build will be optimized and ready to deploy.

## Next Steps

1. Explore all the exchanges by searching
2. Try different time ranges in the historical chart
3. Filter by cloud provider to see distribution
4. Watch the real-time latency updates (every 5 seconds)

## Support

For issues or questions:
1. Check the main README.md
2. Review the troubleshooting section
3. Check browser console for errors

Enjoy exploring the visualization! 🎉
