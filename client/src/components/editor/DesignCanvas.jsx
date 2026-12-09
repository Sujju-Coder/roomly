import React, { useState, useRef, useMemo } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, RoundedBox, Environment, ContactShadows } from '@react-three/drei';
import { RotateCw, Footprints, Eye, Compass, ArrowDownToDot, Magnet } from 'lucide-react';
import { useRoomlyStore } from '../../store/useRoomlyStore';

const CAMERA_PRESETS = {
  CORNER: { pos: [4.3, 3.1, 4.7], target: [0, 0.7, -0.3] },
  EYE: { pos: [2.6, 1.55, 2.8], target: [-0.4, 1.1, -1.2] },
  TOPDOWN: { pos: [0.01, 6.8, 0.6], target: [0, 0, -0.2] },
};

function FurnitureMesh({ item, isSelected, onSelect, onStartDrag3D }) {
  const color = item.colorHex || '#E5DEC9';
  const scale = [item.scaleX || 1, item.scaleY || 1, item.scaleZ || 1];

  const tubWallGeo = useMemo(() => {
    const makeStadium = (w, d) => {
      const shape = new THREE.Shape();
      const r = d / 2;
      const straight = Math.max(0.01, w / 2 - r);
      shape.absarc(-straight, 0, r, Math.PI / 2, (3 * Math.PI) / 2, false);
      shape.absarc(straight, 0, r, -Math.PI / 2, Math.PI / 2, false);
      shape.closePath();
      return shape;
    };

    const outer = makeStadium(1.72, 0.84);
    const inner = makeStadium(1.54, 0.66);
    outer.holes.push(inner);

    const geo = new THREE.ExtrudeGeometry(outer, {
      depth: 0.54,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 4,
      curveSegments: 32,
    });
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, []);

  const tubWaterGeo = useMemo(() => {
    const shape = new THREE.Shape();
    const w = 1.52;
    const d = 0.64;
    const r = d / 2;
    const straight = Math.max(0.01, w / 2 - r);
    shape.absarc(-straight, 0, r, Math.PI / 2, (3 * Math.PI) / 2, false);
    shape.absarc(straight, 0, r, -Math.PI / 2, Math.PI / 2, false);
    shape.closePath();
    const geo = new THREE.ShapeGeometry(shape, 32);
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, []);

  const handlePointerDown = (e) => {
    e.stopPropagation();
    onSelect(item.id);
    onStartDrag3D(item.id);
  };

  if (item.category === 'Bed') {
    return (
      <group
        position={[item.posX, 0, item.posZ]}
        rotation={[0, item.rotY || 0, 0]}
        scale={scale}
        onPointerDown={handlePointerDown}
      >
        {/* Timber Bed Frame */}
        <RoundedBox args={[1.82, 0.24, 2.18]} position={[0, 0.16, 0]} radius={0.03} castShadow receiveShadow>
          <meshStandardMaterial color="#5C4028" roughness={0.6} />
        </RoundedBox>
        {/* Upholstered Tufted Headboard */}
        <RoundedBox args={[1.88, 1.05, 0.16]} position={[0, 0.62, -1.02]} radius={0.05} castShadow>
          <meshStandardMaterial color={color} roughness={0.85} />
        </RoundedBox>
        {/* Plush Mattress */}
        <RoundedBox args={[1.7, 0.24, 2.04]} position={[0, 0.36, 0.03]} radius={0.06} castShadow receiveShadow>
          <meshStandardMaterial color="#FAF8F4" roughness={0.9} />
        </RoundedBox>
        {/* Duvet Blanket */}
        <RoundedBox args={[1.74, 0.14, 1.32]} position={[0, 0.44, 0.38]} radius={0.06} castShadow>
          <meshStandardMaterial color={color} roughness={0.88} />
        </RoundedBox>
        {/* Pillows */}
        {[-0.44, 0.44].map((px, i) => (
          <RoundedBox key={i} args={[0.66, 0.14, 0.42]} position={[px, 0.52, -0.68]} rotation={[0.2, 0, 0]} radius={0.05} castShadow>
            <meshStandardMaterial color="#FFFFFF" roughness={0.85} />
          </RoundedBox>
        ))}
        {isSelected && (
          <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.35, 1.45, 40]} />
            <meshBasicMaterial color="#1D3B2A" />
          </mesh>
        )}
      </group>
    );
  }

  if (item.category === 'Counter' || item.category === 'Island') {
    const isIsland = item.category === 'Island';
    const w = isIsland ? 1.85 : 2.6;
    const d = isIsland ? 0.85 : 0.68;
    return (
      <group
        position={[item.posX, 0, item.posZ]}
        rotation={[0, item.rotY || 0, 0]}
        scale={scale}
        onPointerDown={handlePointerDown}
      >
        {/* Cabinetry Base */}
        <RoundedBox args={[w, 0.84, d]} position={[0, 0.42, 0]} radius={0.02} castShadow receiveShadow>
          <meshStandardMaterial color={color} roughness={0.5} />
        </RoundedBox>
        {/* Marble / Quartz Countertop */}
        <RoundedBox args={[w + 0.08, 0.05, d + 0.08]} position={[0, 0.865, 0]} radius={0.015} castShadow receiveShadow>
          <meshStandardMaterial color="#FAF8F4" roughness={0.22} />
        </RoundedBox>
        {/* Brass Cabinet Hardware */}
        {[-w * 0.28, 0, w * 0.28].map((hx, i) => (
          <mesh key={i} position={[hx, 0.68, d / 2 + 0.012]}>
            <boxGeometry args={[0.2, 0.02, 0.02]} />
            <meshStandardMaterial color="#C89B3C" metalness={0.8} roughness={0.25} />
          </mesh>
        ))}
        {isSelected && (
          <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.3, 1.4, 36]} />
            <meshBasicMaterial color="#1D3B2A" />
          </mesh>
        )}
      </group>
    );
  }

  if (item.category === 'DiningTable' || item.category === 'Desk') {
    const isDesk = item.category === 'Desk';
    const w = isDesk ? 1.65 : 1.95;
    const d = isDesk ? 0.78 : 0.98;
    const legOffsets = [
      [-w / 2 + 0.1, 0.36, d / 2 - 0.1],
      [w / 2 - 0.1, 0.36, d / 2 - 0.1],
      [-w / 2 + 0.1, 0.36, -d / 2 + 0.1],
      [w / 2 - 0.1, 0.36, -d / 2 + 0.1],
    ];
    return (
      <group
        position={[item.posX, 0, item.posZ]}
        rotation={[0, item.rotY || 0, 0]}
        scale={scale}
        onPointerDown={handlePointerDown}
      >
        {/* Tabletop */}
        <RoundedBox args={[w, 0.06, d]} position={[0, 0.74, 0]} radius={0.02} castShadow receiveShadow>
          <meshStandardMaterial color={color} roughness={0.42} />
        </RoundedBox>
        {/* 4 Tapered Legs */}
        {legOffsets.map(([lx, ly, lz], i) => (
          <mesh key={i} position={[lx, ly, lz]} castShadow>
            <cylinderGeometry args={[0.03, 0.02, 0.72, 12]} />
            <meshStandardMaterial color="#3E2A1A" roughness={0.5} />
          </mesh>
        ))}
        {/* Table Centerpiece or Laptop */}
        {isDesk ? (
          <RoundedBox args={[0.38, 0.02, 0.26]} position={[0, 0.78, -0.05]} radius={0.006} castShadow>
            <meshStandardMaterial color="#27272A" metalness={0.6} roughness={0.3} />
          </RoundedBox>
        ) : (
          <mesh position={[0, 0.82, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.08, 0.14, 20]} />
            <meshStandardMaterial color="#FAF8F4" roughness={0.3} />
          </mesh>
        )}
        {isSelected && (
          <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.15, 1.25, 36]} />
            <meshBasicMaterial color="#1D3B2A" />
          </mesh>
        )}
      </group>
    );
  }

  if (item.category === 'Vanity') {
    return (
      <group
        position={[item.posX, 0, item.posZ]}
        rotation={[0, item.rotY || 0, 0]}
        scale={scale}
        onPointerDown={handlePointerDown}
      >
        <RoundedBox args={[1.45, 0.56, 0.56]} position={[0, 0.52, 0]} radius={0.03} castShadow receiveShadow>
          <meshStandardMaterial color={color} roughness={0.55} />
        </RoundedBox>
        <mesh position={[0, 0.52, 0.282]}>
          <boxGeometry args={[1.4, 0.012, 0.01]} />
          <meshStandardMaterial color="#3E2A1A" roughness={0.6} />
        </mesh>
        {[-0.36, 0.36].map((hx, i) => (
          <mesh key={i} position={[hx, 0.64, 0.29]}>
            <boxGeometry args={[0.18, 0.02, 0.02]} />
            <meshStandardMaterial color="#C89B3C" metalness={0.8} roughness={0.25} />
          </mesh>
        ))}
        <RoundedBox args={[1.52, 0.05, 0.6]} position={[0, 0.82, 0]} radius={0.015} castShadow receiveShadow>
          <meshStandardMaterial color="#FAF8F4" roughness={0.25} />
        </RoundedBox>
        <mesh position={[0, 0.91, 0.03]} castShadow>
          <cylinderGeometry args={[0.24, 0.2, 0.13, 28]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.94, -0.17]} castShadow>
          <cylinderGeometry args={[0.018, 0.022, 0.22, 16]} />
          <meshStandardMaterial color="#C89B3C" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, 1.04, -0.09]} rotation={[Math.PI / 2.4, 0, 0]} castShadow>
          <cylinderGeometry args={[0.014, 0.014, 0.16, 16]} />
          <meshStandardMaterial color="#C89B3C" metalness={0.85} roughness={0.2} />
        </mesh>
        {isSelected && (
          <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.92, 1.02, 36]} />
            <meshBasicMaterial color="#1D3B2A" />
          </mesh>
        )}
      </group>
    );
  }

  if (item.category === 'Bathtub') {
    return (
      <group
        position={[item.posX, 0, item.posZ]}
        rotation={[0, item.rotY || 0, 0]}
        scale={scale}
        onPointerDown={handlePointerDown}
      >
        <mesh geometry={tubWaterGeo} position={[0, 0.06, 0]} receiveShadow>
          <meshStandardMaterial color={color} roughness={0.22} />
        </mesh>
        <mesh geometry={tubWallGeo} position={[0, 0.02, 0]} castShadow receiveShadow>
          <meshStandardMaterial color={color} roughness={0.2} metalness={0.05} />
        </mesh>
        <mesh geometry={tubWaterGeo} position={[0, 0.42, 0]}>
          <meshStandardMaterial color="#BFE3EC" transparent opacity={0.78} roughness={0.1} metalness={0.1} />
        </mesh>
        <mesh position={[-0.56, 0.07, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.016, 0.038, 20]} />
          <meshStandardMaterial color="#C89B3C" metalness={0.85} roughness={0.2} />
        </mesh>
        <RoundedBox args={[0.22, 0.02, 0.88]} position={[0.05, 0.59, 0]} radius={0.006} castShadow>
          <meshStandardMaterial color="#8D5B3C" roughness={0.5} />
        </RoundedBox>
        <mesh position={[-0.78, 0.44, -0.44]} castShadow>
          <cylinderGeometry args={[0.018, 0.024, 0.88, 16]} />
          <meshStandardMaterial color="#C89B3C" metalness={0.85} roughness={0.22} />
        </mesh>
        <mesh position={[-0.78, 0.86, -0.32]} rotation={[Math.PI / 2.2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.014, 0.014, 0.24, 16]} />
          <meshStandardMaterial color="#C89B3C" metalness={0.85} roughness={0.22} />
        </mesh>
        {isSelected && (
          <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.05, 1.15, 36]} />
            <meshBasicMaterial color="#1D3B2A" />
          </mesh>
        )}
      </group>
    );
  }

  if (item.category === 'Sofa') {
    return (
      <group
        position={[item.posX, 0, item.posZ]}
        rotation={[0, item.rotY || 0, 0]}
        scale={scale}
        onPointerDown={handlePointerDown}
      >
        <RoundedBox args={[2.52, 0.1, 0.94]} position={[0, 0.12, 0]} radius={0.02} castShadow>
          <meshStandardMaterial color="#5C4028" roughness={0.6} />
        </RoundedBox>
        {[
          [-1.15, 0.06, 0.38],
          [1.15, 0.06, 0.38],
          [-1.15, 0.06, -0.38],
          [1.15, 0.06, -0.38],
        ].map(([lx, ly, lz], i) => (
          <mesh key={i} position={[lx, ly, lz]} castShadow>
            <cylinderGeometry args={[0.03, 0.02, 0.12, 12]} />
            <meshStandardMaterial color="#3E2A1A" roughness={0.5} />
          </mesh>
        ))}
        <RoundedBox args={[2.56, 0.32, 0.96]} position={[0, 0.31, 0]} radius={0.07} castShadow receiveShadow>
          <meshStandardMaterial color={color} roughness={0.88} />
        </RoundedBox>
        <RoundedBox args={[2.56, 0.52, 0.24]} position={[0, 0.66, -0.36]} radius={0.07} castShadow>
          <meshStandardMaterial color={color} roughness={0.88} />
        </RoundedBox>
        <RoundedBox args={[0.24, 0.44, 0.96]} position={[-1.18, 0.5, 0]} radius={0.06} castShadow>
          <meshStandardMaterial color={color} roughness={0.88} />
        </RoundedBox>
        <RoundedBox args={[0.24, 0.44, 0.96]} position={[1.18, 0.5, 0]} radius={0.06} castShadow>
          <meshStandardMaterial color={color} roughness={0.88} />
        </RoundedBox>
        <RoundedBox args={[0.38, 0.36, 0.14]} position={[-0.85, 0.58, -0.18]} rotation={[0.15, 0.25, 0.1]} radius={0.05} castShadow>
          <meshStandardMaterial color="#1D3B2A" roughness={0.9} />
        </RoundedBox>
        <RoundedBox args={[0.38, 0.36, 0.14]} position={[0.85, 0.58, -0.18]} rotation={[0.15, -0.25, -0.1]} radius={0.05} castShadow>
          <meshStandardMaterial color="#E8B858" roughness={0.9} />
        </RoundedBox>
        {isSelected && (
          <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.55, 1.65, 40]} />
            <meshBasicMaterial color="#1D3B2A" />
          </mesh>
        )}
      </group>
    );
  }

  if (item.category === 'Chair') {
    return (
      <group
        position={[item.posX, 0, item.posZ]}
        rotation={[0, item.rotY || 0, 0]}
        scale={scale}
        onPointerDown={handlePointerDown}
      >
        {[
          [-0.34, 0.12, 0.34],
          [0.34, 0.12, 0.34],
          [-0.34, 0.12, -0.34],
          [0.34, 0.12, -0.34],
        ].map(([lx, ly, lz], i) => (
          <mesh key={i} position={[lx, ly, lz]} castShadow>
            <cylinderGeometry args={[0.025, 0.018, 0.24, 12]} />
            <meshStandardMaterial color="#4A3321" roughness={0.5} />
          </mesh>
        ))}
        <RoundedBox args={[0.88, 0.28, 0.88]} position={[0, 0.34, 0]} radius={0.08} castShadow>
          <meshStandardMaterial color={item.colorHex || '#3D5A47'} roughness={0.85} />
        </RoundedBox>
        <RoundedBox args={[0.88, 0.54, 0.2]} position={[0, 0.68, -0.34]} radius={0.08} castShadow>
          <meshStandardMaterial color={item.colorHex || '#3D5A47'} roughness={0.85} />
        </RoundedBox>
        {isSelected && (
          <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.68, 0.76, 32]} />
            <meshBasicMaterial color="#1D3B2A" />
          </mesh>
        )}
      </group>
    );
  }

  if (item.category === 'Table') {
    return (
      <group
        position={[item.posX, 0, item.posZ]}
        rotation={[0, item.rotY || 0, 0]}
        scale={scale}
        onPointerDown={handlePointerDown}
      >
        <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.64, 0.64, 0.06, 40]} />
          <meshStandardMaterial color={item.colorHex || '#B6895B'} roughness={0.4} metalness={0.05} />
        </mesh>
        <mesh position={[0, 0.21, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.26, 0.4, 28]} />
          <meshStandardMaterial color="#7C5633" roughness={0.48} />
        </mesh>
        <mesh position={[0.12, 0.46, -0.08]} castShadow>
          <cylinderGeometry args={[0.18, 0.16, 0.025, 24]} />
          <meshStandardMaterial color="#F5F2EB" roughness={0.3} />
        </mesh>
        <RoundedBox args={[0.24, 0.035, 0.18]} position={[-0.18, 0.465, 0.12]} rotation={[0, 0.4, 0]} radius={0.006} castShadow>
          <meshStandardMaterial color="#1D3B2A" roughness={0.7} />
        </RoundedBox>
        {isSelected && (
          <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.72, 0.8, 32]} />
            <meshBasicMaterial color="#1D3B2A" />
          </mesh>
        )}
      </group>
    );
  }

  if (item.category === 'Decor') {
    if ((item.posY || 0) > 0.5) {
      return (
        <group
          position={[item.posX, item.posY, item.posZ]}
          rotation={[0, item.rotY || 0, 0]}
          scale={scale}
          onPointerDown={handlePointerDown}
        >
          <RoundedBox args={[0.82, 1.15, 0.05]} position={[0, 0, 0]} radius={0.38} castShadow>
            <meshStandardMaterial color={color} metalness={0.75} roughness={0.25} />
          </RoundedBox>
          <RoundedBox args={[0.74, 1.07, 0.055]} position={[0, 0, 0.005]} radius={0.35}>
            <meshStandardMaterial color="#E6F0F5" metalness={0.85} roughness={0.1} />
          </RoundedBox>
        </group>
      );
    }

    return (
      <group
        position={[item.posX, 0.015, item.posZ]}
        rotation={[0, item.rotY || 0, 0]}
        scale={scale}
        onPointerDown={handlePointerDown}
      >
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[3.4, 2.5]} />
          <meshStandardMaterial color={item.colorHex || '#DDD3C3'} roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.45, 1.52, 4]} />
          <meshStandardMaterial color="#B5A895" roughness={0.95} />
        </mesh>
      </group>
    );
  }

  // Floor Lamp / Lighting
  return (
    <group position={[item.posX, 0, item.posZ]} scale={scale} onPointerDown={handlePointerDown}>
      <mesh position={[0, 0.02, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.22, 0.04, 24]} />
        <meshStandardMaterial color="#B58932" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.82, 0]} castShadow>
        <cylinderGeometry args={[0.025, 0.03, 1.6, 16]} />
        <meshStandardMaterial color="#C89B3C" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0, 1.65, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.34, 0.42, 28]} />
        <meshStandardMaterial color="#FFF6E5" emissive="#FFE4A3" emissiveIntensity={0.5} roughness={0.8} />
      </mesh>
      <pointLight position={[0, 1.6, 0]} intensity={0.85} distance={5.5} color="#FFE2A8" />
    </group>
  );
}

