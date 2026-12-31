// Custom sets for "George Stratton's Upside-Down World (1896)":
//   1) Bedroom interior centred near (0, 0, 0): bed, nightstands, window, glass of water.
//   2) Upside-down room: same furniture flipped 180 degrees around X axis.
//   3) Props: optical lenses (glasses), calendar (days flipping).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {LOOK_SKY, lookToon, type Tod} from '../../engine/look/look';
import {NOINK} from '../../engine/look/ink';
import {drawWood, drawPlaque} from '../../engine/look/draw';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: 'stratton_upside_down/voice.wav',
  bed: null,
};

const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';

const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => {
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
};
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);

function drawWall(base: string, light: string, dark: string, seed = 7) {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(seed);
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) {
    const x = rnd() * 256, y = rnd() * 256, w = 20 + rnd() * 40, h = 8 + rnd() * 20;
    g.fillStyle = rnd() > 0.5 ? light : dark; g.globalAlpha = 0.2 + rnd() * 0.2;
    g.beginPath(); g.ellipse(x, y, w, h, (rnd() - 0.5) * 0.6, 0, Math.PI * 2); g.fill();
  }
  g.globalAlpha = 1; return tex(c, true);
}

function drawFloor() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(11);
  g.fillStyle = '#e6dcc8'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 6; i++) {
    g.fillStyle = '#d8c9a8'; g.fillRect(0, i * 44, 256, 4);
  }
  for (let i = 0; i < 120; i++) {
    g.fillStyle = rnd() > 0.5 ? '#c9b998' : '#f4ead2'; g.globalAlpha = 0.18;
    g.fillRect(rnd() * 256, rnd() * 256, 2 + rnd() * 6, 2 + rnd() * 3);
  }
  g.globalAlpha = 1; return tex(c, true);
}

function drawGlass() {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.clearRect(0, 0, 256, 256);
  g.fillStyle = '#b8c8e8'; g.beginPath(); g.arc(128, 150, 44, 0, Math.PI * 2); g.fill();
  g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#a8b8c8'; g.beginPath(); g.arc(128, 116, 38, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#8fa8c8'; g.fillRect(112, 200, 32, 32); g.strokeRect(112, 200, 32, 32);
  return tex(c);
}

