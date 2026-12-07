import * as THREE from 'three';

export interface CharacterUserData {
  legL: THREE.Group;
  legR: THREE.Group;
  armL: THREE.Group;
  armR: THREE.Group;
  headGroup: THREE.Group;
  tails?: THREE.Group;
  ears?: THREE.Group;
  shieldMesh?: THREE.Mesh;
  bodyGroup?: THREE.Group;
  spinBall?: THREE.Group;
  hammerGroup?: THREE.Group;
  swordGroup?: THREE.Group;
  shieldGroup?: THREE.Group;
}

function enableShadows(root: THREE.Object3D) {
  root.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });
}

function buildSpinBall(primaryHex: number, stripeHex: number, auraHex: number): THREE.Group {
  const ball = new THREE.Group();
  const coreMat = new THREE.MeshStandardMaterial({
    color: primaryHex,
    emissive: primaryHex,
    emissiveIntensity: 0.35,
    roughness: 0.25,
    metalness: 0.15,
  });
  const stripeMat = new THREE.MeshStandardMaterial({
    color: stripeHex,
    emissive: stripeHex,
    emissiveIntensity: 0.25,
    roughness: 0.3,
  });
  const auraMat = new THREE.MeshBasicMaterial({
    color: auraHex,
    transparent: true,
    opacity: 0.52,
  });

  const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.66, 20, 20), coreMat);
  ball.add(sphere);

  // Equatorial spin blades/spikes around Z axis so rolling around Z is super clear
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.48, 6), i % 2 === 0 ? coreMat : stripeMat);
    spike.position.set(Math.cos(a) * 0.68, Math.sin(a) * 0.68, 0);
    spike.rotation.z = a - Math.PI / 2;
    ball.add(spike);
  }

  // Crossed motion stripes + glowing aura ring
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.07, 10, 28), auraMat);
  ball.add(ring);

  const band = new THREE.Mesh(new THREE.TorusGeometry(0.67, 0.08, 8, 22), stripeMat);
  band.rotation.y = Math.PI / 2;
  ball.add(band);

  ball.position.set(0, 0.95, 0);
  ball.visible = false;
  return ball;
}

function makeCurvedTube(
  points: THREE.Vector3[],
  radius: number,
  mat: THREE.Material,
  tubularSegments = 16,
  radialSegments = 10,
) {
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, tubularSegments, radius, radialSegments, false);
  return new THREE.Mesh(geo, mat);
}

function buildSculptedFoxTail(
  furMat: THREE.Material,
  creamMat: THREE.Material,
): THREE.Group {
  const tailGrp = new THREE.Group();

  // Smooth orange fox-tail base -> lush mid-volume (Lathe along Y, rotated to point along -X)
  const furPts: THREE.Vector2[] = [
    new THREE.Vector2(0.06, 0.0),
    new THREE.Vector2(0.15, 0.22),
    new THREE.Vector2(0.28, 0.56),
    new THREE.Vector2(0.32, 0.88),
    new THREE.Vector2(0.28, 1.15),
    new THREE.Vector2(0.0, 1.15),
  ];
  const furMesh = new THREE.Mesh(new THREE.LatheGeometry(furPts, 18), furMat);
  furMesh.rotation.z = Math.PI / 2;
  tailGrp.add(furMesh);

  // Seamless tapered cream tail-tip overlapping smoothly at y = 1.08 -> 1.82
  const tipPts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, 1.06),
    new THREE.Vector2(0.29, 1.08),
    new THREE.Vector2(0.27, 1.32),
    new THREE.Vector2(0.16, 1.58),
    new THREE.Vector2(0.02, 1.82),
    new THREE.Vector2(0.0, 1.84),
  ];
  const tipMesh = new THREE.Mesh(new THREE.LatheGeometry(tipPts, 18), creamMat);
  tipMesh.rotation.z = Math.PI / 2;
  tailGrp.add(tipMesh);

  return tailGrp;
}

export function buildTails(): THREE.Group {
  const root = new THREE.Group();
  const g = new THREE.Group();
  root.add(g);

  const fur = new THREE.MeshStandardMaterial({ color: 0xf9a01b, roughness: 0.44, metalness: 0.05 });
  const furDk = new THREE.MeshStandardMaterial({ color: 0xc26508, roughness: 0.58, metalness: 0.03 });
  const cream = new THREE.MeshStandardMaterial({ color: 0xfff8ee, roughness: 0.42, metalness: 0.02 });
  const blk = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.16, metalness: 0.28 });
  const red = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3, metalness: 0.14 });
  const blue = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.2, metalness: 0.18 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.84, roughness: 0.2 });
  const eyeGloss = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.1,
    clearcoat: 0.95,
  });

  // 1. ModGen Compact Torso + Fluffy Chest Bib
  const torso = new THREE.Mesh(new THREE.SphereGeometry(0.45, 22, 22), fur);
  torso.scale.set(0.86, 1.15, 0.88);
  torso.position.y = 1.07;
  g.add(torso);

  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.38, 18, 18), cream);
  chest.scale.set(0.84, 0.98, 0.92);
  chest.position.set(0.16, 1.08, 0);
  g.add(chest);

  for (let i = 0; i < 5; i++) {
    const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.26, 7), cream);
    tuft.position.set(0.42, 1.32 - i * 0.055, (i - 2) * 0.095);
    tuft.rotation.z = -0.78;
    g.add(tuft);
  }

  for (const side of [-1, 1]) {
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), fur);
    shoulder.position.set(0.04, 1.37, side * 0.4);
    g.add(shoulder);
  }

  // 2. Crisp ModGen Fox Head + Brows + Layered Bangs
  const hd = new THREE.Group();
  hd.position.set(0.06, 1.97, 0);
  g.add(hd);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.62, 24, 24), fur);
  skull.scale.set(1.0, 0.96, 1.06);
  hd.add(skull);

  // Clean ModGen sweeping forehead bangs
  for (let i = 0; i < 3; i++) {
    const bang = new THREE.Mesh(new THREE.ConeGeometry(0.105, 0.56, 8), i === 1 ? fur : furDk);
    bang.position.set(0.48, 0.44 - i * 0.11, (i - 1) * 0.065);
    bang.rotation.z = -1.16 - i * 0.14;
    hd.add(bang);
  }

  // Sharp triangular fox ears with clean cream interior
  for (const side of [-1, 1]) {
    const earGroup = new THREE.Group();
    earGroup.position.set(-0.02, 0.52, side * 0.34);
    earGroup.rotation.x = side * 0.28;
    const outer = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.8, 4), fur);
    outer.scale.set(0.58, 1, 1.12);
    outer.position.y = 0.33;
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.56, 4), cream);
    inner.scale.set(0.52, 1, 1.05);
    inner.position.set(0.06, 0.29, 0);
    earGroup.add(outer, inner);
    hd.add(earGroup);
  }

  // ModGen Cheek Fluff & Muzzle
  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.38, 18, 18), cream);
  muzzle.scale.set(1.14, 0.6, 1.32);
  muzzle.position.set(0.43, -0.18, 0);
  hd.add(muzzle);

  for (const side of [-1, 1]) {
    for (let w = 0; w < 3; w++) {
      const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.38, 6), cream);
      tuft.position.set(0.24 - w * 0.05, -0.14 - w * 0.08, side * 0.55);
      tuft.rotation.x = side * 1.34;
      tuft.rotation.z = 0.28;
      hd.add(tuft);
    }
  }

  // Crisp ModGen Eyes + Brow Arches
  for (const side of [-1, 1]) {
    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.205, 16, 16), eyeGloss);
    sclera.scale.set(0.56, 1.32, 0.86);
    sclera.position.set(0.52, 0.08, side * 0.2);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.118, 14, 14), blue);
    iris.scale.set(0.58, 1.18, 0.82);
    iris.position.set(0.59, 0.07, side * 0.19);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), blk);
    pupil.position.set(0.64, 0.07, side * 0.19);

    const catchlight = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 8), eyeGloss);
    catchlight.position.set(0.66, 0.14, side * 0.165);

    hd.add(sclera, iris, pupil, catchlight);
  }

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.088, 12, 12), blk);
  nose.scale.set(1.32, 0.88, 1.0);
  nose.position.set(0.77, -0.08, 0);
  hd.add(nose);

  // 3. FIXED Two Distinct Swept Twin Tails (Clean V-Fan, Seamless Cream Tips)
  const tails = new THREE.Group();
  tails.position.set(-0.36, 0.86, 0);
  g.add(tails);

  for (const side of [-1, 1]) {
    const t = buildSculptedFoxTail(fur, cream);
    t.position.set(0, 0, side * 0.22);
    t.rotation.y = side * 0.46;
    t.rotation.z = 0.22;
    t.rotation.x = side * 0.1;
    tails.add(t);
  }

  // 4. Articulated Arms + Cuffed Gloves
  const armL = new THREE.Group();
  armL.position.set(0.04, 1.35, 0.45);
  const armR = new THREE.Group();
  armR.position.set(0.04, 1.35, -0.45);

  [armL, armR].forEach((arm, idx) => {
    const side = idx === 0 ? 1 : -1;
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.34, 10), fur);
    upper.position.set(0.04, -0.18, side * 0.06);
    upper.rotation.z = 0.2;

    const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.068, 0.28, 10), furDk);
    lower.position.set(0.1, -0.44, side * 0.1);
    lower.rotation.z = 0.3;

    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.05, 8, 14), cream);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.set(0.16, -0.58, side * 0.14);

    const glove = new THREE.Mesh(new THREE.SphereGeometry(0.195, 14, 14), cream);
    glove.scale.set(1.14, 0.9, 1.0);
    glove.position.set(0.2, -0.68, side * 0.16);

    arm.add(upper, lower, cuff, glove);
    g.add(arm);
  });

  // 5. Articulated Legs + ModGen Red/White Sneakers (grounded at y = 0)
  const legL = new THREE.Group();
  legL.position.set(0, 0.65, 0.22);
  const legR = new THREE.Group();
  legR.position.set(0, 0.65, -0.22);

  [legL, legR].forEach((leg, idx) => {
    const side = idx === 0 ? 1 : -1;
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.09, 0.4, 10), fur);
    shin.position.y = -0.2;

    const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.165, 0.16, 12), cream);
    sock.position.y = -0.38;

    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.162, 0.162, 0.045, 12), blue);
    band.position.y = -0.32;

    const shoeBack = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.32), red);
    shoeBack.position.set(-0.02, -0.52, 0);

    const shoeFront = new THREE.Mesh(new THREE.SphereGeometry(0.225, 14, 14), cream);
    shoeFront.scale.set(1.42, 0.72, 0.86);
    shoeFront.position.set(0.2, -0.53, 0);

    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.24, 0.36), cream);
    strap.position.set(0.08, -0.51, 0);

    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.08, 0.05), gold);
    buckle.position.set(0.08, -0.5, side * 0.18);

    const sole = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.06, 0.35),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.68 }),
    );
    sole.position.set(0.11, -0.62, 0);

    leg.add(shin, sock, band, shoeBack, shoeFront, strap, buckle, sole);
    g.add(leg);
  });

  const spinBall = buildSpinBall(0xf9a01b, 0xfff8ee, 0xfde047);
  root.add(spinBall);

  enableShadows(root);
  root.userData = {
    legL,
    legR,
    armL,
    armR,
    tails,
    headGroup: hd,
    bodyGroup: g,
    spinBall,
  } satisfies CharacterUserData;
  return root;
}

