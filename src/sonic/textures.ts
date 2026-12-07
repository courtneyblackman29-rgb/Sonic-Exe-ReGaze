import * as THREE from 'three';

export function texChecker(
  colorA: string,
  colorB: string,
  cells = 4,
  anisotropy = 1,
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const x = c.getContext('2d')!;
  const s = 128 / cells;
  for (let row = 0; row < cells; row++) {
    for (let col = 0; col < cells; col++) {
      x.fillStyle = (row + col) % 2 === 0 ? colorA : colorB;
      x.fillRect(col * s, row * s, s, s);
      // Subtle top bevel highlight
      x.fillStyle = 'rgba(255,255,255,0.06)';
      x.fillRect(col * s, row * s, s, 2);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.NearestFilter;
  tex.anisotropy = anisotropy;
  return tex;
}

export function texRust(anisotropy = 1): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const x = c.getContext('2d')!;
  x.fillStyle = '#332215';
  x.fillRect(0, 0, 256, 256);

  let seed = 101;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < 420; i++) {
    const r = 110 + Math.floor(rand() * 90);
    const g = 45 + Math.floor(rand() * 45);
    const b = 15 + Math.floor(rand() * 25);
    x.fillStyle = `rgba(${r},${g},${b},${0.15 + rand() * 0.35})`;
    x.fillRect(rand() * 256, rand() * 256, 3 + rand() * 14, 3 + rand() * 14);
  }

  // Metal plate seams & rivets
  x.strokeStyle = '#180c04';
  x.lineWidth = 4;
  for (let y = 0; y < 256; y += 64) {
    x.beginPath();
    x.moveTo(0, y);
    x.lineTo(256, y);
    x.stroke();
  }
  for (let col = 0; col < 256; col += 128) {
    x.beginPath();
    x.moveTo(col, 0);
    x.lineTo(col, 256);
    x.stroke();
  }
  x.fillStyle = '#6b4c35';
  for (let y = 10; y < 256; y += 64) {
    for (let col = 10; col < 256; col += 128) {
      x.beginPath();
      x.arc(col, y, 3.5, 0, Math.PI * 2);
      x.arc(col + 108, y, 3.5, 0, Math.PI * 2);
      x.fill();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = anisotropy;
  return tex;
}

export function texWood(anisotropy = 1): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const x = c.getContext('2d')!;
  x.fillStyle = '#361a08';
  x.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 32) {
    const shade = ((y * 13) % 28) - 10;
    x.fillStyle = `rgb(${54 + shade}, ${26 + Math.floor(shade * 0.5)}, ${9})`;
    x.fillRect(0, y, 256, 30);
    // Plank grain
    x.fillStyle = 'rgba(20, 8, 2, 0.35)';
    x.fillRect(0, y + 8, 256, 2);
    x.fillRect(0, y + 20, 256, 1.5);
    x.strokeStyle = '#140601';
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(0, y);
    x.lineTo(256, y);
    x.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = anisotropy;
  return tex;
}

export function texWallpaper(anisotropy = 1): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const x = c.getContext('2d')!;
  x.fillStyle = '#26140e';
  x.fillRect(0, 0, 128, 128);

  x.fillStyle = '#381e15';
  for (let y = 0; y < 128; y += 32) {
    for (let col = 0; col < 128; col += 32) {
      x.beginPath();
      x.moveTo(col + 16, y + 4);
      x.lineTo(col + 26, y + 16);
      x.lineTo(col + 16, y + 28);
      x.lineTo(col + 6, y + 16);
      x.closePath();
      x.fill();
    }
  }

  // Subtle crimson stain
  x.fillStyle = 'rgba(120, 8, 8, 0.45)';
  x.beginPath();
  x.arc(92, 36, 7, 0, Math.PI * 2);
  x.fill();
  x.fillRect(90, 38, 3, 24);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = anisotropy;
  return tex;
}

export function texConcrete(anisotropy = 1): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const x = c.getContext('2d')!;
  x.fillStyle = '#3f434a';
  x.fillRect(0, 0, 256, 256);

  let seed = 77;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (let i = 0; i < 900; i++) {
    const v = 35 + Math.floor(rand() * 65);
    x.fillStyle = `rgba(${v},${v + 2},${v + 6},0.32)`;
    x.fillRect(rand() * 256, rand() * 256, 3, 3);
  }
  x.strokeStyle = '#22262c';
  x.lineWidth = 4;
  x.beginPath();
  x.moveTo(128, 0);
  x.lineTo(128, 256);
  x.moveTo(0, 128);
  x.lineTo(256, 128);
  x.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = anisotropy;
  return tex;
}

