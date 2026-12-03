import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Box, RotateCcw, Scissors } from 'lucide-react';
import { CATEGORY_META } from '../data/vehicles';
import type { SubsystemCategory, VehicleComponent, VehicleModel } from '../types/engineering';
import { soundFx } from '../utils/soundFx';

interface Vehicle3DViewportProps {
  vehicle: VehicleModel;
  selectedId: string;
  explodePct: number;
  xrayMode: boolean;
  categoryFilter: SubsystemCategory | 'all';
  onSelectComponent: (id: string) => void;
}

interface PartEntry {
  comp: VehicleComponent;
  group: THREE.Group;
  meshes: THREE.Mesh[];
  basePos: THREE.Vector3;
  explodeVec: THREE.Vector3;
  baseColor: THREE.Color;
}

function getPartGeometry(
  vehicle: VehicleModel,
  comp: VehicleComponent,
  index: number
): {
  geometries: Array<{ geo: THREE.BufferGeometry; pos: [number, number, number]; rot?: [number, number, number] }>;
  basePos: [number, number, number];
  explodeVec: [number, number, number];
  metalness: number;
  roughness: number;
} {
  const id = comp.id;

  // Map authentic 3D engineering assemblies for each domain/component
  if (vehicle.domain === 'aircraft') {
    const isU2 = vehicle.id === 'u2s-dragon-lady';
    if (id.includes('nose') || id.includes('radome') || id.includes('apg77')) {
      const geo = new THREE.ConeGeometry(0.44, 1.45, 24);
      return {
        geometries: [{ geo, pos: [0, 0, 0], rot: [0, 0, Math.PI / 2] }],
        basePos: [-3.1, 0.1, 0],
        explodeVec: [-1.8, 0.1, 0],
        metalness: 0.35,
        roughness: 0.45,
      };
    }
    if (id.includes('cockpit')) {
      const geo = new THREE.CapsuleGeometry(0.32, 0.75, 10, 20);
      return {
        geometries: [{ geo, pos: [0, 0, 0], rot: [0, 0, Math.PI / 2] }],
        basePos: [-1.75, 0.42, 0],
        explodeVec: [-0.8, 1.35, 0],
        metalness: 0.78,
        roughness: 0.15,
      };
    }
    if (id.includes('wings') || id.includes('airframe-wings')) {
      const span = isU2 ? 7.8 : 4.2;
      const chord = isU2 ? 0.95 : 2.1;
      const wing = new THREE.BoxGeometry(chord, 0.09, span);
      return {
        geometries: [{ geo: wing, pos: [0, 0, 0] }],
        basePos: [0.25, 0.05, 0],
        explodeVec: [0, 0.4, 0],
        metalness: 0.45,
        roughness: 0.48,
      };
    }
    if (id.includes('superpods')) {
      const pod = new THREE.CapsuleGeometry(0.14, 1.25, 8, 16);
      return {
        geometries: [
          { geo: pod, pos: [0, 0, 1.85], rot: [0, 0, Math.PI / 2] },
          { geo: pod.clone(), pos: [0, 0, -1.85], rot: [0, 0, Math.PI / 2] },
        ],
        basePos: [0.35, -0.22, 0],
        explodeVec: [0, -1.25, 0],
        metalness: 0.4,
        roughness: 0.45,
      };
    }
    if (id.includes('f118') || id.includes('f119')) {
      const cyl = new THREE.CylinderGeometry(0.28, 0.32, 1.85, 24);
      const geoms: Array<{
        geo: THREE.BufferGeometry;
        pos: [number, number, number];
        rot?: [number, number, number];
      }> = isU2
        ? [{ geo: cyl, pos: [0, 0, 0], rot: [0, 0, Math.PI / 2] }]
        : [
            { geo: cyl, pos: [0, 0, 0.34], rot: [0, 0, Math.PI / 2] },
            { geo: cyl.clone(), pos: [0, 0, -0.34], rot: [0, 0, Math.PI / 2] },
          ];
      return {
        geometries: geoms,
        basePos: [1.35, 0.08, 0],
        explodeVec: [1.3, 0.15, 0],
        metalness: 0.85,
        roughness: 0.28,
      };
    }
    if (id.includes('nozzles')) {
      const box = new THREE.BoxGeometry(0.85, 0.28, 0.46);
      return {
        geometries: [
          { geo: box, pos: [0, 0, 0.34] },
          { geo: box.clone(), pos: [0, 0, -0.34] },
        ],
        basePos: [2.65, 0.08, 0],
        explodeVec: [2.05, 0.1, 0],
        metalness: 0.88,
        roughness: 0.26,
      };
    }
    if (id.includes('empennage') || id.includes('canted-tails')) {
      const fin = new THREE.BoxGeometry(1.1, 1.15, 0.09);
      const hStab = new THREE.BoxGeometry(0.75, 0.07, 2.2);
      if (isU2) {
        return {
          geometries: [
            { geo: fin, pos: [0, 0.55, 0] },
            { geo: hStab, pos: [0.1, 0.1, 0] },
          ],
          basePos: [2.75, 0.2, 0],
          explodeVec: [1.9, 1.1, 0],
          metalness: 0.5,
          roughness: 0.42,
        };
      }
      return {
        geometries: [
          { geo: fin, pos: [0, 0.52, 0.58], rot: [0.46, 0, 0] },
          { geo: fin.clone(), pos: [0, 0.52, -0.58], rot: [-0.46, 0, 0] },
          { geo: hStab, pos: [0.25, 0, 0] },
        ],
        basePos: [2.4, 0.2, 0],
        explodeVec: [1.65, 1.15, 0],
        metalness: 0.45,
        roughness: 0.5,
      };
    }
    if (id.includes('fuselage')) {
      const body = new THREE.CylinderGeometry(0.42, 0.42, 4.4, 24);
      return {
        geometries: [{ geo: body, pos: [0, 0, 0], rot: [0, 0, Math.PI / 2] }],
        basePos: [0, 0.1, 0],
        explodeVec: [0, 0, 0],
        metalness: 0.58,
        roughness: 0.42,
      };
    }
    if (id.includes('artumu') || id.includes('cip')) {
      const rack = new THREE.BoxGeometry(0.78, 0.36, 0.52);
      return {
        geometries: [{ geo: rack, pos: [0, 0, 0] }],
        basePos: [-0.95, 0.18, 0],
        explodeVec: [-0.25, 1.65, 0.55],
        metalness: 0.7,
        roughness: 0.32,
      };
    }
    if (id.includes('satcom')) {
      const dome = new THREE.CapsuleGeometry(0.24, 1.4, 10, 18);
      return {
        geometries: [{ geo: dome, pos: [0, 0, 0], rot: [0, 0, Math.PI / 2] }],
        basePos: [-0.2, 0.55, 0],
        explodeVec: [0.25, 1.85, 0],
        metalness: 0.25,
        roughness: 0.52,
      };
    }
    if (id.includes('gear')) {
      const wheel = new THREE.CylinderGeometry(0.22, 0.22, 0.14, 18);
      return {
        geometries: [
          { geo: wheel, pos: [-1.1, 0, 0], rot: [Math.PI / 2, 0, 0] },
          { geo: wheel.clone(), pos: [1.6, 0.06, 0], rot: [Math.PI / 2, 0, 0] },
        ],
        basePos: [0, -0.52, 0],
        explodeVec: [0, -1.65, 0],
        metalness: 0.4,
        roughness: 0.72,
      };
    }
    // Generic internal aircraft bay (Q-bay, weapons bay, ducts, M61A2, fuel)
    const bay = new THREE.BoxGeometry(0.95, 0.26, 0.68);
    const ySign = comp.explodeOffset.y >= 0 ? -1 : 1;
    return {
      geometries: [{ geo: bay, pos: [0, 0, 0] }],
      basePos: [-0.4 + (index % 4) * 0.45, ySign * 0.22, ((index % 3) - 1) * 0.3],
      explodeVec: [comp.explodeOffset.x / 75, -comp.explodeOffset.y / 65, ((index % 3) - 1) * 0.75],
      metalness: 0.62,
      roughness: 0.38,
    };
  }

  if (vehicle.domain === 'tank') {
    if (id.includes('cannon') || id.includes('l55a1')) {
      const barrel = new THREE.CylinderGeometry(0.08, 0.1, 3.6, 18);
      const boreEvac = new THREE.CylinderGeometry(0.14, 0.14, 0.48, 18);
      return {
        geometries: [
          { geo: barrel, pos: [0, 0, 0], rot: [0, 0, Math.PI / 2] },
          { geo: boreEvac, pos: [0.3, 0, 0], rot: [0, 0, Math.PI / 2] },
        ],
        basePos: [-2.65, 0.62, 0],
        explodeVec: [-1.95, 0.35, 0],
        metalness: 0.82,
        roughness: 0.32,
      };
    }
    if (id.includes('turret') || id.includes('wedge-modules')) {
      const turret = new THREE.BoxGeometry(2.55, 0.72, 1.95);
      return {
        geometries: [{ geo: turret, pos: [0, 0, 0] }],
        basePos: [-0.15, 0.6, 0],
        explodeVec: [0, 1.15, 0],
        metalness: 0.48,
        roughness: 0.56,
      };
    }
    if (id.includes('hull')) {
      const hull = new THREE.BoxGeometry(4.6, 0.76, 2.2);
      return {
        geometries: [{ geo: hull, pos: [0, 0, 0] }],
        basePos: [0, -0.08, 0],
        explodeVec: [0, 0, 0],
        metalness: 0.5,
        roughness: 0.58,
      };
    }
    if (id.includes('skirts')) {
      const skirt = new THREE.BoxGeometry(4.4, 0.52, 0.12);
      return {
        geometries: [
          { geo: skirt, pos: [0, 0, 1.24] },
          { geo: skirt.clone(), pos: [0, 0, -1.24] },
        ],
        basePos: [0, -0.35, 0],
        explodeVec: [0, -0.55, 1.15],
        metalness: 0.42,
        roughness: 0.62,
      };
    }
    if (id.includes('suspension') || id.includes('tracks')) {
      const track = new THREE.BoxGeometry(4.5, 0.48, 0.42);
      return {
        geometries: [
          { geo: track, pos: [0, 0, 0.96] },
          { geo: track.clone(), pos: [0, 0, -0.96] },
        ],
        basePos: [0, -0.62, 0],
        explodeVec: [0, -1.45, 0],
        metalness: 0.35,
        roughness: 0.78,
      };
    }
    if (id.includes('agt1500') || id.includes('mtu-diesel')) {
      const eng = new THREE.BoxGeometry(1.35, 0.58, 1.45);
      return {
        geometries: [{ geo: eng, pos: [0, 0, 0] }],
        basePos: [1.52, 0.02, 0],
        explodeVec: [1.75, 0.25, 0],
        metalness: 0.85,
        roughness: 0.28,
      };
    }
    const sub = new THREE.BoxGeometry(0.62, 0.38, 0.58);
    return {
      geometries: [{ geo: sub, pos: [0, 0, 0] }],
      basePos: [comp.explodeOffset.x / 110, 0.92 + (index % 3) * 0.15, ((index % 3) - 1) * 0.48],
      explodeVec: [comp.explodeOffset.x / 85, -comp.explodeOffset.y / 65, ((index % 3) - 1) * 0.65],
      metalness: 0.65,
      roughness: 0.36,
    };
  }

  if (vehicle.domain === 'helicopter') {
    if (id.includes('main-rotor')) {
      const blade = new THREE.BoxGeometry(6.8, 0.05, 0.28);
      const bladeCross = new THREE.BoxGeometry(0.28, 0.05, 6.8);
      return {
        geometries: [
          { geo: blade, pos: [0, 0, 0] },
          { geo: bladeCross, pos: [0, 0, 0] },
        ],
        basePos: [-0.2, 1.32, 0],
        explodeVec: [0, 1.45, 0],
        metalness: 0.45,
        roughness: 0.48,
      };
    }
    if (id.includes('longbow') || id.includes('rotor-head')) {
      const dome = new THREE.CylinderGeometry(0.45, 0.45, 0.34, 20);
      return {
        geometries: [{ geo: dome, pos: [0, 0, 0] }],
        basePos: [-0.2, 1.62, 0],
        explodeVec: [0, 2.05, 0],
        metalness: 0.42,
        roughness: 0.44,
      };
    }
    if (id.includes('mtads') || id.includes('glass-cockpit')) {
      const nose = new THREE.SphereGeometry(0.42, 18, 14);
      return {
        geometries: [{ geo: nose, pos: [0, 0, 0] }],
        basePos: [-2.25, -0.02, 0],
        explodeVec: [-1.75, 0.2, 0],
        metalness: 0.68,
        roughness: 0.25,
      };
    }
    if (id.includes('stub-wings')) {
      const wing = new THREE.BoxGeometry(0.75, 0.12, 2.8);
      return {
        geometries: [{ geo: wing, pos: [0, 0, 0] }],
        basePos: [-0.35, -0.18, 0],
        explodeVec: [0, -1.15, 0],
        metalness: 0.55,
        roughness: 0.42,
      };
    }
    if (id.includes('t700')) {
      const pod = new THREE.CylinderGeometry(0.24, 0.26, 1.35, 18);
      return {
        geometries: [
          { geo: pod, pos: [0, 0, 0.58], rot: [0, 0, Math.PI / 2] },
          { geo: pod.clone(), pos: [0, 0, -0.58], rot: [0, 0, Math.PI / 2] },
        ],
        basePos: [0.35, 0.52, 0],
        explodeVec: [0.45, 0.75, 0.7],
        metalness: 0.85,
        roughness: 0.28,
      };
    }
    if (id.includes('tail-rotor')) {
      const boom = new THREE.CylinderGeometry(0.18, 0.28, 2.6, 16);
      const fin = new THREE.BoxGeometry(0.55, 1.05, 0.1);
      const tailBlades = new THREE.BoxGeometry(0.1, 1.15, 0.12);
      return {
        geometries: [
          { geo: boom, pos: [0, 0, 0], rot: [0, 0, Math.PI / 2] },
          { geo: fin, pos: [1.15, 0.42, 0] },
          { geo: tailBlades, pos: [1.15, 0.55, 0.16] },
        ],
        basePos: [1.95, 0.18, 0],
        explodeVec: [1.85, 0.35, 0],
        metalness: 0.52,
        roughness: 0.45,
      };
    }
    if (id.includes('airframe') || id.includes('cabin-frame')) {
      const body = new THREE.BoxGeometry(3.2, 0.92, 1.05);
      return {
        geometries: [{ geo: body, pos: [0, 0, 0] }],
        basePos: [-0.45, 0.02, 0],
        explodeVec: [0, 0, 0],
        metalness: 0.48,
        roughness: 0.52,
      };
    }
    const sub = new THREE.BoxGeometry(0.75, 0.36, 0.62);
    return {
      geometries: [{ geo: sub, pos: [0, 0, 0] }],
      basePos: [comp.explodeOffset.x / 100, -comp.explodeOffset.y / 140, ((index % 3) - 1) * 0.35],
      explodeVec: [comp.explodeOffset.x / 75, -comp.explodeOffset.y / 65, ((index % 3) - 1) * 0.55],
      metalness: 0.65,
      roughness: 0.36,
    };
  }

  if (vehicle.domain === 'missile') {
    if (id.includes('radome') || id.includes('dsmac')) {
      const nose = new THREE.ConeGeometry(0.38, 1.2, 24);
      return {
        geometries: [{ geo: nose, pos: [0, 0, 0], rot: [0, 0, Math.PI / 2] }],
        basePos: [-3.0, 0, 0],
        explodeVec: [-1.85, 0, 0],
        metalness: 0.28,
        roughness: 0.38,
      };
    }
    if (id.includes('folding-wings')) {
      const wing = new THREE.BoxGeometry(0.55, 0.06, 3.6);
      return {
        geometries: [{ geo: wing, pos: [0, 0, 0] }],
        basePos: [-0.15, 0, 0],
        explodeVec: [0, 1.25, 0],
        metalness: 0.62,
        roughness: 0.38,
      };
    }
    if (id.includes('ramjet-intakes')) {
      const duct = new THREE.BoxGeometry(2.1, 0.24, 0.24);
      return {
        geometries: [
          { geo: duct, pos: [0, -0.34, 0.26] },
          { geo: duct.clone(), pos: [0, -0.34, -0.26] },
        ],
        basePos: [0.35, 0, 0],
        explodeVec: [0, -1.2, 0.65],
        metalness: 0.78,
        roughness: 0.3,
      };
    }
    if (id.includes('tail-fins')) {
      const finV = new THREE.BoxGeometry(0.65, 1.35, 0.05);
      const finH = new THREE.BoxGeometry(0.65, 0.05, 1.35);
      return {
        geometries: [
          { geo: finV, pos: [0, 0, 0] },
          { geo: finH, pos: [0, 0, 0] },
        ],
        basePos: [2.55, 0, 0],
        explodeVec: [1.55, 0.85, 0],
        metalness: 0.68,
        roughness: 0.36,
      };
    }
    if (id.includes('booster') || id.includes('combustor') || id.includes('f107')) {
      const eng = new THREE.CylinderGeometry(0.36, 0.32, 1.35, 24);
      return {
        geometries: [{ geo: eng, pos: [0, 0, 0], rot: [0, 0, Math.PI / 2] }],
        basePos: [2.25, 0, 0],
        explodeVec: [1.85, 0, 0],
        metalness: 0.88,
        roughness: 0.24,
      };
    }
    if (id.includes('airframe') || id.includes('titanium-body')) {
      const body = new THREE.CylinderGeometry(0.38, 0.38, 4.8, 24);
      return {
        geometries: [{ geo: body, pos: [0, 0, 0], rot: [0, 0, Math.PI / 2] }],
        basePos: [0, 0, 0],
        explodeVec: [0, 0, 0],
        metalness: 0.6,
        roughness: 0.38,
      };
    }
    const section = new THREE.CylinderGeometry(0.35, 0.35, 0.72, 20);
    return {
      geometries: [{ geo: section, pos: [0, 0, 0], rot: [0, 0, Math.PI / 2] }],
      basePos: [-1.8 + (index % 5) * 0.82, 0, 0],
      explodeVec: [comp.explodeOffset.x / 70, -comp.explodeOffset.y / 65, ((index % 3) - 1) * 0.55],
      metalness: 0.72,
      roughness: 0.32,
    };
  }

  // Naval ships
  const isCarrier = vehicle.id === 'ford-cvn78';
  if (id.includes('hull')) {
    const hull = new THREE.BoxGeometry(isCarrier ? 7.6 : 6.8, isCarrier ? 0.82 : 0.66, isCarrier ? 1.85 : 1.15);
    return {
      geometries: [{ geo: hull, pos: [0, 0, 0] }],
      basePos: [0, -0.22, 0],
      explodeVec: [0, 0, 0],
      metalness: 0.54,
      roughness: 0.52,
    };
  }
  if (id.includes('flightdeck')) {
    const deck = new THREE.BoxGeometry(7.9, 0.14, 2.55);
    return {
      geometries: [{ geo: deck, pos: [0, 0, 0] }],
      basePos: [0, 0.28, 0],
      explodeVec: [0, 0.85, 0],
      metalness: 0.4,
      roughness: 0.65,
    };
  }
  if (id.includes('island') || id.includes('spy6')) {
    const tower = new THREE.BoxGeometry(isCarrier ? 1.1 : 1.5, isCarrier ? 1.25 : 0.95, 0.85);
    return {
      geometries: [{ geo: tower, pos: [0, 0, 0] }],
      basePos: [isCarrier ? 1.55 : -0.65, isCarrier ? 0.92 : 0.62, isCarrier ? 0.72 : 0],
      explodeVec: [0.35, 1.55, isCarrier ? 0.55 : 0],
      metalness: 0.6,
      roughness: 0.42,
    };
  }
  if (id.includes('emals') || id.includes('aag')) {
    const track = new THREE.BoxGeometry(2.4, 0.08, 0.38);
    return {
      geometries: [{ geo: track, pos: [0, 0, 0] }],
      basePos: [id.includes('emals') ? -2.1 : 2.35, 0.42, -0.25],
      explodeVec: [id.includes('emals') ? -1.4 : 1.4, 1.4, 0],
      metalness: 0.82,
      roughness: 0.24,
    };
  }
  if (id.includes('reactors') || id.includes('cogag')) {
    const block = new THREE.CylinderGeometry(0.42, 0.42, 1.15, 20);
    return {
      geometries: [
        { geo: block, pos: [-0.48, 0, 0] },
        { geo: block.clone(), pos: [0.48, 0, 0] },
      ],
      basePos: [0.25, -0.28, 0],
      explodeVec: [0, -1.55, 0],
      metalness: 0.88,
      roughness: 0.24,
    };
  }
  if (id.includes('shafts')) {
    const shaft = new THREE.CylinderGeometry(0.06, 0.06, 1.85, 12);
    return {
      geometries: [
        { geo: shaft, pos: [0, 0, 0.32], rot: [0, 0, Math.PI / 2] },
        { geo: shaft.clone(), pos: [0, 0, -0.32], rot: [0, 0, Math.PI / 2] },
      ],
      basePos: [2.75, -0.42, 0],
      explodeVec: [1.85, -0.95, 0],
      metalness: 0.9,
      roughness: 0.2,
    };
  }

  const mod = new THREE.BoxGeometry(0.85, 0.42, 0.72);
  return {
    geometries: [{ geo: mod, pos: [0, 0, 0] }],
    basePos: [comp.explodeOffset.x / 75, 0.22 + (index % 3) * 0.2, ((index % 3) - 1) * 0.42],
    explodeVec: [comp.explodeOffset.x / 70, -comp.explodeOffset.y / 65, ((index % 3) - 1) * 0.6],
    metalness: 0.64,
    roughness: 0.38,
  };
}