export function buildKnuckles(): THREE.Group {
  const root = new THREE.Group();
  const g = new THREE.Group();
  root.add(g);

  const red = new THREE.MeshStandardMaterial({ color: 0xe11d38, roughness: 0.36, metalness: 0.08 });
  const redDk = new THREE.MeshStandardMaterial({ color: 0x990a1d, roughness: 0.52, metalness: 0.05 });
  const wht = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.32, metalness: 0.03 });
  const tan = new THREE.MeshStandardMaterial({ color: 0xf2b880, roughness: 0.48, metalness: 0.02 });
  const grn = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.36, metalness: 0.06 });
  const yel = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.34, metalness: 0.1 });
  const steel = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.18 });
  const blk = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.18 });
  const vio = new THREE.MeshPhysicalMaterial({ color: 0x7c3aed, roughness: 0.14, clearcoat: 0.9 });
  const eyeGloss = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.1, clearcoat: 0.95 });

  // 1. ModGen Athletic Torso + Clean Chest Crescent
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.49, 0.4, 1.12, 20), red);
  torso.scale.set(0.94, 1, 1.08);
  torso.position.y = 1.16;
  g.add(torso);

  const crescent = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.082, 10, 20, Math.PI), wht);
  crescent.rotation.z = Math.PI;
  crescent.rotation.y = Math.PI / 2;
  crescent.position.set(0.42, 1.5, 0);
  g.add(crescent);

  for (const side of [-1, 1]) {
    const sh = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 12), red);
    sh.position.set(0.05, 1.52, side * 0.48);
    g.add(sh);
  }

  // Signature jagged echidna tail
  const tail = makeCurvedTube(
    [
      new THREE.Vector3(-0.36, 0.78, 0),
      new THREE.Vector3(-0.56, 0.87, 0),
      new THREE.Vector3(-0.68, 0.74, 0),
      new THREE.Vector3(-0.88, 0.88, 0),
    ],
    0.09,
    red,
    12,
    8,
  );
  g.add(tail);

  // 2. ModGen Head + Tapered Dreadlocks + Fierce Brow
  const hd = new THREE.Group();
  hd.position.set(0.05, 2.12, 0);
  g.add(hd);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.62, 24, 24), red);
  head.scale.set(1.0, 0.98, 1.04);
  hd.add(head);

  const lockCoords = [
    { z: 0.56, y: -0.2, x: -0.14, rz: 0.24, rx: 0.16 },
    { z: -0.56, y: -0.2, x: -0.14, rz: 0.24, rx: -0.16 },
    { z: 0.42, y: -0.28, x: -0.36, rz: 0.44, rx: 0.1 },
    { z: -0.42, y: -0.28, x: -0.36, rz: 0.44, rx: -0.1 },
    { z: 0.2, y: -0.32, x: -0.52, rz: 0.62, rx: 0.05 },
    { z: -0.2, y: -0.32, x: -0.52, rz: 0.62, rx: -0.05 },
  ];
  lockCoords.forEach((d) => {
    const lock = new THREE.Group();
    lock.position.set(d.x, d.y, d.z);
    lock.rotation.z = d.rz;
    lock.rotation.x = d.rx;
    for (let seg = 0; seg < 3; seg++) {
      const s = new THREE.Mesh(
        new THREE.CylinderGeometry(0.155 - seg * 0.03, 0.125 - seg * 0.02, 0.34, 12),
        seg % 2 === 0 ? red : redDk,
      );
      s.position.y = -seg * 0.3;
      lock.add(s);
    }
    const tipCap = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 10), redDk);
    tipCap.position.y = -0.78;
    lock.add(tipCap);
    hd.add(lock);
  });

  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 16), tan);
  muzzle.scale.set(1.22, 0.66, 1.14);
  muzzle.position.set(0.46, -0.16, 0);
  hd.add(muzzle);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 12), blk);
  nose.scale.set(1.4, 0.85, 0.9);
  nose.position.set(0.85, -0.08, 0);
  hd.add(nose);

  // Sculpted angled echidna brow arches hugging above each eye
  for (const side of [-1, 1]) {
    const browArch = new THREE.Mesh(new THREE.CapsuleGeometry(0.046, 0.23, 6, 10), red);
    browArch.position.set(0.565, 0.258, side * 0.205);
    browArch.rotation.order = 'YXZ';
    browArch.rotation.set(Math.PI / 2 - side * 0.34, -side * 0.26, 0);
    hd.add(browArch);

    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.185, 14, 14), eyeGloss);
    sclera.scale.set(0.58, 1.24, 0.86);
    sclera.position.set(0.52, 0.08, side * 0.19);
    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 12), vio);
    iris.scale.set(0.6, 1.12, 0.8);
    iris.position.set(0.59, 0.07, side * 0.18);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), blk);
    pupil.position.set(0.63, 0.07, side * 0.18);
    const shine = new THREE.Mesh(new THREE.SphereGeometry(0.034, 8, 8), eyeGloss);
    shine.position.set(0.65, 0.13, side * 0.16);
    hd.add(sclera, iris, pupil, shine);
  }

  // 3. Arms + Oversized Spiked Boxing Gloves
  const armL = new THREE.Group();
  armL.position.set(0.06, 1.48, 0.54);
  const armR = new THREE.Group();
  armR.position.set(0.06, 1.48, -0.54);

  [armL, armR].forEach((arm, idx) => {
    const side = idx === 0 ? 1 : -1;
    const up = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.11, 0.34, 10), red);
    up.position.set(0.1, -0.16, side * 0.08);
    up.rotation.z = 0.4;
    const lo = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.09, 0.3, 10), red);
    lo.position.set(0.2, -0.44, side * 0.14);
    lo.rotation.z = 0.5;
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.22, 0.2, 14), wht);
    cuff.rotation.z = Math.PI / 2;
    cuff.position.set(0.34, -0.42, side * 0.2);
    const fist = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 16), wht);
    fist.scale.set(1.14, 0.96, 0.96);
    fist.position.set(0.57, -0.42, side * 0.2);

    for (const zOff of [-0.12, 0.12]) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.3, 6), wht);
      spike.rotation.z = -Math.PI / 2;
      spike.position.set(0.9, -0.38, side * 0.2 + zOff);
      arm.add(spike);
    }
    arm.add(up, lo, cuff, fist);
    g.add(arm);
  });

  // 4. Articulated Legs + Classic Lego Boots
  const legL = new THREE.Group();
  legL.position.set(0, 0.7, 0.24);
  const legR = new THREE.Group();
  legR.position.set(0, 0.7, -0.24);

  [legL, legR].forEach((leg) => {
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.11, 0.42, 10), red);
    shin.position.y = -0.2;
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.2, 12), grn);
    cuff.position.y = -0.42;
    const rear = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.26, 0.36), red);
    rear.position.set(-0.02, -0.56, 0);
    const mid = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.25, 0.36), yel);
    mid.position.set(0.22, -0.56, 0);
    const toe = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 14), red);
    toe.scale.set(1.3, 0.72, 0.88);
    toe.position.set(0.4, -0.57, 0);
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.28), steel);
    plate.position.set(0.2, -0.42, 0);
    const rivetL = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), steel);
    rivetL.position.set(0.2, -0.38, 0.1);
    const rivetR = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), steel);
    rivetR.position.set(0.2, -0.38, -0.1);
    leg.add(shin, cuff, rear, mid, toe, plate, rivetL, rivetR);
    g.add(leg);
  });

  const spinBall = buildSpinBall(0xe11d38, 0xf8fafc, 0xfb7185);
  root.add(spinBall);

  enableShadows(root);
  root.userData = {
    legL,
    legR,
    armL,
    armR,
    headGroup: hd,
    bodyGroup: g,
    spinBall,
  } satisfies CharacterUserData;
  return root;
}

