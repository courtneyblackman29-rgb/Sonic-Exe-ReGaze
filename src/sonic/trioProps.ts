import * as THREE from 'three';

export type TrioSpeakerId =
  | 'amy'
  | 'cream'
  | 'sally'
  | 'sally_exe'
  | 'sonic_exe'
  | 'tails'
  | 'knuckles'
  | 'eggman';

export interface TrioDialogueBeat {
  speaker: TrioSpeakerId;
  name: string;
  line: string;
}

export const TRIO_SALLY_WARP_BEATS: TrioDialogueBeat[] = [
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Wait... I stepped outside into the foggy forest, but there’s a Warp Ring floating right in front of me?!',
  },
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Amy and Cream have to be somewhere beyond this distortion. I don’t have a choice—here goes nothing!',
  },
];

export const TRIO_AMY_VOID_INTRO_BEATS: TrioDialogueBeat[] = [
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Huh?! I didn’t end up in the snowy forest—I must’ve taken another turn through that exit door!',
  },
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Everything here is pitch-red... Where did Cream and Sally go? No one else is around—I just have to keep moving forward!',
  },
];

export const TRIO_VOID_CREAM_MEET_BEATS: TrioDialogueBeat[] = [
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Cream?! You’re actually standing right here!! Are you hurt?!',
  },
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'Miss Amy!! Thank goodness—I’ve been stuck in this red pillar void waiting and hoping someone would find me!',
  },
];

export const TRIO_VOID_SALLY_WARP_BEATS: TrioDialogueBeat[] = [
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Wait—a Warp Ring just opened right behind me! Look to the left—Sally?!',
  },
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Phew! I barely made it out before that black corridor crushed me! Amy! Cream! Both of you are alive!!',
  },
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'Miss Sally!! Now all three of us are finally together again!!',
  },
];

export const TRIO_VOID_EXE_APPEAR_BEATS: TrioDialogueBeat[] = [
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Wait—behind me!! Everyone stay back—he’s right here!!',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Touching little reunion. All three survivors gathered neatly in one place... Let’s see how long you last together!',
  },
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Amy, Cream—back me up when you see an opening! I’ll hold the front line with my Sword and Shield!',
  },
];

export const TRIO_NGH_ARRIVAL_BEATS: TrioDialogueBeat[] = [
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Whoa—that red Warp Ring spat us straight out onto soft blue grass! Look at those palm trees and the ocean...',
  },
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'It looks like Green Hill at midnight! Wait... why is the grass all blue? Is it safe here?',
  },
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Stay alert—no Warp Ring just lets us go free. Watch the shore on the right!',
  },
];

export const TRIO_NGH_EXE_BEATS: TrioDialogueBeat[] = [
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Running all the way to Night Green Hill won’t save you three. I’m done playing nice in the dark!',
  },
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Cream, stand back and watch safely this time—Sally and I aren’t letting him near you! Let’s smash him, Sally!!',
  },
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'I’ve got your back, Amy! Keep jumping and swinging that Piko Piko Hammer—I’ll cover you!',
  },
];

export const TRIO_POST_BOSS2_BUBBLE_BEATS: TrioDialogueBeat[] = [
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Huff... did we get him?! Why isn’t he falling down?!',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Did you really believe a hammer and sword could put ME down?! Enough games... TRY BREATHING INSIDE THESE!',
  },
];

export const TRIO_IN_BUBBLES_BEATS: TrioDialogueBeat[] = [
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'Ahh!! A red bubble trapped all three of us—we’re floating up and I can’t move my legs!',
  },
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'My arms are pinned! Watch out—Sonic.EXE is closing his fist to crush the bubbles!!',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Goodbye, girls. No Warp Ring is pulling you out of THIS one—!!',
  },
];

export const TRIO_BOYS_ARRIVE_BEATS: TrioDialogueBeat[] = [
  {
    speaker: 'tails',
    name: 'TAILS',
    line: 'NOT ON OUR WATCH!! Eat a drop-dash right on the head, freak!!',
  },
  {
    speaker: 'knuckles',
    name: 'KNUCKLES',
    line: 'Told you we’d track you down! Hands off the girls, EXE!',
  },
  {
    speaker: 'eggman',
    name: 'DR. ROBOTNIK',
    line: 'Hmph! Six against one now, hedgehog! Let’s see you juggle all of us at once!',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Tails?! Knuckles?! Eggman?! How did you three break back in here—?!',
  },
];

