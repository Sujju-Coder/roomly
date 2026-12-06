import React, { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, RoundedBox, Environment, ContactShadows } from '@react-three/drei';
import { RotateCw, Footprints, Eye } from 'lucide-react';
import { useRoomlyStore } from '../../store/useRoomlyStore';

function FurnitureMesh({ item, isSelected, onSelect }) {
  const color = item.colorHex || '#E5DEC9';
  const scale = [item.scaleX || 1, item.scaleY || 1, item.scaleZ || 1];

  const handleClick = (e) => {
    e.stopPropagation();
    onSelect(item.id);
  };

  if (item.category === 'Sofa') {
    return (
      <group position={[item.posX, 0, item.posZ]} rotation={[0, item.rotY || 0, 0]} scale={scale} onClick={handleClick}>
        <RoundedBox args={[2.6, 0.45, 1.0]} position={[0, 0.25, 0]} radius={0.06} castShadow receiveShadow>
          <meshStandardMaterial color={color} roughness={0.85} />
        </RoundedBox>
        <RoundedBox args={[2.6, 0.55, 0.25]} position={[0, 0.65, -0.38]} radius={0.06} castShadow>
          <meshStandardMaterial color={color} roughness={0.85} />
        </RoundedBox>
        <RoundedBox args={[0.24, 0.45, 1.0]} position={[-1.22, 0.48, 0]} radius={0.05} castShadow>
          <meshStandardMaterial color={color} roughness={0.85} />
        </RoundedBox>
        <RoundedBox args={[0.24, 0.45, 1.0]} position={[1.22, 0.48, 0]} radius={0.05} castShadow>
          <meshStandardMaterial color={color} roughness={0.85} />
        </RoundedBox>
        {isSelected && (
          <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.55, 1.65, 32]} />
            <meshBasicMaterial color="#1D3B2A" />
          </mesh>
        )}
      </group>
    );
  }

  if (item.category === 'Chair') {
    return (
      <group position={[item.posX, 0, item.posZ]} rotation={[0, item.rotY || 0, 0]} scale={scale} onClick={handleClick}>
        <RoundedBox args={[0.9, 0.42, 0.9]} position={[0, 0.28, 0]} radius={0.08} castShadow>
          <meshStandardMaterial color={item.colorHex || '#3D5A47'} roughness={0.8} />
        </RoundedBox>
        <RoundedBox args={[0.9, 0.55, 0.2]} position={[0, 0.65, -0.35]} radius={0.08} castShadow>
          <meshStandardMaterial color={item.colorHex || '#3D5A47'} roughness={0.8} />
        </RoundedBox>
        {isSelected && (
          <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.7, 0.78, 32]} />
            <meshBasicMaterial color="#1D3B2A" />
          </mesh>
        )}
      </group>
    );
  }

  if (item.category === 'Table') {
    return (
      <group position={[item.posX, 0, item.posZ]} rotation={[0, item.rotY || 0, 0]} scale={scale} onClick={handleClick}>
        <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.62, 0.62, 0.07, 32]} />
          <meshStandardMaterial color={item.colorHex || '#B6895B'} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.21, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.28, 0.4, 24]} />
          <meshStandardMaterial color="#8F653C" roughness={0.5} />
        </mesh>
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
    return (
      <mesh
        position={[item.posX, 0.015, item.posZ]}
        rotation={[-Math.PI / 2, 0, item.rotY || 0]}
        scale={scale}
        receiveShadow
        onClick={handleClick}
      >
        <planeGeometry args={[3.4, 2.5]} />
        <meshStandardMaterial color={item.colorHex || '#DDD3C3'} roughness={0.95} />
      </mesh>
    );
  }

  // Floor Lamp / Lighting
  return (
    <group position={[item.posX, 0, item.posZ]} scale={scale} onClick={handleClick}>
      <mesh position={[0, 0.8, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.04, 1.6, 16]} />
        <meshStandardMaterial color="#C89B3C" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.65, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.34, 0.42, 24]} />
        <meshStandardMaterial color="#FFF6E5" emissive="#FFE4A3" emissiveIntensity={0.45} />
      </mesh>
      <pointLight position={[0, 1.6, 0]} intensity={0.8} distance={5} color="#FFE2A8" />
    </group>
  );
}