export function buildEggman(): THREE.Group {
  const g = new THREE.Group();

  const coat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.38, metalness: 0.06 });
  const shirt = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.36, metalness: 0.1 });
  const pants = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.22 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xf7c59f, roughness: 0.48, metalness: 0.02 });
  const brown = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.66, metalness: 0.05 });
  const blueGlass = new THREE.MeshPhysicalMaterial({
    color: 0x3b82f6,
    metalness: 0.22,
    roughness: 0.06,
    clearcoat: 1.0,
  });
  const silver = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.88, roughness: 0.16 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.86, roughness: 0.18 });
  const wht = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 });
  const pink = new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.32 });

  // 1. ModGen Egg Torso + Sharp Coattails + Golden Clasps
  const upper = new THREE.Mesh(new THREE.SphereGeometry(0.95, 24, 24), shirt);
  upper.scale.set(0.94, 1.06, 0.96);
  upper.position.y = 1.72;
  g.add(upper);

  const lower = new THREE.Mesh(new THREE.SphereGeometry(0.91, 24, 24), pants);
  lower.scale.set(0.92, 0.88, 0.94);
  lower.position.y = 1.34;
  g.add(lower);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.075, 10, 22), gold);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0.14, 2.38, 0);
  g.add(collar);

  for (const side of [-1, 1]) {
    const flap = new THREE.Mesh(new THREE.BoxGeometry(0.54, 1.38, 0.12), coat);
    flap.position.set(0.08, 1.66, side * 0.64);
    flap.rotation.y = side * 0.24;
    g.add(flap);

    const clasp = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.12, 12), gold);
    clasp.rotation.z = Math.PI / 2;
    clasp.position.set(0.46, 2.26, side * 0.54);
    g.add(clasp);

    for (let i = 0; i < 3; i++) {
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), gold);
      btn.position.set(0.7, 1.05 + i * 0.19, side * 0.42);
      g.add(btn);
    }
  }

  // 2. Sculpted Egg Head + Pince-Nez + Dramatic Sweeping Mustache
  const hd = new THREE.Group();
  hd.position.set(0.16, 2.74, 0);
  g.add(hd);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.48, 24, 24), skin);
  head.scale.set(1.02, 1.06, 1.0);
  hd.add(head);

  for (const side of [-1, 1]) {
    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.165, 16, 16), blueGlass);
    lens.scale.set(0.64, 1.04, 1.02);
    lens.position.set(0.42, 0.1, side * 0.16);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.026, 8, 18), silver);
    rim.rotation.y = Math.PI / 2;
    rim.position.set(0.44, 0.1, side * 0.16);

    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), wht);
    glint.position.set(0.49, 0.16, side * 0.2);

    hd.add(lens, rim, glint);
  }

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 12), pink);
  nose.scale.set(1.34, 0.9, 0.95);
  nose.position.set(0.51, -0.02, 0);
  hd.add(nose);

  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const st = new THREE.Mesh(new THREE.ConeGeometry(0.155, 0.92 - i * 0.1, 8), brown);
      st.rotation.x = side * (Math.PI / 2);
      st.rotation.z = -0.28 - i * 0.2;
      st.position.set(0.44 - i * 0.05, -0.16 - i * 0.06, side * 0.44);
      hd.add(st);
    }
  }

  // 3. Long Arms + Gold Cuffs + White Gloves
  const armL = new THREE.Group();
  armL.position.set(0.14, 2.04, 0.9);
  const armR = new THREE.Group();
  armR.position.set(0.14, 2.04, -0.9);

  [armL, armR].forEach((arm, idx) => {
    const side = idx === 0 ? 1 : -1;
    const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.84, 12), shirt);
    limb.position.set(0.08, -0.38, side * 0.12);
    limb.rotation.x = -side * 0.18;
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.15, 12), wht);
    cuff.position.set(0.12, -0.8, side * 0.18);
    const trim = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 8, 14), gold);
    trim.rotation.x = Math.PI / 2;
    trim.position.set(0.12, -0.73, side * 0.18);
    const glove = new THREE.Mesh(new THREE.SphereGeometry(0.225, 14, 14), wht);
    glove.scale.set(1.12, 0.94, 0.9);
    glove.position.set(0.16, -0.94, side * 0.2);
    arm.add(limb, cuff, trim, glove);
    g.add(arm);
  });

  // 4. Slender Legs + Glossy ModGen Boots
  const legL = new THREE.Group();
  legL.position.set(0, 0.8, 0.26);
  const legR = new THREE.Group();
  legR.position.set(0, 0.8, -0.26);

  [legL, legR].forEach((leg) => {
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.72, 12), pants);
    thigh.position.y = -0.36;
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.08, 10), silver);
    cuff.position.y = -0.62;
    const heel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.2, 0.24), pants);
    heel.position.set(-0.02, -0.72, 0);
    const toe = new THREE.Mesh(new THREE.ConeGeometry(0.165, 0.64, 10), pants);
    toe.rotation.z = -Math.PI / 2;
    toe.position.set(0.35, -0.74, 0);
    leg.add(thigh, cuff, heel, toe);
    g.add(leg);
  });

  enableShadows(g);
  g.userData = { legL, legR, armL, armR, headGroup: hd } satisfies CharacterUserData;
  return g;
}

export function buildExe(): THREE.Group {
  const g = new THREE.Group();

  const fur = new THREE.MeshStandardMaterial({
    color: 0x0b2273,
    roughness: 0.32,
    metalness: 0.24,
  });
  const furDk = new THREE.MeshStandardMaterial({ color: 0x051042, roughness: 0.45 });
  const tan = new THREE.MeshStandardMaterial({ color: 0xe0a977, roughness: 0.48 });
  const wht = new THREE.MeshStandardMaterial({ color: 0xfefefe, roughness: 0.36 });
  const red = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3, metalness: 0.16 });
  const blk = new THREE.MeshStandardMaterial({ color: 0x020202, roughness: 0.14, metalness: 0.22 });
  const redEye = new THREE.MeshBasicMaterial({ color: 0xff1111 });
  const blood = new THREE.MeshBasicMaterial({ color: 0xb80000 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.85, roughness: 0.2 });

  // 1. ModGen Compact Hedgehog Torso
  const torso = new THREE.Mesh(new THREE.SphereGeometry(0.5, 22, 22), fur);
  torso.scale.set(0.88, 1.15, 0.88);
  torso.position.y = 1.08;
  torso.rotation.x = 0.12;
  g.add(torso);

  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.39, 18, 18), tan);
  belly.scale.set(0.9, 1.02, 0.94);
  belly.position.set(0.19, 1.06, 0);
  g.add(belly);

  for (let i = 0; i < 2; i++) {
    const backQuill = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.96, 10), fur);
    backQuill.position.set(-0.56, 1.26 - i * 0.35, 0);
    backQuill.rotation.z = 1.65;
    g.add(backQuill);
  }

  // 2. ModGen Menacing Head + Sleek Swept Quills + Brow Furrow + Glowing Red Eyes
  const hd = new THREE.Group();
  hd.position.set(0.05, 2.04, 0);
  g.add(hd);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.64, 24, 24), fur);
  head.scale.set(1.0, 0.98, 1.04);
  hd.add(head);

  const quills = [
    { x: -0.62, y: 0.44, z: 0, rz: 1.06, ry: 0, len: 1.52 },
    { x: -0.72, y: 0.08, z: 0, rz: 1.45, ry: 0, len: 1.44 },
    { x: -0.62, y: -0.28, z: 0, rz: 1.78, ry: 0, len: 1.24 },
    { x: -0.5, y: 0.2, z: 0.38, rz: 1.28, ry: -0.32, len: 1.28 },
    { x: -0.5, y: 0.2, z: -0.38, rz: 1.28, ry: 0.32, len: 1.28 },
    { x: -0.44, y: -0.1, z: 0.34, rz: 1.55, ry: -0.42, len: 1.12 },
    { x: -0.44, y: -0.1, z: -0.34, rz: 1.55, ry: 0.42, len: 1.12 },
  ];
  quills.forEach((q) => {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.26, q.len, 12), fur);
    cone.position.set(q.x, q.y, q.z);
    cone.rotation.z = q.rz;
    cone.rotation.y = q.ry;
    hd.add(cone);
  });

  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.56, 4), fur);
    ear.position.set(0.02, 0.66, side * 0.34);
    ear.rotation.x = side * 0.22;
    const earIn = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.4, 4), tan);
    earIn.position.set(0.07, 0.63, side * 0.33);
    earIn.rotation.x = side * 0.22;
    hd.add(ear, earIn);
  }

  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.4, 18, 18), tan);
  muzzle.scale.set(1.2, 0.64, 1.22);
  muzzle.position.set(0.46, -0.16, 0);
  hd.add(muzzle);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), blk);
  nose.scale.set(1.38, 0.85, 0.9);
  nose.position.set(0.87, -0.06, 0);
  hd.add(nose);

  for (const side of [-1, 1]) {
    const socket = new THREE.Mesh(new THREE.SphereGeometry(0.235, 16, 16), blk);
    socket.scale.set(0.6, 1.3, 0.86);
    socket.position.set(0.54, 0.08, side * 0.19);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.088, 12, 12), redEye);
    pupil.position.set(0.68, 0.08, side * 0.18);
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), wht);
    core.position.set(0.74, 0.09, side * 0.18);

    // Blood tears sculpted cleanly onto the outer front surface of the muzzle
    const muzzleSurfaceX = (y: number, z: number) => {
      const dy = (y + 0.16) / 0.256;
      const dz = z / 0.488;
      return 0.46 + 0.48 * Math.sqrt(Math.max(0.04, 1 - dy * dy - dz * dz));
    };
    const tearSpecs = [
      { dz: 0.13, yStart: 0.0, yEnd: -0.26, r: 0.022 },
      { dz: 0.2, yStart: 0.01, yEnd: -0.32, r: 0.027 },
      { dz: 0.27, yStart: -0.01, yEnd: -0.27, r: 0.021 },
    ];
    tearSpecs.forEach((ts) => {
      const z = side * ts.dz;
      const pts: THREE.Vector3[] = [];
      const steps = 4;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const y = ts.yStart + (ts.yEnd - ts.yStart) * t;
        const x = muzzleSurfaceX(y, z) + 0.018;
        pts.push(new THREE.Vector3(x, y, z));
      }
      const streak = makeCurvedTube(pts, ts.r, blood, 12, 7);
      const endPt = pts[pts.length - 1];
      const drop = new THREE.Mesh(new THREE.SphereGeometry(ts.r * 1.28, 8, 8), blood);
      drop.position.copy(endPt);
      hd.add(streak, drop);
    });
    hd.add(socket, pupil, core);
  }

  const eyeGlow = new THREE.PointLight(0xff0000, 1.15, 6);
  eyeGlow.position.set(0.9, 0.08, 0);
  hd.add(eyeGlow);

  // 3. Clawed ModGen Arms
  const armL = new THREE.Group();
  armL.position.set(0.05, 1.34, 0.46);
  const armR = new THREE.Group();
  armR.position.set(0.05, 1.34, -0.46);

  [armL, armR].forEach((arm, idx) => {
    const side = idx === 0 ? 1 : -1;
    const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.7, 10), fur);
    limb.position.set(0.1, -0.3, side * 0.1);
    limb.rotation.x = -side * 0.2;
    limb.rotation.z = 0.2;

    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.052, 8, 16), wht);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.set(0.16, -0.64, side * 0.16);

    const glove = new THREE.Mesh(new THREE.SphereGeometry(0.225, 14, 14), wht);
    glove.scale.set(1.12, 0.92, 0.95);
    glove.position.set(0.2, -0.76, side * 0.18);

    for (let i = 0; i < 3; i++) {
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.24, 6), wht);
      claw.rotation.z = -Math.PI / 2;
      claw.position.set(0.42, -0.76, side * 0.18 + (i - 1) * 0.1);
      arm.add(claw);
    }

    arm.add(limb, cuff, glove);
    g.add(arm);
  });

  // 4. Speed Shoes
  const legL = new THREE.Group();
  legL.position.set(0, 0.66, 0.22);
  const legR = new THREE.Group();
  legR.position.set(0, 0.66, -0.22);

  [legL, legR].forEach((leg, idx) => {
    const side = idx === 0 ? 1 : -1;
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.09, 0.44, 10), fur);
    shin.position.y = -0.22;
    const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.17, 0.15, 12), wht);
    sock.position.y = -0.4;
    const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.225, 14, 14), red);
    shoe.scale.set(1.68, 0.72, 0.86);
    shoe.position.set(0.14, -0.54, 0);
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.25, 0.4), wht);
    strap.position.set(0.14, -0.52, 0);
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 0.05), gold);
    buckle.position.set(0.14, -0.52, side * 0.2);
    leg.add(shin, sock, shoe, strap, buckle);
    g.add(leg);
  });

  const shieldMesh = new THREE.Mesh(
    new THREE.SphereGeometry(2.1, 18, 16, -Math.PI / 2, Math.PI, 0, Math.PI),
    new THREE.MeshBasicMaterial({
      color: 0xef4444,
      transparent: true,
      opacity: 0.36,
      side: THREE.DoubleSide,
    }),
  );
  shieldMesh.position.set(0, 1.35, 0);
  shieldMesh.visible = false;
  g.add(shieldMesh);

  const spinBall = buildSpinBall(0x0b2273, 0xdc2626, 0xff1111);
  const root = new THREE.Group();
  root.add(g, spinBall);

  enableShadows(root);
  root.userData = {
    legL,
    legR,
    armL,
    armR,
    headGroup: hd,
    shieldMesh,
    bodyGroup: g,
    spinBall,
  } satisfies CharacterUserData;
  return root;
}

