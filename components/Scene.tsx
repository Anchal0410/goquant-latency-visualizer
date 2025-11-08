'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import Globe from './Globe';

interface Exchange {
  id: string;
  name: string;
  lat: number;
  lon: number;
  provider: 'AWS' | 'GCP' | 'Azure';
  region: string;
}

interface SceneProps {
  exchanges: Exchange[];
  selectedExchange: string | null;
  onExchangeSelect: (id: string | null) => void;
  latencyData: { [key: string]: number };
  showConnections: boolean;
  showHeatmap: boolean;
  showDataFlow: boolean;
}

export default function Scene({ 
  exchanges, 
  selectedExchange,
  onExchangeSelect,
  latencyData,
  showConnections,
  showHeatmap,
  showDataFlow
}: SceneProps) {
  return (
    <Canvas className="w-full h-full">
      <PerspectiveCamera makeDefault position={[0, 0, 6]} />
      <OrbitControls 
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={3}
        maxDistance={10}
      />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <Globe 
        exchanges={exchanges}
        selectedExchange={selectedExchange}
        onExchangeSelect={onExchangeSelect}
        latencyData={latencyData}
        showConnections={showConnections}
        showHeatmap={showHeatmap}
        showDataFlow={showDataFlow}
      />
    </Canvas>
  );
}