function ArchitecturalDecor() {
  return (
    <group>
      <mesh position={[0, 0.07, -2.92]} receiveShadow>
        <boxGeometry args={[7, 0.14, 0.04]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.5} />
      </mesh>
      <mesh position={[-3.42, 0.07, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[6, 0.14, 0.04]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.5} />
      </mesh>

      {[-0.85, 0.85].map((wx, i) => (
        <group key={i} position={[wx, 2.05, -2.91]}>
          <mesh castShadow>
            <boxGeometry args={[0.72, 0.92, 0.04]} />
            <meshStandardMaterial color="#5C4028" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0, 0.022]}>
            <planeGeometry args={[0.62, 0.82]} />
            <meshStandardMaterial color="#FAF8F4" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0, 0.025]}>
            <circleGeometry args={[0.18, 24]} />
            <meshStandardMaterial color={i === 0 ? '#4A6B56' : '#C89B3C'} roughness={0.85} />
          </mesh>
        </group>
      ))}

      <mesh position={[-3.32, 3.38, -0.3]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 3.2, 16]} />
        <meshStandardMaterial color="#C89B3C" metalness={0.75} roughness={0.25} />
      </mesh>

      <group position={[2.85, 0, -2.45]}>
        <mesh position={[0, 0.24, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.18, 0.48, 24]} />
          <meshStandardMaterial color="#C97B53" roughness={0.75} />
        </mesh>
        <mesh position={[0, 0.65, 0]} castShadow>
          <sphereGeometry args={[0.32, 16, 16]} />
          <meshStandardMaterial color="#2F523D" roughness={0.85} />
        </mesh>
        <mesh position={[0.14, 0.85, 0.08]} castShadow>
          <sphereGeometry args={[0.24, 16, 16]} />
          <meshStandardMaterial color="#4A6B56" roughness={0.85} />
        </mesh>
      </group>
    </group>
  );
}