export function buildSonic(): THREE.Group {
  const root = new THREE.Group();
  const g = new THREE.Group();
  root.add(g);

  const fur = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.32, metalness: 0.14 });
  const furDk = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.45 });
  const tan = new THREE.MeshStandardMaterial({ color: 0xf7c59f, roughness: 0.48 });
  const wht = new THREE.MeshStandardMaterial({ color: 0xfefefe, roughness: 0.32 });
  const red = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.28, metalness: 0.14 });
  const blk = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.16 });
  const green = new THREE.MeshPhysicalMaterial({ color: 0x16a34a, roughness: 0.14, clearcoat: 0.9 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.85, roughness: 0.2 });
  const eyeGloss = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.08, clearcoat: 0.95 });

  // 1. Torso
  const torso = new THREE.Mesh(new THREE.SphereGeometry(0.49, 22, 22), fur);
  torso.scale.set(0.88, 1.15, 0.88);
  torso.position.y = 1.08;
  g.add(torso);

  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.39, 18, 18), tan);
  belly.scale.set(0.9, 1.02, 0.94);
  belly.position.set(0.19, 1.06, 0);
  g.add(belly);

  for (let i = 0; i < 2; i++) {
    const backQuill = new THREE.Mesh(new THREE.ConeGeometry(0.21, 0.94, 10), fur);
    backQuill.position.set(-0.56, 1.26 - i * 0.35, 0);
    backQuill.rotation.z = 1.65;
    g.add(backQuill);
  }

  // 2. ModGen Head + Cobalt Quills + Emerald Green Eyes
  const hd = new THREE.Group();
  hd.position.set(0.05, 2.04, 0);
  g.add(hd);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.64, 24, 24), fur);
  head.scale.set(1.0, 0.98, 1.04);
  hd.add(head);

  const quills = [
    { x: -0.62, y: 0.44, z: 0, rz: 1.06, ry: 0, len: 1.48 },
    { x: -0.72, y: 0.08, z: 0, rz: 1.45, ry: 0, len: 1.4 },
    { x: -0.62, y: -0.28, z: 0, rz: 1.78, ry: 0, len: 1.2 },
    { x: -0.5, y: 0.2, z: 0.38, rz: 1.28, ry: -0.32, len: 1.24 },
    { x: -0.5, y: 0.2, z: -0.38, rz: 1.28, ry: 0.32, len: 1.24 },
  ];
  quills.forEach((q) => {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.25, q.len, 12), fur);
    cone.position.set(q.x, q.y, q.z);
    cone.rotation.z = q.rz;
    cone.rotation.y = q.ry;
    hd.add(cone);
  });

  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.56, 4), fur);
    ear.position.set(0.02, 0.66, side * 0.34);
    ear.rotation.x = side * 0.22;
    const earIn = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.4, 4), tan);
    earIn.position.set(0.07, 0.63, side * 0.33);
    earIn.rotation.x = side * 0.22;
    hd.add(ear, earIn);
  }

  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.39, 18, 18), tan);
  muzzle.scale.set(1.18, 0.64, 1.22);
  muzzle.position.set(0.46, -0.16, 0);
  hd.add(muzzle);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), blk);
  nose.scale.set(1.38, 0.85, 0.9);
  nose.position.set(0.86, -0.06, 0);
  hd.add(nose);

  for (const side of [-1, 1]) {
    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.21, 16, 16), eyeGloss);
    sclera.scale.set(0.56, 1.32, 0.86);
    sclera.position.set(0.53, 0.08, side * 0.19);
    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.115, 14, 14), green);
    iris.scale.set(0.58, 1.15, 0.82);
    iris.position.set(0.6, 0.08, side * 0.18);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), blk);
    pupil.position.set(0.65, 0.08, side * 0.18);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), eyeGloss);
    glint.position.set(0.67, 0.15, side * 0.155);
    hd.add(sclera, iris, pupil, glint);
  }

  // 3. Peach Arms + Cuffed Gloves
  const armL = new THREE.Group();
  armL.position.set(0.05, 1.34, 0.46);
  const armR = new THREE.Group();
  armR.position.set(0.05, 1.34, -0.46);

  [armL, armR].forEach((arm, idx) => {
    const side = idx === 0 ? 1 : -1;
    const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.68, 10), tan);
    limb.position.set(0.1, -0.3, side * 0.1);
    limb.rotation.x = -side * 0.2;
    limb.rotation.z = 0.18;

    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.05, 8, 16), wht);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.set(0.16, -0.63, side * 0.16);

    const glove = new THREE.Mesh(new THREE.SphereGeometry(0.21, 14, 14), wht);
    glove.scale.set(1.1, 0.9, 0.95);
    glove.position.set(0.2, -0.75, side * 0.18);

    arm.add(limb, cuff, glove);
    g.add(arm);
  });

  // 4. Red Speed Shoes
  const legL = new THREE.Group();
  legL.position.set(0, 0.66, 0.22);
  const legR = new THREE.Group();
  legR.position.set(0, 0.66, -0.22);

  [legL, legR].forEach((leg, idx) => {
    const side = idx === 0 ? 1 : -1;
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.085, 0.44, 10), fur);
    shin.position.y = -0.22;
    const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.17, 0.15, 12), wht);
    sock.position.y = -0.4;
    const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.225, 14, 14), red);
    shoe.scale.set(1.68, 0.72, 0.86);
    shoe.position.set(0.14, -0.54, 0);
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.25, 0.4), wht);
    strap.position.set(0.14, -0.52, 0);
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 0.05), gold);
    buckle.position.set(0.14, -0.52, side * 0.2);
    leg.add(shin, sock, shoe, strap, buckle);
    g.add(leg);
  });

  enableShadows(root);
  root.userData = {
    legL,
    legR,
    armL,
    armR,
    headGroup: hd,
    bodyGroup: g,
  } satisfies CharacterUserData;
  return root;
}

export function poseExeArmsCrossed(exe: THREE.Group) {
  const ud = exe.userData as CharacterUserData;
  if (ud.armL && ud.armR) {
    ud.armL.rotation.set(0.76, 0.25, 1.18);
    ud.armR.rotation.set(-0.76, -0.25, 1.1);
  }
  if (ud.legL && ud.legR) {
    ud.legL.rotation.set(0, 0, 0.04);
    ud.legR.rotation.set(0, 0, -0.04);
  }
  if (ud.headGroup) {
    ud.headGroup.rotation.set(0, 0, -0.14);
  }
}