export function texSky(top: string, mid: string, bot: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 32;
  c.height = 256;
  const x = c.getContext('2d')!;
  const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, top);
  g.addColorStop(0.55, mid);
  g.addColorStop(1, bot);
  x.fillStyle = g;
  x.fillRect(0, 0, 32, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function texTVStatic(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const x = c.getContext('2d')!;
  for (let i = 0; i < 4096; i++) {
    const v = Math.floor(Math.random() * 255);
    x.fillStyle = `rgb(${v},${v},${v})`;
    x.fillRect(i % 64, Math.floor(i / 64), 1, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.NearestFilter;
  return tex;
}

export function texLabelBadge(label: string, bg = '#1e293b', fg = '#f8fafc'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const x = c.getContext('2d')!;
  x.fillStyle = bg;
  x.fillRect(0, 0, 128, 128);
  x.strokeStyle = fg;
  x.lineWidth = 8;
  x.strokeRect(8, 8, 112, 112);
  x.fillStyle = fg;
  x.font = 'bold 72px "JetBrains Mono", monospace';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(label, 64, 68);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function texSpeedShoeMonitor(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const x = c.getContext('2d')!;
  // Metal monitor frame
  x.fillStyle = '#475569';
  x.fillRect(0, 0, 128, 128);
  x.strokeStyle = '#94a3b8';
  x.lineWidth = 6;
  x.strokeRect(3, 3, 122, 122);

  // Dark inner CRT screen
  x.fillStyle = '#0f172a';
  x.fillRect(16, 16, 96, 96);
  x.strokeStyle = '#1e293b';
  x.lineWidth = 4;
  x.strokeRect(16, 16, 96, 96);

  // Speed lines behind shoe
  x.fillStyle = '#facc15';
  x.fillRect(24, 46, 22, 5);
  x.fillRect(20, 62, 26, 5);
  x.fillRect(26, 78, 18, 5);

  // Classic Red Speed Shoe Icon
  x.fillStyle = '#ffffff';
  x.fillRect(50, 38, 36, 14); // sock cuff
  x.fillStyle = '#ef4444';
  x.beginPath();
  x.moveTo(46, 52);
  x.lineTo(86, 52);
  x.lineTo(102, 74);
  x.lineTo(100, 86);
  x.lineTo(44, 86);
  x.closePath();
  x.fill();

  // White stripe + gold buckle + sole
  x.fillStyle = '#ffffff';
  x.fillRect(62, 62, 26, 8);
  x.fillStyle = '#e2e8f0';
  x.fillRect(42, 86, 60, 10);
  x.fillStyle = '#facc15';
  x.fillRect(70, 56, 10, 8);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.NearestFilter;
  return tex;
}

export function texRainbowTrack(anisotropy = 1): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const x = c.getContext('2d')!;
  const stripes = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#38bdf8', '#6366f1', '#ec4899'];
  const h = 256 / stripes.length;
  stripes.forEach((col, i) => {
    x.fillStyle = col;
    x.fillRect(0, i * h, 256, Math.ceil(h));
  });
  // Crisp carnival checker sheen overlays
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      if ((row + col) % 2 === 0) {
        x.fillStyle = 'rgba(255,255,255,0.14)';
        x.fillRect(col * 32, row * 32, 32, 32);
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = anisotropy;
  return tex;
}

export function texIceChecker(anisotropy = 1): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const x = c.getContext('2d')!;
  const cells = 4;
  const s = 128 / cells;
  for (let row = 0; row < cells; row++) {
    for (let col = 0; col < cells; col++) {
      x.fillStyle = (row + col) % 2 === 0 ? '#bae6fd' : '#38bdf8';
      x.fillRect(col * s, row * s, s, s);
      // Frosty snow highlight & crystal diagonal gleam
      x.fillStyle = 'rgba(255, 255, 255, 0.36)';
      x.fillRect(col * s, row * s, s, 4);
      x.fillStyle = 'rgba(224, 242, 254, 0.25)';
      x.fillRect(col * s + 6, row * s + 8, s - 12, 4);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.NearestFilter;
  tex.anisotropy = anisotropy;
  return tex;
}


