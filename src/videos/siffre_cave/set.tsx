// Custom sets for "Michel Siffre's 63-Day Cave Experiment":
//   1) Deep Alpine cave interior centred near (0, 0, 0): rock walls/arch/stalactites, camp cot,
//      wooden crate table with glowing expedition lantern & field telephone, crossed-out sun/clock/calendar
//      icons, glowing bio-clock dial & sleep-wave board.
//   2) Outside Alpine expedition camp centred near (48, 0, 0): painted mountain sky, snow-capped Alps
//      peaks, pine trees, stone cliff with dark cave mouth, striped expedition tent, radio table with
//      field phone & cable running into the cave, flip-calendar signboard (Sept 14 vs Aug 20),
//      big brass biological clock & scientific sleep-cycle board.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {LOOK_SKY, lookToon, type Tod} from '../../engine/look/look';
import {NOINK} from '../../engine/look/ink';
import {drawWood, drawPlaque} from '../../engine/look/draw';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: 'siffre_cave/voice.wav',
  bed: null,
};

const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';

const cv = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};
const tex = (c: HTMLCanvasElement, rep = false) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);

function drawRock(base: string, light: string, dark: string, seed = 7) {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(seed);
  g.fillStyle = base;
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 65; i++) {
    const x = rnd() * 256, y = rnd() * 256, w = 22 + rnd() * 52, h = 10 + rnd() * 28;
    g.fillStyle = rnd() > 0.45 ? dark : light;
    g.globalAlpha = 0.24 + rnd() * 0.2;
    g.beginPath();
    g.ellipse(x, y, w, h, (rnd() - 0.5) * 0.6, 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 0.26;
  g.strokeStyle = INK;
  g.lineWidth = 2.5;
  for (let i = 0; i < 22; i++) {
    const x = rnd() * 256, y = rnd() * 256;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (rnd() - 0.5) * 60, y + 12 + rnd() * 24);
    g.stroke();
  }
  g.globalAlpha = 1;
  return tex(c, true);
}

function drawAlpineGround() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(19);
  g.fillStyle = '#738e64';
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 280; i++) {
    const x = rnd() * 256, y = rnd() * 256, r = 3 + rnd() * 11;
    g.fillStyle = rnd() > 0.5 ? '#5f7a52' : '#89a374';
    g.globalAlpha = 0.35;
    g.beginPath();
    g.ellipse(x, y, r * 1.4, r * 0.8, rnd() * Math.PI, 0, Math.PI * 2);
    g.fill();
  }
  for (let i = 0; i < 90; i++) {
    g.fillStyle = '#9aa1a8';
    g.globalAlpha = 0.28;
    g.fillRect(rnd() * 256, rnd() * 256, 4 + rnd() * 6, 3 + rnd() * 4);
  }
  g.globalAlpha = 1;
  return tex(c, true);
}

function drawNoSign(kind: 'sun' | 'clock' | 'cal') {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.clearRect(0, 0, 256, 256);
  // cream badge
  g.beginPath();
  g.arc(128, 128, 110, 0, Math.PI * 2);
  g.fillStyle = '#f4ebd4';
  g.fill();
  g.lineWidth = 10;
  g.strokeStyle = INK;
  g.stroke();

  if (kind === 'sun') {
    g.fillStyle = '#f2b234';
    g.strokeStyle = INK;
    g.lineWidth = 6;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      g.beginPath();
      g.moveTo(128 + Math.cos(a) * 48, 128 + Math.sin(a) * 48);
      g.lineTo(128 + Math.cos(a) * 76, 128 + Math.sin(a) * 76);
      g.lineWidth = 11;
      g.strokeStyle = '#f2b234';
      g.stroke();
    }
    g.beginPath();
    g.arc(128, 128, 38, 0, Math.PI * 2);
    g.fill();
    g.lineWidth = 6;
    g.strokeStyle = INK;
    g.stroke();
  } else if (kind === 'clock') {
    g.beginPath();
    g.arc(128, 128, 66, 0, Math.PI * 2);
    g.fillStyle = '#fff9ec';
    g.fill();
    g.lineWidth = 8;
    g.strokeStyle = INK;
    g.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      g.beginPath();
      g.moveTo(128 + Math.cos(a) * 48, 128 + Math.sin(a) * 48);
      g.lineTo(128 + Math.cos(a) * 58, 128 + Math.sin(a) * 58);
      g.lineWidth = 5;
      g.stroke();
    }
    g.beginPath();
    g.moveTo(128, 128);
    g.lineTo(128, 86);
    g.moveTo(128, 128);
    g.lineTo(160, 140);
    g.lineWidth = 9;
    g.lineCap = 'round';
    g.stroke();
  } else {
    g.fillStyle = '#fff9ec';
    g.strokeStyle = INK;
    g.lineWidth = 7;
    g.fillRect(64, 68, 128, 122);
    g.strokeRect(64, 68, 128, 122);
    g.fillStyle = '#2f6f73';
    g.fillRect(64, 68, 128, 34);
    g.strokeRect(64, 68, 128, 34);
    g.fillStyle = INK;
    for (let r = 0; r < 3; r++) for (let col = 0; col < 4; col++) g.fillRect(80 + col * 26, 118 + r * 22, 16, 12);
    g.fillStyle = '#d0532f';
    g.fillRect(106, 140, 16, 12);
  }

  // bold red prohibit ring + slash
  g.strokeStyle = '#d03b2f';
  g.lineWidth = 22;
  g.beginPath();
  g.arc(128, 128, 96, 0, Math.PI * 2);
  g.stroke();
  g.beginPath();
  g.moveTo(60, 60);
  g.lineTo(196, 196);
  g.stroke();
  return tex(c);
}