export function buildAmy(): THREE.Group {
  const g = new THREE.Group();

  const pink = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.46, metalness: 0.04 });
  const pinkDk = new THREE.MeshStandardMaterial({ color: 0xdb2777, roughness: 0.56, metalness: 0.04 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xf7c59f, roughness: 0.48, metalness: 0.02 });
  const red = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.36, metalness: 0.1 });
  const wht = new THREE.MeshStandardMaterial({ color: 0xfefefe, roughness: 0.36, metalness: 0.02 });
  const blk = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.2 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.85, roughness: 0.2 });
  const green = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.22, metalness: 0.12 });
  const soleMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.72 });

  // 1. Modern Red Halter Dress + White Collar & Hem Trim
  const bodice = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.44, 18), red);
  bodice.position.y = 1.32;
  g.add(bodice);

  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.62, 0.52, 22), red);
  skirt.position.y = 0.88;
  g.add(skirt);

  const skirtTrim = new THREE.Mesh(new THREE.TorusGeometry(0.61, 0.055, 8, 24), wht);
  skirtTrim.rotation.x = Math.PI / 2;
  skirtTrim.position.y = 0.63;
  g.add(skirtTrim);

  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 14), skin);
  chest.scale.set(0.82, 0.7, 0.9);
  chest.position.set(0.11, 1.48, 0);
  g.add(chest);

  const collarBand = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.04, 8, 18), wht);
  collarBand.rotation.x = Math.PI / 2;
  collarBand.position.set(0.03, 1.54, 0);
  g.add(collarBand);

  // Small tail
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.32, 7), pink);
  tail.position.set(-0.46, 0.82, 0);
  tail.rotation.z = 1.25;
  g.add(tail);

  // 2. Sculpted Modern Amy Head (Bob Quills + Red Headband + Emerald Eyes + Lashes)
  const hd = new THREE.Group();
  hd.position.set(0.04, 2.02, 0);
  g.add(hd);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.62, 24, 24), pink);
  hd.add(skull);

  // Red Headband
  const headband = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.068, 10, 26, Math.PI * 1.18), red);
  headband.rotation.z = -0.15;
  headband.rotation.y = Math.PI / 2;
  headband.position.set(0.14, 0.06, 0);
  hd.add(headband);

  // Swept Modern Bob Quills (curving downward around sides & back)
  const bobSpecs = [
    { x: -0.45, y: -0.15, z: 0, rz: 2.35, ry: 0, len: 0.95 },
    { x: -0.36, y: -0.22, z: 0.36, rz: 2.45, ry: -0.32, len: 0.88 },
    { x: -0.36, y: -0.22, z: -0.36, rz: 2.45, ry: 0.32, len: 0.88 },
    { x: -0.16, y: -0.25, z: 0.48, rz: 2.55, ry: -0.55, len: 0.78 },
    { x: -0.16, y: -0.25, z: -0.48, rz: 2.55, ry: 0.55, len: 0.78 },
  ];
  bobSpecs.forEach((q, idx) => {
    const quill = new THREE.Mesh(
      new THREE.ConeGeometry(0.24, q.len, 12),
      idx === 0 ? pink : pinkDk,
    );
    quill.position.set(q.x, q.y, q.z);
    quill.rotation.z = q.rz;
    quill.rotation.y = q.ry;
    hd.add(quill);
  });

  // Swept forehead bangs
  for (let i = 0; i < 2; i++) {
    const bang = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.46, 10), pink);
    bang.position.set(0.46, 0.32 - i * 0.1, (i === 0 ? 1 : -1) * 0.12);
    bang.rotation.z = -1.72;
    bang.rotation.y = (i === 0 ? -1 : 1) * 0.2;
    hd.add(bang);
  }

  // Hedgehog ears
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.48, 4), pink);
    ear.position.set(0.0, 0.62, side * 0.33);
    ear.rotation.x = side * 0.24;
    const earIn = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.34, 4), skin);
    earIn.position.set(0.05, 0.59, side * 0.32);
    earIn.rotation.x = side * 0.24;
    hd.add(ear, earIn);
  }

  // Muzzle + nose
  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 16), skin);
  muzzle.scale.set(1.12, 0.64, 1.18);
  muzzle.position.set(0.44, -0.17, 0);
  hd.add(muzzle);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), blk);
  nose.scale.set(1.3, 0.88, 0.9);
  nose.position.set(0.81, -0.07, 0);
  hd.add(nose);

  // Expressive Emerald Eyes + Lashes
  for (const side of [-1, 1]) {
    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 14), wht);
    sclera.scale.set(0.58, 1.28, 0.84);
    sclera.position.set(0.52, 0.08, side * 0.19);
    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.105, 12, 12), green);
    iris.scale.set(0.6, 1.15, 0.8);
    iris.position.set(0.59, 0.07, side * 0.185);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 10), blk);
    pupil.position.set(0.635, 0.07, side * 0.185);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), wht);
    glint.position.set(0.65, 0.13, side * 0.165);

    for (let l = 0; l < 2; l++) {
      const lash = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.035, 0.16), blk);
      lash.position.set(0.53, 0.22 - l * 0.07, side * 0.34);
      lash.rotation.y = side * (-0.35 - l * 0.2);
      hd.add(lash);
    }
    hd.add(sclera, iris, pupil, glint);
  }

  // 3. Peach Arms + Gold Ring Bracelets + White Gloves
  const armL = new THREE.Group();
  armL.position.set(0.04, 1.44, 0.42);
  const armR = new THREE.Group();
  armR.position.set(0.04, 1.44, -0.42);

  [armL, armR].forEach((arm, idx) => {
    const side = idx === 0 ? 1 : -1;
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.072, 0.34, 10), skin);
    upper.position.set(0.04, -0.18, side * 0.05);
    upper.rotation.z = 0.18;
    const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.065, 0.26, 10), skin);
    lower.position.set(0.09, -0.42, side * 0.08);
    lower.rotation.z = 0.26;
    const goldRing = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.034, 8, 16), gold);
    goldRing.rotation.x = Math.PI / 2;
    goldRing.position.set(0.13, -0.52, side * 0.11);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.042, 8, 14), wht);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.set(0.14, -0.59, side * 0.12);
    const glove = new THREE.Mesh(new THREE.SphereGeometry(0.175, 14, 14), wht);
    glove.scale.set(1.1, 0.9, 0.96);
    glove.position.set(0.18, -0.68, side * 0.13);
    arm.add(upper, lower, goldRing, cuff, glove);
    g.add(arm);
  });

  // 4. Peach Legs + Modern Red & White Striped Boots
  const legL = new THREE.Group();
  legL.position.set(0, 0.66, 0.2);
  const legR = new THREE.Group();
  legR.position.set(0, 0.66, -0.2);

  [legL, legR].forEach((leg) => {
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.078, 0.24, 10), skin);
    thigh.position.y = -0.12;
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.11, 12), wht);
    cuff.position.y = -0.24;
    const bootShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.145, 0.24, 12), red);
    bootShaft.position.y = -0.38;
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.24, 0.06), wht);
    stripe.position.set(0.12, -0.38, 0);
    const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 14), red);
    shoe.scale.set(1.55, 0.68, 0.85);
    shoe.position.set(0.12, -0.54, 0);
    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.055, 0.3), soleMat);
    sole.position.set(0.11, -0.63, 0);
    leg.add(thigh, cuff, bootShaft, stripe, shoe, sole);
    g.add(leg);
  });

  // Piko Piko Hammer (attached to armR, toggled on during Solo Boss battles)
  const hammerGroup = new THREE.Group();
  hammerGroup.position.set(0.2, -0.68, -0.14);
  const handle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.062, 1.35, 10),
    gold,
  );
  handle.rotation.z = -Math.PI / 2;
  handle.position.set(0.45, 0, 0);
  const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), red);
  pommel.position.set(-0.22, 0, 0);
  const headBarrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.86, 16),
    red,
  );
  headBarrel.position.set(1.06, 0, 0);
  const capTop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.34, 0.34, 0.14, 16),
    gold,
  );
  capTop.position.set(1.06, 0.45, 0);
  const capBot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.34, 0.34, 0.14, 16),
    gold,
  );
  capBot.position.set(1.06, -0.45, 0);
  const collarRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.33, 0.036, 8, 18),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.78, roughness: 0.22 }),
  );
  collarRing.rotation.x = Math.PI / 2;
  collarRing.position.set(1.06, 0, 0);
  hammerGroup.add(handle, pommel, headBarrel, capTop, capBot, collarRing);
  hammerGroup.visible = false;
  armR.add(hammerGroup);

  const spinBall = buildSpinBall(0xf472b6, 0xfefefe, 0xf9a8d4);
  const root = new THREE.Group();
  root.add(g, spinBall);

  enableShadows(root);
  root.userData = {
    legL,
    legR,
    armL,
    armR,
    headGroup: hd,
    bodyGroup: g,
    spinBall,
    hammerGroup,
  } satisfies CharacterUserData;
  return root;
}

export function buildCream(): THREE.Group {
  // Cream the Rabbit (NO Cheese)
  const g = new THREE.Group();

  const cream = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.48, metalness: 0.02 });
  const caramel = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.52, metalness: 0.04 });
  const dressOrange = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.4, metalness: 0.06 });
  const bowBlue = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.35, metalness: 0.08 });
  const wht = new THREE.MeshStandardMaterial({ color: 0xfefefe, roughness: 0.36 });
  const peach = new THREE.MeshStandardMaterial({ color: 0xfdba74, roughness: 0.52 });
  const brown = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.25 });
  const blk = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.2 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.8, roughness: 0.22 });

  // 1. Orange Sleeveless Dress + White Collar + Sky-Blue Bowtie
  const bodice = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.4, 16), dressOrange);
  bodice.position.y = 1.2;
  g.add(bodice);

  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.54, 0.46, 20), dressOrange);
  skirt.position.y = 0.8;
  g.add(skirt);

  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.53, 0.048, 8, 22), wht);
  hem.rotation.x = Math.PI / 2;
  hem.position.y = 0.58;
  g.add(hem);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.045, 8, 16), wht);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0.02, 1.38, 0);
  g.add(collar);

  // Bowtie
  const bowCenter = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 10), bowBlue);
  bowCenter.position.set(0.32, 1.3, 0);
  g.add(bowCenter);
  for (const side of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.2, 4), bowBlue);
    wing.rotation.x = side * (Math.PI / 2);
    wing.position.set(0.31, 1.3, side * 0.12);
    g.add(wing);
  }

  // Cute round bunny tail
  const bunnyTail = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), cream);
  bunnyTail.position.set(-0.44, 0.72, 0);
  g.add(bunnyTail);

  // 2. Sculpted Rabbit Head + Caramel Markings + Long Floppy Rabbit Ears
  const hd = new THREE.Group();
  hd.position.set(0.04, 1.84, 0);
  g.add(hd);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.56, 22, 22), cream);
  skull.scale.set(1.0, 0.96, 1.04);
  hd.add(skull);

  // Caramel markings around eye region & brow
  for (const side of [-1, 1]) {
    const patch = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 12), caramel);
    patch.scale.set(0.55, 1.18, 0.85);
    patch.position.set(0.38, 0.14, side * 0.2);
    hd.add(patch);
  }

  // Long Floppy Rabbit Ears attached cleanly at the back of Cream's head (canon)
  const ears = new THREE.Group();
  ears.position.set(-0.48, 0.3, 0);
  hd.add(ears);

  for (const side of [-1, 1]) {
    const ear = new THREE.Group();
    ear.position.set(0, 0, side * 0.24);
    ear.rotation.x = side * 0.22;
    ear.rotation.y = side * -0.18;
    ear.userData = { side };

    const rootJoint = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), cream);
    rootJoint.position.set(-0.08, -0.02, 0);

    const baseEar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.19, 0.64, 12), cream);
    baseEar.position.set(-0.24, -0.34, side * 0.05);
    baseEar.rotation.z = -0.36;

    const tipEar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.11, 0.56, 12), caramel);
    tipEar.position.set(-0.38, -0.84, side * 0.07);
    tipEar.rotation.z = -0.16;

    const innerEar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.5, 0.15), peach);
    innerEar.position.set(-0.19, -0.44, side * 0.02);
    innerEar.rotation.z = -0.34;

    ear.add(rootJoint, baseEar, tipEar, innerEar);
    ears.add(ear);
  }

  // Soft rabbit muzzle + pink/orange nose
  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 16), cream);
  muzzle.scale.set(1.08, 0.64, 1.24);
  muzzle.position.set(0.4, -0.14, 0);
  hd.add(muzzle);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.072, 10, 10), caramel);
  nose.scale.set(1.25, 0.85, 0.95);
  nose.position.set(0.73, -0.05, 0);
  hd.add(nose);

  // Large warm brown eyes
  for (const side of [-1, 1]) {
    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 14), wht);
    sclera.scale.set(0.58, 1.25, 0.85);
    sclera.position.set(0.47, 0.06, side * 0.18);
    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.105, 12, 12), brown);
    iris.scale.set(0.6, 1.15, 0.8);
    iris.position.set(0.54, 0.05, side * 0.175);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), blk);
    pupil.position.set(0.585, 0.05, side * 0.175);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), wht);
    glint.position.set(0.6, 0.11, side * 0.155);
    hd.add(sclera, iris, pupil, glint);
  }

  // 3. Arms + White Gloves + Gold Cuff Buttons
  const armL = new THREE.Group();
  armL.position.set(0.04, 1.32, 0.36);
  const armR = new THREE.Group();
  armR.position.set(0.04, 1.32, -0.36);

  [armL, armR].forEach((arm, idx) => {
    const side = idx === 0 ? 1 : -1;
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.065, 0.3, 10), cream);
    upper.position.set(0.04, -0.15, side * 0.05);
    upper.rotation.z = 0.2;
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.038, 8, 14), wht);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.set(0.1, -0.4, side * 0.1);
    const clasp = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), gold);
    clasp.position.set(0.14, -0.4, side * 0.2);
    const glove = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 14), wht);
    glove.scale.set(1.08, 0.9, 0.96);
    glove.position.set(0.13, -0.5, side * 0.11);
    arm.add(upper, cuff, clasp, glove);
    g.add(arm);
  });

  // 4. Legs + Orange & White Shoes
  const legL = new THREE.Group();
  legL.position.set(0, 0.58, 0.18);
  const legR = new THREE.Group();
  legR.position.set(0, 0.58, -0.18);

  [legL, legR].forEach((leg) => {
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.072, 0.28, 10), cream);
    shin.position.y = -0.14;
    const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.125, 0.12, 12), wht);
    sock.position.y = -0.3;
    const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 14), dressOrange);
    shoe.scale.set(1.48, 0.68, 0.85);
    shoe.position.set(0.1, -0.46, 0);
    const shoeTip = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), wht);
    shoeTip.scale.set(1.2, 0.65, 0.82);
    shoeTip.position.set(0.24, -0.47, 0);
    const sole = new THREE.Mesh(
      new THREE.BoxGeometry(0.52, 0.05, 0.28),
      new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.7 }),
    );
    sole.position.set(0.09, -0.55, 0);
    leg.add(shin, sock, shoe, shoeTip, sole);
    g.add(leg);
  });

  const spinBall = buildSpinBall(0xfef3c7, 0xf97316, 0xfdba74);
  const root = new THREE.Group();
  root.add(g, spinBall);

  enableShadows(root);
  root.userData = {
    legL,
    legR,
    armL,
    armR,
    headGroup: hd,
    ears,
    bodyGroup: g,
    spinBall,
  } satisfies CharacterUserData;
  return root;
}

