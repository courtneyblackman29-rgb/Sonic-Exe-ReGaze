import { useEffect, useRef, useState } from 'react';
import { ChevronRight, Grid, Heart, Lock, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { sound } from './sonic/audio';
import {
  CUSTOM_ICON_PATHS,
  drawAmyExeMiniPortrait,
  drawCheeseExeMiniPortrait,
  drawCreamExeMiniPortrait,
  drawGirlPortrait,
  drawGodPortrait,
  drawPortrait,
  drawRainbowSallyPortrait,
  drawSallyExeMiniPortrait,
  drawSallyLevelThumb,
  drawSonicMiniPortrait,
} from './sonic/portraits';
import {
  LEVELS,
  QteKey,
  SonicEngine,
  UIStateSnapshot,
} from './sonic/SonicEngine';

const VICTIM_NAMES = ['AMY', 'CREAM', 'SALLY'] as const;
const CARD_LABELS = ['1. AMY ROSE', '2. CREAM', '3. SALLY'] as const;
const CARD_SUBS = ['MODERN HEDGEHOG', 'RABBIT · NO CHEESE', 'THE CHIPMUNK'] as const;
const QTE_KEYS: QteKey[] = ['Q', 'T', 'E'];

export default function App() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<SonicEngine | null>(null);
  const smokeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const staticCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const lifeIconRef = useRef<HTMLCanvasElement | null>(null);
  const introPortraitRef = useRef<HTMLCanvasElement | null>(null);
  const secretPortraitRef = useRef<HTMLCanvasElement | null>(null);
  const forestPortraitRef = useRef<HTMLCanvasElement | null>(null);
  const soloPortraitRef = useRef<HTMLCanvasElement | null>(null);
  const soloFailPortraitRef = useRef<HTMLCanvasElement | null>(null);
  const duoAmyPortraitRef = useRef<HTMLCanvasElement | null>(null);
  const duoCreamPortraitRef = useRef<HTMLCanvasElement | null>(null);
  const duoSallyPortraitRef = useRef<HTMLCanvasElement | null>(null);
  const trioDialoguePortraitRef = useRef<HTMLCanvasElement | null>(null);
  const trioTailsPortraitRef = useRef<HTMLCanvasElement | null>(null);
  const trioKnuxPortraitRef = useRef<HTMLCanvasElement | null>(null);
  const trioEggPortraitRef = useRef<HTMLCanvasElement | null>(null);
  const portraitRefs = useRef<(HTMLCanvasElement | null)[]>([null, null, null]);
  const lsCanvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);

  const spaceCountRef = useRef(0);
  const spaceTimerRef = useRef<number | null>(null);

  const [ui, setUi] = useState<UIStateSnapshot>({
    screen: 'TITLE',
    unlockedIndex: 0,
    deadVictims: [false, false, false],
    survivedVictims: [false, false, false],
    selectedVictim: 0,
    currentVictim: 0,
    currentAct: 1,
    hudSeconds: 0,
    hudScore: 0,
    titleZone: 'PETAL PALACE',
    titleAct: 'ACT 1',
    stagePrompt: '',
    vignetteEye: false,
    flashOpacity: 0,
    staticIntensity: 0,
    introSpeaker: 0,
    introSpeakerName: 'TAILS',
    introLine: '',
    introStep: 1,
    introTotal: 4,
    worstBlackOpacity: 0,
    whiteFlashOpacity: 0,
    worstButtonsVisible: false,
    specialStageActive: false,
    qteActive: false,
    qteTarget: 'Q',
    qteLabel: '',
    qteRatio: 0,
    qteIndex: 0,
    qteFeedback: '',
    qteFastMode: false,
    amySecretSpeaker: 'amy',
    amySecretSpeakerName: 'AMY ROSE',
    amySecretLine: '',
    amySecretStep: 1,
    amySecretTotal: 4,
    puzzleProgress: 0,
    puzzleDoorOpen: false,
    puzzleNearNum: null,
    puzzleMessage: '',
    forestSpeaker: 'amy',
    forestSpeakerName: 'AMY ROSE',
    forestLine: '',
    forestStep: 1,
    forestTotal: 5,
    amyHp: 5,
    amyMaxHp: 5,
    bossHp: 6,
    bossMaxHp: 6,
    bossName: 'SALLY.EXE',
    bossRound: 1,
    bossVulnerable: false,
    bossStatusText: '',
    shieldActive: false,
    acDuoDialogueActive: false,
    acDuoFallenEarly: null,
    csDuoDialogueActive: false,
    csDuoFallenEarly: null,
    asDuoDialogueActive: false,
    asDuoFallenEarly: null,
    kindAndFairJumpPrompt: false,
    kindAndFairRolling: false,
    npDialogueActive: false,
    npDialogueLine: '',
    npDialogueStep: 1,
    npDialogueTotal: 2,
    npSnowballHits: 0,
    npCutsceneDialogueActive: false,
    creamReturnDialogueActive: false,
    soloEndingButtonsVisible: false,
    soloDemoTitle: 'YOU GOT A SOLO!',
    soloDemoSubtitle: 'You got a solo, but the Solo Route is not here yet!',
    soloContinueCountdown: 10,
    soloFailVictim: 'amy',
    soloFailSpeaker: 'amy',
    soloFailSpeakerName: 'AMY ROSE',
    soloFailLine: '',
    soloFailStep: 1,
    soloFailTotal: 4,
    soloFailFinished: false,
    trioActiveChar: 2,
    trioHp: 6,
    trioMaxHp: 6,
    trioDialogueActive: false,
    trioDialogueSpeaker: 'sally',
    trioDialogueSpeakerName: '',
    trioDialogueLine: '',
    trioDialogueStep: 1,
    trioDialogueTotal: 1,
    trioLevelName: '',
    trioActionHint: '',
    trioCanSwitch: false,
    trioCanJump: false,
    trioCanShield: false,
    trioRoofPercent: 0,
    trioFailStage: 'corridor',
    trioCorridorDuoFailed: false,
  });

  const [muted, setMuted] = useState(false);
  const [leftPressed, setLeftPressed] = useState(false);
  const [rightPressed, setRightPressed] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  // Mount Three.js Sally.exe Engine once
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const engine = new SonicEngine(
      mount,
      (snap) => setUi(snap),
      (lost) => setContextLost(lost),
    );
    engineRef.current = engine;
    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  // Keyboard Listeners (Title -> Boys Intro -> Girls Select -> Playing + Q/T/E QTE + Triple-Space Level Select)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (ui.screen === 'INTRO_CUTSCENE') {
        if (e.code === 'Enter' || e.code === 'Space') {
          e.preventDefault();
          engineRef.current?.advanceIntro();
        }
        return;
      }

      if (ui.screen === 'AMY_SECRET_CUTSCENE') {
        if (e.code === 'Enter' || e.code === 'Space') {
          e.preventDefault();
          engineRef.current?.advanceAmySecret();
        }
        return;
      }

      if (
        ui.screen === 'AMY_SOLO_FOREST_INTRO' ||
        ui.screen === 'CREAM_SOLO_CHEESE_INTRO' ||
        ui.screen === 'CREAM_SOLO_VOID_INTRO' ||
        ui.screen === 'SALLY_SOLO_DUO_INTRO' ||
        ui.screen === 'SALLY_SOLO_EXE_INTRO' ||
        ui.screen === 'AC_DUO_CHEESE_INTRO' ||
        ui.screen === 'AC_DUO_SALLY_INTRO' ||
        ui.screen === 'CS_DUO_CHEESE_INTRO' ||
        ((ui.screen === 'AC_DUO_CREAM_VOID_ARRIVAL' || ui.screen === 'AC_DUO_SALLY_ARRIVAL') &&
          ui.acDuoDialogueActive) ||
        ((ui.screen === 'CS_DUO_SALLY_AMY_INTRO' ||
          ui.screen === 'CS_DUO_SALLY_EXE_INTRO' ||
          ui.screen === 'CS_DUO_VOID_REUNION') &&
          ui.csDuoDialogueActive) ||
        ((ui.screen === 'AS_DUO_KIND_AND_FAIR_INTRO' ||
          ui.screen === 'AS_DUO_SALLY_FOG_INTRO' ||
          ui.screen === 'AS_DUO_REUNION_CUTSCENE' ||
          ui.screen === 'AS_DUO_SALLY_AMBUSH_FAIL' ||
          ui.screen === 'AS_DUO_AMY_AMBUSH_FAIL') &&
          ui.asDuoDialogueActive) ||
        (ui.screen === 'NASTY_PARADISE_SALLY_CUTSCENE' && ui.npCutsceneDialogueActive) ||
        (ui.screen === 'CREAM_MEADOW_RETURN' && ui.creamReturnDialogueActive)
      ) {
        if (e.code === 'Enter' || e.code === 'Space') {
          e.preventDefault();
          engineRef.current?.advanceForestIntro();
        }
        return;
      }

      if (ui.trioDialogueActive) {
        if (e.code === 'Enter' || e.code === 'Space') {
          e.preventDefault();
          engineRef.current?.advanceTrioDialogue();
        }
        return;
      }

      if (ui.screen === 'NASTY_PARADISE_PLAY') {
        if (e.code === 'Enter' && ui.npDialogueActive) {
          e.preventDefault();
          engineRef.current?.advanceNastyParadiseDialogue();
          return;
        }
        if (e.code === 'KeyZ') {
          e.preventDefault();
          engineRef.current?.triggerNastyParadiseJump();
          return;
        }
      }

      if (ui.screen === 'AS_DUO_KIND_AND_FAIR_RUN' && ui.kindAndFairJumpPrompt && e.code === 'KeyZ') {
        e.preventDefault();
        engineRef.current?.triggerKindAndFairJump();
        return;
      }

      if (
        ui.screen === 'AMY_SOLO_KO' ||
        ui.screen === 'CREAM_SOLO_KO' ||
        ui.screen === 'SALLY_SOLO_KO' ||
        ui.screen === 'AC_DUO_KO' ||
        ui.screen === 'CS_DUO_KO' ||
        ui.screen === 'AS_DUO_KO' ||
        ui.screen === 'TRIO_KO'
      ) {
        if (e.code === 'Enter') {
          e.preventDefault();
          engineRef.current?.confirmSoloContinue();
        }
        return;
      }

      if (ui.screen === 'SOLO_FAIL_CUTSCENE') {
        if (!ui.soloFailFinished && (e.code === 'Enter' || e.code === 'Space')) {
          e.preventDefault();
          engineRef.current?.advanceSoloFail();
        }
        return;
      }

      if (ui.screen === 'PLAYING' && ui.qteActive) {
        if (e.code === 'KeyQ') {
          e.preventDefault();
          engineRef.current?.triggerQteInput('Q');
          return;
        }
        if (e.code === 'KeyT') {
          e.preventDefault();
          engineRef.current?.triggerQteInput('T');
          return;
        }
        if (e.code === 'KeyE') {
          e.preventDefault();
          engineRef.current?.triggerQteInput('E');
          return;
        }
      }

      if (ui.trioCanJump && e.code === 'KeyZ') {
        e.preventDefault();
        engineRef.current?.setKey('jump', true);
        return;
      }

      if (
        ui.screen === 'AMY_SOLO_PUZZLE' ||
        ui.screen === 'AMY_SOLO_BOSS_1' ||
        ui.screen === 'AMY_SOLO_BOSS_2' ||
        ui.screen === 'CREAM_SOLO_PUZZLE' ||
        ui.screen === 'CREAM_SOLO_BOSS_1' ||
        ui.screen === 'CREAM_SOLO_BOSS_2' ||
        ui.screen === 'SALLY_SOLO_PUZZLE' ||
        ui.screen === 'SALLY_SOLO_BOSS_1' ||
        ui.screen === 'SALLY_SOLO_BOSS_2' ||
        ui.screen === 'AC_DUO_CREAM_PUZZLE' ||
        ui.screen === 'AC_DUO_CREAM_BOSS_1' ||
        ui.screen === 'AC_DUO_AMY_BOSS_1' ||
        ui.screen === 'AC_DUO_AMY_BOSS_2' ||
        ui.screen === 'AC_DUO_TEAM_BOSS_EXE' ||
        ui.screen === 'AC_DUO_TEAM_BOSS_SALLY' ||
        ui.screen === 'CS_DUO_CREAM_PUZZLE' ||
        ui.screen === 'CS_DUO_CREAM_BOSS_1' ||
        ui.screen === 'CS_DUO_SALLY_PUZZLE' ||
        ui.screen === 'CS_DUO_SALLY_BOSS_1' ||
        ui.screen === 'CS_DUO_SALLY_BOSS_2' ||
        ui.screen === 'CS_DUO_TEAM_BOSS_EXE' ||
        ui.screen === 'AS_DUO_SALLY_PUZZLE' ||
        ui.screen === 'AS_DUO_AMY_PUZZLE' ||
        ui.screen === 'AS_DUO_SALLY_BOSS_EXE' ||
        ui.screen === 'AS_DUO_TEAM_BOSS_CREAM' ||
        ui.screen === 'TRIO_PUZZLE_AMY' ||
        ui.screen === 'TRIO_PUZZLE_CREAM' ||
        ui.screen === 'TRIO_PUZZLE_SALLY' ||
        ui.screen === 'TRIO_BOSS_1_VOID' ||
        ui.screen === 'TRIO_BOSS_2_NGH' ||
        ui.screen === 'TRIO_BOSS_3_FINALE'
      ) {
        if (e.code === 'KeyX' || e.code === 'KeyE' || e.code === 'KeyJ') {
          e.preventDefault();
          engineRef.current?.triggerHammerOrInteract();
          return;
        }
        if (
          (e.code === 'KeyS' || e.code === 'ArrowDown' || e.code === 'KeyC') &&
          (ui.screen === 'SALLY_SOLO_BOSS_1' ||
            ui.screen === 'SALLY_SOLO_BOSS_2' ||
            ui.screen === 'CS_DUO_SALLY_BOSS_1' ||
            ui.screen === 'CS_DUO_SALLY_BOSS_2' ||
            ui.screen === 'CS_DUO_TEAM_BOSS_EXE' ||
            ui.screen === 'AS_DUO_SALLY_BOSS_EXE' ||
            ui.screen === 'AS_DUO_TEAM_BOSS_CREAM' ||
            ui.trioCanShield)
        ) {
          e.preventDefault();
          engineRef.current?.setShield(true);
          return;
        }
        if (
          e.code === 'Enter' &&
          (ui.screen === 'AMY_SOLO_PUZZLE' ||
            ui.screen === 'CREAM_SOLO_PUZZLE' ||
            ui.screen === 'SALLY_SOLO_PUZZLE' ||
            ui.screen === 'AC_DUO_CREAM_PUZZLE' ||
            ui.screen === 'CS_DUO_CREAM_PUZZLE' ||
            ui.screen === 'CS_DUO_SALLY_PUZZLE' ||
            ui.screen === 'AS_DUO_SALLY_PUZZLE' ||
            ui.screen === 'AS_DUO_AMY_PUZZLE' ||
            ui.screen === 'TRIO_PUZZLE_AMY' ||
            ui.screen === 'TRIO_PUZZLE_CREAM' ||
            ui.screen === 'TRIO_PUZZLE_SALLY')
        ) {
          e.preventDefault();
          engineRef.current?.triggerHammerOrInteract();
          return;
        }
      }

      if (e.code === 'Space') {
        if (ui.screen === 'TRIO_BOSS_3_FINALE') {
          e.preventDefault();
          engineRef.current?.switchTrioChar();
          return;
        }
        if (
          ui.screen !== 'LEVEL_SELECT' &&
          ui.screen !== 'TITLE' &&
          ui.screen !== 'INTRO_WALK' &&
          ui.screen !== 'AMY_FALLING' &&
          ui.screen !== 'AMY_SECRET_KICK' &&
          ui.screen !== 'AMY_SOLO_EXIT_CUTSCENE' &&
          ui.screen !== 'AMY_SOLO_PIT_CUTSCENE' &&
          ui.screen !== 'AMY_SOLO_ENDING' &&
          ui.screen !== 'CREAM_SOLO_RUN_EXIT' &&
          ui.screen !== 'CREAM_SOLO_WARP_ENDING' &&
          ui.screen !== 'CREAM_SOLO_ENDING' &&
          ui.screen !== 'SALLY_SOLO_EXIT_CUTSCENE' &&
          ui.screen !== 'SALLY_SOLO_JOG_ENDING' &&
          ui.screen !== 'SALLY_SOLO_ENDING' &&
          ui.screen !== 'AC_DUO_CREAM_RUN_EXIT' &&
          ui.screen !== 'AC_DUO_PIT_CUTSCENE' &&
          ui.screen !== 'AC_DUO_AMY_WARP_CATCH' &&
          ui.screen !== 'AC_DUO_CREAM_VOID_ARRIVAL' &&
          ui.screen !== 'AC_DUO_SALLY_ARRIVAL' &&
          ui.screen !== 'AC_DUO_VICTORY_WALK' &&
          ui.screen !== 'AC_DUO_AMY_AMBUSH_FAIL' &&
          ui.screen !== 'AC_DUO_ENDING' &&
          ui.screen !== 'CS_DUO_CREAM_RUN_EXIT' &&
          ui.screen !== 'CS_DUO_SALLY_EXIT_CUTSCENE' &&
          ui.screen !== 'CS_DUO_SALLY_EXE_VANISH' &&
          ui.screen !== 'CS_DUO_SALLY_FINISH_FAIL' &&
          ui.screen !== 'CS_DUO_CREAM_AMBUSH_FAIL' &&
          ui.screen !== 'CS_DUO_VOID_REUNION' &&
          ui.screen !== 'CS_DUO_WARP_ENDING' &&
          ui.screen !== 'CS_DUO_ENDING' &&
          ui.screen !== 'AS_DUO_KIND_AND_FAIR_INTRO' &&
          ui.screen !== 'AS_DUO_SALLY_FOG_INTRO' &&
          ui.screen !== 'AS_DUO_REUNION_CUTSCENE' &&
          ui.screen !== 'AS_DUO_WARP_ENDING' &&
          ui.screen !== 'AS_DUO_SALLY_AMBUSH_FAIL' &&
          ui.screen !== 'AS_DUO_AMY_AMBUSH_FAIL' &&
          ui.screen !== 'AS_DUO_ENDING' &&
          ui.screen !== 'NASTY_PARADISE_INTRO' &&
          ui.screen !== 'NASTY_PARADISE_SALLY_CUTSCENE' &&
          ui.screen !== 'CREAM_MEADOW_RETURN' &&
          ui.screen !== 'TRIO_SALLY_WARP_INTRO' &&
          ui.screen !== 'TRIO_VOID_REUNION' &&
          ui.screen !== 'TRIO_NGH_INTRO' &&
          ui.screen !== 'TRIO_BOYS_RESCUE' &&
          ui.screen !== 'TRIO_BEST_ENDING_WALK' &&
          ui.screen !== 'TRIO_BOSS2_FAIL_CUTSCENE' &&
          ui.screen !== 'TRIO_ENDING'
        ) {
          e.preventDefault();
          spaceCountRef.current += 1;
          if (spaceTimerRef.current !== null) clearTimeout(spaceTimerRef.current);
          spaceTimerRef.current = window.setTimeout(() => {
            spaceCountRef.current = 0;
          }, 850);
          if (spaceCountRef.current >= 3) {
            spaceCountRef.current = 0;
            if (spaceTimerRef.current !== null) clearTimeout(spaceTimerRef.current);
            engineRef.current?.openLevelSelect();
          }
        }
        return;
      }

      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        e.preventDefault();
        setLeftPressed(true);
        engineRef.current?.setKey('left', true);
        if (ui.screen === 'SELECT') engineRef.current?.moveCursor(-1);
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        e.preventDefault();
        setRightPressed(true);
        engineRef.current?.setKey('right', true);
        if (ui.screen === 'SELECT') engineRef.current?.moveCursor(1);
      } else if (e.code === 'Enter') {
        if (ui.screen === 'TITLE') engineRef.current?.enterIntro();
        else if (ui.screen === 'SELECT') engineRef.current?.confirmSelect();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        setLeftPressed(false);
        engineRef.current?.setKey('left', false);
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        setRightPressed(false);
        engineRef.current?.setKey('right', false);
      } else if (e.code === 'KeyS' || e.code === 'ArrowDown' || e.code === 'KeyC') {
        engineRef.current?.setShield(false);
      } else if (e.code === 'KeyZ') {
        engineRef.current?.setKey('jump', false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [
    ui.screen,
    ui.qteActive,
    ui.soloFailFinished,
    ui.acDuoDialogueActive,
    ui.csDuoDialogueActive,
    ui.asDuoDialogueActive,
    ui.kindAndFairJumpPrompt,
    ui.npDialogueActive,
    ui.npCutsceneDialogueActive,
    ui.creamReturnDialogueActive,
    ui.trioDialogueActive,
    ui.trioCanJump,
    ui.trioCanShield,
  ]);

  // Draw Girls Select Portraits, Boys Intro Portrait, Forest Boss Portrait, Solo Demo Portrait, HUD Life Icon, and Level Thumbnails
  useEffect(() => {
    if (ui.screen === 'INTRO_CUTSCENE') {
      drawPortrait(introPortraitRef.current, ui.introSpeaker, false);
    }
    if (ui.screen === 'AMY_SECRET_CUTSCENE') {
      if (ui.amySecretSpeaker === 'amy') {
        drawGirlPortrait(secretPortraitRef.current, 0, false);
      } else {
        drawSonicMiniPortrait(secretPortraitRef.current);
      }
    }
    if (
      ui.screen === 'AMY_SOLO_FOREST_INTRO' ||
      ui.screen === 'CREAM_SOLO_CHEESE_INTRO' ||
      ui.screen === 'CREAM_SOLO_VOID_INTRO' ||
      ui.screen === 'SALLY_SOLO_DUO_INTRO' ||
      ui.screen === 'SALLY_SOLO_EXE_INTRO' ||
      ui.screen === 'AC_DUO_CHEESE_INTRO' ||
      ui.screen === 'AC_DUO_SALLY_INTRO' ||
      ui.screen === 'CS_DUO_CHEESE_INTRO' ||
      ((ui.screen === 'AC_DUO_CREAM_VOID_ARRIVAL' || ui.screen === 'AC_DUO_SALLY_ARRIVAL') &&
        ui.acDuoDialogueActive) ||
      ((ui.screen === 'CS_DUO_SALLY_AMY_INTRO' ||
        ui.screen === 'CS_DUO_SALLY_EXE_INTRO' ||
        ui.screen === 'CS_DUO_VOID_REUNION') &&
        ui.csDuoDialogueActive) ||
      ((ui.screen === 'AS_DUO_KIND_AND_FAIR_INTRO' ||
        ui.screen === 'AS_DUO_SALLY_FOG_INTRO' ||
        ui.screen === 'AS_DUO_REUNION_CUTSCENE' ||
        ui.screen === 'AS_DUO_SALLY_AMBUSH_FAIL' ||
        ui.screen === 'AS_DUO_AMY_AMBUSH_FAIL') &&
        ui.asDuoDialogueActive) ||
      (ui.screen === 'NASTY_PARADISE_SALLY_CUTSCENE' && ui.npCutsceneDialogueActive) ||
      (ui.screen === 'CREAM_MEADOW_RETURN' && ui.creamReturnDialogueActive)
    ) {
      if (ui.forestSpeaker === 'amy') {
        drawGirlPortrait(forestPortraitRef.current, 0, false);
      } else if (ui.forestSpeaker === 'sally_exe') {
        drawSallyExeMiniPortrait(forestPortraitRef.current);
      } else if (ui.forestSpeaker === 'cream') {
        drawGirlPortrait(forestPortraitRef.current, 1, false);
      } else if (ui.forestSpeaker === 'cheese_exe') {
        drawCheeseExeMiniPortrait(forestPortraitRef.current);
      } else if (ui.forestSpeaker === 'sally') {
        drawGirlPortrait(forestPortraitRef.current, 2, false);
      } else if (ui.forestSpeaker === 'rainbow_sally') {
        drawRainbowSallyPortrait(forestPortraitRef.current);
      } else if (ui.forestSpeaker === 'amy_exe') {
        drawAmyExeMiniPortrait(forestPortraitRef.current);
      } else if (ui.forestSpeaker === 'cream_exe') {
        drawCreamExeMiniPortrait(forestPortraitRef.current);
      } else {
        drawGodPortrait(forestPortraitRef.current);
      }
    }
    if (ui.screen === 'SELECT') {
      [0, 1, 2].forEach((idx) => {
        drawGirlPortrait(portraitRefs.current[idx], idx, ui.deadVictims[idx]);
      });
    }
    if (ui.screen === 'PLAYING') {
      drawGirlPortrait(lifeIconRef.current, ui.currentVictim, false);
    }
    if (ui.screen === 'SOLO_DEMO') {
      drawGirlPortrait(soloPortraitRef.current, 2, false);
    }
    if (ui.screen === 'AC_DUO_ENDING') {
      drawGirlPortrait(duoAmyPortraitRef.current, 0, false);
      drawGirlPortrait(duoCreamPortraitRef.current, 1, false);
    }
    if (ui.screen === 'CS_DUO_ENDING') {
      drawGirlPortrait(duoSallyPortraitRef.current, 2, false);
      drawGirlPortrait(duoCreamPortraitRef.current, 1, false);
    }
    if (ui.screen === 'AS_DUO_ENDING') {
      drawGirlPortrait(duoAmyPortraitRef.current, 0, false);
      drawGirlPortrait(duoSallyPortraitRef.current, 2, false);
    }
    if (ui.screen === 'TRIO_ENDING') {
      drawGirlPortrait(duoAmyPortraitRef.current, 0, false);
      drawGirlPortrait(duoCreamPortraitRef.current, 1, false);
      drawGirlPortrait(duoSallyPortraitRef.current, 2, false);
      drawPortrait(trioTailsPortraitRef.current, 0, false);
      drawPortrait(trioKnuxPortraitRef.current, 1, false);
      drawPortrait(trioEggPortraitRef.current, 2, false);
    }
    if (ui.trioDialogueActive) {
      if (ui.trioDialogueSpeaker === 'amy') {
        drawGirlPortrait(trioDialoguePortraitRef.current, 0, false);
      } else if (ui.trioDialogueSpeaker === 'cream') {
        drawGirlPortrait(trioDialoguePortraitRef.current, 1, false);
      } else if (ui.trioDialogueSpeaker === 'sally') {
        drawGirlPortrait(trioDialoguePortraitRef.current, 2, false);
      } else if (ui.trioDialogueSpeaker === 'tails') {
        drawPortrait(trioDialoguePortraitRef.current, 0, false);
      } else if (ui.trioDialogueSpeaker === 'knuckles') {
        drawPortrait(trioDialoguePortraitRef.current, 1, false);
      } else if (ui.trioDialogueSpeaker === 'eggman') {
        drawPortrait(trioDialoguePortraitRef.current, 2, false);
      } else if (ui.trioDialogueSpeaker === 'sally_exe') {
        drawSallyExeMiniPortrait(trioDialoguePortraitRef.current);
      } else {
        drawGodPortrait(trioDialoguePortraitRef.current);
      }
    }
    if (ui.screen === 'SOLO_FAIL_CUTSCENE' && !ui.soloFailFinished) {
      if (ui.soloFailSpeaker === 'amy') {
        drawGirlPortrait(soloFailPortraitRef.current, 0, false);
      } else if (ui.soloFailSpeaker === 'cream') {
        drawGirlPortrait(soloFailPortraitRef.current, 1, false);
      } else if (ui.soloFailSpeaker === 'sally') {
        drawGirlPortrait(soloFailPortraitRef.current, 2, false);
      } else if (ui.soloFailSpeaker === 'tails') {
        drawPortrait(soloFailPortraitRef.current, 0, false);
      } else if (ui.soloFailSpeaker === 'knuckles') {
        drawPortrait(soloFailPortraitRef.current, 1, false);
      } else if (ui.soloFailSpeaker === 'eggman') {
        drawPortrait(soloFailPortraitRef.current, 2, false);
      } else if (ui.soloFailSpeaker === 'sally_exe') {
        drawSallyExeMiniPortrait(soloFailPortraitRef.current);
      } else if (ui.soloFailSpeaker === 'cheese_exe') {
        drawCheeseExeMiniPortrait(soloFailPortraitRef.current);
      } else if (ui.soloFailSpeaker === 'amy_exe') {
        drawAmyExeMiniPortrait(soloFailPortraitRef.current);
      } else if (ui.soloFailSpeaker === 'cream_exe') {
        drawCreamExeMiniPortrait(soloFailPortraitRef.current);
      } else {
        drawGodPortrait(soloFailPortraitRef.current);
      }
    }
    if (ui.screen === 'LEVEL_SELECT') {
      LEVELS.forEach((lvl, i) => {
        drawSallyLevelThumb(lsCanvasRefs.current[i] ?? null, lvl.id);
      });
    }
  }, [
    ui.screen,
    ui.deadVictims,
    ui.survivedVictims,
    ui.currentVictim,
    ui.introSpeaker,
    ui.introStep,
    ui.amySecretSpeaker,
    ui.amySecretStep,
    ui.forestSpeaker,
    ui.forestStep,
    ui.acDuoDialogueActive,
    ui.csDuoDialogueActive,
    ui.asDuoDialogueActive,
    ui.npCutsceneDialogueActive,
    ui.creamReturnDialogueActive,
    ui.trioDialogueActive,
    ui.trioDialogueSpeaker,
    ui.trioDialogueStep,
    ui.soloFailSpeaker,
    ui.soloFailStep,
    ui.soloFailFinished,
  ]);

  // Animated Crimson-Violet Smoke Canvas on Girls Character Select screen
  useEffect(() => {
    if (ui.screen !== 'SELECT') return;
    let raf = 0;
    const canvas = smokeCanvasRef.current;
    if (!canvas) return;
    canvas.width = Math.max(240, Math.floor(window.innerWidth / 4));
    canvas.height = Math.max(180, Math.floor(window.innerHeight / 4));
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = (t: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#0e0006';
      ctx.fillRect(0, 0, w, h);
      const tt = t * 0.0012;
      for (let i = 0; i < 14; i++) {
        const cx = w * 0.5 + Math.sin(tt * (0.65 + i * 0.07) + i) * (w * 0.42);
        const cy = h * 0.5 + Math.cos(tt * (0.48 + i * 0.05) + i * 1.7) * (h * 0.38);
        const r = Math.max(w, h) * (0.28 + 0.1 * Math.sin(tt + i));
        const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
        g.addColorStop(0, 'rgba(190, 24, 93, 0.24)');
        g.addColorStop(0.55, 'rgba(95, 0, 20, 0.12)');
        g.addColorStop(1, 'rgba(14, 0, 6, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [ui.screen]);

  // Static Noise Canvas updater
  useEffect(() => {
    const canvas = staticCanvasRef.current;
    if (!canvas || ui.staticIntensity <= 0.01) return;
    canvas.width = Math.max(160, Math.floor(window.innerWidth / 4));
    canvas.height = Math.max(120, Math.floor(window.innerHeight / 4));
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let timer = 0;
    const paint = () => {
      const w = canvas.width;
      const h = canvas.height;
      const img = ctx.createImageData(w, h);
      const buf = new Uint32Array(img.data.buffer);
      for (let i = 0; i < buf.length; i++) {
        const r = Math.random();
        if (r < 0.4) buf[i] = 0xff0000cc;
        else if (r < 0.75) buf[i] = 0xffffffff;
        else buf[i] = 0xff000000;
      }
      ctx.putImageData(img, 0, 0);
      timer = window.setTimeout(paint, 55);
    };
    paint();
    return () => clearTimeout(timer);
  }, [ui.staticIntensity]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    sound.setMuted(next);
  };

  const formattedTime = `${Math.floor(ui.hudSeconds / 60)}:${String(ui.hudSeconds % 60).padStart(2, '0')}`;
  const isBloodHud = ui.currentVictim > 0 || ui.currentAct === 2;
  const livesText =
    ui.currentVictim === 0 ? (ui.currentAct === 1 ? 'x 0' : 'x 1') : ui.currentVictim === 1 ? 'x 1' : 'x 0';
  const ringsText = ui.currentVictim === 2 ? '-2' : '0';

  return (
    <div className="relative h-dvh w-screen overflow-hidden bg-black text-white select-none touch-none">
      {/* Dedicated WebGL Mount */}
      <div ref={mountRef} className="absolute inset-0 h-full w-full" />

      {/* Atmospheric Vignette & Red Flash */}
      {ui.vignetteEye && (
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 30%, rgba(110, 0, 45, 0.35) 100%)',
          }}
        />
      )}

      <div
        className="pointer-events-none absolute inset-0 z-20 bg-red-800 transition-opacity duration-75"
        style={{ opacity: ui.flashOpacity }}
      />

      {/* Shared Blackout & White Flash Overlays (Warp Ring -> Special Stage, Amy Falling, Worst Ending) */}
      {ui.worstBlackOpacity > 0 && (
        <div
          className="pointer-events-none absolute inset-0 z-40 bg-black"
          style={{ opacity: ui.worstBlackOpacity }}
        />
      )}

      {ui.whiteFlashOpacity > 0 && (
        <div
          className="pointer-events-none absolute inset-0 z-45 bg-white"
          style={{ opacity: ui.whiteFlashOpacity }}
        />
      )}

      <canvas
        ref={staticCanvasRef}
        className="pointer-events-none absolute inset-0 z-20 h-full w-full mix-blend-screen"
        style={{ opacity: ui.staticIntensity }}
      />

      {/* CRT Scanline & Vignette */}
      <div className="crt-scanlines pointer-events-none absolute inset-0 z-25" />

      {/* Sound Toggle & Level Select Shortcut */}
      <div className="absolute top-3 right-3 z-55 flex items-center gap-2 sm:top-4 sm:right-4">
        {ui.screen !== 'LEVEL_SELECT' &&
          ui.screen !== 'WORST_ENDING' &&
          ui.screen !== 'AMY_FALLING' &&
          ui.screen !== 'AMY_SECRET_KICK' &&
          ui.screen !== 'AMY_SOLO_EXIT_CUTSCENE' &&
          ui.screen !== 'AMY_SOLO_PIT_CUTSCENE' &&
          ui.screen !== 'AMY_SOLO_ENDING' &&
          ui.screen !== 'AMY_SOLO_KO' &&
          ui.screen !== 'CREAM_SOLO_RUN_EXIT' &&
          ui.screen !== 'CREAM_SOLO_WARP_ENDING' &&
          ui.screen !== 'CREAM_SOLO_ENDING' &&
          ui.screen !== 'CREAM_SOLO_KO' &&
          ui.screen !== 'SALLY_SOLO_EXIT_CUTSCENE' &&
          ui.screen !== 'SALLY_SOLO_JOG_ENDING' &&
          ui.screen !== 'SALLY_SOLO_ENDING' &&
          ui.screen !== 'SALLY_SOLO_KO' &&
          ui.screen !== 'AC_DUO_CREAM_RUN_EXIT' &&
          ui.screen !== 'AC_DUO_PIT_CUTSCENE' &&
          ui.screen !== 'AC_DUO_AMY_WARP_CATCH' &&
          ui.screen !== 'AC_DUO_CREAM_VOID_ARRIVAL' &&
          ui.screen !== 'AC_DUO_SALLY_ARRIVAL' &&
          ui.screen !== 'AC_DUO_VICTORY_WALK' &&
          ui.screen !== 'AC_DUO_AMY_AMBUSH_FAIL' &&
          ui.screen !== 'AC_DUO_ENDING' &&
          ui.screen !== 'AC_DUO_KO' &&
          ui.screen !== 'CS_DUO_CREAM_RUN_EXIT' &&
          ui.screen !== 'CS_DUO_SALLY_EXIT_CUTSCENE' &&
          ui.screen !== 'CS_DUO_SALLY_EXE_VANISH' &&
          ui.screen !== 'CS_DUO_SALLY_FINISH_FAIL' &&
          ui.screen !== 'CS_DUO_CREAM_AMBUSH_FAIL' &&
          ui.screen !== 'CS_DUO_VOID_REUNION' &&
          ui.screen !== 'CS_DUO_WARP_ENDING' &&
          ui.screen !== 'CS_DUO_ENDING' &&
          ui.screen !== 'CS_DUO_KO' &&
          ui.screen !== 'AS_DUO_KIND_AND_FAIR_INTRO' &&
          ui.screen !== 'AS_DUO_KIND_AND_FAIR_RUN' &&
          ui.screen !== 'AS_DUO_SALLY_FOG_INTRO' &&
          ui.screen !== 'AS_DUO_REUNION_CUTSCENE' &&
          ui.screen !== 'AS_DUO_WARP_ENDING' &&
          ui.screen !== 'AS_DUO_SALLY_AMBUSH_FAIL' &&
          ui.screen !== 'AS_DUO_AMY_AMBUSH_FAIL' &&
          ui.screen !== 'AS_DUO_ENDING' &&
          ui.screen !== 'AS_DUO_KO' &&
          ui.screen !== 'NASTY_PARADISE_INTRO' &&
          ui.screen !== 'NASTY_PARADISE_SALLY_CUTSCENE' &&
          ui.screen !== 'CREAM_MEADOW_RETURN' &&
          ui.screen !== 'TRIO_SALLY_WARP_INTRO' &&
          ui.screen !== 'TRIO_VOID_REUNION' &&
          ui.screen !== 'TRIO_NGH_INTRO' &&
          ui.screen !== 'TRIO_BOYS_RESCUE' &&
          ui.screen !== 'TRIO_BEST_ENDING_WALK' &&
          ui.screen !== 'TRIO_BOSS2_FAIL_CUTSCENE' &&
          ui.screen !== 'TRIO_KO' &&
          ui.screen !== 'TRIO_ENDING' &&
          ui.screen !== 'SOLO_FAIL_CUTSCENE' && (
            <button
              type="button"
              onClick={() => engineRef.current?.openLevelSelect()}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-pink-800/80 bg-black/80 px-3 text-xs font-medium text-pink-100 transition-colors hover:border-amber-400 hover:text-amber-300"
              title="Level Select (or press Space 3x)"
            >
              <Grid className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Levels</span>
            </button>
          )}
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute audio' : 'Mute audio'}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-black/80 text-slate-200 transition-colors hover:border-slate-400 hover:text-white"
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </div>

      {/* TITLE SCREEN */}
      {ui.screen === 'TITLE' && (
        <div
          className="absolute inset-0 z-40 flex flex-col items-center justify-center gap-6 px-6 text-center"
          style={{
            background:
              'radial-gradient(circle at 50% 40%, #3b041c 0%, #0d0006 70%, #000000 100%)',
          }}
        >
          <div className="font-pixel text-xs tracking-[0.35em] text-pink-400 drop-shadow-[2px_2px_0_#000] sm:text-base">
            SEGA 1991 // SALLY.EXE
          </div>

          <div className="rounded-2xl border-4 border-pink-700 bg-gradient-to-b from-[#230110] to-[#4c041e] px-8 py-6 shadow-[0_0_50px_rgba(219,39,119,0.55)] sm:px-12 sm:py-8">
            <h1 className="font-pixel text-3xl tracking-wider text-amber-400 drop-shadow-[3px_3px_0_#000] sm:text-6xl">
              SALLY<span className="text-red-500">.EXE</span>
            </h1>
            <p className="font-pixel mt-4 text-[10px] tracking-[0.2em] text-pink-200 sm:text-sm">
              SOLOS + ALL 3 DUOS + GIRLS TRIO CANON BEST ENDING — 3D EDITION
            </p>
          </div>

          <button
            type="button"
            onClick={() => engineRef.current?.enterIntro()}
            className="font-pixel animate-retro-blink cursor-pointer rounded-xl border-2 border-amber-300/60 bg-pink-950/75 px-6 py-4 text-xs text-amber-300 shadow-lg transition-transform hover:scale-105 sm:text-base"
          >
            PRESS ENTER OR CLICK TO START
          </button>

          <p className="font-pixel max-w-lg text-[10px] leading-loose text-pink-200/75 sm:text-xs">
            CONTROLS: [◀ / ▶] MOVE · [Q / T / E] QTE · [X] STRIKE · [S / ▼] SHIELD · [Z] JUMP · [SPACE] TRIO SWITCH
            <br />
            WORST ENDING + SOLOS + 3 DUOS + GIRLS TRIO BEST ENDING
          </p>
        </div>
      )}

      {/* 3 BOYS INTRO CUTSCENE (CANON BEST ENDING AFTERMATH) */}
      {ui.screen === 'INTRO_CUTSCENE' && (
        <div className="absolute inset-0 z-35 flex flex-col justify-between">
          <div className="flex items-center justify-between bg-gradient-to-b from-black/80 via-black/45 to-transparent px-4 py-3 sm:px-6 sm:py-4">
            <span className="font-pixel text-[10px] tracking-wider text-emerald-300 drop-shadow-[2px_2px_0_#000] sm:text-xs">
              CANON: BEST ENDING AFTERMATH
            </span>
            <button
              type="button"
              onClick={() => engineRef.current?.skipIntroToSelect()}
              className="font-pixel mr-24 cursor-pointer rounded border border-white/30 bg-black/75 px-3 py-1.5 text-[9px] text-slate-200 transition-colors hover:border-amber-300 hover:text-amber-200 sm:mr-28"
            >
              SKIP
            </button>
          </div>

          <div className="pointer-events-auto flex w-full justify-center bg-gradient-to-t from-black via-black/85 to-transparent px-4 pt-6 pb-5 sm:px-8 sm:pb-8">
            <button
              type="button"
              onClick={() => engineRef.current?.advanceIntro()}
              className="flex w-full max-w-3xl cursor-pointer items-center gap-4 rounded-xl border-2 border-amber-300/85 bg-black/95 p-3 text-left shadow-[0_0_28px_rgba(251,191,36,0.28)] transition-colors sm:gap-5 sm:p-4"
            >
              <canvas
                ref={introPortraitRef}
                width={160}
                height={160}
                className="h-20 w-20 shrink-0 rounded-lg border-2 border-white/80 sm:h-24 sm:w-24"
              />
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-pixel text-xs text-amber-300 sm:text-sm">
                    {ui.introSpeakerName}
                  </span>
                  <span className="font-mono-num text-[11px] text-slate-400">
                    {ui.introStep} / {ui.introTotal}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-100 sm:text-base">
                  {ui.introLine}
                </p>
                <div className="font-pixel flex items-center justify-end gap-1 text-[9px] text-amber-300 sm:text-[10px]">
                  <span>
                    {ui.introStep >= ui.introTotal ? 'WALK AWAY' : 'TAP OR PRESS ENTER'}
                  </span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* 3 BOYS WALKING AWAY TRANSITION */}
      {ui.screen === 'INTRO_WALK' && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex flex-col justify-between">
          <div className="h-14 w-full bg-gradient-to-b from-black/75 to-transparent sm:h-20" />
        </div>
      )}

      {/* AMY ACT 1 LEFT-PATH SECRET CUTSCENE (SONIC ILLUSION) */}
      {ui.screen === 'AMY_SECRET_CUTSCENE' && (
        <div className="absolute inset-0 z-35 flex flex-col justify-end bg-gradient-to-t from-black/90 via-transparent to-black/60 px-4 pt-6 pb-5 sm:px-8 sm:pb-8">
          <div className="flex w-full justify-center">
            <button
              type="button"
              onClick={() => engineRef.current?.advanceAmySecret()}
              className="flex w-full max-w-3xl cursor-pointer items-center gap-4 rounded-xl border-2 border-pink-400/85 bg-black/95 p-3 text-left shadow-[0_0_28px_rgba(244,114,182,0.35)] transition-colors sm:gap-5 sm:p-4"
            >
              <canvas
                ref={secretPortraitRef}
                width={160}
                height={160}
                className="h-20 w-20 shrink-0 rounded-lg border-2 border-white/80 sm:h-24 sm:w-24"
              />
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-pixel text-xs sm:text-sm ${
                      ui.amySecretSpeaker === 'amy' ? 'text-pink-300' : 'text-sky-400'
                    }`}
                  >
                    {ui.amySecretSpeakerName}
                  </span>
                  <span className="font-mono-num text-[11px] text-slate-400">
                    {ui.amySecretStep} / {ui.amySecretTotal}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-100 sm:text-base">
                  {ui.amySecretLine}
                </p>
                <div className="font-pixel flex items-center justify-end gap-1 text-[9px] text-amber-300 sm:text-[10px]">
                  <span>TAP OR PRESS ENTER</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* GIRLS CHARACTER SELECT SCREEN */}
      {ui.screen === 'SELECT' && (
        <div className="relative z-35 flex h-full w-full flex-col items-center justify-between overflow-hidden bg-[#120006] px-4 py-6 sm:py-8">
          <canvas
            ref={smokeCanvasRef}
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
          />

          <div className="font-pixel relative z-10 flex flex-col items-center gap-2 text-center">
            <h2 className="text-lg text-white drop-shadow-[3px_3px_0_#831843] sm:text-3xl">
              CHOOSE YOUR VICTIM
            </h2>
            <p className="text-[10px] text-pink-300 sm:text-xs">
              WORST ENDING · SOLOS · ALL 3 DUOS · GIRLS TRIO (ALL 3 SURVIVE = BEST ENDING)
            </p>
          </div>

          <div className="relative z-10 flex w-full max-w-4xl flex-wrap items-center justify-center gap-4 sm:gap-8">
            {[0, 1, 2].map((i) => {
              const isSelected = ui.selectedVictim === i;
              const isDead = ui.deadVictims[i];
              const isSurvived = ui.survivedVictims[i];
              const isLocked = i > ui.unlockedIndex && !isDead && !isSurvived;

              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => engineRef.current?.selectVictimCard(i)}
                  className={`relative flex w-40 flex-col items-center gap-2.5 rounded-xl border-4 p-3 text-left transition-all duration-150 sm:w-60 sm:p-4 ${
                    isSelected
                      ? '-translate-y-1.5 scale-[1.03] border-white bg-[#1f0310] shadow-[0_0_26px_rgba(236,72,153,0.85)]'
                      : isSurvived
                        ? 'border-emerald-500 bg-[#021a12] shadow-[0_0_22px_rgba(16,185,129,0.35)]'
                        : isDead
                          ? 'border-red-900 bg-[#140203] opacity-90'
                          : isLocked
                            ? 'cursor-not-allowed border-slate-800 bg-black/80 grayscale brightness-50'
                            : 'border-pink-950 bg-[#14020a]'
                  }`}
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-lg border-2 border-pink-950 bg-black">
                    <canvas
                      ref={(el) => {
                        portraitRefs.current[i] = el;
                      }}
                      width={320}
                      height={320}
                      className="block h-full w-full"
                    />

                    {isLocked && (
                      <div className="font-pixel absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/75 text-[10px] text-pink-400">
                        <Lock className="h-7 w-7" />
                        <span>LOCKED</span>
                      </div>
                    )}

                    {isSurvived && (
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-emerald-950/35">
                        <span className="font-pixel rounded border-2 border-emerald-300 bg-emerald-900/90 px-3 py-1.5 text-[10px] text-emerald-200 shadow-lg sm:text-xs">
                          SURVIVED
                        </span>
                      </div>
                    )}

                    {isDead && (
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-red-950/45">
                        <svg className="h-4/5 w-4/5 stroke-red-500" viewBox="0 0 100 100">
                          <line x1="16" y1="16" x2="84" y2="84" strokeWidth="10" strokeLinecap="round" />
                          <line x1="84" y1="16" x2="16" y2="84" strokeWidth="10" strokeLinecap="round" />
                        </svg>
                      </div>
                    )}
                  </div>

                  <div className="font-pixel text-center text-[11px] text-amber-300 sm:text-sm">
                    {CARD_LABELS[i]}
                  </div>
                  <div className="font-pixel text-center text-[8px] text-pink-200/80 sm:text-[9px]">
                    {CARD_SUBS[i]}
                  </div>
                  <div
                    className={`font-pixel rounded px-2.5 py-1 text-[9px] sm:text-[10px] ${
                      isSurvived
                        ? 'bg-emerald-600 text-white'
                        : isSelected
                          ? 'bg-pink-600 text-white'
                          : isDead
                            ? 'bg-red-950 text-red-200'
                            : 'bg-pink-950 text-pink-200'
                    }`}
                  >
                    {isSurvived ? 'SURVIVED' : isDead ? 'DECEASED' : isLocked ? 'LOCKED' : 'READY'}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="font-pixel relative z-10 text-center text-[10px] leading-relaxed text-amber-300 sm:text-xs">
            USE [◀ / ▶] &amp; [ENTER] OR TAP VICTIM · PRESS SPACE 3X FOR LEVEL SELECT
          </div>
        </div>
      )}

      {/* GENESIS IN-GAME HUD */}
      {ui.screen === 'PLAYING' && (
        <div className="pointer-events-none absolute inset-0 z-15 p-4 sm:p-6">
          <div className="font-pixel flex flex-col gap-2.5 text-xs drop-shadow-[2px_2px_0_#000] sm:text-base">
            <div className="flex items-center gap-4">
              <span className="min-w-[100px] text-amber-300">SCORE</span>
              <span className="font-mono-num text-white">{ui.hudScore}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="min-w-[100px] text-amber-300">TIME</span>
              <span className="font-mono-num text-white">{formattedTime}</span>
            </div>
            <div className="flex items-center gap-4">
              <span
                className={`min-w-[100px] ${
                  isBloodHud ? 'text-red-500' : 'text-amber-300'
                }`}
              >
                RINGS
              </span>
              <span className="font-mono-num text-white">{ringsText}</span>
            </div>
            {ui.specialStageActive && (
              <div className="mt-1 inline-flex w-fit rounded border border-yellow-300/60 bg-indigo-950/85 px-2.5 py-1 text-[10px] text-yellow-300 sm:text-xs">
                1991 SPECIAL STAGE · [◀ / ▶] ROTATE MAZE
              </div>
            )}
          </div>

          {/* QTE PROMPT (SALLY ACT 2 SLOW-MO Q/T/E OR CREAM ACT 2 FAST [T]) */}
          {ui.qteActive && (
            <div
              className={`pointer-events-auto absolute top-1/4 left-1/2 flex w-[min(92vw,440px)] -translate-x-1/2 flex-col items-center gap-3 rounded-2xl border-2 bg-black/90 p-4 text-center ${
                ui.qteFastMode
                  ? 'border-red-500 shadow-[0_0_45px_rgba(239,68,68,0.75)]'
                  : 'border-amber-300 shadow-[0_0_40px_rgba(251,191,36,0.55)]'
              }`}
            >
              <div
                className={`font-pixel text-[10px] tracking-wider ${
                  ui.qteFastMode ? 'text-red-400' : 'text-sky-300'
                }`}
              >
                {ui.qteFastMode ? 'FAST REFLEX QTE!' : `SLOW MOTION · QTE ${ui.qteIndex} / 3`}
              </div>
              <div className="font-pixel text-xs text-red-400 sm:text-sm">
                {ui.qteLabel}
              </div>

              {/* Countdown Bar */}
              <div className="h-2.5 w-full overflow-hidden rounded-full border border-white/25 bg-slate-900">
                <div
                  className={`h-full ${
                    ui.qteFastMode
                      ? 'bg-gradient-to-r from-emerald-400 to-red-500'
                      : 'bg-gradient-to-r from-amber-400 to-red-500 transition-[width] duration-75'
                  }`}
                  style={{ width: `${Math.round(ui.qteRatio * 100)}%` }}
                />
              </div>

              {ui.qteFastMode ? (
                <div className="flex items-center justify-center pt-1">
                  <button
                    type="button"
                    onClick={() => engineRef.current?.triggerQteInput('T')}
                    className="font-pixel flex h-16 w-20 cursor-pointer items-center justify-center rounded-xl border-2 border-emerald-300 bg-emerald-500 text-2xl text-black shadow-[0_0_24px_rgba(16,185,129,0.95)] transition-transform active:scale-95"
                  >
                    T
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-3 pt-1">
                  {QTE_KEYS.map((k) => {
                    const isTarget = ui.qteTarget === k;
                    return (
                      <button
                        key={k}
                        type="button"
                        onClick={() => engineRef.current?.triggerQteInput(k)}
                        className={`font-pixel flex h-14 w-14 cursor-pointer items-center justify-center rounded-xl border-2 text-lg transition-transform active:scale-95 sm:h-16 sm:w-16 ${
                          isTarget
                            ? 'scale-105 border-amber-300 bg-amber-500 text-black shadow-[0_0_20px_rgba(251,191,36,0.9)]'
                            : 'border-slate-600 bg-slate-900 text-slate-300 hover:border-slate-400'
                        }`}
                      >
                        {k}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="font-pixel text-[9px] text-amber-200">
                {ui.qteFastMode
                  ? 'PRESS [T] FAST TO JUMP OVER HIM!'
                  : `PRESS [${ui.qteTarget}] KEY OR TAP BUTTON TO DODGE!`}
              </div>
            </div>
          )}

          {!ui.qteActive && ui.qteFeedback && (
            <div
              className={`font-pixel pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 rounded-xl border-2 px-5 py-2.5 text-sm shadow-xl sm:text-xl ${
                ui.qteFeedback === 'DODGED!' || ui.qteFeedback === 'JUMPED!'
                  ? 'border-emerald-300 bg-emerald-950/90 text-emerald-300'
                  : 'border-red-400 bg-red-950/90 text-red-400'
              }`}
            >
              {ui.qteFeedback}
            </div>
          )}

          {/* Bottom-Left Character Portrait + Lives */}
          <div className="absolute bottom-5 left-4 flex items-center gap-3 rounded-lg border border-white/20 bg-black/75 px-3 py-2 sm:bottom-6 sm:left-6">
            <canvas
              ref={lifeIconRef}
              width={96}
              height={96}
              className="h-11 w-11 rounded border-2 border-white"
            />
            <div className="font-pixel flex flex-col gap-1 text-[11px] sm:text-xs">
              <span className="text-pink-300">{VICTIM_NAMES[ui.currentVictim]}</span>
              <span className="text-white">{livesText}</span>
            </div>
          </div>

          {/* Stage Prompt Banner */}
          {ui.stagePrompt && (
            <div className="font-pixel pointer-events-none absolute bottom-24 left-1/2 max-w-[92vw] -translate-x-1/2 truncate rounded-lg border border-white/15 bg-black/75 px-4 py-2 text-center text-[10px] leading-relaxed whitespace-nowrap text-amber-200 sm:bottom-8 sm:text-xs">
              {ui.stagePrompt}
            </div>
          )}

          {/* Touch & Mouse Left/Right Pad */}
          <div className="pointer-events-auto absolute right-4 bottom-5 flex items-center gap-3 sm:right-6 sm:bottom-6">
            <button
              type="button"
              aria-label="Walk Left"
              onPointerDown={(e) => {
                e.preventDefault();
                e.currentTarget.setPointerCapture(e.pointerId);
                setLeftPressed(true);
                engineRef.current?.setKey('left', true);
              }}
              onPointerUp={() => {
                setLeftPressed(false);
                engineRef.current?.setKey('left', false);
              }}
              onPointerCancel={() => {
                setLeftPressed(false);
                engineRef.current?.setKey('left', false);
              }}
              className={`font-pixel flex h-16 w-16 items-center justify-center rounded-xl border-2 text-xl transition-transform ${
                leftPressed
                  ? 'scale-95 border-amber-300 bg-pink-700 text-amber-200'
                  : 'border-white/45 bg-black/75 text-white'
              }`}
            >
              ◀
            </button>
            <button
              type="button"
              aria-label="Walk Right"
              onPointerDown={(e) => {
                e.preventDefault();
                e.currentTarget.setPointerCapture(e.pointerId);
                setRightPressed(true);
                engineRef.current?.setKey('right', true);
              }}
              onPointerUp={() => {
                setRightPressed(false);
                engineRef.current?.setKey('right', false);
              }}
              onPointerCancel={() => {
                setRightPressed(false);
                engineRef.current?.setKey('right', false);
              }}
              className={`font-pixel flex h-16 w-16 items-center justify-center rounded-xl border-2 text-xl transition-transform ${
                rightPressed
                  ? 'scale-95 border-amber-300 bg-pink-700 text-amber-200'
                  : 'border-white/45 bg-black/75 text-white'
              }`}
            >
              ▶
            </button>
          </div>
        </div>
      )}

      {/* TITLE CARD TRANSITION */}
      {ui.screen === 'TITLE_CARD' && (
        <div className="font-pixel absolute inset-0 z-30 flex flex-col items-center justify-center gap-5 bg-black px-6 text-center">
          <div className="text-2xl tracking-wider text-white drop-shadow-[4px_4px_0_#831843] sm:text-4xl">
            {ui.titleZone}
          </div>
          <div className="text-base text-amber-300 drop-shadow-[3px_3px_0_#000] sm:text-2xl">
            {ui.titleAct}
          </div>
        </div>
      )}

      {/* SOLO DEMO SCREEN (SALLY SOLO / DUO NOTICE — LINKS TO PLAYABLE AMY SOLO DEMO) */}
      {ui.screen === 'SOLO_DEMO' && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-black px-6 text-center">
          <canvas
            ref={soloPortraitRef}
            width={160}
            height={160}
            className="h-24 w-24 rounded-xl border-2 border-sky-400 shadow-[0_0_25px_rgba(56,189,248,0.45)] sm:h-28 sm:w-28"
          />
          <h2 className="font-pixel text-2xl tracking-wider text-sky-400 sm:text-4xl">
            {ui.soloDemoTitle}
          </h2>
          <p className="font-pixel max-w-xl text-xs leading-loose text-amber-200 sm:text-sm">
            {ui.soloDemoSubtitle}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => engineRef.current?.startAmySoloRoute()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-pink-400 bg-pink-800 px-5 py-3 text-xs text-white transition-colors hover:bg-pink-700"
            >
              <Play className="h-4 w-4" />
              PLAY AMY SOLO
            </button>
            <button
              type="button"
              onClick={() => engineRef.current?.startCreamSoloRoute()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-amber-400 bg-amber-800 px-5 py-3 text-xs text-white transition-colors hover:bg-amber-700"
            >
              <Play className="h-4 w-4" />
              PLAY CREAM SOLO
            </button>
            <button
              type="button"
              onClick={() => engineRef.current?.startSallySoloRoute()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-sky-400 bg-sky-800 px-5 py-3 text-xs text-white transition-colors hover:bg-sky-700"
            >
              <Play className="h-4 w-4" />
              PLAY SALLY SOLO
            </button>
            <button
              type="button"
              onClick={() => engineRef.current?.startAmyCreamDuoRoute()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-fuchsia-400 bg-gradient-to-r from-pink-800 to-amber-700 px-5 py-3 text-xs text-white transition-transform hover:scale-105"
            >
              <Play className="h-4 w-4" />
              PLAY AMY &amp; CREAM DUO
            </button>
            <button
              type="button"
              onClick={() => engineRef.current?.startCreamSallyDuoRoute()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-cyan-300 bg-gradient-to-r from-amber-700 to-sky-700 px-5 py-3 text-xs text-white transition-transform hover:scale-105"
            >
              <Play className="h-4 w-4" />
              PLAY CREAM &amp; SALLY DUO
            </button>
            <button
              type="button"
              onClick={() => engineRef.current?.startAmySallyDuoRoute()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-rose-300 bg-gradient-to-r from-pink-700 to-sky-700 px-5 py-3 text-xs text-white transition-transform hover:scale-105"
            >
              <Play className="h-4 w-4" />
              PLAY AMY &amp; SALLY DUO
            </button>
            <button
              type="button"
              onClick={() => engineRef.current?.startTrioRoute()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-emerald-300 bg-gradient-to-r from-pink-700 via-amber-600 to-sky-700 px-5 py-3 text-xs text-white shadow-[0_0_24px_rgba(16,185,129,0.5)] transition-transform hover:scale-105"
            >
              <Play className="h-4 w-4" />
              PLAY GIRLS TRIO (BEST ENDING)
            </button>
            <button
              type="button"
              onClick={() => engineRef.current?.resetAll()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-white/70 bg-slate-900 px-5 py-3 text-xs text-white transition-colors hover:border-amber-300"
            >
              <RotateCcw className="h-4 w-4" />
              RESET
            </button>
            <button
              type="button"
              onClick={() => engineRef.current?.openLevelSelect()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-amber-300/80 bg-slate-900 px-5 py-3 text-xs text-amber-200 transition-colors hover:bg-slate-800"
            >
              <Grid className="h-4 w-4" />
              LEVEL SELECT
            </button>
          </div>
        </div>
      )}

      {/* AMY (1-2-3), CREAM (2-3-1) & SALLY (3-1-4-2) SOLO + DUO + TRIO ROUTE: PUZZLE CHAMBER */}
      {(ui.screen === 'AMY_SOLO_PUZZLE' ||
        ui.screen === 'CREAM_SOLO_PUZZLE' ||
        ui.screen === 'SALLY_SOLO_PUZZLE' ||
        ui.screen === 'AC_DUO_CREAM_PUZZLE' ||
        ui.screen === 'CS_DUO_CREAM_PUZZLE' ||
        ui.screen === 'CS_DUO_SALLY_PUZZLE' ||
        ui.screen === 'AS_DUO_SALLY_PUZZLE' ||
        ui.screen === 'AS_DUO_AMY_PUZZLE' ||
        ui.screen === 'TRIO_PUZZLE_AMY' ||
        ui.screen === 'TRIO_PUZZLE_CREAM' ||
        ui.screen === 'TRIO_PUZZLE_SALLY') && (
        <div className="pointer-events-none absolute inset-0 z-25 p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pr-24">
            <div className="font-pixel flex items-center gap-3 rounded-xl border border-pink-500/40 bg-black/80 px-3.5 py-2.5">
              <img
                src={
                  ui.screen === 'SALLY_SOLO_PUZZLE' ||
                  ui.screen === 'CS_DUO_SALLY_PUZZLE' ||
                  ui.screen === 'AS_DUO_SALLY_PUZZLE' ||
                  ui.screen === 'TRIO_PUZZLE_SALLY'
                    ? CUSTOM_ICON_PATHS.sally
                    : ui.screen === 'CREAM_SOLO_PUZZLE' ||
                        ui.screen === 'AC_DUO_CREAM_PUZZLE' ||
                        ui.screen === 'CS_DUO_CREAM_PUZZLE' ||
                        ui.screen === 'TRIO_PUZZLE_CREAM'
                      ? CUSTOM_ICON_PATHS.cream
                      : CUSTOM_ICON_PATHS.amy
                }
                alt="Hero Icon"
                className="h-9 w-9 shrink-0 rounded-lg border border-white/25 bg-black/60 object-contain p-0.5 sm:h-10 sm:w-10"
              />
              <div className="flex flex-col gap-2">
              <span
                className={`text-[10px] tracking-wider sm:text-xs ${
                  ui.screen === 'SALLY_SOLO_PUZZLE' ||
                  ui.screen === 'CS_DUO_SALLY_PUZZLE' ||
                  ui.screen === 'AS_DUO_SALLY_PUZZLE' ||
                  ui.screen === 'TRIO_PUZZLE_SALLY'
                    ? 'text-sky-300'
                    : ui.screen === 'CREAM_SOLO_PUZZLE' ||
                        ui.screen === 'AC_DUO_CREAM_PUZZLE' ||
                        ui.screen === 'CS_DUO_CREAM_PUZZLE' ||
                        ui.screen === 'TRIO_PUZZLE_CREAM'
                      ? 'text-amber-300'
                      : 'text-pink-300'
                }`}
              >
                {ui.screen === 'TRIO_PUZZLE_AMY'
                  ? 'GIRLS TRIO · AMY 1-2-3 PUZZLE CHAMBER'
                  : ui.screen === 'TRIO_PUZZLE_CREAM'
                    ? 'GIRLS TRIO · CREAM 2-3-1 PUZZLE CHAMBER'
                    : ui.screen === 'TRIO_PUZZLE_SALLY'
                      ? 'GIRLS TRIO · SALLY 3-1-4-2 PUZZLE CHAMBER'
                      : ui.screen === 'SALLY_SOLO_PUZZLE'
                        ? 'SALLY SOLO · 3-1-4-2 PUZZLE CHAMBER'
                        : ui.screen === 'AS_DUO_SALLY_PUZZLE'
                          ? 'AMY & SALLY DUO · 3-1-4-2 PUZZLE CHAMBER'
                          : ui.screen === 'AS_DUO_AMY_PUZZLE'
                            ? 'AMY & SALLY DUO · 1-2-3 PUZZLE CHAMBER'
                            : ui.screen === 'CS_DUO_SALLY_PUZZLE'
                              ? 'CREAM & SALLY DUO · 3-1-4-2 PUZZLE CHAMBER'
                              : ui.screen === 'CS_DUO_CREAM_PUZZLE'
                                ? 'CREAM & SALLY DUO · 2-3-1 PUZZLE CHAMBER'
                                : ui.screen === 'AC_DUO_CREAM_PUZZLE'
                                  ? 'AMY & CREAM DUO · 2-3-1 PUZZLE CHAMBER'
                                  : ui.screen === 'CREAM_SOLO_PUZZLE'
                                    ? 'CREAM SOLO · 2-3-1 PUZZLE CHAMBER'
                                    : 'AMY SOLO · 1-2-3 PUZZLE CHAMBER'}
              </span>
              <div className="flex items-center gap-2">
                {(ui.screen === 'SALLY_SOLO_PUZZLE' ||
                ui.screen === 'CS_DUO_SALLY_PUZZLE' ||
                ui.screen === 'AS_DUO_SALLY_PUZZLE' ||
                ui.screen === 'TRIO_PUZZLE_SALLY'
                  ? [3, 1, 4, 2]
                  : ui.screen === 'CREAM_SOLO_PUZZLE' ||
                      ui.screen === 'AC_DUO_CREAM_PUZZLE' ||
                      ui.screen === 'CS_DUO_CREAM_PUZZLE' ||
                      ui.screen === 'TRIO_PUZZLE_CREAM'
                    ? [2, 3, 1]
                    : [1, 2, 3]
                ).map((num, idx) => {
                  const done = ui.puzzleProgress > idx;
                  return (
                    <span
                      key={num}
                      className={`font-pixel flex h-7 w-7 items-center justify-center rounded border text-xs ${
                        done
                          ? 'border-emerald-300 bg-emerald-600 text-white'
                          : 'border-red-500/70 bg-red-950/80 text-red-200'
                      }`}
                    >
                      {num}
                    </span>
                  );
                })}
                <span className="ml-2 text-[10px] text-amber-200">
                  {ui.puzzleDoorOpen
                    ? 'EXIT OPEN!'
                    : ui.screen === 'SALLY_SOLO_PUZZLE' ||
                        ui.screen === 'CS_DUO_SALLY_PUZZLE' ||
                        ui.screen === 'AS_DUO_SALLY_PUZZLE' ||
                        ui.screen === 'TRIO_PUZZLE_SALLY'
                      ? 'ORDER: 3 -> 1 -> 4 -> 2'
                      : ui.screen === 'CREAM_SOLO_PUZZLE' ||
                          ui.screen === 'AC_DUO_CREAM_PUZZLE' ||
                          ui.screen === 'CS_DUO_CREAM_PUZZLE' ||
                          ui.screen === 'TRIO_PUZZLE_CREAM'
                        ? 'ORDER: 2 -> 3 -> 1'
                        : 'ORDER: 1 -> 2 -> 3'}
                </span>
              </div>
              </div>
            </div>
          </div>

          {ui.puzzleMessage && (
            <div className="font-pixel absolute bottom-28 left-1/2 max-w-[92vw] -translate-x-1/2 rounded-lg border border-amber-300/45 bg-black/85 px-4 py-2 text-center text-[10px] text-amber-200 sm:bottom-10 sm:text-xs">
              {ui.puzzleMessage}
            </div>
          )}

          {ui.puzzleNearNum !== null && (
            <button
              type="button"
              onClick={() => engineRef.current?.triggerHammerOrInteract()}
              className="font-pixel pointer-events-auto absolute top-1/4 left-1/2 -translate-x-1/2 cursor-pointer rounded-xl border-2 border-amber-300 bg-pink-700/95 px-5 py-3 text-xs text-white shadow-[0_0_25px_rgba(244,114,182,0.75)] transition-transform hover:scale-105 sm:text-sm"
            >
              [E / X] HIT ORB #{ui.puzzleNearNum}
            </button>
          )}

          {/* Touch Controls: Left, Right, Activate/Hammer (+ Jump [Z] in Trio) */}
          <div className="pointer-events-auto absolute bottom-5 left-4 flex items-center gap-3 sm:bottom-6 sm:left-6">
            <button
              type="button"
              aria-label="Walk Left"
              onPointerDown={(e) => {
                e.preventDefault();
                e.currentTarget.setPointerCapture(e.pointerId);
                setLeftPressed(true);
                engineRef.current?.setKey('left', true);
              }}
              onPointerUp={() => {
                setLeftPressed(false);
                engineRef.current?.setKey('left', false);
              }}
              onPointerCancel={() => {
                setLeftPressed(false);
                engineRef.current?.setKey('left', false);
              }}
              className={`font-pixel flex h-16 w-16 items-center justify-center rounded-xl border-2 text-xl ${
                leftPressed
                  ? 'scale-95 border-amber-300 bg-pink-700 text-amber-200'
                  : 'border-white/45 bg-black/75 text-white'
              }`}
            >
              ◀
            </button>
            <button
              type="button"
              aria-label="Walk Right"
              onPointerDown={(e) => {
                e.preventDefault();
                e.currentTarget.setPointerCapture(e.pointerId);
                setRightPressed(true);
                engineRef.current?.setKey('right', true);
              }}
              onPointerUp={() => {
                setRightPressed(false);
                engineRef.current?.setKey('right', false);
              }}
              onPointerCancel={() => {
                setRightPressed(false);
                engineRef.current?.setKey('right', false);
              }}
              className={`font-pixel flex h-16 w-16 items-center justify-center rounded-xl border-2 text-xl ${
                rightPressed
                  ? 'scale-95 border-amber-300 bg-pink-700 text-amber-200'
                  : 'border-white/45 bg-black/75 text-white'
              }`}
            >
              ▶
            </button>
          </div>

          <div className="pointer-events-auto absolute right-4 bottom-5 flex items-center gap-2.5 sm:right-6 sm:bottom-6">
            {ui.trioCanJump && (
              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  e.currentTarget.setPointerCapture(e.pointerId);
                  engineRef.current?.setKey('jump', true);
                }}
                onPointerUp={() => engineRef.current?.setKey('jump', false)}
                onPointerCancel={() => engineRef.current?.setKey('jump', false)}
                className="font-pixel flex h-16 cursor-pointer items-center justify-center rounded-xl border-2 border-emerald-300 bg-emerald-800/90 px-4 text-xs text-white shadow-lg active:scale-95"
              >
                JUMP [Z]
              </button>
            )}
            <button
              type="button"
              onClick={() => engineRef.current?.triggerHammerOrInteract()}
              className="font-pixel flex h-16 cursor-pointer items-center justify-center rounded-xl border-2 border-amber-300 bg-pink-800/90 px-4 text-xs text-white shadow-lg"
            >
              HIT [E / X]
            </button>
          </div>
        </div>
      )}

      {/* SOLO, DUO & TRIO ROUTE CUTSCENES (LETTERBOX) */}
      {(ui.screen === 'AMY_SOLO_EXIT_CUTSCENE' ||
        ui.screen === 'AMY_SOLO_PIT_CUTSCENE' ||
        ui.screen === 'CREAM_SOLO_RUN_EXIT' ||
        ui.screen === 'CREAM_SOLO_WARP_ENDING' ||
        ui.screen === 'SALLY_SOLO_EXIT_CUTSCENE' ||
        ui.screen === 'SALLY_SOLO_JOG_ENDING' ||
        ui.screen === 'AC_DUO_CREAM_RUN_EXIT' ||
        ui.screen === 'AC_DUO_PIT_CUTSCENE' ||
        ui.screen === 'AC_DUO_AMY_WARP_CATCH' ||
        ui.screen === 'AC_DUO_VICTORY_WALK' ||
        ui.screen === 'AC_DUO_AMY_AMBUSH_FAIL' ||
        ui.screen === 'CS_DUO_CREAM_RUN_EXIT' ||
        ui.screen === 'CS_DUO_SALLY_EXIT_CUTSCENE' ||
        ui.screen === 'CS_DUO_SALLY_EXE_VANISH' ||
        ui.screen === 'CS_DUO_SALLY_FINISH_FAIL' ||
        ui.screen === 'CS_DUO_CREAM_AMBUSH_FAIL' ||
        ui.screen === 'CS_DUO_WARP_ENDING' ||
        ui.screen === 'AS_DUO_WARP_ENDING' ||
        ((ui.screen === 'AC_DUO_CREAM_VOID_ARRIVAL' || ui.screen === 'AC_DUO_SALLY_ARRIVAL') &&
          !ui.acDuoDialogueActive) ||
        ((ui.screen === 'CS_DUO_SALLY_AMY_INTRO' ||
          ui.screen === 'CS_DUO_SALLY_EXE_INTRO' ||
          ui.screen === 'CS_DUO_VOID_REUNION') &&
          !ui.csDuoDialogueActive) ||
        ((ui.screen === 'AS_DUO_SALLY_FOG_INTRO' ||
          ui.screen === 'AS_DUO_REUNION_CUTSCENE' ||
          ui.screen === 'AS_DUO_SALLY_AMBUSH_FAIL' ||
          ui.screen === 'AS_DUO_AMY_AMBUSH_FAIL') &&
          !ui.asDuoDialogueActive) ||
        ui.screen === 'NASTY_PARADISE_INTRO' ||
        (ui.screen === 'NASTY_PARADISE_SALLY_CUTSCENE' && !ui.npCutsceneDialogueActive) ||
        (ui.screen === 'CREAM_MEADOW_RETURN' && !ui.creamReturnDialogueActive) ||
        ((ui.screen === 'TRIO_SALLY_WARP_INTRO' ||
          ui.screen === 'TRIO_VOID_REUNION' ||
          ui.screen === 'TRIO_NGH_INTRO' ||
          ui.screen === 'TRIO_BOYS_RESCUE' ||
          ui.screen === 'TRIO_BEST_ENDING_WALK' ||
          ui.screen === 'TRIO_BOSS2_FAIL_CUTSCENE') &&
          !ui.trioDialogueActive)) && (
        <div className="pointer-events-none absolute inset-0 z-30 flex flex-col justify-between">
          <div className="h-12 w-full bg-black/85 sm:h-16" />
          <div className="flex h-14 w-full items-center justify-center bg-black/85 px-4 sm:h-20">
            {ui.stagePrompt && (
              <span className="font-pixel text-center text-[10px] text-amber-200 sm:text-xs">
                {ui.stagePrompt}
              </span>
            )}
          </div>
        </div>
      )}

      {/* AMY & SALLY DUO: KIND AND FAIR RAINBOW RUN + FLOATING "JUMP" [Z] PROMPT (NO QTE MODAL!) */}
      {ui.screen === 'AS_DUO_KIND_AND_FAIR_RUN' && (
        <div className="pointer-events-none absolute inset-0 z-25 p-4 sm:p-6">
          <div className="font-pixel inline-flex items-center gap-2.5 rounded-xl border border-pink-400/55 bg-black/80 px-3.5 py-2 text-[10px] text-pink-200 sm:text-xs">
            <img
              src={CUSTOM_ICON_PATHS.amy}
              alt="Amy"
              className="h-7 w-7 shrink-0 object-contain"
            />
            <span>KIND AND FAIR · RAINBOW CARNIVAL</span>
          </div>

          {ui.kindAndFairJumpPrompt && (
            <div className="pointer-events-auto absolute top-14 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 sm:top-20">
              <div className="font-pixel animate-bounce text-3xl tracking-[0.22em] text-yellow-300 drop-shadow-[4px_4px_0_#000] sm:text-5xl">
                JUMP
              </div>
              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  engineRef.current?.triggerKindAndFairJump();
                }}
                className="font-pixel cursor-pointer rounded-xl border-2 border-yellow-300 bg-red-600/95 px-5 py-2.5 text-xs text-white shadow-[0_0_24px_rgba(250,204,21,0.75)] active:scale-95 sm:text-sm"
              >
                PRESS [Z]
              </button>
            </div>
          )}

          {ui.stagePrompt && !ui.kindAndFairJumpPrompt && (
            <div className="font-pixel pointer-events-none absolute bottom-24 left-1/2 max-w-[92vw] -translate-x-1/2 truncate rounded-lg border border-pink-400/40 bg-black/85 px-4 py-2 text-center text-[10px] whitespace-nowrap text-amber-200 sm:bottom-8 sm:text-xs">
              {ui.stagePrompt}
            </div>
          )}

          {!ui.kindAndFairRolling && (
            <div className="pointer-events-auto absolute right-4 bottom-5 flex items-center gap-3 sm:right-6 sm:bottom-6">
              <button
                type="button"
                aria-label="Walk Left"
                onPointerDown={(e) => {
                  e.preventDefault();
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setLeftPressed(true);
                  engineRef.current?.setKey('left', true);
                }}
                onPointerUp={() => {
                  setLeftPressed(false);
                  engineRef.current?.setKey('left', false);
                }}
                onPointerCancel={() => {
                  setLeftPressed(false);
                  engineRef.current?.setKey('left', false);
                }}
                className={`font-pixel flex h-16 w-16 items-center justify-center rounded-xl border-2 text-xl ${
                  leftPressed
                    ? 'scale-95 border-amber-300 bg-pink-700 text-amber-200'
                    : 'border-white/45 bg-black/75 text-white'
                }`}
              >
                ◀
              </button>
              <button
                type="button"
                aria-label="Walk Right"
                onPointerDown={(e) => {
                  e.preventDefault();
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setRightPressed(true);
                  engineRef.current?.setKey('right', true);
                }}
                onPointerUp={() => {
                  setRightPressed(false);
                  engineRef.current?.setKey('right', false);
                }}
                onPointerCancel={() => {
                  setRightPressed(false);
                  engineRef.current?.setKey('right', false);
                }}
                className={`font-pixel flex h-16 w-16 items-center justify-center rounded-xl border-2 text-xl ${
                  rightPressed
                    ? 'scale-95 border-amber-300 bg-pink-700 text-amber-200'
                    : 'border-white/45 bg-black/75 text-white'
                }`}
              >
                ▶
              </button>
            </div>
          )}
        </div>
      )}

      {/* CREAM ACT 1 EASTER EGG: NASTY PARADISE (MOVABLE DIALOGUE + [Z] JUMP + 3-HIT SNOWBALL) */}
      {ui.screen === 'NASTY_PARADISE_PLAY' && (
        <div className="pointer-events-none absolute inset-0 z-25 p-4 sm:p-6">
          <div className="flex flex-wrap items-center gap-3 pr-24">
            <div className="font-pixel inline-flex items-center gap-2.5 rounded-xl border border-sky-400/60 bg-slate-950/85 px-3.5 py-2 text-[10px] text-sky-200 sm:text-xs">
              <img
                src={CUSTOM_ICON_PATHS.cream}
                alt="Cream"
                className="h-7 w-7 shrink-0 object-contain"
              />
              <span>NASTY PARADISE · SNOWY MOUNTAINS</span>
            </div>
            <div className="font-pixel inline-flex rounded-xl border border-cyan-300/60 bg-sky-950/85 px-3.5 py-2 text-[10px] text-cyan-200 sm:text-xs">
              SNOWBALL HITS: {Math.min(3, ui.npSnowballHits)} / 3
            </div>
          </div>

          {ui.npDialogueActive && (
            <div className="pointer-events-auto absolute top-20 left-1/2 w-[min(92vw,680px)] -translate-x-1/2 sm:top-20">
              <button
                type="button"
                onClick={() => engineRef.current?.advanceNastyParadiseDialogue()}
                className="flex w-full cursor-pointer flex-col gap-2 rounded-xl border-2 border-amber-300/90 bg-slate-950/90 px-4 py-3 text-left shadow-[0_0_24px_rgba(56,189,248,0.45)] transition-colors hover:border-sky-300"
              >
                <div className="font-pixel flex items-center justify-between text-[10px] sm:text-xs">
                  <span className="text-amber-300">CREAM (MOVABLE — WALK &amp; JUMP FREELY!)</span>
                  <span className="text-slate-400">
                    {ui.npDialogueStep} / {ui.npDialogueTotal}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-100 sm:text-base">
                  {ui.npDialogueLine}
                </p>
                <span className="font-pixel text-right text-[9px] text-sky-300">
                  {ui.npDialogueStep >= ui.npDialogueTotal ? 'PRESS [ENTER] OR TAP TO CLOSE' : 'PRESS [ENTER] OR TAP NEXT'}
                </span>
              </button>
            </div>
          )}

          {ui.stagePrompt && (
            <div className="font-pixel pointer-events-none absolute bottom-24 left-1/2 max-w-[92vw] -translate-x-1/2 truncate rounded-lg border border-sky-400/45 bg-slate-950/85 px-4 py-2 text-center text-[10px] whitespace-nowrap text-amber-200 sm:bottom-8 sm:text-xs">
              {ui.stagePrompt}
            </div>
          )}

          {/* Left / Right Pad */}
          <div className="pointer-events-auto absolute bottom-5 left-4 flex items-center gap-3 sm:bottom-6 sm:left-6">
            <button
              type="button"
              aria-label="Walk Left"
              onPointerDown={(e) => {
                e.preventDefault();
                e.currentTarget.setPointerCapture(e.pointerId);
                setLeftPressed(true);
                engineRef.current?.setKey('left', true);
              }}
              onPointerUp={() => {
                setLeftPressed(false);
                engineRef.current?.setKey('left', false);
              }}
              onPointerCancel={() => {
                setLeftPressed(false);
                engineRef.current?.setKey('left', false);
              }}
              className={`font-pixel flex h-16 w-16 items-center justify-center rounded-xl border-2 text-xl ${
                leftPressed
                  ? 'scale-95 border-amber-300 bg-sky-700 text-amber-200'
                  : 'border-white/45 bg-black/75 text-white'
              }`}
            >
              ◀
            </button>
            <button
              type="button"
              aria-label="Walk Right"
              onPointerDown={(e) => {
                e.preventDefault();
                e.currentTarget.setPointerCapture(e.pointerId);
                setRightPressed(true);
                engineRef.current?.setKey('right', true);
              }}
              onPointerUp={() => {
                setRightPressed(false);
                engineRef.current?.setKey('right', false);
              }}
              onPointerCancel={() => {
                setRightPressed(false);
                engineRef.current?.setKey('right', false);
              }}
              className={`font-pixel flex h-16 w-16 items-center justify-center rounded-xl border-2 text-xl ${
                rightPressed
                  ? 'scale-95 border-amber-300 bg-sky-700 text-amber-200'
                  : 'border-white/45 bg-black/75 text-white'
              }`}
            >
              ▶
            </button>
          </div>

          {/* [Z] Jump Button */}
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              engineRef.current?.triggerNastyParadiseJump();
            }}
            className="font-pixel pointer-events-auto absolute right-4 bottom-5 flex h-16 cursor-pointer items-center justify-center rounded-xl border-2 border-amber-300 bg-sky-700/95 px-5 text-xs text-white shadow-lg active:scale-95 sm:right-6 sm:bottom-6"
          >
            JUMP [Z]
          </button>
        </div>
      )}

      {/* SALLY SOLO & DUO ROUTE: FOGGY FOREST WALK (RIGHT-ONLY CONTROL — CANNOT GO LEFT!) */}
      {(ui.screen === 'SALLY_SOLO_FOG_WALK' || ui.screen === 'CS_DUO_SALLY_FOG_WALK') && (
        <div className="pointer-events-none absolute inset-0 z-25 p-4 sm:p-6">
          <div className="font-pixel inline-flex items-center gap-2.5 rounded-xl border border-slate-500/50 bg-black/80 px-3.5 py-2 text-[10px] text-slate-200 sm:text-xs">
            <img
              src={CUSTOM_ICON_PATHS.sally}
              alt="Sally"
              className="h-7 w-7 shrink-0 object-contain"
            />
            <span>
              {ui.screen === 'CS_DUO_SALLY_FOG_WALK'
                ? 'CREAM & SALLY DUO · PITCH-BLACK FOGGY FOREST'
                : 'SALLY SOLO · PITCH-BLACK FOGGY FOREST'}
            </span>
          </div>

          {ui.stagePrompt && (
            <div className="font-pixel pointer-events-none absolute bottom-24 left-1/2 max-w-[92vw] -translate-x-1/2 truncate rounded-lg border border-slate-500/40 bg-black/85 px-4 py-2 text-center text-[10px] whitespace-nowrap text-amber-200 sm:bottom-8 sm:text-xs">
              {ui.stagePrompt}
            </div>
          )}

          {/* Right-Only Movement Button */}
          <div className="pointer-events-auto absolute right-4 bottom-5 sm:right-6 sm:bottom-6">
            <button
              type="button"
              aria-label="Walk Right"
              onPointerDown={(e) => {
                e.preventDefault();
                e.currentTarget.setPointerCapture(e.pointerId);
                setRightPressed(true);
                engineRef.current?.setKey('right', true);
              }}
              onPointerUp={() => {
                setRightPressed(false);
                engineRef.current?.setKey('right', false);
              }}
              onPointerCancel={() => {
                setRightPressed(false);
                engineRef.current?.setKey('right', false);
              }}
              className={`font-pixel flex h-16 w-20 items-center justify-center rounded-xl border-2 text-xl ${
                rightPressed
                  ? 'scale-95 border-amber-300 bg-sky-700 text-amber-200'
                  : 'border-white/50 bg-black/80 text-white'
              }`}
            >
              ▶
            </button>
          </div>
        </div>
      )}

      {/* SOLO & DUO BOSS INTRO DIALOGUE CUTSCENES */}
      {(ui.screen === 'AMY_SOLO_FOREST_INTRO' ||
        ui.screen === 'CREAM_SOLO_CHEESE_INTRO' ||
        ui.screen === 'CREAM_SOLO_VOID_INTRO' ||
        ui.screen === 'SALLY_SOLO_DUO_INTRO' ||
        ui.screen === 'SALLY_SOLO_EXE_INTRO' ||
        ui.screen === 'AC_DUO_CHEESE_INTRO' ||
        ui.screen === 'AC_DUO_SALLY_INTRO' ||
        ui.screen === 'CS_DUO_CHEESE_INTRO' ||
        ((ui.screen === 'AC_DUO_CREAM_VOID_ARRIVAL' || ui.screen === 'AC_DUO_SALLY_ARRIVAL') &&
          ui.acDuoDialogueActive) ||
        ((ui.screen === 'CS_DUO_SALLY_AMY_INTRO' ||
          ui.screen === 'CS_DUO_SALLY_EXE_INTRO' ||
          ui.screen === 'CS_DUO_VOID_REUNION') &&
          ui.csDuoDialogueActive) ||
        ((ui.screen === 'AS_DUO_KIND_AND_FAIR_INTRO' ||
          ui.screen === 'AS_DUO_SALLY_FOG_INTRO' ||
          ui.screen === 'AS_DUO_REUNION_CUTSCENE' ||
          ui.screen === 'AS_DUO_SALLY_AMBUSH_FAIL' ||
          ui.screen === 'AS_DUO_AMY_AMBUSH_FAIL') &&
          ui.asDuoDialogueActive) ||
        (ui.screen === 'NASTY_PARADISE_SALLY_CUTSCENE' && ui.npCutsceneDialogueActive) ||
        (ui.screen === 'CREAM_MEADOW_RETURN' && ui.creamReturnDialogueActive)) && (
        <div className="absolute inset-0 z-35 flex flex-col justify-end bg-gradient-to-t from-black/90 via-transparent to-black/60 px-4 pt-6 pb-5 sm:px-8 sm:pb-8">
          <div className="flex w-full justify-center">
            <button
              type="button"
              onClick={() => engineRef.current?.advanceForestIntro()}
              className="flex w-full max-w-3xl cursor-pointer items-center gap-4 rounded-xl border-2 border-red-500/80 bg-black/95 p-3 text-left shadow-[0_0_28px_rgba(220,38,38,0.35)] transition-colors sm:gap-5 sm:p-4"
            >
              <canvas
                ref={forestPortraitRef}
                width={160}
                height={160}
                className="h-20 w-20 shrink-0 rounded-lg border-2 border-white/80 sm:h-24 sm:w-24"
              />
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-pixel text-xs sm:text-sm ${
                      ui.forestSpeaker === 'amy'
                        ? 'text-pink-300'
                        : ui.forestSpeaker === 'cream'
                          ? 'text-amber-300'
                          : ui.forestSpeaker === 'sally'
                            ? 'text-sky-300'
                            : ui.forestSpeaker === 'rainbow_sally'
                              ? 'text-cyan-300'
                              : 'text-red-500'
                    }`}
                  >
                    {ui.forestSpeakerName}
                  </span>
                  <span className="font-mono-num text-[11px] text-slate-400">
                    {ui.forestStep} / {ui.forestTotal}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-100 sm:text-base">
                  {ui.forestLine}
                </p>
                <div className="font-pixel flex items-center justify-end gap-1 text-[9px] text-amber-300 sm:text-[10px]">
                  <span>
                    {ui.forestStep >= ui.forestTotal
                      ? ui.screen === 'AS_DUO_KIND_AND_FAIR_INTRO'
                        ? 'RUN!'
                        : ui.screen === 'CREAM_MEADOW_RETURN'
                          ? 'CONTINUE!'
                          : ui.screen === 'NASTY_PARADISE_SALLY_CUTSCENE' ||
                              (ui.screen === 'AC_DUO_CREAM_VOID_ARRIVAL' &&
                                (ui.forestTotal === 2 || ui.acDuoFallenEarly === 'amy')) ||
                              (ui.screen === 'CS_DUO_VOID_REUNION' && ui.forestTotal === 3) ||
                              (ui.screen === 'AS_DUO_REUNION_CUTSCENE' &&
                                (ui.forestTotal === 3 ||
                                  (ui.forestTotal === 2 && ui.forestSpeaker === 'sally'))) ||
                              ui.screen === 'AS_DUO_SALLY_AMBUSH_FAIL' ||
                              ui.screen === 'AS_DUO_AMY_AMBUSH_FAIL'
                            ? 'WATCH!'
                            : 'FIGHT!'
                      : 'TAP OR PRESS ENTER'}
                  </span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* SOLO & DUO BOSS HUD (NO JUMPING — GROUND DODGE/SHIELD + [X] STRIKE ONLY!) */}
      {(ui.screen === 'AMY_SOLO_BOSS_1' ||
        ui.screen === 'AMY_SOLO_BOSS_2' ||
        ui.screen === 'CREAM_SOLO_BOSS_1' ||
        ui.screen === 'CREAM_SOLO_BOSS_2' ||
        ui.screen === 'SALLY_SOLO_BOSS_1' ||
        ui.screen === 'SALLY_SOLO_BOSS_2' ||
        ui.screen === 'AC_DUO_CREAM_BOSS_1' ||
        ui.screen === 'AC_DUO_AMY_BOSS_1' ||
        ui.screen === 'AC_DUO_AMY_BOSS_2' ||
        ui.screen === 'AC_DUO_TEAM_BOSS_EXE' ||
        ui.screen === 'AC_DUO_TEAM_BOSS_SALLY' ||
        ui.screen === 'CS_DUO_CREAM_BOSS_1' ||
        ui.screen === 'CS_DUO_SALLY_BOSS_1' ||
        ui.screen === 'CS_DUO_SALLY_BOSS_2' ||
        ui.screen === 'CS_DUO_TEAM_BOSS_EXE' ||
        ui.screen === 'AS_DUO_SALLY_BOSS_EXE' ||
        ui.screen === 'AS_DUO_TEAM_BOSS_CREAM') && (
        <div className="pointer-events-none absolute inset-0 z-25 p-4 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3 pr-28 sm:pr-36">
            {/* Heroine Hearts */}
            <div
              className={`flex items-center gap-2.5 rounded-xl border bg-black/80 px-3.5 py-2.5 ${
                ui.screen.startsWith('SALLY') ||
                ui.screen.startsWith('CS_DUO_SALLY') ||
                ui.screen === 'AS_DUO_SALLY_BOSS_EXE'
                  ? 'border-sky-400/50'
                  : ui.screen.startsWith('CREAM') ||
                      ui.screen === 'AC_DUO_CREAM_BOSS_1' ||
                      ui.screen === 'CS_DUO_CREAM_BOSS_1'
                    ? 'border-amber-400/45'
                    : ui.screen === 'CS_DUO_TEAM_BOSS_EXE' ||
                        ui.screen === 'AS_DUO_TEAM_BOSS_CREAM'
                      ? 'border-rose-400/55'
                      : ui.screen.startsWith('AC_DUO_TEAM')
                        ? 'border-fuchsia-400/55'
                        : 'border-pink-400/40'
              }`}
            >
              <div className="flex items-center -space-x-1.5">
                {(ui.screen.startsWith('AC_DUO_TEAM') || ui.screen === 'AS_DUO_TEAM_BOSS_CREAM') && (
                  <img
                    src={CUSTOM_ICON_PATHS.amy}
                    alt="Amy"
                    className="h-8 w-8 rounded-lg border border-pink-400/50 bg-black/70 object-contain p-0.5 sm:h-9 sm:w-9"
                  />
                )}
                {(ui.screen.startsWith('CREAM') ||
                  ui.screen === 'AC_DUO_CREAM_BOSS_1' ||
                  ui.screen === 'CS_DUO_CREAM_BOSS_1' ||
                  ui.screen.startsWith('AC_DUO_TEAM') ||
                  ui.screen === 'CS_DUO_TEAM_BOSS_EXE') && (
                  <img
                    src={CUSTOM_ICON_PATHS.cream}
                    alt="Cream"
                    className="h-8 w-8 rounded-lg border border-amber-400/50 bg-black/70 object-contain p-0.5 sm:h-9 sm:w-9"
                  />
                )}
                {(ui.screen.startsWith('SALLY') ||
                  ui.screen.startsWith('CS_DUO_SALLY') ||
                  ui.screen === 'CS_DUO_TEAM_BOSS_EXE' ||
                  ui.screen === 'AS_DUO_SALLY_BOSS_EXE' ||
                  ui.screen === 'AS_DUO_TEAM_BOSS_CREAM') && (
                  <img
                    src={CUSTOM_ICON_PATHS.sally}
                    alt="Sally"
                    className="h-8 w-8 rounded-lg border border-sky-400/50 bg-black/70 object-contain p-0.5 sm:h-9 sm:w-9"
                  />
                )}
                {!(
                  ui.screen.startsWith('SALLY') ||
                  ui.screen.startsWith('CS_DUO_SALLY') ||
                  ui.screen === 'CS_DUO_TEAM_BOSS_EXE' ||
                  ui.screen === 'AS_DUO_SALLY_BOSS_EXE' ||
                  ui.screen === 'AS_DUO_TEAM_BOSS_CREAM' ||
                  ui.screen.startsWith('CREAM') ||
                  ui.screen === 'AC_DUO_CREAM_BOSS_1' ||
                  ui.screen === 'CS_DUO_CREAM_BOSS_1' ||
                  ui.screen.startsWith('AC_DUO_TEAM')
                ) && (
                  <img
                    src={CUSTOM_ICON_PATHS.amy}
                    alt="Amy"
                    className="h-8 w-8 rounded-lg border border-pink-400/50 bg-black/70 object-contain p-0.5 sm:h-9 sm:w-9"
                  />
                )}
              </div>
              <div className="flex flex-col gap-1.5">
              <span
                className={`font-pixel text-[10px] sm:text-xs ${
                  ui.screen.startsWith('SALLY') ||
                  ui.screen.startsWith('CS_DUO_SALLY') ||
                  ui.screen === 'AS_DUO_SALLY_BOSS_EXE'
                    ? 'text-sky-300'
                    : ui.screen.startsWith('CREAM') ||
                        ui.screen === 'AC_DUO_CREAM_BOSS_1' ||
                        ui.screen === 'CS_DUO_CREAM_BOSS_1'
                      ? 'text-amber-300'
                      : ui.screen === 'CS_DUO_TEAM_BOSS_EXE'
                        ? 'text-cyan-300'
                        : ui.screen === 'AS_DUO_TEAM_BOSS_CREAM'
                          ? 'text-rose-300'
                          : ui.screen.startsWith('AC_DUO_TEAM')
                            ? 'text-fuchsia-300'
                            : 'text-pink-300'
                }`}
              >
                {ui.screen.startsWith('SALLY') ||
                ui.screen.startsWith('CS_DUO_SALLY') ||
                ui.screen === 'AS_DUO_SALLY_BOSS_EXE'
                  ? 'PRINCESS SALLY'
                  : ui.screen.startsWith('CREAM') ||
                      ui.screen === 'AC_DUO_CREAM_BOSS_1' ||
                      ui.screen === 'CS_DUO_CREAM_BOSS_1'
                    ? 'CREAM'
                    : ui.screen === 'CS_DUO_TEAM_BOSS_EXE'
                      ? 'SALLY & CREAM'
                      : ui.screen === 'AS_DUO_TEAM_BOSS_CREAM'
                        ? 'AMY & SALLY'
                        : ui.screen.startsWith('AC_DUO_TEAM')
                          ? 'AMY & CREAM'
                          : 'AMY ROSE'}
              </span>
              <div className="flex items-center gap-1.5">
                {Array.from({ length: ui.amyMaxHp }).map((_, idx) => (
                  <Heart
                    key={idx}
                    className={`h-5 w-5 ${
                      idx < ui.amyHp
                        ? ui.screen.startsWith('SALLY') ||
                          ui.screen.startsWith('CS_DUO_SALLY') ||
                          ui.screen === 'CS_DUO_TEAM_BOSS_EXE' ||
                          ui.screen === 'AS_DUO_SALLY_BOSS_EXE'
                          ? 'fill-sky-400 text-sky-200'
                          : ui.screen.startsWith('CREAM') ||
                              ui.screen === 'AC_DUO_CREAM_BOSS_1' ||
                              ui.screen === 'CS_DUO_CREAM_BOSS_1'
                            ? 'fill-amber-400 text-amber-200'
                            : ui.screen === 'AS_DUO_TEAM_BOSS_CREAM'
                              ? 'fill-rose-400 text-pink-200'
                              : 'fill-pink-500 text-pink-300'
                        : 'text-slate-700'
                    }`}
                  />
                ))}
              </div>
              </div>
            </div>

            {/* Boss HP & Phase */}
            <div className="flex min-w-[190px] items-center gap-2.5 rounded-xl border border-red-500/50 bg-black/80 px-3.5 py-2.5 sm:min-w-[260px]">
              {ui.bossName === 'SONIC.EXE' && (
                <img
                  src={CUSTOM_ICON_PATHS.exe}
                  alt="Sonic.EXE"
                  className="h-9 w-9 shrink-0 rounded-lg border border-red-500/60 bg-red-950/40 object-contain p-0.5 sm:h-10 sm:w-10"
                />
              )}
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <div className="font-pixel flex items-center justify-between gap-2 text-[10px] sm:text-xs">
                <span className="text-red-400">{ui.bossName}</span>
                <span className="text-amber-300">
                  {ui.screen === 'AMY_SOLO_BOSS_2' || ui.screen === 'AC_DUO_AMY_BOSS_2'
                    ? `DROP ${ui.bossRound} / 5`
                    : ui.screen === 'CREAM_SOLO_BOSS_1' ||
                        ui.screen === 'AC_DUO_CREAM_BOSS_1' ||
                        ui.screen === 'CS_DUO_CREAM_BOSS_1'
                      ? 'BOUNCING · 3 HP'
                      : ui.screen === 'CREAM_SOLO_BOSS_2'
                        ? 'RED VOID'
                        : ui.screen === 'AC_DUO_TEAM_BOSS_EXE' ||
                            ui.screen === 'CS_DUO_TEAM_BOSS_EXE'
                          ? 'DUO · RED VOID'
                          : ui.screen === 'AS_DUO_TEAM_BOSS_CREAM'
                            ? 'DUO · FOGGY FOREST'
                            : ui.screen === 'AC_DUO_TEAM_BOSS_SALLY'
                              ? 'DUO FINAL DUEL'
                              : ui.screen === 'SALLY_SOLO_BOSS_2' ||
                                  ui.screen === 'CS_DUO_SALLY_BOSS_2' ||
                                  ui.screen === 'AS_DUO_SALLY_BOSS_EXE'
                                ? 'FINAL DUEL'
                                : 'SWORD & SHIELD'}
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full border border-white/25 bg-slate-900">
                <div
                  className="h-full bg-gradient-to-r from-red-600 to-amber-500 transition-[width] duration-150"
                  style={{
                    width: `${Math.max(0, Math.round((ui.bossHp / Math.max(1, ui.bossMaxHp)) * 100))}%`,
                  }}
                />
              </div>
              </div>
            </div>
          </div>

          {ui.bossStatusText && (
            <div
              className={`font-pixel mt-3 w-fit rounded-lg border px-3.5 py-2 text-[10px] shadow-lg sm:text-xs ${
                ui.bossVulnerable
                  ? 'border-emerald-300 bg-emerald-950/90 text-emerald-200'
                  : 'border-red-500/40 bg-black/80 text-amber-200'
              }`}
            >
              {ui.bossStatusText}
            </div>
          )}

          {/* Left / Right Movement Pad */}
          <div className="pointer-events-auto absolute bottom-5 left-4 flex items-center gap-3 sm:bottom-6 sm:left-6">
            <button
              type="button"
              aria-label="Move Left"
              onPointerDown={(e) => {
                e.preventDefault();
                e.currentTarget.setPointerCapture(e.pointerId);
                setLeftPressed(true);
                engineRef.current?.setKey('left', true);
              }}
              onPointerUp={() => {
                setLeftPressed(false);
                engineRef.current?.setKey('left', false);
              }}
              onPointerCancel={() => {
                setLeftPressed(false);
                engineRef.current?.setKey('left', false);
              }}
              className={`font-pixel flex h-16 w-16 items-center justify-center rounded-xl border-2 text-xl ${
                leftPressed
                  ? 'scale-95 border-amber-300 bg-pink-700 text-amber-200'
                  : 'border-white/45 bg-black/75 text-white'
              }`}
            >
              ◀
            </button>
            <button
              type="button"
              aria-label="Move Right"
              onPointerDown={(e) => {
                e.preventDefault();
                e.currentTarget.setPointerCapture(e.pointerId);
                setRightPressed(true);
                engineRef.current?.setKey('right', true);
              }}
              onPointerUp={() => {
                setRightPressed(false);
                engineRef.current?.setKey('right', false);
              }}
              onPointerCancel={() => {
                setRightPressed(false);
                engineRef.current?.setKey('right', false);
              }}
              className={`font-pixel flex h-16 w-16 items-center justify-center rounded-xl border-2 text-xl ${
                rightPressed
                  ? 'scale-95 border-amber-300 bg-pink-700 text-amber-200'
                  : 'border-white/45 bg-black/75 text-white'
              }`}
            >
              ▶
            </button>
          </div>

          {/* Ground-Only Attack (+ Shield Button for Sally Solo / Cream & Sally / Amy & Sally Duo) */}
          <div className="pointer-events-auto absolute right-4 bottom-5 flex items-center gap-3 sm:right-6 sm:bottom-6">
            {(ui.screen.startsWith('SALLY') ||
              ui.screen.startsWith('CS_DUO_SALLY') ||
              ui.screen === 'CS_DUO_TEAM_BOSS_EXE' ||
              ui.screen === 'AS_DUO_SALLY_BOSS_EXE' ||
              ui.screen === 'AS_DUO_TEAM_BOSS_CREAM') && (
              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  e.currentTarget.setPointerCapture(e.pointerId);
                  engineRef.current?.setShield(true);
                }}
                onPointerUp={() => engineRef.current?.setShield(false)}
                onPointerCancel={() => engineRef.current?.setShield(false)}
                className={`font-pixel flex h-16 cursor-pointer items-center justify-center rounded-xl border-2 px-4 text-xs shadow-lg transition-transform ${
                  ui.shieldActive
                    ? 'scale-95 border-sky-200 bg-sky-500 text-black shadow-[0_0_24px_rgba(56,189,248,0.85)]'
                    : 'border-sky-400 bg-slate-900/90 text-sky-200'
                }`}
              >
                SHIELD [S / ▼]
              </button>
            )}
            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                engineRef.current?.triggerHammerOrInteract();
              }}
              className={`font-pixel flex h-16 cursor-pointer items-center justify-center rounded-xl border-2 border-amber-300 px-5 text-xs text-white shadow-lg active:scale-95 ${
                ui.screen.startsWith('SALLY') ||
                ui.screen.startsWith('CS_DUO_SALLY') ||
                ui.screen === 'AS_DUO_SALLY_BOSS_EXE'
                  ? 'bg-sky-700/95'
                  : ui.screen.startsWith('CREAM') ||
                      ui.screen === 'AC_DUO_CREAM_BOSS_1' ||
                      ui.screen === 'CS_DUO_CREAM_BOSS_1'
                    ? 'bg-amber-700/95'
                    : ui.screen === 'CS_DUO_TEAM_BOSS_EXE'
                      ? 'bg-gradient-to-r from-sky-700 to-amber-700'
                      : ui.screen === 'AS_DUO_TEAM_BOSS_CREAM'
                        ? 'bg-gradient-to-r from-pink-700 to-sky-700'
                        : ui.screen.startsWith('AC_DUO_TEAM')
                          ? 'bg-gradient-to-r from-pink-700 to-amber-700'
                          : 'bg-pink-700/95'
              }`}
            >
              {ui.screen.startsWith('SALLY') ||
              ui.screen.startsWith('CS_DUO_SALLY') ||
              ui.screen === 'AS_DUO_SALLY_BOSS_EXE'
                ? 'SWORD [X]'
                : ui.screen.startsWith('CREAM') ||
                    ui.screen === 'AC_DUO_CREAM_BOSS_1' ||
                    ui.screen === 'CS_DUO_CREAM_BOSS_1'
                  ? 'STRIKE [X]'
                  : ui.screen.startsWith('AC_DUO_TEAM') ||
                      ui.screen === 'CS_DUO_TEAM_BOSS_EXE' ||
                      ui.screen === 'AS_DUO_TEAM_BOSS_CREAM'
                    ? 'DUO STRIKE [X]'
                    : 'HAMMER [X]'}
            </button>
          </div>
        </div>
      )}

      {/* GIRLS TRIO DIALOGUE OVERLAY */}
      {ui.trioDialogueActive && (
        <div className="absolute inset-0 z-35 flex flex-col justify-end bg-gradient-to-t from-black/90 via-transparent to-black/60 px-4 pt-6 pb-5 sm:px-8 sm:pb-8">
          <div className="flex w-full justify-center">
            <button
              type="button"
              onClick={() => engineRef.current?.advanceTrioDialogue()}
              className="flex w-full max-w-3xl cursor-pointer items-center gap-4 rounded-xl border-2 border-emerald-400/80 bg-black/95 p-3 text-left shadow-[0_0_28px_rgba(16,185,129,0.35)] transition-colors sm:gap-5 sm:p-4"
            >
              <canvas
                ref={trioDialoguePortraitRef}
                width={160}
                height={160}
                className="h-20 w-20 shrink-0 rounded-lg border-2 border-white/80 sm:h-24 sm:w-24"
              />
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-pixel text-xs sm:text-sm ${
                      ui.trioDialogueSpeaker === 'amy'
                        ? 'text-pink-300'
                        : ui.trioDialogueSpeaker === 'cream' || ui.trioDialogueSpeaker === 'tails'
                          ? 'text-amber-300'
                          : ui.trioDialogueSpeaker === 'sally'
                            ? 'text-sky-300'
                            : ui.trioDialogueSpeaker === 'eggman'
                              ? 'text-rose-300'
                              : 'text-red-500'
                    }`}
                  >
                    {ui.trioDialogueSpeakerName}
                  </span>
                  <span className="font-mono-num text-[11px] text-slate-400">
                    {ui.trioDialogueStep} / {ui.trioDialogueTotal}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-100 sm:text-base">
                  {ui.trioDialogueLine}
                </p>
                <div className="font-pixel flex items-center justify-end gap-1 text-[9px] text-amber-300 sm:text-[10px]">
                  <span>TAP OR PRESS [ENTER / SPACE]</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* GIRLS TRIO GAMEPLAY & BOSS HUD (CORRIDOR, AMY VOID, BOSS 1, BOSS 2, FINALE BOSS 3) */}
      {!ui.trioDialogueActive &&
        (ui.screen === 'TRIO_SALLY_CORRIDOR' ||
          (ui.screen === 'TRIO_AMY_VOID_WALK' && ui.trioCanJump) ||
          ui.screen === 'TRIO_BOSS_1_VOID' ||
          ui.screen === 'TRIO_BOSS_2_NGH' ||
          ui.screen === 'TRIO_BOSS_3_FINALE') && (
          <div className="pointer-events-none absolute inset-0 z-25 p-4 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 pr-28 sm:pr-36">
              {/* Heroine Hearts + Stage Label */}
              <div className="flex items-center gap-2.5 rounded-xl border border-emerald-400/50 bg-black/80 px-3.5 py-2.5">
                <img
                  src={
                    ui.trioActiveChar === 0
                      ? CUSTOM_ICON_PATHS.amy
                      : ui.trioActiveChar === 1
                        ? CUSTOM_ICON_PATHS.cream
                        : CUSTOM_ICON_PATHS.sally
                  }
                  alt="Active Hero"
                  className="h-9 w-9 shrink-0 rounded-lg border border-white/25 bg-black/70 object-contain p-0.5 sm:h-10 sm:w-10"
                />
                <div className="flex flex-col gap-1.5">
                <span className="font-pixel text-[9px] tracking-wider text-emerald-300 sm:text-[10px]">
                  {ui.trioLevelName}
                </span>
                <div className="flex items-center gap-2">
                  <span
                    className={`font-pixel text-[10px] sm:text-xs ${
                      ui.trioActiveChar === 0
                        ? 'text-pink-300'
                        : ui.trioActiveChar === 1
                          ? 'text-amber-300'
                          : 'text-sky-300'
                    }`}
                  >
                    {ui.trioActiveChar === 0
                      ? 'AMY ROSE'
                      : ui.trioActiveChar === 1
                        ? 'CREAM'
                        : 'PRINCESS SALLY'}
                  </span>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: ui.trioMaxHp }).map((_, idx) => (
                      <Heart
                        key={idx}
                        className={`h-4 w-4 sm:h-5 sm:w-5 ${
                          idx < ui.trioHp
                            ? ui.trioActiveChar === 0
                              ? 'fill-pink-500 text-pink-300'
                              : ui.trioActiveChar === 1
                                ? 'fill-amber-400 text-amber-200'
                                : 'fill-sky-400 text-sky-200'
                            : 'text-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                </div>
              </div>

              {/* Corridor Crushing Roof Meter */}
              {ui.screen === 'TRIO_SALLY_CORRIDOR' && (
                <div className="flex min-w-[200px] flex-col gap-1.5 rounded-xl border border-red-500/70 bg-black/85 px-3.5 py-2.5 sm:min-w-[260px]">
                  <div className="font-pixel flex items-center justify-between gap-2 text-[10px] sm:text-xs">
                    <span className="text-red-400">CLOSING ROOF</span>
                    <span className="font-mono-num text-amber-300">{ui.trioRoofPercent}%</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full border border-white/25 bg-slate-900">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-red-600 transition-[width] duration-100"
                      style={{ width: `${ui.trioRoofPercent}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Boss HP Bar */}
              {(ui.screen === 'TRIO_BOSS_1_VOID' ||
                ui.screen === 'TRIO_BOSS_2_NGH' ||
                ui.screen === 'TRIO_BOSS_3_FINALE') && (
                <div className="flex min-w-[190px] items-center gap-2.5 rounded-xl border border-red-500/50 bg-black/80 px-3.5 py-2.5 sm:min-w-[260px]">
                  <img
                    src={CUSTOM_ICON_PATHS.exe}
                    alt="Sonic.EXE"
                    className="h-9 w-9 shrink-0 rounded-lg border border-red-500/60 bg-red-950/40 object-contain p-0.5 sm:h-10 sm:w-10"
                  />
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <div className="font-pixel flex items-center justify-between gap-2 text-[10px] sm:text-xs">
                    <span className="text-red-400">{ui.bossName}</span>
                    <span className="text-amber-300">
                      {ui.screen === 'TRIO_BOSS_3_FINALE'
                        ? '6 HEROES · HARDEST'
                        : ui.screen === 'TRIO_BOSS_2_NGH'
                          ? 'NIGHT GREEN HILL'
                          : 'RED VOID'}
                    </span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full border border-white/25 bg-slate-900">
                    <div
                      className="h-full bg-gradient-to-r from-red-600 to-amber-500 transition-[width] duration-150"
                      style={{
                        width: `${Math.max(0, Math.round((ui.bossHp / Math.max(1, ui.bossMaxHp)) * 100))}%`,
                      }}
                    />
                  </div>
                  </div>
                </div>
              )}
            </div>

            {/* Trio [SPACE] Character Switch Bar on Finale Boss 3 */}
            {ui.trioCanSwitch && (
              <div className="pointer-events-auto mt-3 flex flex-wrap items-center gap-2">
                <span className="font-pixel rounded border border-emerald-400/50 bg-black/80 px-2.5 py-1.5 text-[9px] text-emerald-300">
                  [SPACE] SWITCH:
                </span>
                {[
                  { id: 0 as const, label: 'AMY (HAMMER)', icon: CUSTOM_ICON_PATHS.amy, color: 'border-pink-400 bg-pink-800/90' },
                  { id: 1 as const, label: 'CREAM (FLY [Z])', icon: CUSTOM_ICON_PATHS.cream, color: 'border-amber-400 bg-amber-800/90' },
                  { id: 2 as const, label: 'SALLY (SHIELD)', icon: CUSTOM_ICON_PATHS.sally, color: 'border-sky-400 bg-sky-800/90' },
                ].map((hero) => (
                  <button
                    key={hero.id}
                    type="button"
                    onClick={() => engineRef.current?.switchTrioChar(hero.id)}
                    className={`font-pixel inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[9px] transition-all sm:text-[10px] ${
                      ui.trioActiveChar === hero.id
                        ? `${hero.color} scale-105 text-white shadow-lg`
                        : 'border-slate-600 bg-black/75 text-slate-300 hover:border-white'
                    }`}
                  >
                    <img src={hero.icon} alt="" className="h-4 w-4 shrink-0 object-contain" />
                    <span>{hero.label}</span>
                  </button>
                ))}
              </div>
            )}

            {(ui.bossStatusText || ui.trioActionHint || ui.stagePrompt) && (
              <div
                className={`font-pixel mt-3 w-fit max-w-[92vw] rounded-lg border px-3.5 py-2 text-[10px] shadow-lg sm:text-xs ${
                  ui.bossVulnerable
                    ? 'border-emerald-300 bg-emerald-950/90 text-emerald-200'
                    : 'border-red-500/40 bg-black/80 text-amber-200'
                }`}
              >
                {ui.bossStatusText || ui.trioActionHint || ui.stagePrompt}
              </div>
            )}

            {/* Left / Right Pad */}
            <div className="pointer-events-auto absolute bottom-5 left-4 flex items-center gap-3 sm:bottom-6 sm:left-6">
              <button
                type="button"
                aria-label="Move Left"
                onPointerDown={(e) => {
                  e.preventDefault();
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setLeftPressed(true);
                  engineRef.current?.setKey('left', true);
                }}
                onPointerUp={() => {
                  setLeftPressed(false);
                  engineRef.current?.setKey('left', false);
                }}
                onPointerCancel={() => {
                  setLeftPressed(false);
                  engineRef.current?.setKey('left', false);
                }}
                className={`font-pixel flex h-16 w-16 items-center justify-center rounded-xl border-2 text-xl ${
                  leftPressed
                    ? 'scale-95 border-amber-300 bg-pink-700 text-amber-200'
                    : 'border-white/45 bg-black/75 text-white'
                }`}
              >
                ◀
              </button>
              <button
                type="button"
                aria-label="Move Right"
                onPointerDown={(e) => {
                  e.preventDefault();
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setRightPressed(true);
                  engineRef.current?.setKey('right', true);
                }}
                onPointerUp={() => {
                  setRightPressed(false);
                  engineRef.current?.setKey('right', false);
                }}
                onPointerCancel={() => {
                  setRightPressed(false);
                  engineRef.current?.setKey('right', false);
                }}
                className={`font-pixel flex h-16 w-16 items-center justify-center rounded-xl border-2 text-xl ${
                  rightPressed
                    ? 'scale-95 border-amber-300 bg-pink-700 text-amber-200'
                    : 'border-white/45 bg-black/75 text-white'
                }`}
              >
                ▶
              </button>
            </div>

            {/* Jump [Z] + Shield [S] + Attack [X] Controls */}
            <div className="pointer-events-auto absolute right-4 bottom-5 flex items-center gap-2.5 sm:right-6 sm:bottom-6">
              {ui.trioCanJump && (
                <button
                  type="button"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    e.currentTarget.setPointerCapture(e.pointerId);
                    engineRef.current?.setKey('jump', true);
                  }}
                  onPointerUp={() => engineRef.current?.setKey('jump', false)}
                  onPointerCancel={() => engineRef.current?.setKey('jump', false)}
                  className="font-pixel flex h-16 cursor-pointer items-center justify-center rounded-xl border-2 border-emerald-300 bg-emerald-800/95 px-4 text-xs text-white shadow-lg active:scale-95"
                >
                  {ui.screen === 'TRIO_BOSS_3_FINALE' && ui.trioActiveChar === 1
                    ? 'FLY [Z]'
                    : 'JUMP [Z]'}
                </button>
              )}
              {ui.trioCanShield && (
                <button
                  type="button"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    e.currentTarget.setPointerCapture(e.pointerId);
                    engineRef.current?.setShield(true);
                  }}
                  onPointerUp={() => engineRef.current?.setShield(false)}
                  onPointerCancel={() => engineRef.current?.setShield(false)}
                  className={`font-pixel flex h-16 cursor-pointer items-center justify-center rounded-xl border-2 px-4 text-xs shadow-lg transition-transform ${
                    ui.shieldActive
                      ? 'scale-95 border-sky-200 bg-sky-500 text-black shadow-[0_0_24px_rgba(56,189,248,0.85)]'
                      : 'border-sky-400 bg-slate-900/90 text-sky-200'
                  }`}
                >
                  SHIELD [S]
                </button>
              )}
              {(ui.screen === 'TRIO_BOSS_1_VOID' ||
                ui.screen === 'TRIO_BOSS_2_NGH' ||
                ui.screen === 'TRIO_BOSS_3_FINALE') && (
                <button
                  type="button"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    engineRef.current?.triggerHammerOrInteract();
                  }}
                  className={`font-pixel flex h-16 cursor-pointer items-center justify-center rounded-xl border-2 border-amber-300 px-5 text-xs text-white shadow-lg active:scale-95 ${
                    ui.trioActiveChar === 2
                      ? 'bg-sky-700/95'
                      : ui.trioActiveChar === 1
                        ? 'bg-amber-700/95'
                        : 'bg-pink-700/95'
                  }`}
                >
                  {ui.trioActiveChar === 2
                    ? 'SWORD [X]'
                    : ui.trioActiveChar === 1
                      ? 'STRIKE [X]'
                      : 'HAMMER [X]'}
                </button>
              )}
            </div>
          </div>
        )}

      {/* SOLO, DUO & TRIO: 3D GIVE UP / CONTINUE SCREEN (ROCK MUSIC + 10s COUNTDOWN + ENTER TO CONTINUE) */}
      {(ui.screen === 'AMY_SOLO_KO' ||
        ui.screen === 'CREAM_SOLO_KO' ||
        ui.screen === 'SALLY_SOLO_KO' ||
        ui.screen === 'AC_DUO_KO' ||
        ui.screen === 'CS_DUO_KO' ||
        ui.screen === 'AS_DUO_KO' ||
        ui.screen === 'TRIO_KO') && (
        <div className="pointer-events-none absolute inset-0 z-50 flex flex-col items-center justify-between px-6 py-8 text-center sm:py-12">
          <div className="flex flex-col items-center gap-2 rounded-2xl border-2 border-red-500/70 bg-black/80 px-6 py-4 shadow-[0_0_40px_rgba(220,38,38,0.45)]">
            <span className="font-pixel text-[10px] tracking-widest text-amber-300 sm:text-xs">
              {ui.soloFailVictim === 'trio'
                ? 'GIRLS TRIO ROUTE'
                : ui.soloFailVictim === 'amy_sally'
                  ? 'AMY & SALLY DUO'
                  : ui.soloFailVictim === 'cream_sally'
                    ? 'CREAM & SALLY DUO'
                    : ui.soloFailVictim === 'amy_cream'
                      ? 'AMY & CREAM DUO'
                      : ui.soloFailVictim === 'sally'
                        ? 'SALLY SOLO ROUTE'
                        : ui.soloFailVictim === 'cream'
                          ? 'CREAM SOLO ROUTE'
                          : 'AMY SOLO ROUTE'}
            </span>
            <h2 className="font-pixel text-2xl tracking-wider text-white drop-shadow-[3px_3px_0_#7f1d1d] sm:text-4xl">
              CONTINUE?
            </h2>
            <div
              className={`font-pixel text-5xl tabular-nums drop-shadow-[3px_3px_0_#000] sm:text-6xl ${
                ui.soloContinueCountdown <= 3 ? 'animate-pulse text-red-500' : 'text-amber-300'
              }`}
            >
              {ui.soloContinueCountdown}
            </div>
            <p className="font-pixel text-[10px] text-rose-200 sm:text-xs">
              {ui.soloFailVictim === 'trio'
                ? 'PRESS [ENTER] TO CONTINUE — 0 = FAILED TRIO!'
                : ui.soloFailVictim === 'amy_cream' ||
                    ui.soloFailVictim === 'cream_sally' ||
                    ui.soloFailVictim === 'amy_sally'
                  ? 'PRESS [ENTER] TO CONTINUE — 0 = FAILED DUO!'
                  : 'PRESS [ENTER] TO CONTINUE — 0 = FAILED SOLO!'}
            </p>
          </div>

          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => engineRef.current?.confirmSoloContinue()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-amber-300 bg-red-800/95 px-6 py-3.5 text-xs text-white shadow-xl transition-colors hover:bg-red-700 sm:text-sm"
            >
              <Play className="h-4 w-4" />
              CONTINUE [ENTER]
            </button>
            <button
              type="button"
              onClick={() => engineRef.current?.giveUpSoloContinue()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-slate-500 bg-slate-950/90 px-5 py-3.5 text-xs text-slate-300 shadow-xl transition-colors hover:border-red-400 hover:text-red-300 sm:text-sm"
            >
              GIVE UP
            </button>
          </div>
        </div>
      )}

      {/* SOLO / DUO / TRIO ROUTE FAILED CUTSCENE & DIALOGUE (COUNTDOWN HIT 0) */}
      {ui.screen === 'SOLO_FAIL_CUTSCENE' && (
        <div className="pointer-events-none absolute inset-0 z-50 flex flex-col items-center justify-end px-4 pb-6 sm:pb-10">
          {!ui.soloFailFinished ? (
            <button
              type="button"
              onClick={() => engineRef.current?.advanceSoloFail()}
              className="pointer-events-auto flex w-full max-w-2xl cursor-pointer items-center gap-4 rounded-xl border-2 border-red-600/85 bg-black/90 p-4 text-left shadow-[0_0_35px_rgba(220,38,38,0.45)] transition-colors hover:border-amber-300"
            >
              <canvas
                ref={soloFailPortraitRef}
                width={120}
                height={120}
                className="h-20 w-20 shrink-0 rounded-lg border-2 border-red-400/70 sm:h-24 sm:w-24"
              />
              <div className="flex flex-1 flex-col gap-1.5">
                <div className="font-pixel flex items-center justify-between text-[10px] sm:text-xs">
                  <span className="text-red-400">{ui.soloFailSpeakerName}</span>
                  <span className="text-slate-400">
                    {ui.soloFailStep} / {ui.soloFailTotal}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-100 sm:text-base">
                  {ui.soloFailLine}
                </p>
                <span className="font-pixel text-[9px] text-amber-300">
                  PRESS [ENTER] OR CLICK TO CONTINUE
                </span>
              </div>
            </button>
          ) : (
            <div className="pointer-events-auto my-auto flex w-full max-w-lg flex-col items-center gap-4 rounded-2xl border-2 border-red-600/80 bg-black/90 px-6 py-7 text-center shadow-[0_0_50px_rgba(220,38,38,0.55)]">
              <h2 className="font-pixel text-2xl tracking-wider text-red-500 drop-shadow-[2px_2px_0_#000] sm:text-3xl">
                {ui.soloFailVictim === 'trio'
                  ? 'FAILED GIRLS TRIO'
                  : ui.soloFailVictim === 'amy_sally'
                    ? 'FAILED AMY & SALLY DUO'
                    : ui.soloFailVictim === 'cream_sally'
                      ? 'FAILED SALLY & CREAM DUO'
                      : ui.soloFailVictim === 'amy_cream'
                        ? 'FAILED AMY & CREAM DUO'
                        : ui.soloFailVictim === 'sally'
                          ? 'FAILED SALLY SOLO'
                          : ui.soloFailVictim === 'cream'
                            ? 'FAILED CREAM SOLO'
                            : 'FAILED AMY SOLO'}
              </h2>
              <p className="font-pixel text-[10px] leading-loose text-slate-300 sm:text-xs">
                {ui.soloFailVictim === 'trio'
                  ? ui.trioFailStage === 'corridor'
                    ? 'SALLY WAS CRUSHED IN THE CORRIDOR — AMY & CREAM NEVER MET HER...'
                    : ui.trioFailStage === 'void_walk'
                      ? 'AMY FELL IN THE RED VOID — CREAM & SALLY COULD NOT SAVE HER...'
                      : ui.trioFailStage === 'boss1'
                        ? 'SONIC.EXE OVERWHELMED SALLY, AMY & CREAM INSIDE THE RED VOID...'
                        : ui.trioFailStage === 'boss2'
                          ? 'ALL THREE GIRLS AND THE BOYS FELL TO SONIC.EXE AT NIGHT GREEN HILL...'
                          : 'ALL SIX HEROES FELL AGAINST SONIC.EXE AT NIGHT GREEN HILL...'
                  : ui.soloFailVictim === 'amy_sally'
                    ? ui.asDuoFallenEarly === 'amy'
                      ? 'AMY FELL AT KIND & FAIR — SONIC.EXE & CREAM.EXE SPIN-DASHED SALLY FROM BOTH SIDES...'
                      : ui.asDuoFallenEarly === 'sally'
                        ? 'SALLY FELL BEFORE AMY ARRIVED — CREAM.EXE DROPPED ON AMY FROM ABOVE...'
                        : 'AMY & SALLY COULDN’T MAKE IT OUT OF THE FOGGY MIST ALIVE...'
                    : ui.soloFailVictim === 'cream_sally'
                      ? ui.csDuoFallenEarly === 'cream'
                        ? 'CREAM FELL TO CHEESE.EXE — AND SONIC.EXE FINISHED SALLY ON THE SPOT...'
                        : ui.csDuoFallenEarly === 'sally'
                          ? 'SALLY FELL BEFORE REACHING CREAM — CHEESE.EXE AMBUSHED HER ALONE...'
                          : 'SALLY & CREAM FELL INSIDE THE RED VOID BEFORE ESCAPING...'
                      : ui.soloFailVictim === 'amy_cream'
                        ? ui.trioCorridorDuoFailed
                          ? 'SALLY DIED IN THE CORRIDOR — SALLY.EXE & SONIC.EXE AMBUSHED AMY & CREAM...'
                          : ui.acDuoFallenEarly === 'cream'
                            ? 'CREAM FELL TO CHEESE.EXE — AND SONIC.EXE AMBUSHED AMY FROM BEHIND...'
                            : ui.acDuoFallenEarly === 'amy'
                              ? 'AMY FELL BEFORE THE WARP RING — CREAM WAS KILLED ALONE IN THE RED VOID...'
                              : 'AMY & CREAM FELL INSIDE THE RED VOID BEFORE ESCAPING...'
                        : ui.soloFailVictim === 'sally'
                          ? 'SALLY FELL INSIDE THE MIST BEFORE ESCAPING...'
                          : ui.soloFailVictim === 'cream'
                            ? 'CREAM COULDN’T MAKE IT OUT ALIVE...'
                            : 'AMY FELL BEFORE ESCAPING THE NIGHTMARE...'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => engineRef.current?.retryFailedSoloRoute()}
                  className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-red-400 bg-red-900 px-5 py-3 text-xs text-white transition-colors hover:bg-red-700"
                >
                  <RotateCcw className="h-4 w-4" />
                  {ui.soloFailVictim === 'trio' || ui.trioCorridorDuoFailed
                    ? 'RETRY TRIO'
                    : ui.soloFailVictim === 'amy_cream' ||
                        ui.soloFailVictim === 'cream_sally' ||
                        ui.soloFailVictim === 'amy_sally'
                      ? 'RETRY DUO'
                      : 'RETRY SOLO'}
                </button>
                <button
                  type="button"
                  onClick={() => engineRef.current?.openLevelSelect()}
                  className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-amber-300/80 bg-slate-900 px-5 py-3 text-xs text-amber-200 transition-colors hover:bg-slate-800"
                >
                  <Grid className="h-4 w-4" />
                  LEVEL SELECT
                </button>
                <button
                  type="button"
                  onClick={() => engineRef.current?.resetAll()}
                  className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-slate-500 bg-slate-950 px-5 py-3 text-xs text-slate-200 transition-colors hover:bg-slate-800"
                >
                  RESTART GAME
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* AMY SOLO ENDING: VOID SCENE ("YOU GOT AMY SOLO!" + RESTART / LEVEL SELECT) */}
      {ui.screen === 'AMY_SOLO_ENDING' && (
        <div className="pointer-events-none absolute inset-0 z-50 flex flex-col items-center justify-between px-6 py-10 text-center sm:py-14">
          {ui.soloEndingButtonsVisible ? (
            <>
              <div className="flex flex-col items-center gap-3 rounded-2xl border border-pink-400/35 bg-black/75 px-6 py-5 shadow-[0_0_40px_rgba(244,114,182,0.28)]">
                <h2 className="font-pixel text-2xl tracking-wider text-pink-300 drop-shadow-[2px_2px_0_#000] sm:text-4xl">
                  YOU GOT AMY SOLO!
                </h2>
                <p className="font-pixel max-w-lg text-[10px] leading-loose text-slate-200 sm:text-xs">
                  AMY SOLO COMPLETE — THANK YOU FOR PLAYING!
                </p>
              </div>
              <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => engineRef.current?.resetAll()}
                  className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-pink-400 bg-pink-900/95 px-6 py-3.5 text-xs text-white shadow-xl transition-colors hover:bg-pink-700 sm:text-sm"
                >
                  <RotateCcw className="h-4 w-4" />
                  RESTART GAME
                </button>
                <button
                  type="button"
                  onClick={() => engineRef.current?.openLevelSelect()}
                  className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-amber-300/80 bg-slate-900/95 px-6 py-3.5 text-xs text-amber-200 shadow-xl transition-colors hover:bg-slate-800 sm:text-sm"
                >
                  <Grid className="h-4 w-4" />
                  LEVEL SELECT
                </button>
              </div>
            </>
          ) : (
            <div />
          )}
        </div>
      )}

      {/* CREAM SOLO ENDING: WARP RING ESCAPE ("YOU GOT CREAM SOLO!" + RESTART / LEVEL SELECT) */}
      {ui.screen === 'CREAM_SOLO_ENDING' && (
        <div className="pointer-events-none absolute inset-0 z-50 flex flex-col items-center justify-between px-6 py-10 text-center sm:py-14">
          {ui.soloEndingButtonsVisible ? (
            <>
              <div className="flex flex-col items-center gap-3 rounded-2xl border border-amber-400/40 bg-black/75 px-6 py-5 shadow-[0_0_40px_rgba(251,191,36,0.28)]">
                <h2 className="font-pixel text-2xl tracking-wider text-amber-300 drop-shadow-[2px_2px_0_#000] sm:text-4xl">
                  YOU GOT CREAM SOLO!
                </h2>
                <p className="font-pixel max-w-lg text-[10px] leading-loose text-slate-200 sm:text-xs">
                  CREAM ESCAPED THROUGH THE GIANT WARP RING — SALLY SOLO COMING LATER!
                </p>
              </div>
              <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => engineRef.current?.resetAll()}
                  className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-amber-400 bg-amber-800/95 px-6 py-3.5 text-xs text-white shadow-xl transition-colors hover:bg-amber-700 sm:text-sm"
                >
                  <RotateCcw className="h-4 w-4" />
                  RESTART GAME
                </button>
                <button
                  type="button"
                  onClick={() => engineRef.current?.openLevelSelect()}
                  className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-amber-300/80 bg-slate-900/95 px-6 py-3.5 text-xs text-amber-200 shadow-xl transition-colors hover:bg-slate-800 sm:text-sm"
                >
                  <Grid className="h-4 w-4" />
                  LEVEL SELECT
                </button>
              </div>
            </>
          ) : (
            <div />
          )}
        </div>
      )}

      {/* SALLY SOLO ENDING: JOG INTO BLACK ("YOU GOT SALLY SOLO!" + NO DUO YET) */}
      {ui.screen === 'SALLY_SOLO_ENDING' && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-black px-6 text-center">
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-sky-400/45 bg-slate-950/90 px-7 py-6 shadow-[0_0_45px_rgba(56,189,248,0.3)]">
            <h2 className="font-pixel text-2xl tracking-wider text-sky-300 drop-shadow-[2px_2px_0_#000] sm:text-4xl">
              YOU GOT SALLY SOLO!
            </h2>
            <p className="font-pixel max-w-lg text-[10px] leading-loose text-slate-200 sm:text-xs">
              SALLY DEFEATED SONIC.EXE &amp; WALKED OUT OF THE MIST!
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => engineRef.current?.resetAll()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-sky-400 bg-sky-900/95 px-6 py-3.5 text-xs text-white shadow-xl transition-colors hover:bg-sky-700 sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              RESTART GAME
            </button>
            <button
              type="button"
              onClick={() => engineRef.current?.openLevelSelect()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-amber-300/80 bg-slate-900/95 px-6 py-3.5 text-xs text-amber-200 shadow-xl transition-colors hover:bg-slate-800 sm:text-sm"
            >
              <Grid className="h-4 w-4" />
              LEVEL SELECT
            </button>
          </div>
        </div>
      )}

      {/* AMY & CREAM DUO ENDING ("YOU GOT AMY & CREAM DUO!") */}
      {ui.screen === 'AC_DUO_ENDING' && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-black px-6 text-center">
          <div className="flex items-center justify-center gap-4">
            <canvas
              ref={duoAmyPortraitRef}
              width={160}
              height={160}
              className="h-20 w-20 rounded-xl border-2 border-pink-400 shadow-[0_0_24px_rgba(244,114,182,0.5)] sm:h-24 sm:w-24"
            />
            <canvas
              ref={duoCreamPortraitRef}
              width={160}
              height={160}
              className="h-20 w-20 rounded-xl border-2 border-amber-400 shadow-[0_0_24px_rgba(251,191,36,0.5)] sm:h-24 sm:w-24"
            />
          </div>
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-fuchsia-400/50 bg-slate-950/90 px-7 py-6 shadow-[0_0_50px_rgba(232,121,249,0.3)]">
            <h2 className="font-pixel text-2xl tracking-wider text-fuchsia-300 drop-shadow-[2px_2px_0_#000] sm:text-4xl">
              YOU GOT AMY &amp; CREAM DUO!
            </h2>
            <p className="font-pixel max-w-lg text-[10px] leading-loose text-slate-200 sm:text-xs">
              SONIC.EXE &amp; SALLY.EXE VANISHED — AMY &amp; CREAM WALKED OUT TOGETHER!
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => engineRef.current?.resetAll()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-fuchsia-400 bg-pink-900/95 px-6 py-3.5 text-xs text-white shadow-xl transition-colors hover:bg-pink-700 sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              RESTART GAME
            </button>
            <button
              type="button"
              onClick={() => engineRef.current?.openLevelSelect()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-amber-300/80 bg-slate-900/95 px-6 py-3.5 text-xs text-amber-200 shadow-xl transition-colors hover:bg-slate-800 sm:text-sm"
            >
              <Grid className="h-4 w-4" />
              LEVEL SELECT
            </button>
          </div>
        </div>
      )}

      {/* CREAM & SALLY DUO ENDING ("YOU GOT SALLY & CREAM DUO!") */}
      {ui.screen === 'CS_DUO_ENDING' && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-black px-6 text-center">
          <div className="flex items-center justify-center gap-4">
            <canvas
              ref={duoSallyPortraitRef}
              width={160}
              height={160}
              className="h-20 w-20 rounded-xl border-2 border-sky-400 shadow-[0_0_24px_rgba(56,189,248,0.5)] sm:h-24 sm:w-24"
            />
            <canvas
              ref={duoCreamPortraitRef}
              width={160}
              height={160}
              className="h-20 w-20 rounded-xl border-2 border-amber-400 shadow-[0_0_24px_rgba(251,191,36,0.5)] sm:h-24 sm:w-24"
            />
          </div>
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-cyan-400/50 bg-slate-950/90 px-7 py-6 shadow-[0_0_50px_rgba(34,211,238,0.3)]">
            <h2 className="font-pixel text-2xl tracking-wider text-cyan-300 drop-shadow-[2px_2px_0_#000] sm:text-4xl">
              YOU GOT SALLY &amp; CREAM DUO!
            </h2>
            <p className="font-pixel max-w-lg text-[10px] leading-loose text-slate-200 sm:text-xs">
              THEY LEAPT INTO THE GIANT WARP RING — SONIC.EXE VANISHED!
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => engineRef.current?.resetAll()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-cyan-400 bg-sky-900/95 px-6 py-3.5 text-xs text-white shadow-xl transition-colors hover:bg-sky-700 sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              RESTART GAME
            </button>
            <button
              type="button"
              onClick={() => engineRef.current?.openLevelSelect()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-amber-300/80 bg-slate-900/95 px-6 py-3.5 text-xs text-amber-200 shadow-xl transition-colors hover:bg-slate-800 sm:text-sm"
            >
              <Grid className="h-4 w-4" />
              LEVEL SELECT
            </button>
          </div>
        </div>
      )}

      {/* AMY & SALLY DUO ENDING ("YOU GOT AMY & SALLY DUO!") */}
      {ui.screen === 'AS_DUO_ENDING' && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-black px-6 text-center">
          <div className="flex items-center justify-center gap-4">
            <canvas
              ref={duoAmyPortraitRef}
              width={160}
              height={160}
              className="h-20 w-20 rounded-xl border-2 border-pink-400 shadow-[0_0_24px_rgba(244,114,182,0.5)] sm:h-24 sm:w-24"
            />
            <canvas
              ref={duoSallyPortraitRef}
              width={160}
              height={160}
              className="h-20 w-20 rounded-xl border-2 border-sky-400 shadow-[0_0_24px_rgba(56,189,248,0.5)] sm:h-24 sm:w-24"
            />
          </div>
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-rose-400/50 bg-slate-950/90 px-7 py-6 shadow-[0_0_50px_rgba(244,114,182,0.3)]">
            <h2 className="font-pixel text-2xl tracking-wider text-rose-300 drop-shadow-[2px_2px_0_#000] sm:text-4xl">
              YOU GOT AMY &amp; SALLY DUO!
            </h2>
            <p className="font-pixel max-w-lg text-[10px] leading-loose text-slate-200 sm:text-xs">
              BOTH HEROES LEAPT INTO THE WARP RING — LEAVING CREAM.EXE &amp; SONIC.EXE BEHIND!
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => engineRef.current?.resetAll()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-rose-400 bg-pink-900/95 px-6 py-3.5 text-xs text-white shadow-xl transition-colors hover:bg-pink-700 sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              RESTART GAME
            </button>
            <button
              type="button"
              onClick={() => engineRef.current?.openLevelSelect()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-amber-300/80 bg-slate-900/95 px-6 py-3.5 text-xs text-amber-200 shadow-xl transition-colors hover:bg-slate-800 sm:text-sm"
            >
              <Grid className="h-4 w-4" />
              LEVEL SELECT
            </button>
          </div>
        </div>
      )}

      {/* GIRLS TRIO CANON BEST ENDING ("THE NIGHTMARE AIN'T OVER YET...") */}
      {ui.screen === 'TRIO_ENDING' && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-black px-6 text-center">
          <div className="font-pixel rounded-full border border-emerald-400/70 bg-emerald-950/80 px-4 py-1.5 text-[10px] tracking-[0.22em] text-emerald-300">
            CANON BEST ENDING · ALL 6 HEROES SURVIVED
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <canvas
              ref={duoAmyPortraitRef}
              width={160}
              height={160}
              className="h-16 w-16 rounded-xl border-2 border-pink-400 shadow-[0_0_20px_rgba(244,114,182,0.45)] sm:h-20 sm:w-20"
            />
            <canvas
              ref={duoCreamPortraitRef}
              width={160}
              height={160}
              className="h-16 w-16 rounded-xl border-2 border-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.45)] sm:h-20 sm:w-20"
            />
            <canvas
              ref={duoSallyPortraitRef}
              width={160}
              height={160}
              className="h-16 w-16 rounded-xl border-2 border-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.45)] sm:h-20 sm:w-20"
            />
            <canvas
              ref={trioTailsPortraitRef}
              width={160}
              height={160}
              className="h-16 w-16 rounded-xl border-2 border-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.4)] sm:h-20 sm:w-20"
            />
            <canvas
              ref={trioKnuxPortraitRef}
              width={160}
              height={160}
              className="h-16 w-16 rounded-xl border-2 border-red-400 shadow-[0_0_20px_rgba(239,68,68,0.4)] sm:h-20 sm:w-20"
            />
            <canvas
              ref={trioEggPortraitRef}
              width={160}
              height={160}
              className="h-16 w-16 rounded-xl border-2 border-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.4)] sm:h-20 sm:w-20"
            />
          </div>

          <div className="flex flex-col items-center gap-3 rounded-2xl border-2 border-emerald-400/55 bg-slate-950/95 px-7 py-6 shadow-[0_0_55px_rgba(16,185,129,0.3)]">
            <h2 className="font-pixel text-xl tracking-wider text-amber-300 drop-shadow-[2px_2px_0_#000] sm:text-3xl">
              THE NIGHTMARE AIN&apos;T OVER YET...
            </h2>
            <p className="font-pixel max-w-xl text-[10px] leading-loose text-slate-200 sm:text-xs">
              TAILS, KNUCKLES, EGGMAN, AMY, CREAM &amp; SALLY DROVE SONIC.EXE BACK INTO THE DARK — TOGETHER!
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => engineRef.current?.resetAll()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-emerald-400 bg-emerald-900/95 px-6 py-3.5 text-xs text-white shadow-xl transition-colors hover:bg-emerald-700 sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              PLAY AGAIN
            </button>
            <button
              type="button"
              onClick={() => engineRef.current?.openLevelSelect()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-amber-300/80 bg-slate-900/95 px-6 py-3.5 text-xs text-amber-200 shadow-xl transition-colors hover:bg-slate-800 sm:text-sm"
            >
              <Grid className="h-4 w-4" />
              LEVEL SELECT
            </button>
          </div>
        </div>
      )}

      {/* WORST ENDING: BLACK -> WHITE FLASH -> 3D SONIC.EXE CROSSING ARMS (NO "I AM GOD") -> BUTTONS */}
      {ui.screen === 'WORST_ENDING' && (
        <div className="pointer-events-none absolute inset-0 z-50 flex flex-col items-center justify-end px-6 pb-10 sm:pb-14">
          {ui.worstButtonsVisible && (
            <div className="pointer-events-auto relative z-30 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => engineRef.current?.resetAll()}
                className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-red-400 bg-red-900/95 px-5 py-3.5 text-xs text-white shadow-xl transition-colors hover:bg-red-700 sm:text-sm"
              >
                <RotateCcw className="h-4 w-4" />
                RESET / PLAY AGAIN
              </button>
              <button
                type="button"
                onClick={() => engineRef.current?.openLevelSelect()}
                className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-amber-300/80 bg-slate-900/95 px-5 py-3.5 text-xs text-amber-200 shadow-xl transition-colors hover:bg-slate-800 sm:text-sm"
              >
                <Grid className="h-4 w-4" />
                LEVEL SELECT
              </button>
            </div>
          )}
        </div>
      )}

      {/* LEVEL SELECT SCREEN (6 SALLY.EXE ACTS + INTRO REPLAY) */}
      {ui.screen === 'LEVEL_SELECT' && (
        <div className="ls-stripes absolute inset-0 z-40 flex flex-col items-center justify-between overflow-y-auto px-4 py-8">
          <div className="font-pixel relative z-10 flex flex-col items-center gap-2 text-center">
            <h2 className="text-xl tracking-widest text-white drop-shadow-[3px_3px_0_#000] sm:text-3xl">
              SALLY.EXE LEVEL SELECT
            </h2>
            <p className="text-[10px] text-amber-200 drop-shadow-[2px_2px_0_#000] sm:text-xs">
              CHOOSE ANY ACT TO PLAY DIRECTLY
            </p>
          </div>

          <div className="relative z-10 my-5 grid w-full max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
            {LEVELS.map((lvl, idx) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => engineRef.current?.launchLevel(lvl)}
                className="group relative flex cursor-pointer flex-col overflow-hidden rounded-lg border-4 border-black bg-black text-left shadow-xl transition-transform hover:scale-[1.03] hover:border-amber-300"
              >
                <div className="relative aspect-square w-full overflow-hidden">
                  <canvas
                    ref={(el) => {
                      lsCanvasRefs.current[idx] = el;
                    }}
                    width={240}
                    height={240}
                    className="block h-full w-full"
                  />
                </div>
                <div className="font-pixel flex flex-col gap-1 border-t-2 border-slate-800 bg-slate-950 px-2.5 py-2">
                  <span className="truncate text-[9px] text-white group-hover:text-amber-300 sm:text-[10px]">
                    {lvl.label}
                  </span>
                  <span className="text-[8px] text-pink-400">{lvl.sublabel}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => engineRef.current?.enterIntro()}
              className="font-pixel inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-emerald-400 bg-emerald-950/90 px-4 py-3 text-[10px] text-emerald-200 transition-colors hover:bg-emerald-900 sm:text-xs"
            >
              <Play className="h-3.5 w-3.5" />
              REPLAY 3-BOYS INTRO
            </button>
            <button
              type="button"
              onClick={() => engineRef.current?.enterSelect()}
              className="font-pixel cursor-pointer rounded-lg border-2 border-white bg-black/85 px-5 py-3 text-[10px] text-white transition-colors hover:border-amber-300 hover:text-amber-300 sm:text-xs"
            >
              BACK TO CHARACTER SELECT
            </button>
          </div>
        </div>
      )}

      {/* WebGL Context Lost Fallback */}
      {contextLost && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/95 px-6 text-center">
          <div className="max-w-sm space-y-3 rounded-xl border border-red-900 bg-slate-950 p-6">
            <h2 className="font-pixel text-sm text-red-500">DISPLAY INTERRUPTED</h2>
            <p className="text-sm text-slate-300">
              Your browser paused the 3D renderer. Reload or wait a moment for graphics to resume.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
