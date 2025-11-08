'use client';

import { useRef, useMemo, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Sphere, Line, Html } from '@react-three/drei';
import * as THREE from 'three';

interface Exchange {
  id: string;
  name: string;
  lat: number;
  lon: number;
  provider: 'AWS' | 'GCP' | 'Azure';
  region: string;
}

interface GlobeProps {
  exchanges: Exchange[];
  selectedExchange: string | null;
  onExchangeSelect: (id: string | null) => void;
  latencyData: { [key: string]: number };
  showConnections: boolean;
  showHeatmap: boolean;
  showDataFlow: boolean;
}

export default function Globe({ 
  exchanges, 
  selectedExchange,
  onExchangeSelect,
  latencyData,
  showConnections,
  showHeatmap,
  showDataFlow
}: GlobeProps) {
  const globeRef = useRef<THREE.Mesh>(null);
  const [hoveredExchange, setHoveredExchange] = useState<string | null>(null);
  const { camera } = useThree();

  // Auto-rotate globe
  useFrame((state) => {
    if (globeRef.current && !selectedExchange) {
      globeRef.current.rotation.y += 0.001;
    }

    // Animate data flow
    if (showDataFlow) {
      state.clock.getElapsedTime();
    }
  });

  // Convert lat/lon to 3D coordinates
  const latLonToVector3 = (lat: number, lon: number, radius: number) => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);

    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);

    return new THREE.Vector3(x, y, z);
  };

  // Generate connection lines with animated flow
  const connections = useMemo(() => {
    if (!showConnections) return [];
    
    const lines = [];
    for (let i = 0; i < exchanges.length; i++) {
      for (let j = i + 1; j < exchanges.length; j++) {
        const start = latLonToVector3(exchanges[i].lat, exchanges[i].lon, 2.05);
        const end = latLonToVector3(exchanges[j].lat, exchanges[j].lon, 2.05);
        
        const key = `${exchanges[i].id}-${exchanges[j].id}`;
        const latency = latencyData[key] || Math.random() * 200;
        
        lines.push({
          start,
          end,
          latency,
          key,
          fromExchange: exchanges[i],
          toExchange: exchanges[j]
        });
      }
    }
    return lines;
  }, [exchanges, latencyData, showConnections]);

  const getLatencyColor = (latency: number) => {
    if (latency < 50) return '#22c55e'; // green
    if (latency < 100) return '#eab308'; // yellow
    return '#ef4444'; // red
  };

  const getProviderColor = (provider: string) => {
    switch (provider) {
      case 'AWS': return '#FF9900';
      case 'GCP': return '#4285F4';
      case 'Azure': return '#0078D4';
      default: return '#ffffff';
    }
  };

  return (
    <group>
      {/* Globe */}
      <Sphere ref={globeRef} args={[2, 64, 64]}>
        <meshStandardMaterial
          color="#1e293b"
          roughness={0.8}
          metalness={0.2}
        />
      </Sphere>

      {/* Atmosphere glow */}
      <Sphere args={[2.1, 64, 64]}>
        <meshBasicMaterial
          color="#3b82f6"
          transparent
          opacity={0.1}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Heatmap overlay */}
      {showHeatmap && (
        <Sphere args={[2.02, 64, 64]}>
          <meshBasicMaterial
            color="#ff0000"
            transparent
            opacity={0.2}
            side={THREE.FrontSide}
          />
        </Sphere>
      )}

      {/* Exchange markers with hover and click */}
      {exchanges.map((exchange) => {
        const position = latLonToVector3(exchange.lat, exchange.lon, 2.05);
        const isSelected = selectedExchange === exchange.id;
        const isHovered = hoveredExchange === exchange.id;
        
        return (
          <group key={exchange.id}>
            <Sphere 
              position={position} 
              args={[isHovered ? 0.04 : 0.03, 16, 16]}
              onPointerOver={() => setHoveredExchange(exchange.id)}
              onPointerOut={() => setHoveredExchange(null)}
              onClick={() => onExchangeSelect(isSelected ? null : exchange.id)}
            >
              <meshStandardMaterial
                color={getProviderColor(exchange.provider)}
                emissive={getProviderColor(exchange.provider)}
                emissiveIntensity={isSelected ? 1 : isHovered ? 0.8 : 0.5}
              />
            </Sphere>
            
            {/* Pulse effect for selected */}
            {isSelected && (
              <Sphere position={position} args={[0.06, 16, 16]}>
                <meshBasicMaterial
                  color={getProviderColor(exchange.provider)}
                  transparent
                  opacity={0.3}
                />
              </Sphere>
            )}

            {/* Hover tooltip */}
            {isHovered && (
              <Html position={position} center distanceFactor={8}>
                <div className="bg-slate-800 text-white px-3 py-2 rounded-lg shadow-lg text-sm whitespace-nowrap pointer-events-none">
                  <div className="font-bold">{exchange.name}</div>
                  <div className="text-xs text-gray-300">
                    Provider: {exchange.provider}
                  </div>
                  <div className="text-xs text-gray-300">
                    Region: {exchange.region}
                  </div>
                  <div className="text-xs text-gray-300">
                    Lat: {exchange.lat.toFixed(2)}°, Lon: {exchange.lon.toFixed(2)}°
                  </div>
                </div>
              </Html>
            )}
          </group>
        );
      })}

      {/* Latency connections with animated data flow */}
      {connections.map(({ start, end, latency, key, fromExchange, toExchange }) => (
        <group key={key}>
          <Line
            points={[start, end]}
            color={getLatencyColor(latency)}
            lineWidth={1.5}
            transparent
            opacity={0.5}
          />
          
          {/* Animated data flow particles */}
          {showDataFlow && (
            <DataFlowParticle
              start={start}
              end={end}
              color={getLatencyColor(latency)}
            />
          )}
        </group>
      ))}

      {/* Network topology visualization - connection paths */}
      {selectedExchange && showConnections && (
        <>
          {connections
            .filter(({ fromExchange, toExchange }) => 
              fromExchange.id === selectedExchange || toExchange.id === selectedExchange
            )
            .map(({ start, end, latency, key }) => (
              <Line
                key={`topology-${key}`}
                points={[start, end]}
                color={getLatencyColor(latency)}
                lineWidth={2}
                transparent
                opacity={0.8}
              />
            ))}
        </>
      )}
    </group>
  );
}

// Animated data flow particle component
function DataFlowParticle({ start, end, color }: { start: THREE.Vector3; end: THREE.Vector3; color: string }) {
  const particleRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (particleRef.current) {
      const t = (Math.sin(state.clock.getElapsedTime() * 2) + 1) / 2;
      particleRef.current.position.lerpVectors(start, end, t);
    }
  });

  return (
    <Sphere ref={particleRef} args={[0.015, 8, 8]}>
      <meshBasicMaterial color={color} transparent opacity={0.8} />
    </Sphere>
  );
}