export function buildSally(): THREE.Group {
  // Princess Sally Acorn (Chipmunk)
  const g = new THREE.Group();

  const fur = new THREE.MeshStandardMaterial({ color: 0xa15226, roughness: 0.52, metalness: 0.04 });
  const tan = new THREE.MeshStandardMaterial({ color: 0xf2cfa0, roughness: 0.5, metalness: 0.02 });
  const auburn = new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.48, metalness: 0.08 });
  const vestBlue = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.36, metalness: 0.1 });
  const vestDk = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.42, metalness: 0.1 });
  const wht = new THREE.MeshStandardMaterial({ color: 0xfefefe, roughness: 0.38 });
  const blk = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.2 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.82, roughness: 0.22 });

  // 1. Slim Torso + Tan Belly + Full Sleeveless Royal Blue Vest
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 0.9, 18), fur);
  torso.scale.set(0.86, 1, 0.92);
  torso.position.y = 1.15;
  g.add(torso);

  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 16), tan);
  belly.scale.set(0.75, 1.12, 0.72);
  belly.position.set(0.15, 1.14, 0);
  g.add(belly);

  // Full blue vest wrapping back (-X) and both sides (±Z), open only along center chest (+X)
  const vestShell = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.43, 0.78, 22, 1, false, Math.PI * 0.65, Math.PI * 1.7),
    vestBlue,
  );
  vestShell.scale.set(0.92, 1, 1.0);
  vestShell.position.y = 1.24;
  g.add(vestShell);

  const vestHem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.43, 0.45, 0.12, 22, 1, false, Math.PI * 0.65, Math.PI * 1.7),
    vestDk,
  );
  vestHem.scale.set(0.92, 1, 1.0);
  vestHem.position.y = 0.84;
  g.add(vestHem);

  for (const side of [-1, 1]) {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.16), vestBlue);
    strap.position.set(0.02, 1.62, side * 0.22);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.78, 0.18), vestBlue);
    panel.position.set(0.16, 1.24, side * 0.22);
    panel.rotation.y = side * 0.24;
    const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.28, 0.12), vestDk);
    lapel.position.set(0.24, 1.48, side * 0.18);
    lapel.rotation.z = -0.32;
    g.add(strap, panel, lapel);
  }

  const button = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), gold);
  button.position.set(0.3, 1.16, 0.15);
  g.add(button);

  // Short stubby chipmunk tail
  const tails = new THREE.Group();
  tails.position.set(-0.32, 0.82, 0);
  g.add(tails);
  const tailBase = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 10), fur);
  tailBase.rotation.z = 1.05;
  tailBase.position.set(-0.12, 0.08, 0);
  const tailTip = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 10), auburn);
  tailTip.position.set(-0.24, 0.15, 0);
  tails.add(tailBase, tailTip);

  // 2. Sculpted Chipmunk Head + Auburn Hair + Rounded Ears + Blue Eyes
  const hd = new THREE.Group();
  hd.position.set(0.04, 1.98, 0);
  g.add(hd);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.57, 22, 22), fur);
  hd.add(skull);

  // Rounded chipmunk ears
  for (const side of [-1, 1]) {
    const earOut = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 14), fur);
    earOut.scale.set(0.55, 1.05, 0.9);
    earOut.position.set(-0.02, 0.56, side * 0.36);
    const earIn = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 10), tan);
    earIn.scale.set(0.5, 0.9, 0.8);
    earIn.position.set(0.05, 0.54, side * 0.35);
    hd.add(earOut, earIn);
  }

  // Auburn swept hair cap + layered back locks + forehead bangs
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.6, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.56), auburn);
  hairCap.position.set(-0.04, 0.06, 0);
  hairCap.rotation.z = 0.28;
  hd.add(hairCap);

  for (let i = -1; i <= 1; i++) {
    const lock = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.92, 10), auburn);
    lock.position.set(-0.46, 0.02 - Math.abs(i) * 0.08, i * 0.28);
    lock.rotation.z = 1.95;
    lock.rotation.y = i * -0.25;
    hd.add(lock);
  }
  for (let i = 0; i < 3; i++) {
    const bang = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.44, 8), auburn);
    bang.position.set(0.42, 0.36 - i * 0.08, (i - 1) * 0.14);
    bang.rotation.z = -1.35 - i * 0.14;
    hd.add(bang);
  }

  // Chipmunk muzzle + cheek fluff
  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 16), tan);
  muzzle.scale.set(1.1, 0.65, 1.25);
  muzzle.position.set(0.41, -0.15, 0);
  hd.add(muzzle);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10), blk);
  nose.scale.set(1.25, 0.85, 0.95);
  nose.position.set(0.75, -0.06, 0);
  hd.add(nose);

  // Expressive Sky-Blue Eyes
  for (const side of [-1, 1]) {
    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 14), wht);
    sclera.scale.set(0.58, 1.22, 0.84);
    sclera.position.set(0.48, 0.07, side * 0.18);
    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 12), vestBlue);
    iris.scale.set(0.6, 1.12, 0.8);
    iris.position.set(0.55, 0.06, side * 0.175);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 10), blk);
    pupil.position.set(0.595, 0.06, side * 0.175);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), wht);
    glint.position.set(0.61, 0.12, side * 0.155);
    hd.add(sclera, iris, pupil, glint);
  }

  // 3. Arms (classic bare chipmunk fur arms & hands)
  const armL = new THREE.Group();
  armL.position.set(0.04, 1.4, 0.39);
  const armR = new THREE.Group();
  armR.position.set(0.04, 1.4, -0.39);

  [armL, armR].forEach((arm, idx) => {
    const side = idx === 0 ? 1 : -1;
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.068, 0.34, 10), fur);
    upper.position.set(0.04, -0.17, side * 0.05);
    upper.rotation.z = 0.18;
    const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.06, 0.28, 10), fur);
    lower.position.set(0.09, -0.42, side * 0.09);
    lower.rotation.z = 0.24;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 12), fur);
    hand.scale.set(1.1, 0.88, 0.92);
    hand.position.set(0.14, -0.58, side * 0.11);
    arm.add(upper, lower, hand);
    g.add(arm);
  });

  // 4. Legs + Blue Ankle Boots with White Cuffs
  const legL = new THREE.Group();
  legL.position.set(0, 0.66, 0.19);
  const legR = new THREE.Group();
  legR.position.set(0, 0.66, -0.19);

  [legL, legR].forEach((leg) => {
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.078, 0.32, 10), fur);
    thigh.position.y = -0.16;
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.145, 0.12, 12), wht);
    cuff.position.y = -0.34;
    const boot = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 14), vestBlue);
    boot.scale.set(1.52, 0.7, 0.85);
    boot.position.set(0.11, -0.52, 0);
    const sole = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.055, 0.29),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 }),
    );
    sole.position.set(0.1, -0.62, 0);
    leg.add(thigh, cuff, boot, sole);
    g.add(leg);
  });

  // Royal Acorn Broadsword (Right Hand — toggled on during Sally Solo)
  const swordGroup = new THREE.Group();
  swordGroup.position.set(0.14, -0.58, -0.11);
  const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.34, 8), vestDk);
  hilt.rotation.z = Math.PI / 2;
  const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), gold);
  pommel.position.set(-0.18, 0, 0);
  const guard = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.13), gold);
  guard.position.set(0.18, 0, 0);
  const blade = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 0.14, 0.04),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.88, roughness: 0.18 }),
  );
  blade.position.set(0.78, 0, 0);
  const skyEdge = new THREE.Mesh(
    new THREE.BoxGeometry(1.02, 0.04, 0.05),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 }),
  );
  skyEdge.position.set(0.75, 0, 0);
  const tip = new THREE.Mesh(
    new THREE.ConeGeometry(0.09, 0.26, 4),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.88, roughness: 0.18 }),
  );
  tip.rotation.z = -Math.PI / 2;
  tip.scale.set(1, 1, 0.4);
  tip.position.set(1.46, 0, 0);
  swordGroup.add(hilt, pommel, guard, blade, skyEdge, tip);
  swordGroup.visible = false;
  armR.add(swordGroup);

  // Royal Kite Shield (Left Arm — toggled on during Sally Solo)
  const shieldGroup = new THREE.Group();
  shieldGroup.position.set(0.14, -0.46, 0.22);
  const shieldRim = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.36, 0.08, 6), gold);
  shieldRim.rotation.x = Math.PI / 2;
  const shieldPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.31, 0.1, 6), vestBlue);
  shieldPlate.rotation.x = Math.PI / 2;
  const shieldCrest = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.14, 0),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc }),
  );
  shieldCrest.scale.set(0.85, 1.25, 0.45);
  shieldCrest.position.set(0, 0, 0.06);
  shieldGroup.add(shieldRim, shieldPlate, shieldCrest);
  shieldGroup.visible = false;
  armL.add(shieldGroup);

  enableShadows(g);
  g.userData = {
    legL,
    legR,
    armL,
    armR,
    headGroup: hd,
    tails,
    swordGroup,
    shieldGroup,
  } satisfies CharacterUserData;
  return g;
}