function RoomScene({ roomData, selectedObjectId, onSelectObject, autoRotate }) {
  const controlsRef = useRef();
  const wallColor = roomData?.walls?.color || '#F5F2EB';
  const floorColor = roomData?.flooring?.color || '#C8A782';
  const curtainColor = roomData?.curtains?.color || '#4A5D4E';
  const objects = roomData?.objects || [];

  useFrame(() => {
    if (controlsRef.current && autoRotate) {
      controlsRef.current.autoRotate = true;
      controlsRef.current.autoRotateSpeed = 1.4;
      controlsRef.current.update();
    } else if (controlsRef.current) {
      controlsRef.current.autoRotate = false;
    }
  });

  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[5, 8, 5]} intensity={1.1} castShadow shadow-mapSize={[1024, 1024]} />
      <Environment preset="apartment" />

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[7, 6]} />
        <meshStandardMaterial color={floorColor} roughness={0.55} />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 1.75, -3]} receiveShadow>
        <boxGeometry args={[7, 3.5, 0.14]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} />
      </mesh>

      {/* Left Wall with Window & Curtains */}
      <mesh position={[-3.5, 1.75, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[6, 3.5, 0.14]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} />
      </mesh>
      {/* Window Pane */}
      <mesh position={[-3.41, 1.85, -0.3]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[2.1, 2.2]} />
        <meshStandardMaterial color="#E6F2F8" emissive="#FFFFFF" emissiveIntensity={0.6} />
      </mesh>
      {/* Floor-to-ceiling Curtains */}
      <mesh position={[-3.34, 1.72, -1.55]} castShadow>
        <boxGeometry args={[0.16, 3.4, 0.55]} />
        <meshStandardMaterial color={curtainColor} roughness={0.9} />
      </mesh>
      <mesh position={[-3.34, 1.72, 0.95]} castShadow>
        <boxGeometry args={[0.16, 3.4, 0.55]} />
        <meshStandardMaterial color={curtainColor} roughness={0.9} />
      </mesh>

      {/* Furniture Objects */}
      {objects.map((obj) => (
        <FurnitureMesh
          key={obj.id}
          item={obj}
          isSelected={selectedObjectId === obj.id}
          onSelect={onSelectObject}
        />
      ))}

      <ContactShadows position={[0, 0.01, 0]} opacity={0.35} scale={10} blur={2} />
      <OrbitControls ref={controlsRef} maxPolarAngle={Math.PI / 2.05} minDistance={2.5} maxDistance={11} />
    </>
  );
}