export const TRIO_BUBBLES_POP_BEATS: TrioDialogueBeat[] = [
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'His focus snapped—the red bubbles popped! Tails!! Knuckles!! You came back for us!!',
  },
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Now we fight together! Switch between all three of us with [SPACE]—the boys have our backs!!',
  },
];

export const TRIO_BEST_ENDING_BEATS: TrioDialogueBeat[] = [
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'He vanished! Sonic.EXE is really gone!! *sniff* Thank you so much, Mr. Tails, Mr. Knuckles!',
  },
  {
    speaker: 'tails',
    name: 'TAILS',
    line: 'We promised we wouldn’t let anyone else stay trapped behind. All six of us survived together!',
  },
  {
    speaker: 'knuckles',
    name: 'KNUCKLES',
    line: 'Yeah—for now. Look at that sky... something about this place still feels wrong.',
  },
  {
    speaker: 'eggman',
    name: 'DR. ROBOTNIK',
    line: 'Stay sharp on the march back. We won the battle tonight... but the nightmare ain’t over yet.',
  },
];

export const TRIO_CORRIDOR_FAIL_NO_RING_BEATS: TrioDialogueBeat[] = [
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'Miss Amy... I’ve been waiting right here, but no Warp Ring opened behind us...',
  },
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Wait—what?! Where’s Sally?! Why didn’t a Warp Ring appear to bring her here?!',
  },
];

export const TRIO_CORRIDOR_FAIL_EXE_BEATS: TrioDialogueBeat[] = [
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Waiting for Princess Sally? Hahaha... she didn’t make it out of my black corridor alive.',
  },
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'No... you’re lying!! Sally wouldn’t—WATCH OUT ABOVE US—!!',
  },
];

export const TRIO_CORRIDOR_FAIL_SALLY_EXE_BEATS: TrioDialogueBeat[] = [
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'M-MISS AMY!! Your Piko Piko Hammer!! S-Sally... what did he do to you?!',
  },
  {
    speaker: 'sally_exe',
    name: 'SALLY.EXE',
    line: '...Too slow, Amy. I was crushed inside the dark... and now neither of you can escape.',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Amy is out cold. That just leaves ONE scared little rabbit standing alone...',
  },
];

export const TRIO_BOSS2_FAIL_BOYS_BEATS: TrioDialogueBeat[] = [
  {
    speaker: 'tails',
    name: 'TAILS',
    line: 'AMY!! CREAM!! SALLY!! No... all three of them are already down!!',
  },
  {
    speaker: 'knuckles',
    name: 'KNUCKLES',
    line: 'We came all the way back to Night Green Hill and we’re STILL too late... YOU’RE DEAD, EXE!!',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Oh? Look who finally showed up behind me—too bad the girls didn’t survive long enough to greet you.',
  },
];

export const TRIO_BOSS2_FAIL_EGGMAN_BEATS: TrioDialogueBeat[] = [
  {
    speaker: 'eggman',
    name: 'DR. ROBOTNIK',
    line: 'Tails!! Knuckles!! Gah—stay back, you monster!! My armor isn’t letting you finish me that easily!',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Your fox and echidna are already lying in the grass, Doctor. There’s nobody left to save YOU.',
  },
];

export type TrioFailStage = 'corridor' | 'void_walk' | 'boss1' | 'boss2' | 'boss3';

export interface TrioFailBeat {
  speaker: TrioSpeakerId;
  name: string;
  line: string;
}

