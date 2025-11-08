# 📋 COMMAND CHEAT SHEET

## Essential Commands (Copy & Paste)

### First Time Setup
```bash
# Navigate to project
cd latency-visualizer

# Install all dependencies
npm install

# Start development server
npm run dev

# Open browser to http://localhost:3000
```

### Daily Development
```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Run production build locally
npm start

# Check for code issues
npm run lint
```

### Troubleshooting
```bash
# Clear and reinstall everything
rm -rf node_modules .next package-lock.json
npm install

# Just clear Next.js cache
rm -rf .next
npm run dev

# Update all packages
npm update
```

### Git Commands (If using version control)
```bash
# Initialize git
git init
git add .
git commit -m "Initial commit"

# Connect to GitHub
git remote add origin YOUR_REPO_URL
git push -u origin main
```

### Deployment to Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

## Port Already in Use?
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or run on different port
PORT=3001 npm run dev
```

## Environment Setup (If needed)
```bash
# Check Node.js version (need 18+)
node --version

# Check npm version
npm --version

# Update npm
npm install -g npm@latest
```

## Quick Fixes

### Fix: Module not found
```bash
npm install
```

### Fix: TypeScript errors
```bash
npm run lint
```

### Fix: Build fails
```bash
rm -rf .next
npm run build
```

### Fix: Port in use
```bash
lsof -ti:3000 | xargs kill -9
npm run dev
```

## Project Scripts Explained

| Command | What It Does |
|---------|-------------|
| `npm install` | Installs all dependencies |
| `npm run dev` | Starts development server with hot reload |
| `npm run build` | Creates optimized production build |
| `npm start` | Runs the production build |
| `npm run lint` | Checks code for errors |

## File Locations

| File/Folder | Purpose |
|------------|---------|
| `app/page.tsx` | Main application code |
| `components/` | React components |
| `lib/data.ts` | Exchange data and generators |
| `package.json` | Dependencies list |
| `.next/` | Build output (auto-generated) |
| `node_modules/` | Installed packages (auto-generated) |

## Quick Access URLs

| URL | Description |
|-----|-------------|
| http://localhost:3000 | Main application |
| http://localhost:3000/_next/static | Static assets |

## NPM Package Versions

The project uses these main dependencies:
- `next`: ^14.2.5
- `react`: ^18
- `three`: ^0.167.1
- `@react-three/fiber`: ^8.17.5
- `@react-three/drei`: ^9.111.3
- `recharts`: ^2.12.7
- `lucide-react`: ^0.436.0
- `typescript`: ^5

## Performance Tips

```bash
# Development (faster reload)
npm run dev

# Production (optimized)
npm run build && npm start
```

## Getting Help

1. Check browser console (F12)
2. Check terminal for errors
3. Read README.md for full docs
4. Check ARCHITECTURE.md for technical details

---

**Most Common Workflow:**
```bash
cd latency-visualizer
npm install          # First time only
npm run dev         # Every time you start working
# Code, save, browser auto-refreshes
# Ctrl+C to stop server
```

That's it! 🚀