function drawDateBoard(month: string, day: string, sub: string, hdrCol: string, badgeCol: string) {
  const c = cv(512, 640), g = c.getContext('2d')!;
  g.fillStyle = '#f8f1e0';
  g.fillRect(0, 0, 512, 640);
  g.lineWidth = 18;
  g.strokeStyle = INK;
  g.strokeRect(9, 9, 494, 622);
  g.fillStyle = hdrCol;
  g.fillRect(18, 18, 476, 128);
  g.fillStyle = '#f8f1e0';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `900 72px ${FONT}`;
  g.fillText(month, 256, 86);
  // calendar rings
  for (const x of [130, 382]) {
    g.beginPath();
    g.arc(x, 26, 18, 0, Math.PI * 2);
    g.fillStyle = '#c8c0b4';
    g.fill();
    g.lineWidth = 6;
    g.strokeStyle = INK;
    g.stroke();
  }
  // giant day number
  g.fillStyle = badgeCol;
  g.font = `900 265px ${FONT}`;
  g.fillText(day, 256, 365);
  // sub label
  g.fillStyle = INK;
  g.font = `900 44px ${FONT}`;
  g.fillText(sub, 256, 560);
  return tex(c);
}

function drawClockFace(title: string, col: string) {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.beginPath();
  g.arc(256, 256, 240, 0, Math.PI * 2);
  g.fillStyle = '#fbf3e0';
  g.fill();
  g.lineWidth = 22;
  g.strokeStyle = col;
  g.stroke();
  g.lineWidth = 8;
  g.strokeStyle = INK;
  g.stroke();

  g.fillStyle = INK;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `900 44px ${FONT}`;
  for (let i = 1; i <= 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.fillText(String(i), 256 + Math.sin(a) * 184, 256 - Math.cos(a) * 184);
  }
  // coloured rhythm arc
  g.strokeStyle = '#d0532f';
  g.lineWidth = 14;
  g.beginPath();
  g.arc(256, 256, 140, -Math.PI * 0.5, Math.PI * 0.72);
  g.stroke();

  g.fillStyle = col;
  g.font = `900 28px ${FONT}`;
  g.fillText(title, 256, 365);
  return tex(c);
}

function drawWaveBoard() {
  const c = cv(512, 320), g = c.getContext('2d')!;
  g.fillStyle = '#1e2c38';
  g.fillRect(0, 0, 512, 320);
  g.lineWidth = 14;
  g.strokeStyle = '#f2e3c0';
  g.strokeRect(7, 7, 498, 306);
  g.fillStyle = '#f2e3c0';
  g.textAlign = 'center';
  g.font = `900 30px ${FONT}`;
  g.fillText('SLEEP RHYTHM', 256, 48);
  // grid
  g.strokeStyle = 'rgba(255,255,255,.14)';
  g.lineWidth = 2;
  for (let x = 40; x < 480; x += 40) {
    g.beginPath();
    g.moveTo(x, 76);
    g.lineTo(x, 268);
    g.stroke();
  }
  g.beginPath();
  g.moveTo(32, 172);
  g.lineTo(480, 172);
  g.stroke();
  // normal 24h wave (cool cyan)
  g.strokeStyle = '#6ec3d4';
  g.lineWidth = 7;
  g.beginPath();
  for (let i = 0; i <= 100; i++) {
    const x = 36 + i * 4.4;
    const y = 172 + Math.sin(i * 0.34) * 52;
    if (i === 0) g.moveTo(x, y);
    else g.lineTo(x, y);
  }
  g.stroke();
  // cave shifted wave (warm orange)
  g.strokeStyle = '#f2993a';
  g.lineWidth = 9;
  g.beginPath();
  for (let i = 0; i <= 100; i++) {
    const x = 36 + i * 4.4;
    const y = 172 + Math.sin(i * 0.19 - 0.7) * 66;
    if (i === 0) g.moveTo(x, y);
    else g.lineTo(x, y);
  }
  g.stroke();
  // legend
  g.font = `900 22px ${FONT}`;
  g.fillStyle = '#6ec3d4';
  g.textAlign = 'left';
  g.fillText('OUTSIDE 24H', 42, 294);
  g.fillStyle = '#f2993a';
  g.textAlign = 'right';
  g.fillText('CAVE SHIFT', 470, 294);
  return tex(c);
}