export function getTrioFailBeats(stage: TrioFailStage): TrioFailBeat[] {
  if (stage === 'corridor') {
    return [
      {
        speaker: 'sally',
        name: 'PRINCESS SALLY',
        line: 'N-no... the black ceiling closed in too fast... I couldn’t reach the Warp Ring...',
      },
      {
        speaker: 'sonic_exe',
        name: 'SONIC.EXE',
        line: 'Crushed flat inside my corridor. Amy and Cream won’t last a minute without you, Princess.',
      },
    ];
  }
  if (stage === 'void_walk') {
    return [
      {
        speaker: 'amy',
        name: 'AMY ROSE',
        line: 'Ugh... these red void spikes got me... I never even reached Cream or Sally...',
      },
      {
        speaker: 'sonic_exe',
        name: 'SONIC.EXE',
        line: 'Wrong turn, Amy Rose. Your Trio ended before it could even begin.',
      },
    ];
  }
  if (stage === 'boss1') {
    return [
      {
        speaker: 'sally',
        name: 'PRINCESS SALLY',
        line: 'Urgh... he tore straight through my shield... Amy... Cream... I can’t hold him off!',
      },
      {
        speaker: 'cream',
        name: 'CREAM',
        line: 'Miss Sally!! Miss Amy!! He’s surrounding all three of us—we’re trapped in the Red Void!!',
      },
      {
        speaker: 'sonic_exe',
        name: 'SONIC.EXE',
        line: 'Three against one in my Red Void—and now all three of you fall together!',
      },
    ];
  }
  if (stage === 'boss2') {
    return [
      {
        speaker: 'amy',
        name: 'AMY ROSE',
        line: 'Sally... Cream... I couldn’t hold him back on Night Green Hill...',
      },
      {
        speaker: 'sonic_exe',
        name: 'SONIC.EXE',
        line: 'Now all three of you can rot inside those red bubbles forever. Nobody is coming to save you.',
      },
    ];
  }
  return [
    {
      speaker: 'sally',
      name: 'PRINCESS SALLY',
      line: 'No... even with Tails, Knuckles, and Eggman fighting beside us... he’s too strong...',
    },
    {
      speaker: 'tails',
      name: 'TAILS',
      line: 'Amy! Cream! Sally—hold on! We can’t lose all six of us right at the finish!!',
    },
    {
      speaker: 'sonic_exe',
      name: 'SONIC.EXE',
      line: 'Six survivors, ONE god. This nightmare ends the moment I say it does!',
    },
  ];
}

export function buildPalmTree(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85 });
  const ringMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.88 });
  const frondMat = new THREE.MeshStandardMaterial({
    color: 0x0d9488,
    emissive: 0x064e3b,
    emissiveIntensity: 0.18,
    roughness: 0.6,
  });

  // Slightly curved segmented palm trunk
  for (let i = 0; i < 6; i++) {
    const seg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22 * scale, 0.28 * scale, 0.72 * scale, 8),
      i % 2 === 0 ? trunkMat : ringMat,
    );
    seg.position.set(Math.sin(i * 0.22) * 0.28 * scale, (0.36 + i * 0.66) * scale, 0);
    seg.rotation.z = -0.06 * i;
    g.add(seg);
  }

  const topX = Math.sin(5 * 0.22) * 0.28 * scale;
  const topY = 4.25 * scale;
  for (let f = 0; f < 6; f++) {
    const ang = (f / 6) * Math.PI * 2;
    const frond = new THREE.Mesh(new THREE.BoxGeometry(1.75 * scale, 0.12 * scale, 0.58 * scale), frondMat);
    frond.position.set(topX + Math.cos(ang) * 0.85 * scale, topY - 0.12 * scale, Math.sin(ang) * 0.85 * scale);
    frond.rotation.y = -ang;
    frond.rotation.z = -0.35;
    g.add(frond);
  }
  return g;
}

export function buildRedBubbleMesh(radius = 1.25): THREE.Group {
  const g = new THREE.Group();
  const shell = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 22, 18),
    new THREE.MeshBasicMaterial({
      color: 0xef4444,
      transparent: true,
      opacity: 0.34,
      side: THREE.DoubleSide,
    }),
  );
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 0.96, 0.055, 8, 28),
    new THREE.MeshBasicMaterial({ color: 0xfca5a5, transparent: true, opacity: 0.8 }),
  );
  g.add(shell, rim);
  return g;
}