export const Vehicle3DViewport: React.FC<Vehicle3DViewportProps> = ({
  vehicle,
  selectedId,
  explodePct,
  xrayMode,
  categoryFilter,
  onSelectComponent,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [clipPct, setClipPct] = useState<number>(100);
  const [webglError, setWebglError] = useState<string | null>(null);

  const partEntriesRef = useRef<PartEntry[]>([]);
  const clipPlaneRef = useRef<THREE.Plane>(new THREE.Plane(new THREE.Vector3(-1, 0, 0), 6));
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  const selectedIdRef = useRef(selectedId);
  selectedIdRef.current = selectedId;
  const explodeRef = useRef(explodePct);
  explodeRef.current = explodePct;
  const xrayRef = useRef(xrayMode);
  xrayRef.current = xrayMode;
  const filterRef = useRef(categoryFilter);
  filterRef.current = categoryFilter;
  const onSelectRef = useRef(onSelectComponent);
  onSelectRef.current = onSelectComponent;

  useEffect(() => {
    const host = containerRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglError('WebGL no está disponible en este entorno gráfico. Usa la vista CAD 2D.');
      return;
    }

    setWebglError(null);
    const width = host.clientWidth || 720;
    const height = 430;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.localClippingEnabled = true;
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#080e18');

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(5.4, 3.3, 6.2);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 3.2;
    controls.maxDistance = 14;
    controlsRef.current = controls;

    // Studio Aerospace Lighting
    scene.add(new THREE.AmbientLight('#94a3b8', 0.9));
    const keyLight = new THREE.DirectionalLight('#e0f2fe', 1.9);
    keyLight.position.set(6, 9, 7);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight('#38bdf8', 0.95);
    rimLight.position.set(-7, 4, -6);
    scene.add(rimLight);

    // Calibrated Engineering Grid
    const grid = new THREE.GridHelper(16, 24, '#1e3a5f', '#101f33');
    grid.position.y = -1.4;
    scene.add(grid);

    const clipPlane = clipPlaneRef.current;
    const entries: PartEntry[] = [];
    const clickableMeshes: THREE.Mesh[] = [];

    vehicle.components.forEach((comp, idx) => {
      const catMeta = CATEGORY_META[comp.category];
      const spec = getPartGeometry(vehicle, comp, idx);
      const group = new THREE.Group();
      group.position.set(...spec.basePos);

      const baseColor = new THREE.Color(catMeta.color);
      const meshes: THREE.Mesh[] = [];

      for (const item of spec.geometries) {
        const mat = new THREE.MeshStandardMaterial({
          color: baseColor,
          metalness: spec.metalness,
          roughness: spec.roughness,
          transparent: true,
          opacity: 0.92,
          clippingPlanes: [clipPlane],
          clipShadows: true,
          side: THREE.DoubleSide,
        });
        const mesh = new THREE.Mesh(item.geo, mat);
        mesh.position.set(...item.pos);
        if (item.rot) mesh.rotation.set(...item.rot);
        mesh.userData.componentId = comp.id;
        group.add(mesh);
        meshes.push(mesh);
        clickableMeshes.push(mesh);
      }

      scene.add(group);
      entries.push({
        comp,
        group,
        meshes,
        basePos: new THREE.Vector3(...spec.basePos),
        explodeVec: new THREE.Vector3(...spec.explodeVec),
        baseColor,
      });
    });

    partEntriesRef.current = entries;

    // Raycaster for 3D selection
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (moved > 5) return; // Was dragging orbit, not clicking
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const compId = hits[0].object.userData.componentId as string | undefined;
        if (compId) {
          soundFx.playClick(640, 0.04);
          onSelectRef.current(compId);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);

    const handleResize = () => {
      if (!host) return;
      const w = host.clientWidth || 720;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
    };
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const exp = explodeRef.current / 100;
      const selId = selectedIdRef.current;
      const xray = xrayRef.current;
      const filter = filterRef.current;

      for (const entry of partEntriesRef.current) {
        const target = entry.basePos.clone().addScaledVector(entry.explodeVec, exp);
        entry.group.position.lerp(target, 0.14);

        const isSelected = entry.comp.id === selId;
        const matches = filter === 'all' || entry.comp.category === filter;

        for (const mesh of entry.meshes) {
          const mat = mesh.material as THREE.MeshStandardMaterial;
          if (isSelected) {
            mat.emissive.set('#38bdf8');
            mat.emissiveIntensity = 0.55;
            mat.opacity = 0.98;
          } else {
            mat.emissive.set('#000000');
            mat.emissiveIntensity = 0;
            mat.opacity = !matches ? 0.14 : xray ? 0.28 : 0.92;
          }
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      controls.dispose();
      for (const entry of entries) {
        for (const m of entry.meshes) {
          m.geometry.dispose();
          (m.material as THREE.Material).dispose();
        }
      }
      renderer.dispose();
    };
  }, [vehicle]);

  // Update dynamic clipping plane
  useEffect(() => {
    // clipPct 100 -> plane constant +6 (full visible), 0 -> constant -4.5 (sliced longitudinally)
    clipPlaneRef.current.constant = -4.5 + (clipPct / 100) * 10.5;
  }, [clipPct]);

  const handleResetOrbit = () => {
    if (!cameraRef.current || !controlsRef.current) return;
    cameraRef.current.position.set(5.4, 3.3, 6.2);
    controlsRef.current.target.set(0, 0, 0);
    controlsRef.current.update();
  };

  if (webglError) {
    return (
      <div
        style={{
          border: '1px solid var(--border-blueprint)',
          borderRadius: 'var(--radius-lg)',
          padding: 28,
          background: 'var(--bg-canvas)',
          textAlign: 'center',
          color: 'var(--text-secondary)',
        }}
      >
        {webglError}
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'relative',
        border: '1px solid var(--border-blueprint)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        background: '#080e18',
      }}
    >
      {/* 3D HUD Top Bar */}
      <div
        style={{
          position: 'absolute',
          top: 10,
          left: 12,
          right: 12,
          zIndex: 5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 8,
          pointerEvents: 'none',
        }}
      >
        <span
          className="mono"
          style={{
            fontSize: 10.5,
            padding: '4px 9px',
            borderRadius: 6,
            background: 'rgba(7, 11, 18, 0.88)',
            border: '1px solid var(--border-blueprint)',
            color: 'var(--accent-cyan)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Box size={12} /> VISOR 3D WEBGL PBR · Arrastra para orbitar · Click para inspeccionar
        </span>

        <div
          style={{
            pointerEvents: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(7, 11, 18, 0.9)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 7,
            padding: '4px 10px',
          }}
        >
          <Scissors size={12} color="var(--accent-amber)" />
          <label htmlFor="clip-3d" className="mono" style={{ fontSize: 10.5, color: 'var(--text-secondary)' }}>
            Corte 3D:
          </label>
          <input
            id="clip-3d"
            type="range"
            min={15}
            max={100}
            step={5}
            value={clipPct}
            onChange={(e) => setClipPct(Number(e.target.value))}
            style={{ width: 85 }}
          />
          <button
            type="button"
            onClick={handleResetOrbit}
            title="Restablecer cámara 3D"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              background: 'transparent',
              border: 'none',
              color: 'var(--accent-cyan)',
              fontSize: 11,
              cursor: 'pointer',
            }}
          >
            <RotateCcw size={12} />
          </button>
        </div>
      </div>

      <div ref={containerRef} style={{ width: '100%', height: 430 }} />
    </div>
  );
};