function RoomScene({
  roomData,
  selectedObjectId,
  onSelectObject,
  autoRotate,
  cameraPreset,
  dragging3DId,
  setDragging3DId,
  onMoveObject3D,
}) {
  const controlsRef = useRef();
  const { camera } = useThree();
  const floorPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), []);
  const intersectVec = useMemo(() => new THREE.Vector3(), []);

  const wallColor = roomData?.walls?.color || '#F5F2EB';
  const floorColor = roomData?.floor?.color || roomData?.flooring?.color || '#C8A782';
  const curtainColor = roomData?.curtains?.color || '#4A5D4E';
  const objects = roomData?.objects || [];

  useFrame((_, delta) => {
    if (controlsRef.current) {
      if (autoRotate && !dragging3DId) {
        controlsRef.current.autoRotate = true;
        controlsRef.current.autoRotateSpeed = 1.4;
      } else {
        controlsRef.current.autoRotate = false;
      }

      if (cameraPreset && CAMERA_PRESETS[cameraPreset] && !dragging3DId) {
        const targetPos = new THREE.Vector3(...CAMERA_PRESETS[cameraPreset].pos);
        const targetLook = new THREE.Vector3(...CAMERA_PRESETS[cameraPreset].target);
        camera.position.lerp(targetPos, Math.min(1, delta * 4));
        controlsRef.current.target.lerp(targetLook, Math.min(1, delta * 4));
      }
      controlsRef.current.update();
    }
  });

  const handleFloorPointerMove = (e) => {
    if (!dragging3DId) return;
    e.stopPropagation();
    if (e.ray.intersectPlane(floorPlane, intersectVec)) {
      onMoveObject3D(dragging3DId, intersectVec.x, intersectVec.z);
    }
  };

  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[5, 8, 5]} intensity={1.15} castShadow shadow-mapSize={[1024, 1024]} />
      <Environment preset="apartment" />

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
        onPointerMove={handleFloorPointerMove}
        onPointerUp={() => setDragging3DId(null)}
      >
        <planeGeometry args={[7, 6]} />
        <meshStandardMaterial color={floorColor} roughness={0.5} />
      </mesh>

      <mesh position={[0, 1.75, -3]} receiveShadow>
        <boxGeometry args={[7, 3.5, 0.14]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} />
      </mesh>

      <mesh position={[-3.5, 1.75, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[6, 3.5, 0.14]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} />
      </mesh>
      <mesh position={[-3.41, 1.85, -0.3]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[2.1, 2.2]} />
        <meshStandardMaterial color="#E6F2F8" emissive="#FFFFFF" emissiveIntensity={0.65} />
      </mesh>
      <mesh position={[-3.34, 1.72, -1.55]} castShadow>
        <boxGeometry args={[0.16, 3.35, 0.55]} />
        <meshStandardMaterial color={curtainColor} roughness={0.92} />
      </mesh>
      <mesh position={[-3.34, 1.72, 0.95]} castShadow>
        <boxGeometry args={[0.16, 3.35, 0.55]} />
        <meshStandardMaterial color={curtainColor} roughness={0.92} />
      </mesh>

      <ArchitecturalDecor />

      {objects.map((obj) => (
        <FurnitureMesh
          key={obj.id}
          item={obj}
          isSelected={selectedObjectId === obj.id}
          onSelect={onSelectObject}
          onStartDrag3D={setDragging3DId}
        />
      ))}

      <ContactShadows position={[0, 0.01, 0]} opacity={0.35} scale={10} blur={2} />
      <OrbitControls
        ref={controlsRef}
        enabled={!dragging3DId}
        enableDamping
        dampingFactor={0.07}
        maxPolarAngle={Math.PI / 2.05}
        minDistance={2.2}
        maxDistance={11}
      />
    </>
  );
}