export default function DesignCanvas() {
  const { activeDesign, viewMode, selectedObjectId, setSelectedObjectId, updateRoomData } = useRoomlyStore();
  const [autoRotate, setAutoRotate] = useState(false);
  const [draggingId, setDraggingId] = useState(null);
  const planRef = useRef(null);

  if (!activeDesign) return null;
  const { roomData } = activeDesign;
  const dims = roomData?.dimensions || { lengthFt: 14, widthFt: 12 };

  const handlePlanPointerMove = (e) => {
    if (!draggingId || !planRef.current) return;
    const rect = planRef.current.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 5.6;
    const normZ = ((e.clientY - rect.top) / rect.height - 0.5) * 4.8;
    const clampedX = Math.max(-2.6, Math.min(2.6, Number(normX.toFixed(2))));
    const clampedZ = Math.max(-2.2, Math.min(2.2, Number(normZ.toFixed(2))));

    updateRoomData((draft) => {
      const target = draft.objects.find((o) => o.id === draggingId);
      if (target) {
        target.posX = clampedX;
        target.posZ = clampedZ;
      }
      return draft;
    });
  };

  return (
    <div
      className={`grid gap-4 ${viewMode === 'SPLIT' ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'}`}
      onPointerUp={() => setDraggingId(null)}
    >
      {/* 2D FLOOR PLAN PANEL */}
      {(viewMode === '2D' || viewMode === 'SPLIT') && (
        <div
          className={`${
            viewMode === 'SPLIT' ? 'lg:col-span-5' : 'col-span-1'
          } bg-[#FAF8F4] border border-[#E4DEC9] rounded-xl p-4 flex flex-col justify-between min-h-[380px]`}
        >
          <div className="flex items-center justify-between text-xs text-stone-500 mb-2">
            <span className="font-semibold text-[#1D3B2A]">2D Architectural Floor Plan</span>
            <span>Drag items to reposition</span>
          </div>

          <div
            ref={planRef}
            onPointerMove={handlePlanPointerMove}
            className="relative flex-1 bg-white border-2 border-stone-800 rounded-md overflow-hidden select-none min-h-[290px]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #f3f0e8 1px, transparent 1px), linear-gradient(to bottom, #f3f0e8 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          >
            {/* Dimension Labels */}
            <div className="absolute top-1.5 left-1/2 -translate-x-1/2 text-[11px] font-semibold text-stone-600 bg-white/90 px-2 rounded">
              {dims.lengthFt} ft
            </div>
            <div className="absolute left-1.5 top-1/2 -translate-y-1/2 -rotate-90 text-[11px] font-semibold text-stone-600 bg-white/90 px-2 rounded">
              {dims.widthFt} ft
            </div>

            {/* Interactive 2D Furniture Footprints */}
            {(roomData?.objects || []).map((obj) => {
              const leftPct = 50 + (obj.posX / 6.2) * 100;
              const topPct = 50 + (obj.posZ / 5.4) * 100;
              const isSelected = selectedObjectId === obj.id;
              const sizeMap = {
                Sofa: 'w-28 h-12 rounded-md',
                Table: 'w-12 h-12 rounded-full',
                Chair: 'w-12 h-12 rounded-lg',
                Decor: 'w-36 h-24 rounded-sm opacity-45',
                Lighting: 'w-7 h-7 rounded-full',
              };

              return (
                <div
                  key={obj.id}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    setSelectedObjectId(obj.id);
                    setDraggingId(obj.id);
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
            <span>Scale: 1 sq = 1 ft</span>
            <span>Real-time 3D Sync Active</span>
          </div>
        </div>
      )}

      {/* 3D INTERACTIVE ROOM VIEWER */}
      {(viewMode === '3D' || viewMode === 'SPLIT') && (
        <div
          className={`${
            viewMode === 'SPLIT' ? 'lg:col-span-7' : 'col-span-1'
          } relative bg-[#EAE4D7] border border-[#E4DEC9] rounded-xl overflow-hidden min-h-[380px]`}
        >
          <Canvas shadows camera={{ position: [4.2, 3.1, 4.6], fov: 46 }}>
            <RoomScene
              roomData={roomData}
              selectedObjectId={selectedObjectId}
              onSelectObject={setSelectedObjectId}
              autoRotate={autoRotate}
            />
          </Canvas>

          {/* Bottom-right 360° & Walkthrough controls matching UI */}
          <div className="absolute bottom-3 right-3 flex items-center gap-2">
            <button
              onClick={() => setAutoRotate((v) => !v)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm transition ${
                autoRotate ? 'bg-[#1D3B2A] text-white' : 'bg-white/95 text-stone-800 hover:bg-white'
              }`}
            >
              <RotateCw className="w-3.5 h-3.5" /> 360°
            </button>
            <button
              onClick={() => setAutoRotate(false)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/95 text-stone-800 hover:bg-white shadow-sm"
            >
              <Footprints className="w-3.5 h-3.5" /> Walkthrough
            </button>
          </div>

          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-md text-[11px] font-medium text-stone-700 flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5 text-[#1D3B2A]" /> Click any item to customize • Drag to orbit
          </div>
        </div>
      )}
    </div>
  );
}