function drawSkyBackdrop(SK: (typeof LOOK_SKY)['day']) {
  const c = cv(1024, 512), g = c.getContext('2d')!, rnd = R(23);
  const gr = g.createLinearGradient(0, 0, 0, 512);
  SK.stops.forEach(([k, col]) => gr.addColorStop(k, col));
  g.fillStyle = gr;
  g.fillRect(0, 0, 1024, 512);
  if (SK.glow) {
    const gl = g.createLinearGradient(0, 260, 0, 480);
    gl.addColorStop(0, 'rgba(0,0,0,0)');
    gl.addColorStop(0.75, SK.glow[1]);
    gl.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gl;
    g.fillRect(0, 260, 1024, 220);
  }
  for (let i = 0; i < 10; i++) {
    const x = rnd() * 1024, y = 45 + rnd() * 145, s = 0.65 + rnd() * 0.85;
    g.fillStyle = SK.cloud;
    for (let k = 0; k < 5; k++) {
      g.beginPath();
      g.ellipse(x + k * 28 * s, y - Math.sin((k / 4) * Math.PI) * 14 * s, 34 * s, 19 * s, 0, 0, Math.PI * 2);
      g.fill();
    }
  }
  return tex(c, true);
}

export function useSetData() {
  return useMemo(() => {
    const rockDark = drawRock('#3b465b', '#51607c', '#252c3b', 11);
    rockDark.repeat.set(3, 2);
    const rockFloor = drawRock('#4c5060', '#636878', '#333642', 29);
    rockFloor.repeat.set(4, 4);
    const cliff = drawRock('#6b7788', '#8998ac', '#46505e', 41);
    cliff.repeat.set(3, 2);
    const meadow = drawAlpineGround();
    meadow.repeat.set(10, 10);
    const wood = drawWood('#9f683a', {planks: 4, seed: 5});
    const crate = drawWood('#b98650', {planks: 3, seed: 13});
    const tentStripe = (() => {
      const c = cv(256, 256), g = c.getContext('2d')!;
      for (let i = 0; i < 8; i++) {
        g.fillStyle = i % 2 === 0 ? '#d89b44' : '#f4ead2';
        g.fillRect(i * 32, 0, 32, 256);
      }
      g.fillStyle = 'rgba(0,0,0,.08)';
      g.fillRect(0, 180, 256, 76);
      return tex(c, true);
    })();
    const glow = (() => {
      const c = cv(128, 128), g = c.getContext('2d')!;
      const gr = g.createRadialGradient(64, 64, 2, 64, 64, 62);
      gr.addColorStop(0, 'rgba(255,226,150,1)');
      gr.addColorStop(0.4, 'rgba(255,180,82,0.45)');
      gr.addColorStop(1, 'rgba(255,160,60,0)');
      g.fillStyle = gr;
      g.fillRect(0, 0, 128, 128);
      return tex(c);
    })();

    return {
      caveWall: lookToon({map: rockDark}),
      caveFloor: lookToon({map: rockFloor}),
      cliff: lookToon({map: cliff}),
      snow: lookToon({color: '#eef3f9'}),
      meadow: lookToon({map: meadow}),
      wood: lookToon({map: wood}),
      crate: lookToon({map: crate}),
      tent: lookToon({map: tentStripe, side: THREE.DoubleSide}),
      tentDark: lookToon({color: '#2e3a48'}),
      pine: lookToon({color: '#315e46'}),
      pineLight: lookToon({color: '#3f7657'}),
      trunk: lookToon({color: '#5a3a26'}),
      metal: lookToon({color: '#343a48'}),
      brass: lookToon({color: '#e0a938'}),
      red: lookToon({color: '#c8432a'}),
      teal: lookToon({color: '#2f6f73'}),
      cream: lookToon({color: '#f4ebd4'}),
      blanket: lookToon({color: '#c85a38'}),
      pillow: lookToon({color: '#efe7d6'}),
      cable: lookToon({color: '#26232b'}),
      bulb: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.45, 0.75), toneMapped: true}),
      glow: new THREE.MeshBasicMaterial({map: glow, transparent: true, opacity: 0.72, depthWrite: false, blending: THREE.AdditiveBlending, fog: false}),
      blackVoid: new THREE.MeshBasicMaterial({color: '#0c101c'}),
      noSun: new THREE.MeshBasicMaterial({map: drawNoSign('sun'), transparent: true, alphaTest: 0.3, side: THREE.DoubleSide}),
      noClock: new THREE.MeshBasicMaterial({map: drawNoSign('clock'), transparent: true, alphaTest: 0.3, side: THREE.DoubleSide}),
      noCal: new THREE.MeshBasicMaterial({map: drawNoSign('cal'), transparent: true, alphaTest: 0.3, side: THREE.DoubleSide}),
      boardSept: lookToon({map: drawDateBoard('SEPTEMBER', '14', 'ACTUAL DATE', '#2f6f73', '#234f52')}),
      boardAug: lookToon({map: drawDateBoard('AUGUST', '20', 'SIFFRE THOUGHT', '#c8432a', '#9e2e1b')}),
      boardDays: lookToon({map: drawPlaque([['DAY 63', 2.4, '#f6e7b4'], ['TIME TO EXIT', 0.9, '#e9b64a']], {w: 512, h: 256, bg: '#27493f', border: '#f6e7b4', inner: '#e9b64a', rivets: true})}),
      boardAlps: lookToon({map: drawPlaque([['1962', 2.2, '#f6e7b4'], ['FRENCH ALPS', 1.0, '#f2e3c0']], {w: 512, h: 256, bg: '#2a5f9a', border: '#f2e3c0', rivets: true})}),
      clockFace: lookToon({map: drawClockFace('BODY CLOCK', '#c8432a')}),
      waveBoard: lookToon({map: drawWaveBoard()}),
      skyDay: new THREE.MeshBasicMaterial({map: drawSkyBackdrop(LOOK_SKY.day), side: THREE.BackSide, fog: false}),
      skyGolden: new THREE.MeshBasicMaterial({map: drawSkyBackdrop(LOOK_SKY.golden), side: THREE.BackSide, fog: false}),
      capDay: new THREE.MeshBasicMaterial({color: LOOK_SKY.day.cap, side: THREE.DoubleSide, fog: false}),
      capGolden: new THREE.MeshBasicMaterial({color: LOOK_SKY.golden.cap, side: THREE.DoubleSide, fog: false}),
    };
  }, []);
}