export function buildSallyExe(): THREE.Group {
  // Sally.exe — Stitched Eyes & Stitched-Closed Mouth + Whisper-of-Souls Sword & Shield
  const g = new THREE.Group();

  const fur = new THREE.MeshStandardMaterial({ color: 0x5c2b14, roughness: 0.62, metalness: 0.04 });
  const tan = new THREE.MeshStandardMaterial({ color: 0xb68d65, roughness: 0.58, metalness: 0.02 });
  const auburn = new THREE.MeshStandardMaterial({ color: 0x450a0a, roughness: 0.52, metalness: 0.08 });
  const vestBlue = new THREE.MeshStandardMaterial({ color: 0x172554, roughness: 0.42, metalness: 0.14 });
  const vestDk = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.48, metalness: 0.14 });
  const wht = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.45 });
  const blk = new THREE.MeshStandardMaterial({ color: 0x050507, roughness: 0.28 });
  const threadMat = new THREE.MeshStandardMaterial({ color: 0x090507, roughness: 0.4 });
  const driedBlood = new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.35 });
  const soulGlow = new THREE.MeshBasicMaterial({ color: 0xdc2626 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xb45309, metalness: 0.85, roughness: 0.25 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.88, roughness: 0.18 });
  const obsidian = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.72, roughness: 0.28 });

  // 1. Corrupted Torso + Tattered Royal Blue Vest
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 0.9, 18), fur);
  torso.scale.set(0.86, 1, 0.92);
  torso.position.y = 1.15;
  g.add(torso);

  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 16), tan);
  belly.scale.set(0.75, 1.12, 0.72);
  belly.position.set(0.15, 1.14, 0);
  g.add(belly);

  const vestShell = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.43, 0.78, 22, 1, false, Math.PI * 0.65, Math.PI * 1.7),
    vestBlue,
  );
  vestShell.scale.set(0.92, 1, 1.0);
  vestShell.position.y = 1.24;
  g.add(vestShell);

  const vestHem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.43, 0.45, 0.12, 22, 1, false, Math.PI * 0.65, Math.PI * 1.7),
    vestDk,
  );
  vestHem.scale.set(0.92, 1, 1.0);
  vestHem.position.y = 0.84;
  g.add(vestHem);

  for (const side of [-1, 1]) {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.16), vestBlue);
    strap.position.set(0.02, 1.62, side * 0.22);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.78, 0.18), vestBlue);
    panel.position.set(0.16, 1.24, side * 0.22);
    panel.rotation.y = side * 0.24;
    const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.28, 0.12), vestDk);
    lapel.position.set(0.24, 1.48, side * 0.18);
    lapel.rotation.z = -0.32;
    g.add(strap, panel, lapel);
  }

  // Short stubby chipmunk tail
  const tails = new THREE.Group();
  tails.position.set(-0.32, 0.82, 0);
  g.add(tails);
  const tailBase = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 10), fur);
  tailBase.rotation.z = 1.05;
  tailBase.position.set(-0.12, 0.08, 0);
  const tailTip = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 10), auburn);
  tailTip.position.set(-0.24, 0.15, 0);
  tails.add(tailBase, tailTip);

  // 2. Head with STITCHED-CLOSED EYES & STITCHED-CLOSED MOUTH
  const hd = new THREE.Group();
  hd.position.set(0.04, 1.98, 0);
  g.add(hd);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.57, 22, 22), fur);
  hd.add(skull);

  for (const side of [-1, 1]) {
    const earOut = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 14), fur);
    earOut.scale.set(0.55, 1.05, 0.9);
    earOut.position.set(-0.02, 0.56, side * 0.36);
    const earIn = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 10), tan);
    earIn.scale.set(0.5, 0.9, 0.8);
    earIn.position.set(0.05, 0.54, side * 0.35);
    hd.add(earOut, earIn);
  }

  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.6, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.56),
    auburn,
  );
  hairCap.position.set(-0.04, 0.06, 0);
  hairCap.rotation.z = 0.28;
  hd.add(hairCap);

  for (let i = -1; i <= 1; i++) {
    const lock = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.92, 10), auburn);
    lock.position.set(-0.46, 0.02 - Math.abs(i) * 0.08, i * 0.28);
    lock.rotation.z = 1.95;
    lock.rotation.y = i * -0.25;
    hd.add(lock);
  }
  for (let i = 0; i < 3; i++) {
    const bang = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.44, 8), auburn);
    bang.position.set(0.42, 0.36 - i * 0.08, (i - 1) * 0.14);
    bang.rotation.z = -1.35 - i * 0.14;
    hd.add(bang);
  }

  // Muzzle (Rx = 0.385, Ry = 0.2275, Rz = 0.4375 centered at (0.41, -0.15, 0))
  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 16), tan);
  muzzle.scale.set(1.1, 0.65, 1.25);
  muzzle.position.set(0.41, -0.15, 0);
  hd.add(muzzle);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10), blk);
  nose.scale.set(1.25, 0.85, 0.95);
  nose.position.set(0.76, -0.06, 0);
  hd.add(nose);

  // Stitched-closed Eyes (shut dark eyelids + heavy X stitches sewn across each eye)
  for (const side of [-1, 1]) {
    const shutSocket = new THREE.Mesh(new THREE.SphereGeometry(0.175, 14, 14), fur);
    shutSocket.scale.set(0.62, 1.15, 0.84);
    shutSocket.position.set(0.48, 0.07, side * 0.18);

    const seamLine = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.028, 0.22), blk);
    seamLine.position.set(0.57, 0.06, side * 0.18);
    seamLine.rotation.y = side * -0.18;

    // 3 diagonal/vertical stitches holding the eyelid shut
    for (let s = -1; s <= 1; s++) {
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.17, 6), threadMat);
      st.position.set(0.58 - Math.abs(s) * 0.01, 0.06, side * 0.18 + s * 0.065);
      st.rotation.x = s * 0.35;
      st.rotation.z = 0.12;
      hd.add(st);
    }

    // Dried blood stain under stitched eyes
    const stain = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.012, 0.15, 6), driedBlood);
    stain.position.set(0.61, -0.02, side * 0.18);
    hd.add(shutSocket, seamLine, stain);
  }

  // Stitched-closed Mouth across outer front surface of muzzle
  const muzzleFrontX = (y: number, z: number) => {
    const dy = (y + 0.15) / 0.2275;
    const dz = z / 0.4375;
    return 0.41 + 0.385 * Math.sqrt(Math.max(0.05, 1 - dy * dy - dz * dz));
  };
  const mouthPts: THREE.Vector3[] = [];
  for (let i = -3; i <= 3; i++) {
    const mz = i * 0.072;
    const my = -0.215 + Math.abs(i) * 0.004;
    mouthPts.push(new THREE.Vector3(muzzleFrontX(my, mz) + 0.008, my, mz));
  }
  const mouthSeam = makeCurvedTube(mouthPts, 0.013, blk, 12, 6);
  hd.add(mouthSeam);

  for (let i = -2; i <= 2; i++) {
    const sz = i * 0.078;
    const sy = -0.212;
    const sx = muzzleFrontX(sy, sz) + 0.016;
    const stitch = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.11, 6), threadMat);
    stitch.position.set(sx, sy, sz);
    stitch.rotation.x = (i % 2 === 0 ? 1 : -1) * 0.24;
    stitch.rotation.z = 0.15;
    hd.add(stitch);
  }

  // 3. Arms + Soul Broadsword (Right Arm) + Whisper Shield (Left Arm)
  const armL = new THREE.Group();
  armL.position.set(0.04, 1.4, 0.39);
  const armR = new THREE.Group();
  armR.position.set(0.04, 1.4, -0.39);

  [armL, armR].forEach((arm, idx) => {
    const side = idx === 0 ? 1 : -1;
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.068, 0.34, 10), fur);
    upper.position.set(0.04, -0.17, side * 0.05);
    upper.rotation.z = 0.18;
    const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.06, 0.28, 10), fur);
    lower.position.set(0.09, -0.42, side * 0.09);
    lower.rotation.z = 0.24;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 12), fur);
    hand.scale.set(1.1, 0.88, 0.92);
    hand.position.set(0.14, -0.58, side * 0.11);
    arm.add(upper, lower, hand);
    g.add(arm);
  });

  // Right Hand Sword (Whisper-of-Souls dark rune broadsword extending along +X)
  const swordGroup = new THREE.Group();
  swordGroup.position.set(0.18, -0.6, -0.12);
  const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.04, 0.36, 8), obsidian);
  hilt.rotation.z = Math.PI / 2;
  const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), gold);
  pommel.position.set(-0.2, 0, 0);
  const guard = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.44, 0.14), gold);
  guard.position.set(0.2, 0, 0);
  const blade = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.15, 0.04), steel);
  blade.position.set(0.84, 0, 0);
  const soulCore = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.045, 0.052), soulGlow);
  soulCore.position.set(0.8, 0, 0);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.28, 4), steel);
  tip.rotation.z = -Math.PI / 2;
  tip.scale.set(1, 1, 0.4);
  tip.position.set(1.56, 0, 0);
  swordGroup.add(hilt, pommel, guard, blade, soulCore, tip);
  armR.add(swordGroup);

  // Left Arm Shield (Royal-Soul Buckler/Kite Shield facing outward along +Z / forward)
  const shieldGroup = new THREE.Group();
  shieldGroup.position.set(0.14, -0.48, 0.24);
  const shieldRim = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.38, 0.08, 6), gold);
  shieldRim.rotation.x = Math.PI / 2;
  const shieldPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.33, 0.1, 6), vestBlue);
  shieldPlate.rotation.x = Math.PI / 2;
  const shieldCrest = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), soulGlow);
  shieldCrest.scale.set(0.85, 1.25, 0.45);
  shieldCrest.position.set(0, 0, 0.06);
  shieldGroup.add(shieldRim, shieldPlate, shieldCrest);
  armL.add(shieldGroup);

  // 4. Boots
  const legL = new THREE.Group();
  legL.position.set(0, 0.66, 0.19);
  const legR = new THREE.Group();
  legR.position.set(0, 0.66, -0.19);

  [legL, legR].forEach((leg) => {
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.078, 0.32, 10), fur);
    thigh.position.y = -0.16;
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.145, 0.12, 12), wht);
    cuff.position.y = -0.34;
    const boot = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 14), vestBlue);
    boot.scale.set(1.52, 0.7, 0.85);
    boot.position.set(0.11, -0.52, 0);
    const sole = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.055, 0.29),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 }),
    );
    sole.position.set(0.1, -0.62, 0);
    leg.add(thigh, cuff, boot, sole);
    g.add(leg);
  });

  enableShadows(g);
  g.userData = {
    legL,
    legR,
    armL,
    armR,
    headGroup: hd,
    tails,
    swordGroup,
    shieldGroup,
  } satisfies CharacterUserData;
  return g;
}