export default function DesignCanvas() {
  const { activeDesign, viewMode, selectedObjectId, setSelectedObjectId, updateRoomData } = useRoomlyStore();
  const [autoRotate, setAutoRotate] = useState(false);
  const [cameraPreset, setCameraPreset] = useState(null);
  const [snapToGrid, setSnapToGrid] = useState(true);
  const [dragging2DId, setDragging2DId] = useState(null);
  const [dragging3DId, setDragging3DId] = useState(null);
  const planRef = useRef(null);

  if (!activeDesign) return null;
  const { roomData } = activeDesign;
  const dims = roomData?.dimensions || { lengthFt: 14, widthFt: 12 };

  const applySnapAndClamp = (rawX, rawZ) => {
    const step = 0.25;
    const x = snapToGrid ? Math.round(rawX / step) * step : rawX;
    const z = snapToGrid ? Math.round(rawZ / step) * step : rawZ;
    return {
      posX: Math.max(-2.6, Math.min(2.6, Number(x.toFixed(2)))),
      posZ: Math.max(-2.2, Math.min(2.2, Number(z.toFixed(2)))),
    };
  };

  const moveObject = (id, rawX, rawZ) => {
    const { posX, posZ } = applySnapAndClamp(rawX, rawZ);
    updateRoomData((draft) => {
      const target = draft.objects.find((o) => o.id === id);
      if (target) {
        target.posX = posX;
        target.posZ = posZ;
      }
      return draft;
    });
  };

  const handlePlanPointerMove = (e) => {
    if (!dragging2DId || !planRef.current) return;
    const rect = planRef.current.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 5.6;
    const normZ = ((e.clientY - rect.top) / rect.height - 0.5) * 4.8;
    moveObject(dragging2DId, normX, normZ);
  };

  const triggerCameraPreset = (presetKey) => {
    setAutoRotate(false);
    setCameraPreset(presetKey);
    setTimeout(() => setCameraPreset(null), 900);
  };

  return (
    <div
      className={`grid gap-4 ${viewMode === 'SPLIT' ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'}`}
      onPointerUp={() => {
        setDragging2DId(null);
        setDragging3DId(null);
      }}
    >
      {/* 2D FLOOR PLAN PANEL */}
      {(viewMode === '2D' || viewMode === 'SPLIT') && (
        <div
          className={`${
            viewMode === 'SPLIT' ? 'lg:col-span-5' : 'col-span-1'
          } bg-[#FAF8F4] border border-[#E4DEC9] rounded-xl p-4 flex flex-col justify-between min-h-[410px]`}
        >
          <div className="flex items-center justify-between text-xs text-stone-500 mb-2">
            <span className="font-semibold text-[#1D3B2A]">2D Architectural Floor Plan</span>
            <button
              onClick={() => setSnapToGrid((s) => !s)}
              className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold border transition ${
                snapToGrid
                  ? 'bg-[#DCE8D6] border-[#1D3B2A] text-[#1D3B2A]'
                  : 'bg-white border-stone-300 text-stone-500'
              }`}
            >
              <Magnet className="w-3 h-3" /> {snapToGrid ? '0.5ft Snap ON' : 'Free Move'}
            </button>
          </div>

          <div
            ref={planRef}
            onPointerMove={handlePlanPointerMove}
            className="relative flex-1 bg-white border-2 border-stone-800 rounded-md overflow-hidden select-none min-h-[310px]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #f3f0e8 1px, transparent 1px), linear-gradient(to bottom, #f3f0e8 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          >
            <div className="absolute top-1.5 left-1/2 -translate-x-1/2 text-[11px] font-semibold text-stone-600 bg-white/90 px-2 rounded">
              {dims.lengthFt} ft
            </div>
            <div className="absolute left-1.5 top-1/2 -translate-y-1/2 -rotate-90 text-[11px] font-semibold text-stone-600 bg-white/90 px-2 rounded">
              {dims.widthFt} ft
            </div>

            {(roomData?.objects || []).map((obj) => {
              const leftPct = 50 + (obj.posX / 6.2) * 100;
              const topPct = 50 + (obj.posZ / 5.4) * 100;
              const isSelected = selectedObjectId === obj.id;
              const sizeMap = {
                Sofa: 'w-28 h-12 rounded-md',
                Bed: 'w-24 h-28 rounded-md',
                Counter: 'w-32 h-9 rounded-sm',
                Island: 'w-24 h-11 rounded-md',
                DiningTable: 'w-24 h-12 rounded-md',
                Desk: 'w-22 h-10 rounded-md',
                Vanity: 'w-24 h-10 rounded-md',
                Bathtub: 'w-28 h-14 rounded-full',
                Table: 'w-12 h-12 rounded-full',
                Chair: 'w-12 h-12 rounded-lg',
                Decor: (obj.posY || 0) > 0.5 ? 'w-14 h-4 rounded-full' : 'w-36 h-24 rounded-sm opacity-45',
                Lighting: 'w-7 h-7 rounded-full',
              };

              return (
                <div
                  key={obj.id}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    setSelectedObjectId(obj.id);
                    setDragging2DId(obj.id);
                  }}
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                    transform: `translate(-50%, -50%) rotate(${(obj.rotY || 0) * (180 / Math.PI)}deg) scale(${obj.scaleX || 1})`,
                    backgroundColor: obj.colorHex || '#E5DEC9',
                  }}
                  className={`absolute cursor-grab active:cursor-grabbing flex items-center justify-center text-[10px] font-semibold text-stone-800 border transition-shadow ${
                    sizeMap[obj.category] || 'w-12 h-12 rounded'
                  } ${isSelected ? 'border-2 border-[#1D3B2A] ring-2 ring-[#1D3B2A]/30 z-20' : 'border-stone-500/50 z-10'}`}
                >
                  <span className="truncate px-1 bg-white/75 rounded">{obj.category}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-2 flex items-center justify-between text-[11px] text-stone-500">
            <span>Drag in 2D or 3D to reposition</span>
            <span>Real-time Sync Active</span>
          </div>
        </div>
      )}

      {/* 3D INTERACTIVE ROOM VIEWER */}
      {(viewMode === '3D' || viewMode === 'SPLIT') && (
        <div
          className={`${
            viewMode === 'SPLIT' ? 'lg:col-span-7' : 'col-span-1'
          } relative bg-[#EAE4D7] border border-[#E4DEC9] rounded-xl overflow-hidden min-h-[410px]`}
        >
          <Canvas shadows camera={{ position: [4.3, 3.1, 4.7], fov: 45 }}>
            <RoomScene
              roomData={roomData}
              selectedObjectId={selectedObjectId}
              onSelectObject={setSelectedObjectId}
              autoRotate={autoRotate}
              cameraPreset={cameraPreset}
              dragging3DId={dragging3DId}
              setDragging3DId={setDragging3DId}
              onMoveObject3D={moveObject}
            />
          </Canvas>

          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-md text-[11px] font-medium text-stone-700 flex items-center gap-1.5 shadow-sm">
            <Eye className="w-3.5 h-3.5 text-[#1D3B2A]" />
            {dragging3DId ? 'Sliding furniture on floor...' : 'Drag any furniture in 3D • Drag room to orbit'}
          </div>

          <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
            <button
              onClick={() => triggerCameraPreset('CORNER')}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/95 text-stone-800 hover:bg-white shadow-sm"
            >
              <Compass className="w-3.5 h-3.5 text-[#1D3B2A]" /> Corner
            </button>
            <button
              onClick={() => triggerCameraPreset('EYE')}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/95 text-stone-800 hover:bg-white shadow-sm"
            >
              <Footprints className="w-3.5 h-3.5 text-[#1D3B2A]" /> Eye-Level
            </button>
            <button
              onClick={() => triggerCameraPreset('TOPDOWN')}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/95 text-stone-800 hover:bg-white shadow-sm"
            >
              <ArrowDownToDot className="w-3.5 h-3.5 text-[#1D3B2A]" /> Top-Down
            </button>
          </div>

          <div className="absolute bottom-3 right-3">
            <button
              onClick={() => setAutoRotate((v) => !v)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm transition ${
                autoRotate ? 'bg-[#1D3B2A] text-white' : 'bg-white/95 text-stone-800 hover:bg-white'
              }`}
            >
              <RotateCw className="w-3.5 h-3.5" /> 360°
            </button>
          </div>
        </div>
      )}
    </div>
  );
}