export type CaveMats = ReturnType<typeof useSetData>;

const Stalactite: React.FC<{m: THREE.Material; p: [number, number, number]; h: number; r: number}> = ({m, p, h, r}) => (
  <mesh material={m} position={[p[0], p[1] - h / 2, p[2]]} rotation={[Math.PI, 0, 0]} castShadow>
    <coneGeometry args={[r, h, 7]} />
  </mesh>
);

const Pine: React.FC<{d: CaveMats; p: [number, number, number]; s?: number}> = ({d, p, s = 1}) => (
  <group position={p} scale={s}>
    <mesh material={d.trunk} position={[0, 0.7, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.14, 0.22, 1.4, 7]} />
    </mesh>
    <mesh material={d.pine} position={[0, 1.9, 0]} castShadow receiveShadow>
      <coneGeometry args={[1.35, 2.2, 8]} />
    </mesh>
    <mesh material={d.pineLight} position={[0, 3.05, 0]} castShadow receiveShadow>
      <coneGeometry args={[1.05, 1.95, 8]} />
    </mesh>
    <mesh material={d.pine} position={[0, 4.0, 0]} castShadow receiveShadow>
      <coneGeometry args={[0.72, 1.5, 8]} />
    </mesh>
  </group>
);

const FieldPhone: React.FC<{d: CaveMats; p: [number, number, number]; ry?: number}> = ({d, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh material={d.metal} position={[0, 0.08, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.26, 0.16, 0.18]} />
    </mesh>
    <mesh material={d.brass} position={[0, 0.08, 0.095]} castShadow>
      <boxGeometry args={[0.08, 0.06, 0.02]} />
    </mesh>
    <mesh material={d.red} position={[0, 0.18, 0]} castShadow>
      <boxGeometry args={[0.28, 0.04, 0.06]} />
    </mesh>
    <mesh material={d.metal} position={[-0.12, 0.19, 0]} castShadow>
      <cylinderGeometry args={[0.036, 0.036, 0.05, 10]} />
    </mesh>
    <mesh material={d.metal} position={[0.12, 0.19, 0]} castShadow>
      <cylinderGeometry args={[0.036, 0.036, 0.05, 10]} />
    </mesh>
  </group>
);

const ClockDial3D: React.FC<{d: CaveMats; p: [number, number, number]; r: number; hours: number; ry?: number}> = ({d, p, r, hours, ry = 0}) => {
  const hrA = -((hours % 12) / 12) * Math.PI * 2;
  const mnA = -((hours * 60) % 60) / 60 * Math.PI * 2;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh material={d.brass} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[r * 1.08, r * 1.08, 0.08, 28]} />
      </mesh>
      <mesh material={d.clockFace} position={[0, 0, 0.044]}>
        <circleGeometry args={[r, 28]} />
      </mesh>
      {/* hour hand */}
      <group position={[0, 0, 0.058]} rotation={[0, 0, hrA]}>
        <mesh material={d.metal} position={[0, r * 0.25, 0]}>
          <boxGeometry args={[r * 0.075, r * 0.56, 0.014]} />
        </mesh>
      </group>
      {/* minute hand */}
      <group position={[0, 0, 0.068]} rotation={[0, 0, mnA]}>
        <mesh material={d.red} position={[0, r * 0.36, 0]}>
          <boxGeometry args={[r * 0.048, r * 0.78, 0.014]} />
        </mesh>
      </group>
      <mesh material={d.brass} position={[0, 0, 0.08]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[r * 0.07, r * 0.07, 0.02, 12]} />
      </mesh>
    </group>
  );
};