export function buildCheeseExe(): THREE.Group {
  // Cheese.exe — Corrupted Chao: blue turns crimson-red, yellow turns dark ochre-yellow
  const g = new THREE.Group();

  const exeRed = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.38, metalness: 0.08 });
  const exeRedDk = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.44, metalness: 0.08 });
  const darkYellow = new THREE.MeshStandardMaterial({
    color: 0xa16207,
    emissive: 0x422006,
    emissiveIntensity: 0.28,
    roughness: 0.36,
    metalness: 0.18,
  });
  const blk = new THREE.MeshStandardMaterial({ color: 0x050203, roughness: 0.2 });
  const redEye = new THREE.MeshBasicMaterial({ color: 0xff1111 });
  const blood = new THREE.MeshBasicMaterial({ color: 0x7f1d1d });

  // 1. Chao Torso (Red body + dark yellow bib/belly spot)
  const torso = new THREE.Mesh(new THREE.SphereGeometry(0.38, 18, 18), exeRed);
  torso.scale.set(0.9, 1.12, 0.88);
  torso.position.y = 0.54;
  g.add(torso);

  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 14), darkYellow);
  belly.scale.set(0.65, 0.9, 0.9);
  belly.position.set(0.21, 0.52, 0);
  g.add(belly);

  // Small Chao Red Bowtie accent (corrupted dark tone)
  const bowCenter = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), darkYellow);
  bowCenter.position.set(0.32, 0.78, 0);
  g.add(bowCenter);
  for (const side of [-1, 1]) {
    const bw = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.14, 4), exeRedDk);
    bw.rotation.x = side * (Math.PI / 2);
    bw.position.set(0.3, 0.78, side * 0.09);
    g.add(bw);
  }

  // 2. Round Chao Head + Teardrop Antenna + Dark Yellow Floating Halo
  const hd = new THREE.Group();
  hd.position.set(0.02, 1.16, 0);
  g.add(hd);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 20), exeRed);
  head.scale.set(0.98, 0.95, 1.04);
  hd.add(head);

  // Chao forehead teardrop stem + dark yellow bulb tip
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.28, 10), exeRedDk);
  stem.position.set(0.0, 0.48, 0);
  stem.rotation.z = -0.22;
  const stemOrb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), darkYellow);
  stemOrb.position.set(0.05, 0.65, 0);
  hd.add(stem, stemOrb);

  // Dark Yellow Floating Halo above Chao head
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.055, 10, 22), darkYellow);
  halo.rotation.x = Math.PI / 2;
  halo.position.set(0, 0.88, 0);
  hd.add(halo);

  // Dark Yellow Cheek/Jaw accent + sinister EXE scowl
  const jawPatch = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 14), darkYellow);
  jawPatch.scale.set(0.75, 0.48, 0.95);
  jawPatch.position.set(0.24, -0.18, 0);
  hd.add(jawPatch);

  // Black EXE eye sockets + glowing red pupils + blood streaks
  for (const side of [-1, 1]) {
    const sock = new THREE.Mesh(new THREE.SphereGeometry(0.145, 14, 14), blk);
    sock.scale.set(0.55, 1.24, 0.88);
    sock.position.set(0.36, 0.05, side * 0.16);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 10), redEye);
    pupil.position.set(0.43, 0.05, side * 0.16);
    const tear = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.01, 0.16, 6), blood);
    tear.position.set(0.41, -0.1, side * 0.16);
    hd.add(sock, pupil, tear);
  }

  const eyeGlow = new THREE.PointLight(0xdc2626, 1.15, 5.5);
  eyeGlow.position.set(0.6, 0.08, 0);
  hd.add(eyeGlow);

  // 3. Chao Arms & Legs (Red limbs with Dark Yellow tips)
  const armL = new THREE.Group();
  armL.position.set(0.04, 0.72, 0.33);
  const armR = new THREE.Group();
  armR.position.set(0.04, 0.72, -0.33);
  [armL, armR].forEach((arm, idx) => {
    const side = idx === 0 ? 1 : -1;
    const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.24, 10), exeRed);
    limb.position.set(0.05, -0.12, side * 0.05);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 10), darkYellow);
    tip.position.set(0.08, -0.24, side * 0.07);
    arm.add(limb, tip);
    g.add(arm);
  });

  const legL = new THREE.Group();
  legL.position.set(0, 0.24, 0.16);
  const legR = new THREE.Group();
  legR.position.set(0, 0.24, -0.16);
  [legL, legR].forEach((leg) => {
    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 12), exeRed);
    foot.scale.set(1.35, 0.72, 0.88);
    foot.position.set(0.06, -0.09, 0);
    const footTip = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), darkYellow);
    footTip.scale.set(1.2, 0.7, 0.85);
    footTip.position.set(0.16, -0.1, 0);
    leg.add(foot, footTip);
  });

  // Back Chao Wings (stored on tails slot so animateLimbs flaps them!)
  const wings = new THREE.Group();
  wings.position.set(-0.34, 0.62, 0);
  g.add(wings);
  for (const side of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.34, 6), exeRedDk);
    wing.rotation.z = 1.25;
    wing.rotation.y = side * 0.45;
    wing.position.set(-0.1, 0.08, side * 0.14);
    wings.add(wing);
  }

  enableShadows(g);
  g.userData = {
    legL,
    legR,
    armL,
    armR,
    headGroup: hd,
    tails: wings,
  } satisfies CharacterUserData;
  return g;
}

export function buildAmyExe(): THREE.Group {
  const root = buildAmy();
  const darkFur = new THREE.MeshStandardMaterial({ color: 0x831843, roughness: 0.65, metalness: 0.05 });
  const darkDress = new THREE.MeshStandardMaterial({ color: 0x450a0a, roughness: 0.55 });
  const blk = new THREE.MeshStandardMaterial({ color: 0x050507, roughness: 0.25 });
  const redEye = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  const blood = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.35 });

  const u = root.userData as CharacterUserData;
  if (u.bodyGroup) {
    u.bodyGroup.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (!m.isMesh) return;
      const mat = m.material as THREE.MeshStandardMaterial;
      if (mat?.color?.getHex() === 0xf472b6 || mat?.color?.getHex() === 0xdb2777) {
        m.material = darkFur;
      } else if (mat?.color?.getHex() === 0xdc2626) {
        m.material = darkDress;
      }
    });
  }
  if (u.hammerGroup) u.hammerGroup.visible = true;

  // Replace eye spheres in headGroup with EXE black sockets + red pupils + blood tears
  const hd = u.headGroup;
  for (const side of [-1, 1]) {
    const sock = new THREE.Mesh(new THREE.SphereGeometry(0.195, 14, 14), blk);
    sock.scale.set(0.6, 1.3, 0.88);
    sock.position.set(0.53, 0.08, side * 0.19);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), redEye);
    pupil.position.set(0.64, 0.07, side * 0.185);
    const tear = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.012, 0.22, 6), blood);
    tear.position.set(0.61, -0.09, side * 0.185);
    hd.add(sock, pupil, tear);
  }
  return root;
}

export function buildCreamExe(): THREE.Group {
  const root = buildCream();
  const ashCream = new THREE.MeshStandardMaterial({ color: 0x9ca3af, roughness: 0.68, metalness: 0.04 });
  const darkCaramel = new THREE.MeshStandardMaterial({ color: 0x431407, roughness: 0.62 });
  const darkDress = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.55 });
  const blk = new THREE.MeshStandardMaterial({ color: 0x050507, roughness: 0.25 });
  const redEye = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  const blood = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.35 });

  const u = root.userData as CharacterUserData;
  if (u.bodyGroup) {
    u.bodyGroup.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (!m.isMesh) return;
      const mat = m.material as THREE.MeshStandardMaterial;
      const hex = mat?.color?.getHex();
      if (hex === 0xfef3c7) m.material = ashCream;
      else if (hex === 0xea580c) m.material = darkCaramel;
      else if (hex === 0xf97316) m.material = darkDress;
    });
  }

  const hd = u.headGroup;
  for (const side of [-1, 1]) {
    const sock = new THREE.Mesh(new THREE.SphereGeometry(0.185, 14, 14), blk);
    sock.scale.set(0.6, 1.28, 0.88);
    sock.position.set(0.48, 0.06, side * 0.18);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.056, 10, 10), redEye);
    pupil.position.set(0.59, 0.05, side * 0.175);
    const tear = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.01, 0.2, 6), blood);
    tear.position.set(0.56, -0.1, side * 0.175);
    hd.add(sock, pupil, tear);
  }
  return root;
}

const SHARED_PITCH_BLACK_MAT = new THREE.MeshStandardMaterial({
  color: 0x030305,
  roughness: 0.96,
  metalness: 0.02,
});
const SHARED_SILHOUETTE_EYE_MAT = new THREE.MeshBasicMaterial({ color: 0xef4444 });

export function animateCreamFlightEars(
  root: THREE.Object3D,
  flying: boolean,
  timeSec: number,
  dt = 0.016,
) {
  const u = root.userData as CharacterUserData;
  if (!u?.ears) return;
  const blend = Math.min(1, dt * 14);
  u.ears.children.forEach((child, idx) => {
    const side: number = typeof child.userData?.side === 'number' ? child.userData.side : idx === 0 ? -1 : 1;
    if (flying) {
      const wave = Math.sin(timeSec * 16.5);
      const flapAngle = 1.32 + wave * 0.78;
      const targetX = -side * flapAngle;
      const targetZ = 0.22 + wave * 0.14;
      child.rotation.x += (targetX - child.rotation.x) * Math.min(1, blend * 1.4);
      child.rotation.z += (targetZ - child.rotation.z) * Math.min(1, blend * 1.4);
      child.rotation.y = side * -0.06;
    } else {
      const restX = side * 0.22;
      const restY = side * -0.18;
      child.rotation.x += (restX - child.rotation.x) * blend;
      child.rotation.z += (0 - child.rotation.z) * blend;
      child.rotation.y += (restY - child.rotation.y) * blend;
    }
  });
}

export function setPitchBlackSilhouette(
  root: THREE.Object3D,
  active: boolean,
  keepRedEyes = false,
) {
  root.traverse((obj) => {
    const m = obj as THREE.Mesh;
    if (!m.isMesh) return;
    if (active) {
      if (!m.userData.__origMat) {
        m.userData.__origMat = m.material;
      }
      const orig = m.userData.__origMat as THREE.Material & { color?: THREE.Color };
      if (keepRedEyes && orig?.color && orig.color.getHex() === 0xef4444) {
        m.material = SHARED_SILHOUETTE_EYE_MAT;
      } else {
        m.material = SHARED_PITCH_BLACK_MAT;
      }
    } else if (m.userData.__origMat) {
      m.material = m.userData.__origMat as THREE.Material;
    }
  });
}