function drawLenses() {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.clearRect(0, 0, 256, 256);
  g.fillStyle = '#e8e8f8'; g.beginPath(); g.arc(64, 128, 52, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#e8e8f8'; g.beginPath(); g.arc(192, 128, 52, 0, Math.PI * 2); g.fill();
  g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(116, 128); g.lineTo(140, 128); g.stroke();
  g.fillStyle = '#8fa8c8'; g.fillRect(108, 200, 40, 22); g.strokeRect(108, 200, 40, 22);
  return tex(c);
}

function drawCalendar(year: string) {
  const c = cv(512, 640), g = c.getContext('2d')!;
  g.fillStyle = '#f8f1e0'; g.fillRect(0, 0, 512, 640);
  g.lineWidth = 18; g.strokeStyle = INK; g.strokeRect(9, 9, 494, 622);
  g.fillStyle = '#2f6f73'; g.fillRect(18, 18, 476, 128);
  g.fillStyle = '#f8f1e0'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `900 72px ${FONT}`; g.fillText(year, 256, 86);
  g.fillStyle = INK; g.font = `900 34px ${FONT}`; g.fillText('DAYS OF ADAPTATION', 256, 160);
  g.fillStyle = '#c8c0b4';
  for (let row = 0; row < 5; row++) for (let col = 0; col < 7; col++) {
    g.fillRect(60 + col * 56, 220 + row * 66, 44, 50);
  }
  g.fillStyle = INK;
  for (let row = 0; row < 5; row++) for (let col = 0; col < 7; col++) {
    g.fillRect(66 + col * 56, 228 + row * 66, 10, 10);
  }
  return tex(c);
}

export function useSetData() {
  return useMemo(() => {
    const wall = drawWall('#d8c9a8', '#e6dcc8', '#b8a888', 13);
    wall.repeat.set(3, 2);
    const floor = drawFloor(); floor.repeat.set(4, 4);
    const wood = drawWood('#9f683a', {planks: 4, seed: 5});
    const bedCloth = lookToon({color: '#d8a878'});
    const pillow = lookToon({color: '#efe7d6'});
    const blanket = lookToon({color: '#c85a38'});
    const nightstand = lookToon({map: drawWood('#7a523e', {planks: 3, seed: 9})});
    const glass = new THREE.MeshBasicMaterial({map: drawGlass(), transparent: true, alphaTest: 0.3, side: THREE.DoubleSide});
    const lenses = new THREE.MeshBasicMaterial({map: drawLenses(), transparent: true, alphaTest: 0.3, side: THREE.DoubleSide});
    const woodWallTex = drawWood('#8a6a48', {planks: 6, vertical: true, seed: 17});
    woodWallTex.repeat.set(3, 1);
    const woodWall = lookToon({map: woodWallTex});
    const calendarDay = drawCalendar('1896');
    const calendarTex = lookToon({map: calendarDay});
    return {
      wall, floor, wood, bedCloth, pillow, blanket, nightstand, glass, lenses, woodWall,
      calendarDay: calendarTex,
      red: lookToon({color: '#c8432a'}),
      teal: lookToon({color: '#2f6f73'}),
      cream: lookToon({color: '#f4ebd4'}),
      metal: lookToon({color: '#343a48'}),
      blackVoid: new THREE.MeshBasicMaterial({color: '#0c101c'}),
      skyDay: new THREE.MeshBasicMaterial({map: new THREE.DataTexture(new Uint8Array([0,0,0,255, 100,140,200,255]), 2, 1, THREE.RGBAFormat), side: THREE.BackSide, fog: false}),
      capDay: new THREE.MeshBasicMaterial({color: '#2f6fd0', side: THREE.DoubleSide, fog: false}),
    };
  }, []);
}

export type StrattonMats = ReturnType<typeof useSetData>;

const Bed: React.FC<{d: StrattonMats; flipped?: boolean}> = ({d, flipped = false}) => (
  <group position={[0, 0, -1]} rotation={[flipped ? Math.PI : 0, 0, 0]}>
    <mesh material={d.wood} position={[0, 0.18, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.6, 0.08, 1.1]} />
    </mesh>
    <mesh material={d.wood} position={[-0.7, 0.34, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.07, 0.36, 1.1]} />
    </mesh>
    <mesh material={d.wood} position={[0.7, 0.34, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.07, 0.36, 1.1]} />
    </mesh>
    <mesh material={d.blanket} position={[0, 0.44, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.2, 0.14, 0.9]} />
    </mesh>
    <mesh material={d.pillow} position={[-0.35, 0.48, -0.3]} castShadow receiveShadow>
      <boxGeometry args={[0.5, 0.16, 0.6]} />
    </mesh>
  </group>
);

const Nightstand: React.FC<{d: StrattonMats; p: [number, number, number]; flipped?: boolean}> = ({d, p, flipped = false}) => (
  <group position={p} rotation={[flipped ? Math.PI : 0, 0, 0]}>
    <mesh material={d.nightstand} position={[0, 0.34, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.6, 0.68, 0.45]} />
    </mesh>
    <mesh material={d.wood} position={[0, 0.68, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.7, 0.06, 0.55]} />
    </mesh>
    <mesh material={d.glass} position={[0, 0.72, -0.05]} rotation={[0, 0, Math.PI / 4]}>
      <boxGeometry args={[0.12, 0.16, 0.12]} />
    </mesh>
  </group>
);

const Window: React.FC<{d: StrattonMats; p: [number, number, number]; flipped?: boolean}> = ({d, p, flipped = false}) => (
  <group position={p} rotation={[flipped ? Math.PI : 0, 0, 0]}>
    <mesh material={d.woodWall} position={[0, 1.4, -0.05]} castShadow>
      <boxGeometry args={[2.4, 1.8, 0.08]} />
    </mesh>
    <mesh material={d.glass} position={[0, 1.4, 0.02]}>
      <planeGeometry args={[2.0, 1.4]} />
    </mesh>
  </group>
);

const LensesProp: React.FC<{d: StrattonMats; p: [number, number, number]; ry?: number}> = ({d, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh material={d.lenses} position={[0, 0, 0]}>
      <planeGeometry args={[0.5, 0.28]} />
    </mesh>
    <mesh material={d.metal} position={[0, 0, 0.01]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.25, 0.02, 8, 14]} />
    </mesh>
  </group>
);

const CalendarProp: React.FC<{d: StrattonMats; p: [number, number, number]; ry?: number; year?: string}> = ({d, p, ry = 0, year = '1896'}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh material={d.wood} position={[0, 0.65, -0.03]} castShadow>
      <boxGeometry args={[0.1, 1.3, 0.1]} />
    </mesh>
    <mesh material={d.calendarDay} position={[0, 0, 0.01]}>
      <boxGeometry args={[1.05, 1.25, 0.04]} />
    </mesh>
  </group>
);

type P = {d: StrattonMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, cam, tod}) => {
  const th = st.things as {
    flipped?: boolean;
    showLenses?: boolean;
    showCalendar?: boolean;
    showGlass?: boolean;
    calendarYear?: string;
  };
  const flipped = !!th.flipped;
  const year = th.calendarYear ?? '1896';

  return (
    <>
      {/* ==================== BEDROOM / UPSIDE-DOWN ROOM ==================== */}
      <group rotation={[flipped ? Math.PI : 0, 0, 0]}>
        {/* walls */}
        <mesh material={d.wall} position={[0, 1.5, -6]} castShadow receiveShadow>
          <boxGeometry args={[14, 3.4, 0.1]} />
        </mesh>
        <mesh material={d.wall} position={[-7, 1.5, 1]} castShadow receiveShadow>
          <boxGeometry args={[0.1, 3.4, 14]} />
        </mesh>
        <mesh material={d.wall} position={[7, 1.5, 1]} castShadow receiveShadow>
          <boxGeometry args={[0.1, 3.4, 14]} />
        </mesh>
        <mesh material={d.wall} position={[0, 1.5, 8]} castShadow>
          <boxGeometry args={[14, 3.4, 0.1]} />
        </mesh>
        {/* ceiling/floor (swapped when flipped) */}
        <mesh material={d.wall} position={[0, 3.05, 1]} receiveShadow>
          <boxGeometry args={[14, 0.1, 14]} />
        </mesh>
        <mesh material={d.floor} position={[0, -0.05, 1]} receiveShadow>
          <boxGeometry args={[14, 0.1, 14]} />
        </mesh>

        {/* bed */}
        <Bed d={d} flipped={flipped} />

        {/* nightstands */}
        <Nightstand d={d} p={[-2.2, 0, -1.5]} flipped={flipped} />
        <Nightstand d={d} p={[2.2, 0, -1.5]} flipped={flipped} />

        {/* window */}
        <Window d={d} p={[0, 0, -6.1]} flipped={flipped} />

        {/* glass of water (on right nightstand) */}
        <mesh material={d.glass} position={[2.2, 0.72, -1.55]} rotation={[0, 0, flipped ? Math.PI : 0]}>
          <boxGeometry args={[0.14, 0.22, 0.14]} />
        </mesh>

        {/* optical lenses prop */}
        {th.showLenses && (
          <LensesProp d={d} p={[0, 0.55, -1.2]} ry={flipped ? Math.PI : 0} />
        )}

        {/* calendar */}
        {th.showCalendar && (
          <CalendarProp d={d} p={[3.4, 0, -2.8]} ry={0.25} year={year} />
        )}
      </group>
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