type P = {d: CaveMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, cam, tod}) => {
  const th = st.things as {
    showNoIcons?: boolean;
    noIconsPop?: number;
    showClock?: boolean;
    showWave?: boolean;
    showDaysSign?: boolean;
    showSept?: boolean;
    showAug?: boolean;
    showAlpsSign?: boolean;
    lampFlicker?: number;
  };
  const gold = tod === 'golden';
  const pulse = th.lampFlicker ?? 1;

  return (
    <>
      {/* ==================== 1. CAVE INTERIOR (centred around 0,0,0) ==================== */}
      <group position={[0, 0, 0]}>
        {/* cavern floor */}
        <mesh material={d.caveFloor} position={[0, -0.05, 1.5]} receiveShadow>
          <boxGeometry args={[14.5, 0.1, 15.5]} />
        </mesh>
        {/* curved back & side rock walls */}
        <mesh material={d.caveWall} position={[0, 2.8, -5.6]} receiveShadow castShadow>
          <boxGeometry args={[14.5, 6.4, 1.2]} />
        </mesh>
        <mesh material={d.caveWall} position={[-6.4, 2.8, 1.2]} receiveShadow castShadow>
          <boxGeometry args={[1.2, 6.4, 15.5]} />
        </mesh>
        <mesh material={d.caveWall} position={[6.4, 2.8, 1.2]} receiveShadow castShadow>
          <boxGeometry args={[1.2, 6.4, 15.5]} />
        </mesh>
        {/* front rock wall behind camera so reflections/angles stay enclosed */}
        <mesh material={d.caveWall} position={[0, 2.8, 8.6]} receiveShadow>
          <boxGeometry args={[14.5, 6.4, 1.2]} />
        </mesh>
        {/* rocky ceiling */}
        <mesh material={d.caveWall} position={[0, 5.75, 1.5]} receiveShadow>
          <boxGeometry args={[14.5, 0.7, 15.5]} />
        </mesh>

        {/* sculptural cave boulders & rock ribs for depth and warm/cool silhouette */}
        {[
          [-4.2, 0.65, -3.7, 1.15, 0.72, 0.95],
          [4.1, 0.7, -3.5, 1.25, 0.8, 1.0],
          [-5.2, 1.6, -1.5, 0.95, 1.9, 1.6],
          [5.2, 1.8, -1.2, 0.9, 2.2, 1.8],
          [-5.4, 1.2, 2.8, 0.9, 1.4, 1.3],
          [5.4, 1.1, 2.4, 0.85, 1.3, 1.4],
          [-2.9, 0.42, -4.4, 1.0, 0.52, 0.65],
          [2.8, 0.48, -4.5, 1.05, 0.58, 0.7],
          [-1.5, 3.85, -4.6, 2.4, 1.4, 0.8],
          [1.8, 4.1, -4.6, 2.1, 1.3, 0.85],
        ].map(([x, y, z, sx, sy, sz], i) => (
          <mesh key={'b' + i} material={d.caveWall} position={[x, y, z]} scale={[sx, sy, sz]} castShadow receiveShadow>
            <dodecahedronGeometry args={[1, 0]} />
          </mesh>
        ))}

        {/* stalactites hanging from ceiling */}
        {[
          [-3.8, 5.4, -3.4, 1.55, 0.34],
          [-2.1, 5.4, -4.1, 1.25, 0.26],
          [-0.6, 5.4, -4.2, 0.95, 0.22],
          [1.2, 5.4, -4.0, 1.35, 0.28],
          [2.9, 5.4, -3.5, 1.6, 0.36],
          [4.2, 5.4, -1.8, 1.15, 0.24],
          [-4.3, 5.4, -0.9, 1.2, 0.28],
          [-2.6, 5.4, 0.9, 0.85, 0.22],
          [2.8, 5.4, 1.3, 0.9, 0.22],
        ].map(([x, y, z, h, r], i) => (
          <Stalactite key={'st' + i} m={d.caveWall} p={[x, y, z]} h={h} r={r} />
        ))}

        {/* wooden camp cot on the left rear */}
        <group position={[-1.58, 0, -1.62]} rotation={[0, 0.14, 0]}>
          {[-0.68, 0.68].map((x) =>
            [-0.32, 0.32].map((z) => (
              <mesh key={`${x}${z}`} material={d.wood} position={[x, 0.18, z]} castShadow receiveShadow>
                <boxGeometry args={[0.07, 0.36, 0.07]} />
              </mesh>
            )),
          )}
          <mesh material={d.wood} position={[0, 0.34, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.5, 0.07, 0.78]} />
          </mesh>
          <mesh material={d.blanket} position={[0.14, 0.43, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.18, 0.11, 0.72]} />
          </mesh>
          <mesh material={d.pillow} position={[-0.54, 0.46, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.3, 0.14, 0.56]} />
          </mesh>
        </group>

        {/* wooden crate table with the iconic small lamp + field telephone */}
        <group position={[1.15, 0, -0.35]}>
          <mesh material={d.crate} position={[0, 0.36, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.84, 0.72, 0.64]} />
          </mesh>
          <mesh material={d.wood} position={[0, 0.74, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.9, 0.06, 0.7]} />
          </mesh>
          {/* expedition oil/electric lamp */}
          <group position={[0.02, 0.77, 0.02]}>
            <mesh material={d.teal} position={[0, 0.06, 0]} castShadow>
              <cylinderGeometry args={[0.11, 0.14, 0.12, 14]} />
            </mesh>
            <mesh material={d.bulb} position={[0, 0.24, 0]} scale={[1, 1, 1]}>
              <cylinderGeometry args={[0.072, 0.082, 0.22, 12]} />
            </mesh>
            <mesh material={d.teal} position={[0, 0.38, 0]} castShadow>
              <coneGeometry args={[0.16, 0.1, 14]} />
            </mesh>
            <mesh material={d.brass} position={[0, 0.45, 0]} castShadow>
              <torusGeometry args={[0.055, 0.012, 8, 14]} />
            </mesh>
            {/* soft warm glow sprite facing camera */}
            <mesh
              material={d.glow}
              position={[0, 0.24, 0.04]}
              rotation={[0, Math.atan2(cam.x - 1.15, cam.z - -0.35), 0]}
              scale={1.45 * pulse}
              layers={NOINK}
            >
              <planeGeometry args={[1, 1]} />
            </mesh>
          </group>
          {/* field phone next to the lamp */}
          <FieldPhone d={d} p={[-0.25, 0.77, 0.12]} ry={0.3} />
          {/* phone wire snaking back toward the cave mouth wall */}
          <mesh material={d.cable} position={[0.45, 0.04, -1.8]} rotation={[Math.PI / 2, 0, -0.2]}>
            <cylinderGeometry args={[0.018, 0.018, 3.8, 6]} />
          </mesh>
        </group>

        {/* subtle floor cable guiding the eye from phone to the back wall */}
        <mesh material={d.cable} position={[1.45, 0.02, -3.5]} rotation={[Math.PI / 2, 0, 0.06]}>
          <cylinderGeometry args={[0.018, 0.018, 3.2, 6]} />
        </mesh>

        {/* floating "No sunlight / No clocks / No calendars" icons (appear in beat 'nosun') */}
        {th.showNoIcons && (
          <group position={[0.05, 1.92, -0.65]} scale={th.noIconsPop ?? 1}>
            <mesh material={d.noSun} position={[-0.86, 0.08, 0]} layers={NOINK}>
              <planeGeometry args={[0.68, 0.68]} />
            </mesh>
            <mesh material={d.noClock} position={[0, 0.24, 0]} layers={NOINK}>
              <planeGeometry args={[0.68, 0.68]} />
            </mesh>
            <mesh material={d.noCal} position={[0.86, 0.08, 0]} layers={NOINK}>
              <planeGeometry args={[0.68, 0.68]} />
            </mesh>
          </group>
        )}

        {/* giant internal biological clock (appears in 'clock', 'rhythm_in', 'ending') */}
        {th.showClock && (
          <ClockDial3D
            d={d}
            p={[0.15, 2.02, -1.85]}
            r={0.82}
            hours={st.clock}
          />
        )}

        {/* sleep-rhythm wave board (appears in 'rhythm_in') */}
        {th.showWave && (
          <group position={[0.15, 1.88, -1.9]} rotation={[0, -0.08, 0]}>
            <mesh material={d.wood} position={[0, 0, -0.04]} castShadow>
              <boxGeometry args={[1.92, 1.24, 0.07]} />
            </mesh>
            <mesh material={d.waveBoard} position={[0, 0, 0.005]}>
              <planeGeometry args={[1.8, 1.12]} />
            </mesh>
          </group>
        )}
      </group>

      {/* ==================== 2. OUTSIDE ALPINE CAMP (centred around 48,0,0) ==================== */}
      <group position={[48, 0, 0]}>
        {/* sky dome cylinder & cap */}
        <mesh material={gold ? d.skyGolden : d.skyDay} position={[2, 22, 0]} layers={NOINK}>
          <cylinderGeometry args={[62, 62, 58, 36, 1, true]} />
        </mesh>
        <mesh material={gold ? d.capGolden : d.capDay} position={[2, 51, 0]} rotation={[Math.PI / 2, 0, 0]} layers={NOINK}>
          <circleGeometry args={[62, 28]} />
        </mesh>

        {/* Alpine meadow ground */}
        <mesh material={d.meadow} position={[0, -0.05, 0]} receiveShadow>
          <boxGeometry args={[90, 0.1, 90]} />
        </mesh>
        {/* rocky gravel path exiting the cave */}
        <mesh material={d.cliff} position={[-1.0, -0.015, 0.5]} receiveShadow>
          <boxGeometry args={[14, 0.05, 3.8]} />
        </mesh>

        {/* dramatic snow-capped Alps peaks behind the camp */}
        {[
          [-16, 0, -24, 11.5, 22],
          [-2, 0, -27, 13.5, 27],
          [14, 0, -25, 11.0, 21],
          [26, 0, -22, 10.0, 18],
          [-24, 0, -14, 9.5, 17],
        ].map(([x, y, z, r, h], i) => (
          <group key={'pk' + i} position={[x, y, z]}>
            <mesh material={d.cliff} position={[0, h / 2 - 0.3, 0]} receiveShadow>
              <coneGeometry args={[r, h, 6]} />
            </mesh>
            <mesh material={d.snow} position={[0, h * 0.78, 0]}>
              <coneGeometry args={[r * 0.36, h * 0.4, 6]} />
            </mesh>
          </group>
        ))}

        {/* stone cliff & dark cave mouth on the left edge (world X ~ 40) */}
        <group position={[-7.5, 0, 0]}>
          {/* left & right cliff pillars flanking the 3m wide cave opening */}
          <mesh material={d.cliff} position={[0, 2.5, -4.0]} castShadow receiveShadow>
            <boxGeometry args={[3.0, 5.2, 4.9]} />
          </mesh>
          <mesh material={d.cliff} position={[0, 2.5, 4.0]} castShadow receiveShadow>
            <boxGeometry args={[3.0, 5.2, 4.9]} />
          </mesh>
          {/* cliff lintel over opening */}
          <mesh material={d.cliff} position={[0, 3.9, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.0, 2.9, 3.2]} />
          </mesh>
          {/* pitched mountain cap */}
          <mesh material={d.cliff} position={[-0.3, 6.2, 0]} scale={[2.4, 2.2, 7.6]} castShadow>
            <dodecahedronGeometry args={[1, 0]} />
          </mesh>
          {/* dark cave mouth void */}
          <mesh material={d.blackVoid} position={[0.1, 1.25, 0]}>
            <boxGeometry args={[2.2, 2.5, 3.0]} />
          </mesh>
        </group>

        {/* striped expedition tent */}
        <group position={[3.6, 0, -3.5]} rotation={[0, -0.3, 0]}>
          <mesh material={d.tent} position={[0, 1.05, 0]} rotation={[0, Math.PI / 4, 0]} castShadow receiveShadow>
            <coneGeometry args={[2.25, 2.1, 4]} />
          </mesh>
          <mesh material={d.tentDark} position={[0, 0.56, 1.12]} rotation={[0, 0, 0]}>
            <boxGeometry args={[0.92, 1.12, 0.08]} />
          </mesh>
        </group>

        {/* outdoor radio/phone table for the team */}
        <group position={[0.0, 0, -1.2]}>
          <mesh material={d.crate} position={[0, 0.4, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.3, 0.8, 0.72]} />
          </mesh>
          <mesh material={d.wood} position={[0, 0.82, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.42, 0.06, 0.82]} />
          </mesh>
          <FieldPhone d={d} p={[-0.25, 0.85, 0.05]} ry={0.2} />
          {/* small brass lamp/radio box */}
          <mesh material={d.teal} position={[0.32, 1.02, -0.05]} castShadow>
            <boxGeometry args={[0.42, 0.34, 0.28]} />
          </mesh>
          <mesh material={d.brass} position={[0.32, 1.04, 0.1]}>
            <boxGeometry args={[0.26, 0.12, 0.02]} />
          </mesh>
        </group>

        {/* cable running from camp table into the cave mouth */}
        <mesh material={d.cable} position={[-3.3, 0.025, -0.9]} rotation={[Math.PI / 2, 0, 1.48]}>
          <cylinderGeometry args={[0.022, 0.022, 6.2, 6]} />
        </mesh>

        {/* pine trees framing the Alpine meadow */}
        <Pine d={d} p={[-5.4, 0, -7.2]} s={1.15} />
        <Pine d={d} p={[0.8, 0, -8.5]} s={1.35} />
        <Pine d={d} p={[8.2, 0, -6.8]} s={1.25} />
        <Pine d={d} p={[10.5, 0, -1.5]} s={1.05} />
        <Pine d={d} p={[-4.5, 0, 7.6]} s={1.1} />
        <Pine d={d} p={[7.6, 0, 7.2]} s={1.2} />

        {/* 1962 French Alps wooden signpost (shown in 'scientist', 'enter') */}
        {th.showAlpsSign && (
          <group position={[-2.4, 0, 2.3]} rotation={[0, 0.35, 0]}>
            <mesh material={d.trunk} position={[0, 0.9, 0]} castShadow>
              <cylinderGeometry args={[0.06, 0.07, 1.8, 8]} />
            </mesh>
            <mesh material={d.boardAlps} position={[0, 1.55, 0.05]} castShadow>
              <boxGeometry args={[1.25, 0.62, 0.06]} />
            </mesh>
          </group>
        )}

        {/* DAY 63 banner board (shown in 'comeout') */}
        {th.showDaysSign && (
          <group position={[-1.4, 0, -2.5]} rotation={[0, 0.25, 0]}>
            <mesh material={d.trunk} position={[0, 1.25, 0]} castShadow>
              <cylinderGeometry args={[0.06, 0.07, 2.5, 8]} />
            </mesh>
            <mesh material={d.boardDays} position={[0, 2.35, 0.05]} castShadow>
              <boxGeometry args={[1.55, 0.78, 0.08]} />
            </mesh>
          </group>
        )}

        {/* Giant calendar boards for September 14 vs August 20 (shown in 'date', 'thought', 'month') */}
        {(th.showSept || th.showAug) && (
          <group position={[4.2, 0, 1.4]} rotation={[0, -0.25, 0]}>
            <mesh material={d.wood} position={[0, 0.78, -0.05]} castShadow>
              <boxGeometry args={[0.12, 1.56, 0.12]} />
            </mesh>
            {th.showSept && (
              <mesh material={d.boardSept} position={[th.showAug ? -0.68 : 0, 1.48, 0.02]} castShadow>
                <boxGeometry args={[1.18, 1.48, 0.07]} />
              </mesh>
            )}
            {th.showAug && (
              <mesh material={d.boardAug} position={[th.showSept ? 0.68 : 0, 1.48, 0.06]} castShadow>
                <boxGeometry args={[1.18, 1.48, 0.07]} />
              </mesh>
            )}
          </group>
        )}

        {/* Outdoor biological clock & sleep wave board (shown in 'science', 'ending') */}
        {th.showClock && (
          <ClockDial3D d={d} p={[0.3, 2.15, -2.9]} r={0.88} hours={st.clock} ry={0} />
        )}
        {th.showWave && (
          <group position={[3.0, 1.85, -1.9]} rotation={[0, -0.25, 0]}>
            <mesh material={d.wood} position={[0, 0, -0.04]} castShadow>
              <boxGeometry args={[1.85, 1.2, 0.07]} />
            </mesh>
            <mesh material={d.waveBoard} position={[0, 0, 0.005]}>
              <planeGeometry args={[1.74, 1.08]} />
            </mesh>
          </group>
        )}
      </group>
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
