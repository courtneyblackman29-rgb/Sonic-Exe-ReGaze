function drawEye(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  irisColor: string,
  dead: boolean,
  tilt = 0,
) {
  c.save();
  c.translate(x, y);
  c.rotate(tilt);

  if (!dead) {
    // Sclera with top eyelid shadow & crisp outline
    const scleraGrad = c.createLinearGradient(0, -ry, 0, ry);
    scleraGrad.addColorStop(0, '#cbd5e1');
    scleraGrad.addColorStop(0.24, '#ffffff');
    scleraGrad.addColorStop(1, '#f1f5f9');
    c.fillStyle = scleraGrad;
    c.beginPath();
    c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#09090b';
    c.lineWidth = 1.9;
    c.stroke();

    // Rich vibrant iris
    const irisGrad = c.createRadialGradient(-rx * 0.1, 1, 1, 0, 1, ry * 0.68);
    irisGrad.addColorStop(0, '#ffffff');
    irisGrad.addColorStop(0.25, irisColor);
    irisGrad.addColorStop(0.82, irisColor);
    irisGrad.addColorStop(1, '#070a14');
    c.fillStyle = irisGrad;
    c.beginPath();
    c.ellipse(0, 1, rx * 0.56, ry * 0.66, 0, 0, Math.PI * 2);
    c.fill();

    // Crisp pupil
    c.fillStyle = '#05070e';
    c.beginPath();
    c.ellipse(0, 1.2, rx * 0.28, ry * 0.38, 0, 0, Math.PI * 2);
    c.fill();

    // Specular catchlights
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.arc(-rx * 0.24, -ry * 0.28, Math.max(2.0, rx * 0.24), 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.arc(rx * 0.2, ry * 0.22, Math.max(1.1, rx * 0.11), 0, Math.PI * 2);
    c.fill();
  } else {
    // Hollow pitch-black abyssal eye socket
    c.fillStyle = '#040102';
    c.beginPath();
    c.ellipse(0, 0, rx * 1.08, ry * 1.08, 0, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = 'rgba(185, 28, 28, 0.55)';
    c.lineWidth = 1.5;
    c.stroke();

    // Crimson glow aura
    const glow = c.createRadialGradient(0, 0, 1, 0, 0, rx * 0.95);
    glow.addColorStop(0, '#ff3b3b');
    glow.addColorStop(0.32, 'rgba(220, 0, 0, 0.78)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    c.fillStyle = glow;
    c.beginPath();
    c.arc(0, 0, rx * 0.95, 0, Math.PI * 2);
    c.fill();

    // Piercing red iris ring + pinpoint core
    c.fillStyle = '#ff0000';
    c.beginPath();
    c.arc(0, 0, rx * 0.3, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#ffe4e6';
    c.beginPath();
    c.arc(-rx * 0.08, -ry * 0.08, Math.max(1.2, rx * 0.11), 0, Math.PI * 2);
    c.fill();
  }
  c.restore();
}

function drawBloodTears(c: CanvasRenderingContext2D, x: number, y: number, w: number) {
  const grad = c.createLinearGradient(0, y, 0, y + 36);
  grad.addColorStop(0, '#ef4444');
  grad.addColorStop(0.55, '#991b1b');
  grad.addColorStop(1, '#3b0000');
  c.fillStyle = grad;

  for (let i = -1; i <= 1; i++) {
    const sx = x + i * (w * 0.28);
    const len = i === 0 ? 32 : 21 + (i > 0 ? 5 : 0);
    c.beginPath();
    c.moveTo(sx - 2.1, y);
    c.lineTo(sx + 2.1, y);
    c.lineTo(sx + 1.4, y + len);
    c.arc(sx, y + len, 2.2, 0, Math.PI);
    c.closePath();
    c.fill();
  }
}

function drawIconRim(c: CanvasRenderingContext2D, w: number, h: number, accent: string, dead = false) {
  const vignette = c.createRadialGradient(w / 2, h / 2, w * 0.28, w / 2, h / 2, w * 0.72);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, dead ? 'rgba(80, 0, 0, 0.72)' : 'rgba(0, 0, 0, 0.48)');
  c.fillStyle = vignette;
  c.fillRect(0, 0, w, h);

  c.strokeStyle = dead ? 'rgba(239, 68, 68, 0.55)' : accent;
  c.lineWidth = Math.max(2, w * 0.024);
  c.strokeRect(1, 1, w - 2, h - 2);
}

export const CUSTOM_ICON_PATHS = {
  amy: '/assets/icons/amy.png',
  tails: '/assets/icons/tails.png',
  knuckles: '/assets/icons/knuckles.png',
  robotnik: '/assets/icons/robotnik.png',
  cream: '/assets/icons/cream.png',
  sally: '/assets/icons/sally.png',
  exe: '/assets/icons/exe.png',
} as const;

export type CustomIconKey = keyof typeof CUSTOM_ICON_PATHS;

const customIconCache = new Map<CustomIconKey, HTMLImageElement>();
const canvasPendingRedraw = new WeakMap<HTMLCanvasElement, () => void>();
const iconWaiters = new Map<CustomIconKey, Set<HTMLCanvasElement>>();

function getCustomIconImage(key: CustomIconKey): HTMLImageElement | null {
  if (typeof Image === 'undefined') return null;
  const cached = customIconCache.get(key);
  if (cached) return cached;

  const img = new Image();
  img.decoding = 'async';
  img.onload = () => {
    const waiters = iconWaiters.get(key);
    if (!waiters) return;
    waiters.forEach((cvs) => {
      const fn = canvasPendingRedraw.get(cvs);
      if (fn) fn();
    });
    waiters.clear();
  };
  img.src = CUSTOM_ICON_PATHS[key];
  customIconCache.set(key, img);
  return img;
}

if (typeof window !== 'undefined') {
  (Object.keys(CUSTOM_ICON_PATHS) as CustomIconKey[]).forEach((k) => {
    getCustomIconImage(k);
  });
}

function drawCenteredCustomIcon(
  canvas: HTMLCanvasElement,
  c: CanvasRenderingContext2D,
  key: CustomIconKey,
  redrawFn: () => void,
  opts: {
    sizeRatio?: number;
    offsetY?: number;
    dead?: boolean;
    glowColor?: string;
    exeHorrorGlow?: boolean;
  } = {},
) {
  const w = canvas.width;
  const h = canvas.height;
  const img = getCustomIconImage(key);
  if (!img || !img.complete || img.naturalWidth === 0) {
    canvasPendingRedraw.set(canvas, redrawFn);
    let set = iconWaiters.get(key);
    if (!set) {
      set = new Set();
      iconWaiters.set(key, set);
    }
    set.add(canvas);
    return;
  }

  const size = Math.min(w, h) * (opts.sizeRatio ?? 0.8);
  const dx = (w - size) * 0.5;
  const dy = (h - size) * 0.5 + h * (opts.offsetY ?? 0);

  if (opts.exeHorrorGlow) {
    // Subtle crimson glint behind EXE's hollow black eye socket
    const eyeGlow = c.createRadialGradient(w * 0.44, h * 0.53, 1, w * 0.44, h * 0.53, size * 0.24);
    eyeGlow.addColorStop(0, 'rgba(255, 45, 45, 0.92)');
    eyeGlow.addColorStop(0.45, 'rgba(185, 28, 28, 0.55)');
    eyeGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    c.fillStyle = eyeGlow;
    c.beginPath();
    c.arc(w * 0.44, h * 0.53, size * 0.24, 0, Math.PI * 2);
    c.fill();
  }

  c.save();
  if (opts.dead) {
    c.filter = 'grayscale(70%) brightness(58%) contrast(115%)';
  }
  c.shadowColor = opts.glowColor ?? 'rgba(0, 0, 0, 0.72)';
  c.shadowBlur = Math.max(4, w * 0.08);
  c.shadowOffsetY = Math.max(1, h * 0.02);
  c.drawImage(img, dx, dy, size, size);
  c.restore();
}

export function drawPortrait(
  canvas: HTMLCanvasElement | null,
  idx: number,
  dead = false,
) {
  if (!canvas) return;
  const c = canvas.getContext('2d');
  if (!c) return;
  const w = canvas.width;
  const h = canvas.height;

  c.clearRect(0, 0, w, h);

  const bg = c.createLinearGradient(0, 0, 0, h);
  if (dead) {
    bg.addColorStop(0, '#220206');
    bg.addColorStop(0.55, '#0b0002');
    bg.addColorStop(1, '#020000');
  } else if (idx === 0) {
    bg.addColorStop(0, '#1e293b');
    bg.addColorStop(0.65, '#0f172a');
    bg.addColorStop(1, '#291505');
  } else if (idx === 1) {
    bg.addColorStop(0, '#2b0a14');
    bg.addColorStop(0.65, '#130710');
    bg.addColorStop(1, '#24050a');
  } else {
    bg.addColorStop(0, '#1e1b2e');
    bg.addColorStop(0.65, '#0f172a');
    bg.addColorStop(1, '#2a0912');
  }
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);

  const halo = c.createRadialGradient(w * 0.5, h * 0.48, w * 0.06, w * 0.5, h * 0.48, w * 0.56);
  halo.addColorStop(
    0,
    dead
      ? 'rgba(220, 38, 38, 0.34)'
      : idx === 0
        ? 'rgba(251, 191, 36, 0.28)'
        : idx === 1
          ? 'rgba(244, 63, 94, 0.28)'
          : 'rgba(239, 68, 68, 0.26)',
  );
  halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
  c.fillStyle = halo;
  c.fillRect(0, 0, w, h);

  const iconKey: CustomIconKey = idx === 0 ? 'tails' : idx === 1 ? 'knuckles' : 'robotnik';
  drawCenteredCustomIcon(
    canvas,
    c,
    iconKey,
    () => drawPortrait(canvas, idx, dead),
    {
      sizeRatio: 0.82,
      dead,
      glowColor: dead
        ? 'rgba(220, 38, 38, 0.65)'
        : idx === 0
          ? 'rgba(251, 191, 36, 0.45)'
          : idx === 1
            ? 'rgba(239, 68, 68, 0.45)'
            : 'rgba(244, 63, 94, 0.45)',
    },
  );

  drawIconRim(
    c,
    w,
    h,
    idx === 0 ? 'rgba(251, 191, 36, 0.55)' : idx === 1 ? 'rgba(244, 63, 94, 0.55)' : 'rgba(239, 68, 68, 0.55)',
    dead,
  );
}

export function drawGodPortrait(canvas: HTMLCanvasElement | null) {
  if (!canvas) return;
  const c = canvas.getContext('2d');
  if (!c) return;
  const w = canvas.width;
  const h = canvas.height;
  c.clearRect(0, 0, w, h);

  const bg = c.createRadialGradient(w / 2, h * 0.48, 8, w / 2, h * 0.5, w * 0.72);
  bg.addColorStop(0, '#450008');
  bg.addColorStop(0.55, '#140003');
  bg.addColorStop(1, '#020001');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);

  c.fillStyle = 'rgba(220, 38, 38, 0.12)';
  for (let y = 0; y < h; y += 6) {
    c.fillRect(0, y, w, 1.5);
  }

  drawCenteredCustomIcon(
    canvas,
    c,
    'exe',
    () => drawGodPortrait(canvas),
    {
      sizeRatio: 0.84,
      glowColor: 'rgba(220, 38, 38, 0.8)',
      exeHorrorGlow: true,
    },
  );

  drawIconRim(c, w, h, 'rgba(220, 38, 38, 0.72)', true);
}

export function drawLevelThumb(canvas: HTMLCanvasElement | null, type: string) {
  if (!canvas) return;
  const c = canvas.getContext('2d');
  if (!c) return;
  const w = canvas.width;
  const h = canvas.height;
  c.clearRect(0, 0, w, h);

  if (type === 'green_gaze') {
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#3b0764');
    sky.addColorStop(0.6, '#c2410c');
    sky.addColorStop(1, '#7c2d12');
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);

    // Watching Blood Eye
    c.fillStyle = '#fef2f2';
    c.beginPath();
    c.arc(w * 0.68, h * 0.34, w * 0.21, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#991b1b';
    c.beginPath();
    c.arc(w * 0.66, h * 0.35, w * 0.1, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#000';
    c.beginPath();
    c.arc(w * 0.66, h * 0.35, w * 0.045, 0, Math.PI * 2);
    c.fill();

    // Checkered Hill
    c.fillStyle = '#15803d';
    c.beginPath();
    c.arc(w * 0.4, h * 1.02, w * 0.62, Math.PI, 0);
    c.fill();
    c.fillStyle = '#78350f';
    c.fillRect(0, h * 0.82, w, h * 0.18);
    c.fillStyle = '#f59e0b';
    c.fillRect(w * 0.16, h * 0.65, w * 0.14, h * 0.17);
  } else if (type === 'hide_and_seek') {
    c.fillStyle = '#1c0d06';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#2d160b';
    for (let x = 0; x < w; x += 18) c.fillRect(x, 0, 9, h);
    // Glowing Escape Door
    const glow = c.createRadialGradient(w * 0.5, h * 0.52, 4, w * 0.5, h * 0.52, w * 0.45);
    glow.addColorStop(0, 'rgba(34, 197, 94, 0.75)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = glow;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#14532d';
    c.fillRect(w * 0.34, h * 0.22, w * 0.32, h * 0.68);
    c.strokeStyle = '#4ade80';
    c.lineWidth = 3;
    c.strokeRect(w * 0.34, h * 0.22, w * 0.32, h * 0.68);
    // Lurking crimson eyes
    c.fillStyle = '#ff0000';
    c.beginPath();
    c.arc(w * 0.16, h * 0.56, 3.5, 0, Math.PI * 2);
    c.arc(w * 0.23, h * 0.56, 3.5, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'rusted_ruins') {
    c.fillStyle = '#26140c';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#452414';
    for (let y = 0; y < h; y += 20) {
      c.fillRect(0, y, w, 2);
    }
    c.fillStyle = '#6b7280';
    c.fillRect(0, h * 0.18, w, h * 0.1);
    c.fillRect(0, h * 0.34, w, h * 0.08);
    c.fillStyle = 'rgba(239, 68, 68, 0.35)';
    c.beginPath();
    c.arc(w * 0.75, h * 0.22, w * 0.18, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#991b1b';
    c.beginPath();
    c.ellipse(w * 0.5, h * 0.85, w * 0.32, h * 0.08, 0, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'the_chase') {
    c.fillStyle = '#090202';
    c.fillRect(0, 0, w, h);
    // Speed red blur streaks
    for (let i = 0; i < 6; i++) {
      c.fillStyle = `rgba(220, 38, 38, ${0.15 + i * 0.08})`;
      c.fillRect(0, h * 0.38 + i * 11, w * 0.75, 4);
    }
    // EXE silhouette + glowing eyes
    c.fillStyle = '#0f236e';
    c.beginPath();
    c.arc(w * 0.68, h * 0.55, w * 0.19, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#ff0000';
    c.beginPath();
    c.arc(w * 0.62, h * 0.52, 4, 0, Math.PI * 2);
    c.arc(w * 0.72, h * 0.52, 4, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'graveyard') {
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#020617');
    sky.addColorStop(1, '#1e293b');
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#e2e8f0';
    c.beginPath();
    c.arc(w * 0.24, h * 0.24, w * 0.13, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#334155';
    c.fillRect(0, h * 0.72, w, h * 0.28);
    c.fillStyle = '#475569';
    c.fillRect(w * 0.45, h * 0.56, w * 0.2, h * 0.18);
    c.fillRect(w * 0.72, h * 0.62, w * 0.16, h * 0.14);
    c.strokeStyle = 'rgba(148, 163, 184, 0.55)';
    c.lineWidth = 1.5;
    for (let i = 0; i < 18; i++) {
      const rx = (i * 29) % w;
      const ry = (i * 41) % h;
      c.beginPath();
      c.moveTo(rx, ry);
      c.lineTo(rx - 6, ry + 18);
      c.stroke();
    }
  } else if (type === 'transmission') {
    c.fillStyle = '#09090f';
    c.fillRect(0, 0, w, h);
    const drawTV = (tx: number, ty: number) => {
      c.fillStyle = '#1e293b';
      c.fillRect(tx, ty, w * 0.34, h * 0.28);
      c.fillStyle = '#94a3b8';
      for (let i = 0; i < 70; i++) {
        const px = tx + 4 + ((i * 19) % (w * 0.3));
        const py = ty + 4 + ((i * 23) % (h * 0.22));
        c.fillRect(px, py, 3, 2);
      }
    };
    drawTV(w * 0.1, h * 0.15);
    drawTV(w * 0.56, h * 0.15);
    drawTV(w * 0.33, h * 0.5);
    c.fillStyle = '#0ea5e9';
    c.fillRect(w * 0.42, h * 0.84, w * 0.16, h * 0.08);
  } else if (type === 'tails_solo') {
    c.fillStyle = '#0f172a';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#1e293b';
    c.fillRect(0, h * 0.76, w, h * 0.24);
    // 3 switch pedestals
    [0.22, 0.5, 0.78].forEach((px, i) => {
      c.fillStyle = '#475569';
      c.fillRect(w * px - 10, h * 0.45, 20, h * 0.31);
      c.fillStyle = i === 1 ? '#22c55e' : '#ef4444';
      c.beginPath();
      c.arc(w * px, h * 0.42, 6, 0, Math.PI * 2);
      c.fill();
    });
  } else if (type === 'knuckles_solo') {
    c.fillStyle = '#241409';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#452811';
    c.fillRect(0, h * 0.78, w, h * 0.22);
    [0.24, 0.5, 0.76].forEach((px) => {
      c.fillStyle = '#785032';
      c.fillRect(w * px - 12, h * 0.24, 24, h * 0.54);
      c.fillStyle = '#f59e0b';
      c.fillRect(w * px - 14, h * 0.22, 28, 6);
    });
  } else if (type === 'eggman_solo') {
    c.fillStyle = '#04121f';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#0f2942';
    c.fillRect(0, h * 0.78, w, h * 0.22);
    // Golden Core Orb
    const orbGlow = c.createRadialGradient(w * 0.5, h * 0.45, 4, w * 0.5, h * 0.45, w * 0.3);
    orbGlow.addColorStop(0, '#fef08a');
    orbGlow.addColorStop(0.4, '#f59e0b');
    orbGlow.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = orbGlow;
    c.beginPath();
    c.arc(w * 0.5, h * 0.45, w * 0.3, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#fbbf24';
    c.beginPath();
    c.arc(w * 0.5, h * 0.45, w * 0.13, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'duo_tk') {
    // Sunset Shattered Bridge + Tails (amber) & Knuckles (crimson)
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#2e1065');
    sky.addColorStop(0.55, '#b91c1c');
    sky.addColorStop(1, '#1c0406');
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#29150e';
    c.fillRect(0, h * 0.74, w, h * 0.26);
    // Cyan EMP flash ring
    c.strokeStyle = '#38bdf8';
    c.lineWidth = 4;
    c.beginPath();
    c.arc(w * 0.5, h * 0.4, w * 0.26, 0, Math.PI * 2);
    c.stroke();
    // Tails silhouette left
    c.fillStyle = '#f59e0b';
    c.beginPath();
    c.arc(w * 0.33, h * 0.54, w * 0.14, 0, Math.PI * 2);
    c.fill();
    // Knuckles silhouette right
    c.fillStyle = '#e11d48';
    c.beginPath();
    c.arc(w * 0.67, h * 0.54, w * 0.14, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'duo_kr') {
    // Sunken Reactor + Plasma Pylon
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#091521');
    bg.addColorStop(1, '#1f0b0b');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    // Vertical Tesla beam
    const beam = c.createLinearGradient(w * 0.4, 0, w * 0.6, 0);
    beam.addColorStop(0, 'rgba(34,211,238,0)');
    beam.addColorStop(0.5, 'rgba(34,211,238,0.85)');
    beam.addColorStop(1, 'rgba(34,211,238,0)');
    c.fillStyle = beam;
    c.fillRect(w * 0.4, 0, w * 0.2, h * 0.8);
    c.fillStyle = '#334155';
    c.fillRect(0, h * 0.78, w, h * 0.22);
    // Knuckles & Eggman badges
    c.fillStyle = '#e11d48';
    c.beginPath();
    c.arc(w * 0.3, h * 0.58, w * 0.13, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#dc2626';
    c.beginPath();
    c.arc(w * 0.7, h * 0.56, w * 0.15, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#60a5fa';
    c.fillRect(w * 0.62, h * 0.5, w * 0.16, h * 0.05);
  } else if (type === 'duo_tr') {
    // Stormy Skyline Relay Tower + Twin Relay Nodes
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#020617');
    bg.addColorStop(1, '#0c2340');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    // Lightning streak
    c.strokeStyle = '#bae6fd';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(w * 0.55, h * 0.08);
    c.lineTo(w * 0.46, h * 0.34);
    c.lineTo(w * 0.54, h * 0.36);
    c.lineTo(w * 0.44, h * 0.65);
    c.stroke();
    c.fillStyle = '#1e293b';
    c.fillRect(0, h * 0.76, w, h * 0.24);
    // Tails & Eggman icons
    c.fillStyle = '#f59e0b';
    c.beginPath();
    c.arc(w * 0.32, h * 0.58, w * 0.13, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#dc2626';
    c.beginPath();
    c.arc(w * 0.68, h * 0.56, w * 0.15, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'trio_finale') {
    const bg = c.createRadialGradient(w * 0.5, h * 0.36, 4, w * 0.5, h * 0.45, w * 0.7);
    bg.addColorStop(0, '#991b1b');
    bg.addColorStop(0.5, '#1e1b4b');
    bg.addColorStop(1, '#020617');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    // Glowing golden Nexus halo
    c.strokeStyle = '#fbbf24';
    c.lineWidth = 3;
    c.beginPath();
    c.arc(w * 0.5, h * 0.45, w * 0.34, 0, Math.PI * 2);
    c.stroke();
    // All 3 silhouettes
    c.fillStyle = '#f59e0b';
    c.beginPath();
    c.arc(w * 0.25, h * 0.62, w * 0.12, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#e11d48';
    c.beginPath();
    c.arc(w * 0.5, h * 0.56, w * 0.13, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#dc2626';
    c.beginPath();
    c.arc(w * 0.75, h * 0.62, w * 0.13, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'custom_gauntlet') {
    c.fillStyle = '#140524';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#c084fc';
    c.lineWidth = 4;
    c.strokeRect(w * 0.15, h * 0.18, w * 0.7, h * 0.64);
    c.fillStyle = '#facc15';
    c.fillRect(w * 0.25, h * 0.44, w * 0.5, h * 0.12);
  } else if (type === 'custom_blitz') {
    c.fillStyle = '#240407';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ef4444';
    for (let i = 0; i < 5; i++) {
      c.fillRect(w * 0.1, h * (0.18 + i * 0.15), w * 0.8, 5);
    }
    c.fillStyle = '#fef08a';
    c.beginPath();
    c.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'custom_rush') {
    c.fillStyle = '#041421';
    c.fillRect(0, 0, w, h);
    const g = c.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.42);
    g.addColorStop(0, '#ff1111');
    g.addColorStop(0.5, '#7f1d1d');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#38bdf8';
    c.lineWidth = 3;
    c.strokeRect(w * 0.28, h * 0.28, w * 0.44, h * 0.44);
  }
}

export function drawExeMiniPortrait(canvas: HTMLCanvasElement | null) {
  drawGodPortrait(canvas);
}

export function drawSonicMiniPortrait(canvas: HTMLCanvasElement | null) {
  if (!canvas) return;
  const c = canvas.getContext('2d');
  if (!c) return;
  const w = canvas.width;
  const h = canvas.height;
  c.clearRect(0, 0, w, h);

  const bg = c.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w * 0.65);
  bg.addColorStop(0, '#1d4ed8');
  bg.addColorStop(1, '#090d1f');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);

  c.save();
  c.translate(w / 2, h / 2 + h * 0.04);
  const s = w / 160;
  c.scale(s, s);

  const blueGrad = c.createRadialGradient(-8, -14, 5, 0, 0, 48);
  blueGrad.addColorStop(0, '#60a5fa');
  blueGrad.addColorStop(0.55, '#2563eb');
  blueGrad.addColorStop(1, '#1e3a8a');

  c.fillStyle = '#1d4ed8';
  for (let i = -2; i <= 2; i++) {
    c.beginPath();
    c.moveTo(-10, -25);
    c.lineTo(-50 - Math.abs(i) * 5, -44 + i * 19);
    c.lineTo(-10, 6);
    c.closePath();
    c.fill();
  }

  for (const side of [-1, 1]) {
    c.fillStyle = '#1d4ed8';
    c.strokeStyle = '#0a1638';
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(side * 16, -34);
    c.lineTo(side * 43, -67);
    c.lineTo(side * 37, -23);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = '#f7c59f';
    c.beginPath();
    c.moveTo(side * 20, -34);
    c.lineTo(side * 36, -54);
    c.lineTo(side * 31, -28);
    c.closePath();
    c.fill();
  }

  c.fillStyle = blueGrad;
  c.beginPath();
  c.arc(0, -4, 44, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#0a1638';
  c.lineWidth = 2.4;
  c.stroke();

  c.fillStyle = '#f7c59f';
  c.beginPath();
  c.ellipse(0, 18, 33, 19, 0, 0, Math.PI * 2);
  c.fill();

  drawEye(c, -15, -9, 10.5, 14.5, '#16a34a', false, -0.04);
  drawEye(c, 15, -9, 10.5, 14.5, '#16a34a', false, 0.04);

  c.fillStyle = '#09090b';
  c.beginPath();
  c.ellipse(0, 9, 6, 4, 0, 0, Math.PI * 2);
  c.fill();

  c.strokeStyle = '#6b2d0c';
  c.lineWidth = 2.2;
  c.beginPath();
  c.moveTo(-14, 24);
  c.quadraticCurveTo(2, 26, 15, 21);
  c.stroke();

  c.restore();
  drawIconRim(c, w, h, 'rgba(96, 165, 250, 0.65)', false);
}

export function drawContinueSprite(
  canvas: HTMLCanvasElement | null,
  charIdx: 0 | 1 | 2,
  pose: 'idle' | 'down',
  tick = 0,
) {
  if (!canvas) return;
  const c = canvas.getContext('2d');
  if (!c) return;
  const w = canvas.width;
  const h = canvas.height;
  c.clearRect(0, 0, w, h);

  const mainColor = charIdx === 0 ? '#f97316' : charIdx === 1 ? '#e11d48' : '#dc2626';
  const accentColor = charIdx === 0 ? '#fff7ed' : charIdx === 1 ? '#f4bf8e' : '#f7c59f';
  const shoeColor = charIdx === 2 ? '#1e293b' : '#dc2626';

  c.save();
  c.translate(w / 2, h / 2);
  const sc = w / 96;
  c.scale(sc, sc);

  if (pose === 'idle') {
    const bob = Math.sin(tick * 0.35) * 2.5;
    c.translate(0, bob);

    // Head
    c.fillStyle = mainColor;
    c.beginPath();
    c.arc(0, -14, 14, 0, Math.PI * 2);
    c.fill();

    // Ears / Mustache / Glasses detail
    if (charIdx === 0) {
      for (const s of [-1, 1]) {
        c.fillStyle = mainColor;
        c.beginPath();
        c.moveTo(s * 6, -24);
        c.lineTo(s * 15, -35);
        c.lineTo(s * 13, -18);
        c.closePath();
        c.fill();
      }
    } else if (charIdx === 1) {
      for (const s of [-1, 1]) {
        c.fillStyle = '#991b1b';
        c.fillRect(s * 12 - 2, -16, 4, 15);
      }
    } else {
      // Eggman bald dome + goggles
      c.fillStyle = accentColor;
      c.beginPath();
      c.arc(0, -14, 13, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#2563eb';
      c.fillRect(-9, -19, 7, 6);
      c.fillRect(2, -19, 7, 6);
    }

    // Muzzle / face
    if (charIdx !== 2) {
      c.fillStyle = accentColor;
      c.beginPath();
      c.ellipse(0, -9, 10, 6, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#ffffff';
      c.fillRect(-7, -19, 5, 8);
      c.fillRect(2, -19, 5, 8);
      c.fillStyle = '#09090b';
      c.fillRect(-5, -16, 2.5, 4);
      c.fillRect(3, -16, 2.5, 4);
    } else {
      c.fillStyle = '#7c2d12';
      c.fillRect(-14, -10, 28, 5);
    }

    // Torso
    c.fillStyle = mainColor;
    c.beginPath();
    c.ellipse(0, 8, charIdx === 2 ? 15 : 10, 12, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = accentColor;
    c.beginPath();
    c.ellipse(0, 8, 6, 8, 0, 0, Math.PI * 2);
    c.fill();

    // Tapping foot / gloves
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.arc(-13, 8, 4.5, 0, Math.PI * 2);
    c.arc(13, 8, 4.5, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = shoeColor;
    c.fillRect(-10, 20, 8, 6);
    c.fillRect(2, 20 + (Math.floor(tick) % 2 === 0 ? -2 : 0), 8, 6);
  } else {
    // Down / exhausted Genesis Continue pose resting on glowing pink/crimson aura pad
    const pulse = 1 + Math.sin(tick * 0.25) * 0.06;
    const pad = c.createRadialGradient(0, 14, 2, 0, 14, 34 * pulse);
    pad.addColorStop(0, '#f472b6');
    pad.addColorStop(0.65, '#a21caf');
    pad.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = pad;
    c.beginPath();
    c.ellipse(0, 14, 34 * pulse, 12 * pulse, 0, 0, Math.PI * 2);
    c.fill();

    // Resting body horizontally
    c.fillStyle = mainColor;
    c.beginPath();
    c.ellipse(-4, 7, 17, 10, 0, 0, Math.PI * 2);
    c.fill();

    // Head propped on gloves
    c.fillStyle = charIdx === 2 ? accentColor : mainColor;
    c.beginPath();
    c.arc(10, -2, 12, 0, Math.PI * 2);
    c.fill();

    if (charIdx === 0) {
      c.fillStyle = mainColor;
      c.beginPath();
      c.ellipse(-22, 2, 10, 5, -0.3, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#fff7ed';
      c.beginPath();
      c.arc(-29, 0, 4, 0, Math.PI * 2);
      c.fill();
    } else if (charIdx === 2) {
      c.fillStyle = '#2563eb';
      c.fillRect(7, -7, 7, 5);
      c.fillStyle = '#7c2d12';
      c.fillRect(4, 1, 14, 4);
    }

    // Tired eyes + gloves
    if (charIdx !== 2) {
      c.fillStyle = '#ffffff';
      c.fillRect(6, -6, 6, 5);
      c.fillStyle = '#09090b';
      c.fillRect(8, -4, 3, 2);
    }
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.arc(10, 10, 5, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = shoeColor;
    c.fillRect(-21, 9, 8, 9);
  }

  c.restore();
}

export function drawGirlPortrait(
  canvas: HTMLCanvasElement | null,
  idx: number,
  dead = false,
) {
  if (!canvas) return;
  const c = canvas.getContext('2d');
  if (!c) return;
  const w = canvas.width;
  const h = canvas.height;

  c.clearRect(0, 0, w, h);

  const bg = c.createLinearGradient(0, 0, 0, h);
  if (dead) {
    bg.addColorStop(0, '#220207');
    bg.addColorStop(0.55, '#0b0002');
    bg.addColorStop(1, '#020000');
  } else if (idx === 0) {
    bg.addColorStop(0, '#360a2e');
    bg.addColorStop(0.6, '#1b0722');
    bg.addColorStop(1, '#310617');
  } else if (idx === 1) {
    bg.addColorStop(0, '#2c1708');
    bg.addColorStop(0.6, '#1a0e09');
    bg.addColorStop(1, '#261006');
  } else {
    bg.addColorStop(0, '#0f213d');
    bg.addColorStop(0.6, '#0c1229');
    bg.addColorStop(1, '#1a0e19');
  }
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);

  const halo = c.createRadialGradient(w * 0.5, h * 0.48, w * 0.06, w * 0.5, h * 0.48, w * 0.56);
  halo.addColorStop(
    0,
    dead
      ? 'rgba(220, 0, 0, 0.34)'
      : idx === 0
        ? 'rgba(244, 114, 182, 0.3)'
        : idx === 1
          ? 'rgba(251, 191, 36, 0.28)'
          : 'rgba(56, 189, 248, 0.26)',
  );
  halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
  c.fillStyle = halo;
  c.fillRect(0, 0, w, h);

  const iconKey: CustomIconKey = idx === 0 ? 'amy' : idx === 1 ? 'cream' : 'sally';
  drawCenteredCustomIcon(
    canvas,
    c,
    iconKey,
    () => drawGirlPortrait(canvas, idx, dead),
    {
      sizeRatio: 0.82,
      dead,
      glowColor: dead
        ? 'rgba(220, 38, 38, 0.65)'
        : idx === 0
          ? 'rgba(244, 114, 182, 0.5)'
          : idx === 1
            ? 'rgba(251, 191, 36, 0.5)'
            : 'rgba(56, 189, 248, 0.5)',
    },
  );

  drawIconRim(
    c,
    w,
    h,
    idx === 0 ? 'rgba(244, 114, 182, 0.6)' : idx === 1 ? 'rgba(251, 191, 36, 0.6)' : 'rgba(56, 189, 248, 0.6)',
    dead,
  );
}

export function drawSallyLevelThumb(canvas: HTMLCanvasElement | null, type: string) {
  if (!canvas) return;
  const c = canvas.getContext('2d');
  if (!c) return;
  const w = canvas.width;
  const h = canvas.height;
  c.clearRect(0, 0, w, h);

  if (type === 'amy_petal') {
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#2e1065');
    sky.addColorStop(0.55, '#be185d');
    sky.addColorStop(1, '#4c0519');
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);

    c.fillStyle = '#fef2f2';
    c.beginPath();
    c.arc(w * 0.68, h * 0.34, w * 0.19, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#be123c';
    c.beginPath();
    c.arc(w * 0.66, h * 0.35, w * 0.09, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#4c0519';
    c.fillRect(0, h * 0.76, w, h * 0.24);
    c.fillStyle = '#f472b6';
    c.beginPath();
    c.arc(w * 0.26, h * 0.65, w * 0.12, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'amy_special') {
    // 1991 Special Stage rotating colorful checkerboard maze + GOAL blocks
    c.fillStyle = '#0a0f2e';
    c.fillRect(0, 0, w, h);
    const cols = ['#2563eb', '#eab308', '#dc2626', '#16a34a'];
    for (let r = 0; r < 5; r++) {
      for (let col = 0; col < 5; col++) {
        if (r === 0 || r === 4 || col === 0 || col === 4) {
          c.fillStyle = cols[(r + col) % cols.length];
          c.fillRect(w * (0.1 + col * 0.16), h * (0.1 + r * 0.16), w * 0.14, h * 0.14);
        }
      }
    }
    // Red GOAL tile
    c.fillStyle = '#dc2626';
    c.fillRect(w * 0.36, h * 0.26, w * 0.28, h * 0.14);
    c.fillStyle = '#fef08a';
    c.font = 'bold 14px monospace';
    c.textAlign = 'center';
    c.fillText('GOAL', w * 0.5, h * 0.36);
    // Pink Amy ball
    c.fillStyle = '#f472b6';
    c.beginPath();
    c.arc(w * 0.5, h * 0.62, w * 0.13, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'cream_meadow') {
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#1e1b4b');
    sky.addColorStop(1, '#581c87');
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#475569';
    c.fillRect(0, h * 0.76, w, h * 0.24);
    // Cherry blossom tree silhouette
    c.fillStyle = '#3b2313';
    c.fillRect(w * 0.56, h * 0.4, 14, h * 0.36);
    c.fillStyle = '#f472b6';
    c.beginPath();
    c.arc(w * 0.6, h * 0.34, w * 0.2, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#fef3c7';
    c.beginPath();
    c.arc(w * 0.25, h * 0.66, w * 0.1, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'cream_dollhouse') {
    // Moonlit Mirror Conservatory & Music Box
    c.fillStyle = '#14081f';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#2e1065';
    c.fillRect(0, h * 0.74, w, h * 0.26);
    // Arched mirror frame
    c.strokeStyle = '#d8b4fe';
    c.lineWidth = 4;
    c.strokeRect(w * 0.32, h * 0.16, w * 0.36, h * 0.54);
    c.fillStyle = '#3b0764';
    c.fillRect(w * 0.34, h * 0.18, w * 0.32, h * 0.5);
    c.fillStyle = '#ff0000';
    c.beginPath();
    c.arc(w * 0.44, h * 0.38, 3.5, 0, Math.PI * 2);
    c.arc(w * 0.56, h * 0.38, 3.5, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'sally_knothole') {
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#020617');
    sky.addColorStop(1, '#1e293b');
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#451a03';
    c.fillRect(0, h * 0.74, w, h * 0.26);
    c.fillStyle = '#fbbf24';
    c.beginPath();
    c.arc(w * 0.72, h * 0.44, 7, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = 'rgba(148,163,184,0.5)';
    for (let i = 0; i < 14; i++) {
      c.beginPath();
      c.moveTo((i * 31) % w, (i * 19) % h);
      c.lineTo(((i * 31) % w) - 5, ((i * 19) % h) + 18);
      c.stroke();
    }
  } else if (type === 'sally_snowforest') {
    // Midnight Snow Forest + Falling Snow + QTE alert
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#020617');
    sky.addColorStop(1, '#0f172a');
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);
    // Snowy ground
    c.fillStyle = '#cbd5e1';
    c.fillRect(0, h * 0.75, w, h * 0.25);
    // Dark pine silhouettes
    [0.2, 0.5, 0.8].forEach((px) => {
      c.fillStyle = '#064e3b';
      c.beginPath();
      c.moveTo(w * px, h * 0.22);
      c.lineTo(w * (px - 0.14), h * 0.75);
      c.lineTo(w * (px + 0.14), h * 0.75);
      c.closePath();
      c.fill();
    });
    // Snowflakes
    c.fillStyle = '#ffffff';
    for (let i = 0; i < 24; i++) {
      c.beginPath();
      c.arc((i * 37) % w, (i * 29) % h, 2, 0, Math.PI * 2);
      c.fill();
    }
  } else if (type === 'amy_solo_puzzle') {
    // 1-2-3 Switch Puzzle Chamber + Secret Exit Door
    c.fillStyle = '#180614';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#2d0b25';
    c.fillRect(0, h * 0.76, w, h * 0.24);
    ['2', '3', '1'].forEach((num, idx) => {
      const px = w * (0.22 + idx * 0.28);
      c.fillStyle = '#475569';
      c.fillRect(px - 14, h * 0.45, 28, h * 0.31);
      c.fillStyle = num === '1' ? '#22c55e' : '#f43f5e';
      c.fillRect(px - 12, h * 0.36, 24, 18);
      c.fillStyle = '#ffffff';
      c.font = 'bold 13px monospace';
      c.textAlign = 'center';
      c.fillText(num, px, h * 0.43);
    });
  } else if (type === 'amy_solo_sally') {
    // Snowy Forest Boss: Amy Hammer vs Stitched Sally.exe Sword & Shield
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#020617');
    sky.addColorStop(1, '#1e1b4b');
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#e2e8f0';
    c.fillRect(0, h * 0.75, w, h * 0.25);
    c.fillStyle = '#f472b6';
    c.beginPath();
    c.arc(w * 0.28, h * 0.62, w * 0.12, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#7c2d12';
    c.beginPath();
    c.arc(w * 0.72, h * 0.62, w * 0.12, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#dc2626';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(w * 0.62, h * 0.42);
    c.lineTo(w * 0.5, h * 0.6);
    c.stroke();
  } else if (type === 'amy_solo_pit') {
    // Freefall Walled Pit Boss vs Sonic.exe
    c.fillStyle = '#09020a';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#1e1b29';
    c.fillRect(0, 0, w * 0.18, h);
    c.fillRect(w * 0.82, 0, w * 0.18, h);
    c.fillStyle = '#0b2273';
    c.beginPath();
    c.arc(w * 0.5, h * 0.28, w * 0.14, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#ff0000';
    c.beginPath();
    c.arc(w * 0.45, h * 0.28, 3, 0, Math.PI * 2);
    c.arc(w * 0.55, h * 0.28, 3, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#f472b6';
    c.beginPath();
    c.arc(w * 0.5, h * 0.74, w * 0.11, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'cream_solo_puzzle') {
    // 2-3-1 Switch Puzzle Chamber + Cream
    c.fillStyle = '#120824';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#2e1065';
    c.fillRect(0, h * 0.76, w, h * 0.24);
    ['2', '3', '1'].forEach((num, idx) => {
      const px = w * (0.22 + idx * 0.28);
      c.fillStyle = '#475569';
      c.fillRect(px - 14, h * 0.45, 28, h * 0.31);
      c.fillStyle = num === '2' ? '#22c55e' : '#ef4444';
      c.fillRect(px - 12, h * 0.36, 24, 18);
      c.fillStyle = '#ffffff';
      c.font = 'bold 13px monospace';
      c.textAlign = 'center';
      c.fillText(num, px, h * 0.43);
    });
  } else if (type === 'cream_solo_cheese') {
    // Puzzle Room Boss: Cream vs Cheese.exe (Red & Dark Yellow Chao)
    c.fillStyle = '#170614';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#2e1065';
    c.fillRect(0, h * 0.75, w, h * 0.25);
    c.fillStyle = '#fef3c7';
    c.beginPath();
    c.arc(w * 0.28, h * 0.63, w * 0.11, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#dc2626';
    c.beginPath();
    c.arc(w * 0.72, h * 0.38, w * 0.11, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#a16207';
    c.lineWidth = 4;
    c.beginPath();
    c.ellipse(w * 0.72, h * 0.22, w * 0.08, w * 0.03, 0, 0, Math.PI * 2);
    c.stroke();
  } else if (type === 'cream_solo_void') {
    // Red Void with Pillars vs Sonic.exe + Warp Ring
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#140004');
    bg.addColorStop(1, '#450a0a');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#1c050a';
    c.fillRect(w * 0.14, h * 0.1, w * 0.1, h * 0.66);
    c.fillRect(w * 0.76, h * 0.1, w * 0.1, h * 0.66);
    c.fillStyle = '#260409';
    c.fillRect(0, h * 0.75, w, h * 0.25);
    c.fillStyle = '#0b2273';
    c.beginPath();
    c.arc(w * 0.3, h * 0.62, w * 0.11, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#ff0000';
    c.beginPath();
    c.arc(w * 0.33, h * 0.61, 3, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#fef3c7';
    c.beginPath();
    c.arc(w * 0.72, h * 0.64, w * 0.1, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'sally_solo_puzzle') {
    // 3-1-4-2 4-Switch Puzzle Chamber
    c.fillStyle = '#09111f';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#172554';
    c.fillRect(0, h * 0.74, w, h * 0.26);
    [0.2, 0.4, 0.6, 0.8].forEach((px, idx) => {
      const nums = ['3', '1', '4', '2'];
      c.fillStyle = '#334155';
      c.fillRect(w * px - 10, h * 0.56, 20, h * 0.18);
      c.fillStyle = '#38bdf8';
      c.beginPath();
      c.arc(w * px, h * 0.48, 8, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#ffffff';
      c.font = 'bold 12px monospace';
      c.textAlign = 'center';
      c.fillText(nums[idx], w * px, h * 0.34);
    });
  } else if (type === 'sally_solo_fog') {
    // Pitch-Black Foggy Forest vs Amy.exe & Cream.exe
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#94a3b8');
    bg.addColorStop(1, '#475569');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#030305';
    c.fillRect(0, h * 0.75, w, h * 0.25);
    c.fillRect(w * 0.14, h * 0.18, 18, h * 0.57);
    c.fillRect(w * 0.8, h * 0.15, 20, h * 0.6);
    // Sally silhouette left + Amy & Cream silhouettes right
    c.beginPath();
    c.arc(w * 0.28, h * 0.62, w * 0.09, 0, Math.PI * 2);
    c.arc(w * 0.64, h * 0.62, w * 0.09, 0, Math.PI * 2);
    c.arc(w * 0.78, h * 0.64, w * 0.08, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#ef4444';
    c.beginPath();
    c.arc(w * 0.62, h * 0.61, 2.5, 0, Math.PI * 2);
    c.arc(w * 0.76, h * 0.63, 2.5, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'sally_solo_exe') {
    // Sally vs Sonic.exe Final Solo Duel
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#09020f');
    bg.addColorStop(1, '#3b0764');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#1e1b4b';
    c.fillRect(0, h * 0.75, w, h * 0.25);
    c.fillStyle = '#a15226';
    c.beginPath();
    c.arc(w * 0.28, h * 0.62, w * 0.11, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#38bdf8';
    c.fillRect(w * 0.36, h * 0.56, 20, 4);
    c.fillStyle = '#0b2273';
    c.beginPath();
    c.arc(w * 0.72, h * 0.6, w * 0.12, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#ff0000';
    c.beginPath();
    c.arc(w * 0.68, h * 0.59, 3, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'ac_duo_puzzle') {
    // Amy & Cream Duo Act 1: Cream 2-3-1 Puzzle -> Cheese.exe
    c.fillStyle = '#150826';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#2e1065';
    c.fillRect(0, h * 0.75, w, h * 0.25);
    c.fillStyle = '#f472b6';
    c.beginPath();
    c.arc(w * 0.28, h * 0.58, w * 0.11, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#fef3c7';
    c.beginPath();
    c.arc(w * 0.48, h * 0.61, w * 0.1, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#dc2626';
    c.beginPath();
    c.arc(w * 0.76, h * 0.42, w * 0.09, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'ac_duo_amy_boss') {
    // Amy & Cream Duo: Amy vs Sally.exe & Pit Warp Catch
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#090218');
    bg.addColorStop(1, '#3b0764');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#1e1b29';
    c.fillRect(0, 0, w * 0.16, h);
    c.fillRect(w * 0.84, 0, w * 0.16, h);
    c.strokeStyle = '#facc15';
    c.lineWidth = 6;
    c.beginPath();
    c.arc(w * 0.5, h * 0.72, w * 0.2, 0, Math.PI * 2);
    c.stroke();
    c.fillStyle = '#f472b6';
    c.beginPath();
    c.arc(w * 0.5, h * 0.38, w * 0.12, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'ac_duo_finale') {
    // Amy & Cream Duo Finale: Red Void vs Sonic.exe & Sally.exe
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#140004');
    bg.addColorStop(1, '#450a0a');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#260409';
    c.fillRect(0, h * 0.75, w, h * 0.25);
    c.fillStyle = '#0b2273';
    c.beginPath();
    c.arc(w * 0.26, h * 0.6, w * 0.11, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#7c2d12';
    c.beginPath();
    c.arc(w * 0.42, h * 0.62, w * 0.1, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#f472b6';
    c.beginPath();
    c.arc(w * 0.68, h * 0.6, w * 0.1, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#fef3c7';
    c.beginPath();
    c.arc(w * 0.82, h * 0.62, w * 0.09, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'cs_duo_puzzle') {
    // Cream & Sally Duo Act 1: 2-3-1 Puzzle -> Cheese.exe + 3-1-4-2 Sally
    c.fillStyle = '#0e0a24';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#172554';
    c.fillRect(0, h * 0.75, w, h * 0.25);
    c.fillStyle = '#fef3c7';
    c.beginPath();
    c.arc(w * 0.28, h * 0.61, w * 0.1, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#a15226';
    c.beginPath();
    c.arc(w * 0.5, h * 0.58, w * 0.11, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#dc2626';
    c.beginPath();
    c.arc(w * 0.76, h * 0.42, w * 0.09, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'cs_duo_sally') {
    // Cream & Sally Duo Part 2: Foggy Forest Sally vs Amy.exe -> Sonic.exe
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#64748b');
    bg.addColorStop(1, '#334155');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#030305';
    c.fillRect(0, h * 0.75, w, h * 0.25);
    c.beginPath();
    c.arc(w * 0.3, h * 0.62, w * 0.1, 0, Math.PI * 2);
    c.arc(w * 0.72, h * 0.62, w * 0.1, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#38bdf8';
    c.fillRect(w * 0.37, h * 0.56, 18, 4);
    c.fillStyle = '#ef4444';
    c.beginPath();
    c.arc(w * 0.69, h * 0.61, 3, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'cs_duo_finale') {
    // Cream & Sally Duo Finale: Red Void vs Sonic.exe + Giant Warp Ring
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#140004');
    bg.addColorStop(1, '#450a0a');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#260409';
    c.fillRect(0, h * 0.75, w, h * 0.25);
    c.strokeStyle = '#facc15';
    c.lineWidth = 4;
    c.beginPath();
    c.arc(w * 0.78, h * 0.42, w * 0.14, 0, Math.PI * 2);
    c.stroke();
    c.fillStyle = '#0b2273';
    c.beginPath();
    c.arc(w * 0.24, h * 0.6, w * 0.11, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#a15226';
    c.beginPath();
    c.arc(w * 0.52, h * 0.6, w * 0.1, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#fef3c7';
    c.beginPath();
    c.arc(w * 0.68, h * 0.62, w * 0.09, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'as_duo_puzzle') {
    // Amy & Sally Duo Act 1: 3-1-4-2 Sally & 1-2-3 Amy Puzzles
    c.fillStyle = '#0c1026';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#1e293b';
    c.fillRect(0, h * 0.75, w, h * 0.25);
    c.fillStyle = '#a15226';
    c.beginPath();
    c.arc(w * 0.34, h * 0.6, w * 0.11, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#f472b6';
    c.beginPath();
    c.arc(w * 0.66, h * 0.6, w * 0.11, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#38bdf8';
    c.fillRect(w * 0.28, h * 0.34, w * 0.12, w * 0.12);
    c.fillStyle = '#facc15';
    c.fillRect(w * 0.6, h * 0.34, w * 0.12, w * 0.12);
  } else if (type === 'as_duo_kind_fair') {
    // Kind & Fair Midnight Rainbow Track + Red Speed-Shoe Box + Carnival
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#05081f');
    bg.addColorStop(1, '#1e1b4b');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    // Carnival Ferris rim
    c.strokeStyle = '#facc15';
    c.lineWidth = 3;
    c.beginPath();
    c.arc(w * 0.26, h * 0.34, w * 0.16, 0, Math.PI * 2);
    c.stroke();
    // Rainbow ground stripes
    const rb = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#38bdf8', '#ec4899'];
    rb.forEach((col, i) => {
      c.fillStyle = col;
      c.fillRect(0, h * 0.72 + i * 7, w, 7);
    });
    // Pink rolling ball + speed box
    c.fillStyle = '#f472b6';
    c.beginPath();
    c.arc(w * 0.34, h * 0.61, w * 0.1, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#64748b';
    c.fillRect(w * 0.58, h * 0.52, w * 0.16, w * 0.18);
    c.fillStyle = '#ef4444';
    c.fillRect(w * 0.62, h * 0.56, w * 0.08, w * 0.08);
  } else if (type === 'as_duo_fog_finale') {
    // Pitch-black heavy fog forest: Amy & Sally vs Sonic.exe & Cream.exe
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#64748b');
    bg.addColorStop(1, '#334155');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#030305';
    c.fillRect(0, h * 0.75, w, h * 0.25);
    c.beginPath();
    c.arc(w * 0.28, h * 0.6, w * 0.1, 0, Math.PI * 2);
    c.arc(w * 0.52, h * 0.6, w * 0.095, 0, Math.PI * 2);
    c.arc(w * 0.75, h * 0.6, w * 0.1, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#ef4444';
    c.beginPath();
    c.arc(w * 0.28, h * 0.58, 3, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#facc15';
    c.lineWidth = 4;
    c.beginPath();
    c.arc(w * 0.84, h * 0.36, w * 0.11, 0, Math.PI * 2);
    c.stroke();
  } else if (type === 'trio_sally_corridor') {
    // Red sky + pitch-black closing ceiling & walls + black Sally silhouette
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#991b1b');
    bg.addColorStop(1, '#450a0a');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    // Closing pitch-black roof & floor
    c.fillStyle = '#030305';
    c.fillRect(0, 0, w, h * 0.28);
    c.fillRect(0, h * 0.74, w, h * 0.26);
    c.fillRect(0, 0, w * 0.14, h);
    // Pitch-black spikes
    for (let sx = 0.35; sx <= 0.65; sx += 0.15) {
      c.beginPath();
      c.moveTo(w * sx - 8, h * 0.74);
      c.lineTo(w * sx, h * 0.61);
      c.lineTo(w * sx + 8, h * 0.74);
      c.closePath();
      c.fill();
    }
    // Pitch-black warp ring on right
    c.strokeStyle = '#000000';
    c.lineWidth = 5;
    c.beginPath();
    c.arc(w * 0.82, h * 0.5, w * 0.12, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = '#ef4444';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(w * 0.82, h * 0.5, w * 0.14, 0, Math.PI * 2);
    c.stroke();
  } else if (type === 'trio_amy_void') {
    // Red Void pillars + Trio reunion vs Sonic.exe
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#140004');
    bg.addColorStop(1, '#58040d');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#1f0409';
    c.fillRect(w * 0.12, h * 0.08, w * 0.1, h * 0.68);
    c.fillRect(w * 0.78, h * 0.08, w * 0.1, h * 0.68);
    c.fillStyle = '#260409';
    c.fillRect(0, h * 0.76, w, h * 0.24);
    c.fillStyle = '#0b2273';
    c.beginPath();
    c.arc(w * 0.28, h * 0.62, w * 0.1, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#a15226';
    c.beginPath();
    c.arc(w * 0.55, h * 0.62, w * 0.09, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#f472b6';
    c.beginPath();
    c.arc(w * 0.72, h * 0.62, w * 0.09, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'trio_night_green_hill') {
    // Midnight blue sky, ocean & waterfall, blue grass, palm trees
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#020617');
    bg.addColorStop(0.55, '#1d4ed8');
    bg.addColorStop(1, '#1e3a8a');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    // Blue water
    c.fillStyle = '#1d4ed8';
    c.fillRect(0, h * 0.54, w, h * 0.22);
    // Blue grass
    c.fillStyle = '#0284c7';
    c.fillRect(0, h * 0.74, w, h * 0.26);
    // Palm fronds
    c.fillStyle = '#78350f';
    c.fillRect(w * 0.74, h * 0.34, 6, h * 0.4);
    c.fillStyle = '#0d9488';
    c.beginPath();
    c.ellipse(w * 0.76, h * 0.32, 22, 7, 0, 0, Math.PI * 2);
    c.fill();
    // Red bubble floating hero
    c.fillStyle = 'rgba(239,68,68,0.45)';
    c.beginPath();
    c.arc(w * 0.34, h * 0.44, 16, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#f472b6';
    c.beginPath();
    c.arc(w * 0.34, h * 0.44, 8, 0, Math.PI * 2);
    c.fill();
  } else if (type === 'trio_finale') {
    // 6 Heroes vs Sonic.exe under midnight stars
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#020617');
    bg.addColorStop(1, '#1e1b4b');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#0284c7';
    c.fillRect(0, h * 0.76, w, h * 0.24);
    // Trio + Boys silhouettes + EXE
    const cols = ['#f472b6', '#fef3c7', '#a15226', '#facc15', '#ef4444'];
    cols.forEach((col, idx) => {
      c.fillStyle = col;
      c.beginPath();
      c.arc(w * (0.14 + idx * 0.13), h * 0.64, w * 0.075, 0, Math.PI * 2);
      c.fill();
    });
    c.fillStyle = '#0b2273';
    c.beginPath();
    c.arc(w * 0.82, h * 0.54, w * 0.12, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#ff0000';
    c.beginPath();
    c.arc(w * 0.79, h * 0.52, 3, 0, Math.PI * 2);
    c.fill();
  }
}

export function drawSallyExeMiniPortrait(canvas: HTMLCanvasElement | null) {
  if (!canvas) return;
  const c = canvas.getContext('2d');
  if (!c) return;
  const w = canvas.width;
  const h = canvas.height;
  c.clearRect(0, 0, w, h);

  const bg = c.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w * 0.68);
  bg.addColorStop(0, '#4c0716');
  bg.addColorStop(1, '#040001');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);

  c.save();
  c.translate(w / 2, h / 2 + h * 0.04);
  const s = w / 160;
  c.scale(s, s);

  // Darkened blue vest + scarred chest
  c.fillStyle = '#172554';
  c.beginPath();
  c.ellipse(0, 62, 42, 24, 0, Math.PI, 0);
  c.fill();
  c.strokeStyle = '#09090b';
  c.lineWidth = 2.4;
  c.stroke();
  c.fillStyle = '#b68d65';
  c.fillRect(-12, 42, 24, 22);

  // Dark crimson-auburn side locks
  for (const side of [-1, 1]) {
    c.fillStyle = '#450a0a';
    c.strokeStyle = '#1c0202';
    c.lineWidth = 2.2;
    c.beginPath();
    c.ellipse(side * 34, 8, 16, 30, side * -0.22, 0, Math.PI * 2);
    c.fill();
    c.stroke();
  }

  // Ears
  for (const side of [-1, 1]) {
    c.fillStyle = '#5c2b14';
    c.strokeStyle = '#240f05';
    c.lineWidth = 2.2;
    c.beginPath();
    c.arc(side * 27, -34, 12, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.fillStyle = '#b68d65';
    c.beginPath();
    c.arc(side * 26, -33, 7, 0, Math.PI * 2);
    c.fill();
  }

  const hg = c.createRadialGradient(-8, -14, 5, 0, 0, 44);
  hg.addColorStop(0, '#783a1c');
  hg.addColorStop(0.65, '#5c2b14');
  hg.addColorStop(1, '#2b1006');
  c.fillStyle = hg;
  c.beginPath();
  c.arc(0, -2, 40, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#240f05';
  c.lineWidth = 2.5;
  c.stroke();

  // Matted auburn hair + bangs
  c.fillStyle = '#450a0a';
  c.beginPath();
  c.arc(0, -10, 41, Math.PI * 1.05, Math.PI * 1.95);
  c.lineTo(24, -18);
  c.quadraticCurveTo(0, -34, -24, -18);
  c.closePath();
  c.fill();
  c.strokeStyle = '#1c0202';
  c.lineWidth = 1.8;
  c.stroke();

  // Muzzle
  c.fillStyle = '#b68d65';
  c.beginPath();
  c.ellipse(0, 19, 31, 17, 0, 0, Math.PI * 2);
  c.fill();

  // STITCHED-SHUT EYES + blood streaks
  c.strokeStyle = '#090507';
  c.lineWidth = 2.8;
  for (const side of [-1, 1]) {
    const ex = side * 14;
    const ey = -4;
    c.fillStyle = '#290707';
    c.beginPath();
    c.ellipse(ex, ey, 11, 8, 0, 0, Math.PI * 2);
    c.fill();

    c.beginPath();
    c.moveTo(ex - 9, ey);
    c.lineTo(ex + 9, ey);
    c.stroke();
    for (let st = -1; st <= 1; st++) {
      c.beginPath();
      c.moveTo(ex + st * 5 - 2, ey - 5);
      c.lineTo(ex + st * 5 + 2, ey + 5);
      c.stroke();
    }
    drawBloodTears(c, ex, ey + 4, 8);
  }

  c.fillStyle = '#050507';
  c.beginPath();
  c.ellipse(0, 11, 5.5, 4, 0, 0, Math.PI * 2);
  c.fill();

  // STITCHED-SHUT MOUTH
  c.strokeStyle = '#090507';
  c.lineWidth = 2.6;
  c.beginPath();
  c.moveTo(-16, 22);
  c.lineTo(16, 22);
  c.stroke();
  for (let i = -2; i <= 2; i++) {
    const sx = i * 6.5;
    c.beginPath();
    c.moveTo(sx - 1.5, 17);
    c.lineTo(sx + 1.5, 27);
    c.stroke();
  }

  c.restore();
  drawIconRim(c, w, h, 'rgba(185, 28, 28, 0.72)', true);
}

export function drawCheeseExeMiniPortrait(canvas: HTMLCanvasElement | null) {
  if (!canvas) return;
  const c = canvas.getContext('2d');
  if (!c) return;
  const w = canvas.width;
  const h = canvas.height;
  c.clearRect(0, 0, w, h);

  const bg = c.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w * 0.68);
  bg.addColorStop(0, '#500b0b');
  bg.addColorStop(1, '#080002');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);

  c.save();
  c.translate(w / 2, h / 2 + h * 0.08);
  const s = w / 160;
  c.scale(s, s);

  // Dark gold Chao floating halo
  c.strokeStyle = '#ca8a04';
  c.lineWidth = 6;
  c.beginPath();
  c.ellipse(0, -56, 22, 8, 0, 0, Math.PI * 2);
  c.stroke();
  c.strokeStyle = '#fef08a';
  c.lineWidth = 1.6;
  c.stroke();

  // Crest + gold orb
  c.fillStyle = '#991b1b';
  c.fillRect(-4, -44, 8, 18);
  c.fillStyle = '#ca8a04';
  c.beginPath();
  c.arc(0, -45, 9.5, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#422006';
  c.lineWidth = 2;
  c.stroke();

  // Small bat-like corrupted Chao wings
  for (const side of [-1, 1]) {
    c.fillStyle = '#7f1d1d';
    c.beginPath();
    c.moveTo(side * 24, 38);
    c.lineTo(side * 46, 22);
    c.lineTo(side * 42, 48);
    c.closePath();
    c.fill();
  }

  // Red Chao torso & dark yellow belly bib
  c.fillStyle = '#dc2626';
  c.beginPath();
  c.ellipse(0, 46, 28, 22, 0, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#450a0a';
  c.lineWidth = 2.2;
  c.stroke();
  c.fillStyle = '#ca8a04';
  c.beginPath();
  c.ellipse(0, 48, 17, 13, 0, 0, Math.PI * 2);
  c.fill();

  // Red Chao Head
  const hg = c.createRadialGradient(-8, -12, 4, 0, 0, 40);
  hg.addColorStop(0, '#ef4444');
  hg.addColorStop(0.6, '#b91c1c');
  hg.addColorStop(1, '#7f1d1d');
  c.fillStyle = hg;
  c.beginPath();
  c.arc(0, 0, 38, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#450a0a';
  c.lineWidth = 2.4;
  c.stroke();

  // Dark gold muzzle/cheeks
  c.fillStyle = '#a16207';
  c.beginPath();
  c.ellipse(0, 19, 23, 12, 0, 0, Math.PI * 2);
  c.fill();

  drawEye(c, -14, -3, 10, 13.5, '#ff0000', true, -0.04);
  drawEye(c, 14, -3, 10, 13.5, '#ff0000', true, 0.04);
  drawBloodTears(c, -14, 10, 10);
  drawBloodTears(c, 14, 10, 10);

  // Jagged grin
  c.fillStyle = '#050000';
  c.beginPath();
  c.moveTo(-14, 19);
  c.quadraticCurveTo(0, 31, 14, 19);
  c.quadraticCurveTo(0, 23, -14, 19);
  c.closePath();
  c.fill();

  c.restore();
  drawIconRim(c, w, h, 'rgba(202, 138, 4, 0.7)', true);
}

export function drawAmyExeMiniPortrait(canvas: HTMLCanvasElement | null) {
  if (!canvas) return;
  const c = canvas.getContext('2d');
  if (!c) return;
  const w = canvas.width;
  const h = canvas.height;
  c.clearRect(0, 0, w, h);

  // Deep bruised plum-crimson horror backdrop
  const bg = c.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w * 0.68);
  bg.addColorStop(0, '#58052e');
  bg.addColorStop(0.58, '#1e0210');
  bg.addColorStop(1, '#040002');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);

  // Subtle crimson glitch streaks
  c.fillStyle = 'rgba(220, 38, 38, 0.16)';
  c.fillRect(0, h * 0.22, w * 0.45, 3);
  c.fillRect(w * 0.55, h * 0.72, w * 0.45, 3);

  c.save();
  c.translate(w / 2, h / 2 + h * 0.04);
  const s = w / 160;
  c.scale(s, s);

  const fur = '#9d174d';
  const furLt = '#be185d';
  const furDk = '#500724';
  const skin = '#cfa082';

  // Blood-stained red dress & tattered collar
  c.fillStyle = '#7f1d1d';
  c.beginPath();
  c.ellipse(0, 62, 42, 24, 0, Math.PI, 0);
  c.fill();
  c.strokeStyle = '#180208';
  c.lineWidth = 2.4;
  c.stroke();

  c.fillStyle = '#d1d5db';
  c.beginPath();
  c.moveTo(-20, 44);
  c.lineTo(0, 52);
  c.lineTo(20, 44);
  c.lineTo(16, 40);
  c.lineTo(0, 47);
  c.lineTo(-16, 40);
  c.closePath();
  c.fill();

  // Ragged swept bob quills behind ears (matching Amy's silhouette!)
  for (const side of [-1, 1]) {
    c.fillStyle = furDk;
    c.strokeStyle = '#260312';
    c.lineWidth = 2.2;
    c.beginPath();
    c.ellipse(side * 34, 13, 15, 29, side * -0.24, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Jagged lower quill tip
    c.fillStyle = furDk;
    c.beginPath();
    c.moveTo(side * 25, 26);
    c.lineTo(side * 46, 38);
    c.lineTo(side * 34, 46);
    c.closePath();
    c.fill();
  }

  // Pointed hedgehog ears + dark inner ears
  for (const side of [-1, 1]) {
    c.fillStyle = fur;
    c.strokeStyle = '#260312';
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(side * 16, -34);
    c.lineTo(side * 43, -65);
    c.lineTo(side * 36, -21);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = skin;
    c.beginPath();
    c.moveTo(side * 20, -34);
    c.lineTo(side * 36, -54);
    c.lineTo(side * 31, -27);
    c.closePath();
    c.fill();
  }

  // Shaded corrupted pink-crimson head sphere
  const hg = c.createRadialGradient(-9, -14, 6, 0, 0, 44);
  hg.addColorStop(0, furLt);
  hg.addColorStop(0.58, fur);
  hg.addColorStop(1, furDk);
  c.fillStyle = hg;
  c.beginPath();
  c.arc(0, -2, 41, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#260312';
  c.lineWidth = 2.6;
  c.stroke();

  // Dark blood-red arched headband
  c.strokeStyle = '#7f1d1d';
  c.lineWidth = 7.5;
  c.beginPath();
  c.arc(0, -4, 39, Math.PI * 1.12, Math.PI * 1.88);
  c.stroke();
  c.strokeStyle = '#450a0a';
  c.lineWidth = 2;
  c.beginPath();
  c.arc(0, -4, 42, Math.PI * 1.14, Math.PI * 1.86);
  c.stroke();

  // Three messy forehead bangs drooping over brow
  for (const bx of [-10, 0, 10]) {
    c.fillStyle = bx === 0 ? furLt : fur;
    c.strokeStyle = '#260312';
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(bx * 0.4, -36);
    c.quadraticCurveTo(bx * 1.6, -25, bx * 1.2, -13);
    c.quadraticCurveTo(bx * 0.5, -20, 0, -24);
    c.closePath();
    c.fill();
    c.stroke();
  }

  // Shaded corrupted peach muzzle
  const mzGrad = c.createLinearGradient(0, 6, 0, 36);
  mzGrad.addColorStop(0, skin);
  mzGrad.addColorStop(1, '#9d7258');
  c.fillStyle = mzGrad;
  c.beginPath();
  c.ellipse(0, 20, 31, 17, 0, 0, Math.PI * 2);
  c.fill();

  // Sharp eyelashes + Abyssal hollow EXE eye sockets with crimson glow
  c.strokeStyle = '#09090b';
  c.lineWidth = 2.4;
  for (const side of [-1, 1]) {
    c.beginPath();
    c.moveTo(side * 22, -13);
    c.lineTo(side * 30, -18);
    c.moveTo(side * 23, -7);
    c.lineTo(side * 31, -10);
    c.stroke();
  }

  drawEye(c, -14, -5, 10.5, 14, '#ff0000', true, -0.08);
  drawEye(c, 14, -5, 10.5, 14, '#ff0000', true, 0.08);
  drawBloodTears(c, -14, 8, 12);
  drawBloodTears(c, 14, 8, 12);

  // Dark nose
  c.fillStyle = '#09090b';
  c.beginPath();
  c.ellipse(0, 11, 5.5, 4, 0, 0, Math.PI * 2);
  c.fill();

  // Sinister sharp-toothed horror grin
  c.fillStyle = '#050000';
  c.beginPath();
  c.moveTo(-18, 19);
  c.quadraticCurveTo(0, 35, 18, 19);
  c.quadraticCurveTo(0, 24, -18, 19);
  c.closePath();
  c.fill();
  c.fillStyle = '#fecaca';
  for (let t = -1; t <= 1; t++) {
    const tx = t * 7.5;
    c.beginPath();
    c.moveTo(tx - 2.2, 21.5);
    c.lineTo(tx, 26.5);
    c.lineTo(tx + 2.2, 21.5);
    c.closePath();
    c.fill();
  }

  c.restore();
  drawIconRim(c, w, h, 'rgba(219, 39, 119, 0.72)', true);
}

export function drawCreamExeMiniPortrait(canvas: HTMLCanvasElement | null) {
  if (!canvas) return;
  const c = canvas.getContext('2d');
  if (!c) return;
  const w = canvas.width;
  const h = canvas.height;
  c.clearRect(0, 0, w, h);

  const bg = c.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w * 0.68);
  bg.addColorStop(0, '#4a1808');
  bg.addColorStop(0.6, '#180504');
  bg.addColorStop(1, '#040001');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);

  c.save();
  c.translate(w / 2, h / 2 + h * 0.04);
  const s = w / 160;
  c.scale(s, s);

  const fur = '#cfc5b2';
  const furDk = '#7d7365';
  const caramel = '#7c2d12';

  // Faded blood-stained orange dress + torn blue bowtie
  c.fillStyle = '#7c2d12';
  c.beginPath();
  c.ellipse(0, 62, 38, 22, 0, Math.PI, 0);
  c.fill();
  c.strokeStyle = '#1e0803';
  c.lineWidth = 2.2;
  c.stroke();

  c.fillStyle = '#1e3a8a';
  c.strokeStyle = '#09090b';
  c.lineWidth = 1.6;
  c.beginPath();
  c.moveTo(0, 48);
  c.lineTo(-14, 40);
  c.lineTo(-14, 56);
  c.closePath();
  c.moveTo(0, 48);
  c.lineTo(14, 40);
  c.lineTo(14, 56);
  c.closePath();
  c.fill();
  c.stroke();

  // Floppy tattered rabbit ears with dark caramel tips
  for (const side of [-1, 1]) {
    c.save();
    c.translate(side * 34, -18);
    c.rotate(side * -0.18);
    c.fillStyle = fur;
    c.strokeStyle = '#291c12';
    c.lineWidth = 2.2;
    c.beginPath();
    c.ellipse(0, 22, 12, 34, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.fillStyle = caramel;
    c.beginPath();
    c.ellipse(0, 42, 10, 15, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  // Shaded ashen-cream head
  const hg = c.createRadialGradient(-8, -14, 6, 0, 0, 42);
  hg.addColorStop(0, '#e5dccb');
  hg.addColorStop(0.65, fur);
  hg.addColorStop(1, furDk);
  c.fillStyle = hg;
  c.beginPath();
  c.arc(0, -2, 38, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#291c12';
  c.lineWidth = 2.4;
  c.stroke();

  // Dark caramel eye patches
  for (const side of [-1, 1]) {
    c.fillStyle = caramel;
    c.beginPath();
    c.ellipse(side * 14, -11, 11.5, 16, side * 0.1, 0, Math.PI * 2);
    c.fill();
  }

  // Muzzle
  c.fillStyle = '#ded5c5';
  c.beginPath();
  c.ellipse(0, 18, 29, 16, 0, 0, Math.PI * 2);
  c.fill();

  drawEye(c, -13, -4, 9.8, 13.5, '#ff0000', true, -0.05);
  drawEye(c, 13, -4, 9.8, 13.5, '#ff0000', true, 0.05);
  drawBloodTears(c, -13, 8, 10);
  drawBloodTears(c, 13, 8, 10);

  c.fillStyle = caramel;
  c.beginPath();
  c.ellipse(0, 11, 5, 3.8, 0, 0, Math.PI * 2);
  c.fill();

  // Eerie hollow mouth
  c.fillStyle = '#050000';
  c.beginPath();
  c.ellipse(0, 23, 8, 5.5, 0, 0, Math.PI * 2);
  c.fill();

  c.restore();
  drawIconRim(c, w, h, 'rgba(220, 38, 38, 0.72)', true);
}

export function drawRainbowSallyPortrait(canvas: HTMLCanvasElement | null) {
  if (!canvas) return;
  const c = canvas.getContext('2d');
  if (!c) return;
  const w = canvas.width;
  const h = canvas.height;
  c.clearRect(0, 0, w, h);

  const bg = c.createRadialGradient(w / 2, h / 2, 6, w / 2, h / 2, w * 0.7);
  bg.addColorStop(0, '#1e293b');
  bg.addColorStop(1, '#020617');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);

  const bars = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#38bdf8', '#a855f7'];
  bars.forEach((col, i) => {
    c.fillStyle = col;
    c.globalAlpha = 0.24;
    c.fillRect(0, i * (h / bars.length), w, h / bars.length - 3);
  });
  c.globalAlpha = 1;

  c.save();
  c.translate(w / 2, h / 2 + h * 0.04);
  const s = w / 160;
  c.scale(s, s);

  const rb = c.createLinearGradient(-46, -55, 46, 55);
  rb.addColorStop(0.0, '#ff1e56');
  rb.addColorStop(0.2, '#ff9a00');
  rb.addColorStop(0.4, '#ffee00');
  rb.addColorStop(0.6, '#22ff66');
  rb.addColorStop(0.8, '#00c8ff');
  rb.addColorStop(1.0, '#d946ef');

  const rbAlt = c.createLinearGradient(46, -55, -46, 55);
  rbAlt.addColorStop(0.0, '#38bdf8');
  rbAlt.addColorStop(0.35, '#a855f7');
  rbAlt.addColorStop(0.7, '#f43f5e');
  rbAlt.addColorStop(1.0, '#facc15');

  // Rainbow vest
  c.fillStyle = rbAlt;
  c.beginPath();
  c.ellipse(0, 62, 42, 24, 0, Math.PI, 0);
  c.fill();
  c.strokeStyle = '#ffffff';
  c.lineWidth = 2;
  c.stroke();

  // Rainbow hair locks
  for (const side of [-1, 1]) {
    c.fillStyle = rbAlt;
    c.beginPath();
    c.ellipse(side * 34, 8, 16, 30, side * -0.22, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.65)';
    c.lineWidth = 1.6;
    c.stroke();
  }

  // Rainbow chipmunk ears
  for (const side of [-1, 1]) {
    c.fillStyle = rb;
    c.beginPath();
    c.arc(side * 27, -34, 12, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#ffffff';
    c.lineWidth = 1.8;
    c.stroke();
  }

  // Rainbow head
  c.fillStyle = rb;
  c.beginPath();
  c.arc(0, -2, 40, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#ffffff';
  c.lineWidth = 2.2;
  c.stroke();

  // Rainbow muzzle
  c.fillStyle = rbAlt;
  c.beginPath();
  c.ellipse(0, 19, 31, 17, 0, 0, Math.PI * 2);
  c.fill();

  drawEye(c, -14, -4, 9.2, 12.2, '#38bdf8', false, -0.06);
  drawEye(c, 14, -4, 9.2, 12.2, '#ec4899', false, 0.06);

  // Confused raised brow
  c.strokeStyle = '#ffffff';
  c.lineWidth = 2.4;
  c.beginPath();
  c.moveTo(-22, -19);
  c.lineTo(-8, -16);
  c.moveTo(8, -21);
  c.lineTo(22, -16);
  c.stroke();

  // Nose & baffled "What the?" mouth
  c.fillStyle = '#09090b';
  c.beginPath();
  c.ellipse(0, 11, 5.5, 4, 0, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.ellipse(2, 23, 6, 5, 0, 0, Math.PI * 2);
  c.fill();

  c.restore();
  drawIconRim(c, w, h, 'rgba(56, 189, 248, 0.75)', false);
}


