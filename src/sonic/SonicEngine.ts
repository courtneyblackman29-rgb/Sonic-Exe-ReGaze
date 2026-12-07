import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { sound } from './audio';
import {
  animateCreamFlightEars,
  buildAmy,
  buildAmyExe,
  buildCheeseExe,
  buildCream,
  buildCreamExe,
  buildEggman,
  buildExe,
  buildKnuckles,
  buildSally,
  buildSallyExe,
  buildSonic,
  buildTails,
  CharacterUserData,
  poseExeArmsCrossed,
  setPitchBlackSilhouette,
} from './models';
import {
  texChecker,
  texConcrete,
  texIceChecker,
  texLabelBadge,
  texRainbowTrack,
  texSky,
  texSpeedShoeMonitor,
  texTVStatic,
  texWood,
} from './textures';
import {
  buildPalmTree,
  buildRedBubbleMesh,
  getTrioFailBeats,
  TRIO_AMY_VOID_INTRO_BEATS,
  TRIO_BEST_ENDING_BEATS,
  TRIO_BOSS2_FAIL_BOYS_BEATS,
  TRIO_BOSS2_FAIL_EGGMAN_BEATS,
  TRIO_BOYS_ARRIVE_BEATS,
  TRIO_BUBBLES_POP_BEATS,
  TRIO_CORRIDOR_FAIL_EXE_BEATS,
  TRIO_CORRIDOR_FAIL_NO_RING_BEATS,
  TRIO_CORRIDOR_FAIL_SALLY_EXE_BEATS,
  TRIO_IN_BUBBLES_BEATS,
  TRIO_NGH_ARRIVAL_BEATS,
  TRIO_NGH_EXE_BEATS,
  TRIO_POST_BOSS2_BUBBLE_BEATS,
  TRIO_SALLY_WARP_BEATS,
  TRIO_VOID_CREAM_MEET_BEATS,
  TRIO_VOID_EXE_APPEAR_BEATS,
  TRIO_VOID_SALLY_WARP_BEATS,
  TrioDialogueBeat,
  TrioFailStage,
  TrioSpeakerId,
} from './trioProps';

export type ScreenMode =
  | 'TITLE'
  | 'INTRO_CUTSCENE'
  | 'INTRO_WALK'
  | 'SELECT'
  | 'TITLE_CARD'
  | 'PLAYING'
  | 'AMY_SECRET_CUTSCENE'
  | 'AMY_SECRET_KICK'
  | 'AMY_FALLING'
  | 'TRANSITION_DEAD'
  | 'SOLO_DEMO'
  | 'WORST_ENDING'
  | 'AMY_SOLO_PUZZLE'
  | 'AMY_SOLO_EXIT_CUTSCENE'
  | 'AMY_SOLO_FOREST_INTRO'
  | 'AMY_SOLO_BOSS_1'
  | 'AMY_SOLO_PIT_CUTSCENE'
  | 'AMY_SOLO_BOSS_2'
  | 'AMY_SOLO_KO'
  | 'AMY_SOLO_ENDING'
  | 'CREAM_SOLO_PUZZLE'
  | 'CREAM_SOLO_CHEESE_INTRO'
  | 'CREAM_SOLO_BOSS_1'
  | 'CREAM_SOLO_RUN_EXIT'
  | 'CREAM_SOLO_VOID_INTRO'
  | 'CREAM_SOLO_BOSS_2'
  | 'CREAM_SOLO_WARP_ENDING'
  | 'CREAM_SOLO_KO'
  | 'CREAM_SOLO_ENDING'
  | 'SALLY_SOLO_PUZZLE'
  | 'SALLY_SOLO_EXIT_CUTSCENE'
  | 'SALLY_SOLO_FOG_WALK'
  | 'SALLY_SOLO_DUO_INTRO'
  | 'SALLY_SOLO_BOSS_1'
  | 'SALLY_SOLO_EXE_INTRO'
  | 'SALLY_SOLO_BOSS_2'
  | 'SALLY_SOLO_KO'
  | 'SALLY_SOLO_JOG_ENDING'
  | 'SALLY_SOLO_ENDING'
  | 'SOLO_FAIL_CUTSCENE'
  | 'AC_DUO_CREAM_PUZZLE'
  | 'AC_DUO_CHEESE_INTRO'
  | 'AC_DUO_CREAM_BOSS_1'
  | 'AC_DUO_CREAM_RUN_EXIT'
  | 'AC_DUO_SALLY_INTRO'
  | 'AC_DUO_AMY_BOSS_1'
  | 'AC_DUO_PIT_CUTSCENE'
  | 'AC_DUO_AMY_BOSS_2'
  | 'AC_DUO_AMY_WARP_CATCH'
  | 'AC_DUO_CREAM_VOID_ARRIVAL'
  | 'AC_DUO_TEAM_BOSS_EXE'
  | 'AC_DUO_SALLY_ARRIVAL'
  | 'AC_DUO_TEAM_BOSS_SALLY'
  | 'AC_DUO_VICTORY_WALK'
  | 'AC_DUO_AMY_AMBUSH_FAIL'
  | 'AC_DUO_KO'
  | 'AC_DUO_ENDING'
  | 'CS_DUO_CREAM_PUZZLE'
  | 'CS_DUO_CHEESE_INTRO'
  | 'CS_DUO_CREAM_BOSS_1'
  | 'CS_DUO_CREAM_RUN_EXIT'
  | 'CS_DUO_SALLY_PUZZLE'
  | 'CS_DUO_SALLY_EXIT_CUTSCENE'
  | 'CS_DUO_SALLY_FOG_WALK'
  | 'CS_DUO_SALLY_AMY_INTRO'
  | 'CS_DUO_SALLY_BOSS_1'
  | 'CS_DUO_SALLY_EXE_INTRO'
  | 'CS_DUO_SALLY_BOSS_2'
  | 'CS_DUO_SALLY_EXE_VANISH'
  | 'CS_DUO_SALLY_FINISH_FAIL'
  | 'CS_DUO_VOID_REUNION'
  | 'CS_DUO_TEAM_BOSS_EXE'
  | 'CS_DUO_WARP_ENDING'
  | 'CS_DUO_CREAM_AMBUSH_FAIL'
  | 'CS_DUO_KO'
  | 'CS_DUO_ENDING'
  | 'AS_DUO_SALLY_PUZZLE'
  | 'AS_DUO_AMY_PUZZLE'
  | 'AS_DUO_KIND_AND_FAIR_INTRO'
  | 'AS_DUO_KIND_AND_FAIR_RUN'
  | 'AS_DUO_SALLY_FOG_INTRO'
  | 'AS_DUO_SALLY_BOSS_EXE'
  | 'AS_DUO_REUNION_CUTSCENE'
  | 'AS_DUO_TEAM_BOSS_CREAM'
  | 'AS_DUO_WARP_ENDING'
  | 'AS_DUO_SALLY_AMBUSH_FAIL'
  | 'AS_DUO_AMY_AMBUSH_FAIL'
  | 'AS_DUO_KO'
  | 'AS_DUO_ENDING'
  | 'NASTY_PARADISE_INTRO'
  | 'NASTY_PARADISE_PLAY'
  | 'NASTY_PARADISE_SALLY_CUTSCENE'
  | 'CREAM_MEADOW_RETURN'
  | 'TRIO_PUZZLE_AMY'
  | 'TRIO_PUZZLE_CREAM'
  | 'TRIO_PUZZLE_SALLY'
  | 'TRIO_SALLY_WARP_INTRO'
  | 'TRIO_SALLY_CORRIDOR'
  | 'TRIO_AMY_VOID_WALK'
  | 'TRIO_VOID_REUNION'
  | 'TRIO_BOSS_1_VOID'
  | 'TRIO_NGH_INTRO'
  | 'TRIO_BOSS_2_NGH'
  | 'TRIO_BOYS_RESCUE'
  | 'TRIO_BOSS_3_FINALE'
  | 'TRIO_BEST_ENDING_WALK'
  | 'TRIO_BOSS2_FAIL_CUTSCENE'
  | 'TRIO_KO'
  | 'TRIO_ENDING'
  | 'LEVEL_SELECT';

export type QteKey = 'Q' | 'T' | 'E';

export interface LevelDef {
  id: string;
  label: string;
  sublabel: string;
  char: 0 | 1 | 2;
  act: 1 | 2;
  soloStage?:
    | 'puzzle'
    | 'boss1'
    | 'boss2'
    | 'cream_puzzle'
    | 'cream_cheese'
    | 'cream_void'
    | 'sally_puzzle'
    | 'sally_duo'
    | 'sally_exe';
  duoStage?:
    | 'ac_puzzle'
    | 'ac_amy_sally'
    | 'ac_void_finale'
    | 'cs_puzzle'
    | 'cs_sally_part'
    | 'cs_void_finale'
    | 'as_puzzle'
    | 'as_kind_fair'
    | 'as_fog_finale';
  trioStage?: 'puzzles' | 'corridor' | 'void' | 'ngh' | 'finale';
}

export const LEVELS: LevelDef[] = [
  { id: 'amy_petal', label: 'AMY: PETAL PALACE', sublabel: 'ACT 1', char: 0, act: 1 },
  { id: 'amy_special', label: 'AMY: SPECIAL STAGE 1991', sublabel: 'ACT 2', char: 0, act: 2 },
  { id: 'cream_meadow', label: 'CREAM: CHERRYWOOD MEADOW', sublabel: 'ACT 1', char: 1, act: 1 },
  { id: 'cream_dollhouse', label: 'CREAM: MIRROR CONSERVATORY', sublabel: 'ACT 2', char: 1, act: 2 },
  { id: 'sally_knothole', label: 'SALLY: KNOTHOLE RUINS', sublabel: 'ACT 1', char: 2, act: 1 },
  { id: 'sally_snowforest', label: 'SALLY: MIDNIGHT SNOW FOREST', sublabel: 'FINAL ACT', char: 2, act: 2 },
  { id: 'amy_solo_puzzle', label: 'AMY SOLO: 1-2-3 PUZZLE', sublabel: 'SOLO ROUTE', char: 0, act: 1, soloStage: 'puzzle' },
  { id: 'amy_solo_sally', label: 'AMY SOLO: VS SALLY.EXE', sublabel: 'SOLO BOSS 1', char: 0, act: 1, soloStage: 'boss1' },
  { id: 'amy_solo_pit', label: 'AMY SOLO: PIT VS SONIC.EXE', sublabel: 'FINAL BOSS', char: 0, act: 2, soloStage: 'boss2' },
  { id: 'cream_solo_puzzle', label: 'CREAM SOLO: 2-3-1 PUZZLE', sublabel: 'SOLO ROUTE', char: 1, act: 1, soloStage: 'cream_puzzle' },
  { id: 'cream_solo_cheese', label: 'CREAM SOLO: VS CHEESE.EXE', sublabel: 'SOLO BOSS 1', char: 1, act: 1, soloStage: 'cream_cheese' },
  { id: 'cream_solo_void', label: 'CREAM SOLO: RED VOID', sublabel: 'FINAL BOSS', char: 1, act: 2, soloStage: 'cream_void' },
  { id: 'sally_solo_puzzle', label: 'SALLY SOLO: 3-1-4-2 PUZZLE', sublabel: 'SOLO ROUTE', char: 2, act: 1, soloStage: 'sally_puzzle' },
  { id: 'sally_solo_fog', label: 'SALLY SOLO: FOGGY DUO', sublabel: 'SOLO BOSS 1', char: 2, act: 1, soloStage: 'sally_duo' },
  { id: 'sally_solo_exe', label: 'SALLY SOLO: VS SONIC.EXE', sublabel: 'FINAL BOSS', char: 2, act: 2, soloStage: 'sally_exe' },
  { id: 'ac_duo_puzzle', label: 'AMY & CREAM DUO: PUZZLE', sublabel: 'DUO ACT 1', char: 1, act: 1, duoStage: 'ac_puzzle' },
  { id: 'ac_duo_amy_boss', label: 'AMY & CREAM DUO: AMY PART', sublabel: 'DUO PART 2', char: 0, act: 1, duoStage: 'ac_amy_sally' },
  { id: 'ac_duo_finale', label: 'AMY & CREAM DUO: RED VOID', sublabel: 'DUO FINALE', char: 0, act: 2, duoStage: 'ac_void_finale' },
  { id: 'cs_duo_puzzle', label: 'CREAM & SALLY DUO: PUZZLE', sublabel: 'DUO ACT 1', char: 1, act: 1, duoStage: 'cs_puzzle' },
  { id: 'cs_duo_sally', label: 'CREAM & SALLY DUO: SALLY PART', sublabel: 'DUO PART 2', char: 2, act: 1, duoStage: 'cs_sally_part' },
  { id: 'cs_duo_finale', label: 'CREAM & SALLY DUO: RED VOID', sublabel: 'DUO FINALE', char: 2, act: 2, duoStage: 'cs_void_finale' },
  { id: 'as_duo_puzzle', label: 'AMY & SALLY DUO: PUZZLES', sublabel: 'DUO PART 1', char: 2, act: 1, duoStage: 'as_puzzle' },
  { id: 'as_duo_kind_fair', label: 'AMY & SALLY DUO: KIND & FAIR', sublabel: 'DUO PART 2', char: 0, act: 1, duoStage: 'as_kind_fair' },
  { id: 'as_duo_fog_finale', label: 'AMY & SALLY DUO: FOG FINALE', sublabel: 'DUO FINALE', char: 2, act: 2, duoStage: 'as_fog_finale' },
  { id: 'trio_sally_corridor', label: 'TRIO PART 1: SALLY CORRIDOR', sublabel: 'PUZZLES & ESCAPE', char: 2, act: 1, trioStage: 'puzzles' },
  { id: 'trio_amy_void', label: 'TRIO PART 2: RED VOID', sublabel: 'AMY WALK & BOSS 1', char: 0, act: 1, trioStage: 'void' },
  { id: 'trio_night_green_hill', label: 'TRIO PART 3: NIGHT GREEN HILL', sublabel: 'AMY VS EXE', char: 0, act: 2, trioStage: 'ngh' },
  { id: 'trio_finale', label: 'TRIO FINALE: 6 HEROES VS EXE', sublabel: 'BEST ENDING', char: 2, act: 2, trioStage: 'finale' },
];

export interface UIStateSnapshot {
  screen: ScreenMode;
  unlockedIndex: number;
  deadVictims: [boolean, boolean, boolean];
  survivedVictims: [boolean, boolean, boolean];
  selectedVictim: number;
  currentVictim: 0 | 1 | 2;
  currentAct: 1 | 2;
  hudSeconds: number;
  hudScore: number;
  titleZone: string;
  titleAct: string;
  stagePrompt: string;
  vignetteEye: boolean;
  flashOpacity: number;
  staticIntensity: number;
  introSpeaker: 0 | 1 | 2;
  introSpeakerName: string;
  introLine: string;
  introStep: number;
  introTotal: number;
  worstBlackOpacity: number;
  whiteFlashOpacity: number;
  worstButtonsVisible: boolean;
  specialStageActive: boolean;
  qteActive: boolean;
  qteTarget: QteKey;
  qteLabel: string;
  qteRatio: number;
  qteIndex: number;
  qteFeedback: string;
  qteFastMode: boolean;
  amySecretSpeaker: 'amy' | 'sonic';
  amySecretSpeakerName: string;
  amySecretLine: string;
  amySecretStep: number;
  amySecretTotal: number;
  // Amy Solo Route state
  puzzleProgress: number;
  puzzleDoorOpen: boolean;
  puzzleNearNum: number | null;
  puzzleMessage: string;
  forestSpeaker:
    | 'amy'
    | 'sally_exe'
    | 'cream'
    | 'cheese_exe'
    | 'sonic_exe'
    | 'sally'
    | 'amy_exe'
    | 'cream_exe'
    | 'rainbow_sally';
  forestSpeakerName: string;
  forestLine: string;
  forestStep: number;
  forestTotal: number;
  amyHp: number;
  amyMaxHp: number;
  bossHp: number;
  bossMaxHp: number;
  bossName: string;
  bossRound: number;
  bossVulnerable: boolean;
  bossStatusText: string;
  shieldActive: boolean;
  acDuoDialogueActive: boolean;
  acDuoFallenEarly: 'cream' | 'amy' | null;
  csDuoDialogueActive: boolean;
  csDuoFallenEarly: 'cream' | 'sally' | null;
  asDuoDialogueActive: boolean;
  asDuoFallenEarly: 'amy' | 'sally' | null;
  kindAndFairJumpPrompt: boolean;
  kindAndFairRolling: boolean;
  npDialogueActive: boolean;
  npDialogueLine: string;
  npDialogueStep: number;
  npDialogueTotal: number;
  npSnowballHits: number;
  npCutsceneDialogueActive: boolean;
  creamReturnDialogueActive: boolean;
  soloEndingButtonsVisible: boolean;
  soloDemoTitle: string;
  soloDemoSubtitle: string;
  soloContinueCountdown: number;
  soloFailVictim: 'amy' | 'cream' | 'sally' | 'amy_cream' | 'cream_sally' | 'amy_sally' | 'trio';
  soloFailSpeaker:
    | 'amy'
    | 'cream'
    | 'sally'
    | 'sally_exe'
    | 'cheese_exe'
    | 'sonic_exe'
    | 'amy_exe'
    | 'cream_exe'
    | 'tails'
    | 'knuckles'
    | 'eggman';
  soloFailSpeakerName: string;
  soloFailLine: string;
  soloFailStep: number;
  soloFailTotal: number;
  soloFailFinished: boolean;
  trioActiveChar: 0 | 1 | 2;
  trioHp: number;
  trioMaxHp: number;
  trioDialogueActive: boolean;
  trioDialogueSpeaker: TrioSpeakerId;
  trioDialogueSpeakerName: string;
  trioDialogueLine: string;
  trioDialogueStep: number;
  trioDialogueTotal: number;
  trioLevelName: string;
  trioActionHint: string;
  trioCanSwitch: boolean;
  trioCanJump: boolean;
  trioCanShield: boolean;
  trioRoofPercent: number;
  trioFailStage: TrioFailStage;
  trioCorridorDuoFailed: boolean;
}

interface IntroBeat {
  speaker: 0 | 1 | 2;
  name: string;
  line: string;
  camX: number;
  camY: number;
  camZ: number;
}

const INTRO_BEATS: IntroBeat[] = [
  {
    speaker: 0,
    name: 'TAILS',
    line: 'We actually made it out alive... Look at that morning sky!',
    camX: -1.4,
    camY: 2.6,
    camZ: 10.6,
  },
  {
    speaker: 1,
    name: 'KNUCKLES',
    line: 'Barely. Sticking together saved all three of us—he won’t touch us again.',
    camX: 0.0,
    camY: 2.6,
    camZ: 10.2,
  },
  {
    speaker: 2,
    name: 'DR. ROBOTNIK',
    line: 'Hmph! A flawless escape. Wait... Amy, Cream, and Princess Sally still haven’t answered!',
    camX: 1.5,
    camY: 2.9,
    camZ: 10.8,
  },
  {
    speaker: 0,
    name: 'TAILS',
    line: 'Then let’s hurry back to Knothole Village right now and warn the girls!',
    camX: 0.0,
    camY: 2.7,
    camZ: 11.4,
  },
];

interface AmySecretBeat {
  speaker: 'amy' | 'sonic';
  name: string;
  line: string;
}

const AMY_SECRET_BEATS: AmySecretBeat[] = [
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Sonic?! You’re actually here! Why were you standing all the way back here?',
  },
  {
    speaker: 'sonic',
    name: 'SONIC',
    line: 'Wrong direction, Amy. You really shouldn’t have walked back this way.',
  },
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'W-wait... why aren’t you blinking? Sonic, that smile—you’re not really—!',
  },
  {
    speaker: 'sonic',
    name: 'SONIC',
    line: 'See you inside the Special Stage.',
  },
];

interface ForestIntroBeat {
  speaker:
    | 'amy'
    | 'sally_exe'
    | 'cream'
    | 'cheese_exe'
    | 'sonic_exe'
    | 'sally'
    | 'amy_exe'
    | 'cream_exe'
    | 'rainbow_sally';
  name: string;
  line: string;
}

const SALLY_BOSS_INTRO_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Sally?! You made it out too—Wait... Sally, what happened to you?!',
  },
  {
    speaker: 'sally_exe',
    name: 'SALLY.EXE',
    line: '...',
  },
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Your eyes... your mouth—they’re stitched shut! Sally, can you hear me?! It’s me, Amy!',
  },
  {
    speaker: 'sally_exe',
    name: 'SALLY.EXE',
    line: '......',
  },
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Talking won’t reach her... She can’t even speak! I have to stop her with my Piko Piko Hammer!',
  },
];

const CREAM_CHEESE_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'The door is open! Wait... Cheese?! You’re actually here?!',
  },
  {
    speaker: 'cheese_exe',
    name: 'CHEESE.EXE',
    line: 'Chao... chao chao...',
  },
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'Your blue fur turned red, and your halo is dark yellow! Cheese, please—don’t you recognize me?!',
  },
  {
    speaker: 'cheese_exe',
    name: 'CHEESE.EXE',
    line: 'CHAO! CHAO CHAO!!',
  },
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'He can only say "chao chao"... Talking is no use. I have to stun him carefully!',
  },
];

const CREAM_VOID_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'Where did that hallway take me?! Everything here is red...',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Welcome to my Red Void, little rabbit. How impressive that you slipped past Cheese.',
  },
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'What did you do to my friend?! Let me go home right now!',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Home? Let’s see how long you last without jumping, Cream.',
  },
];

interface SoloFailBeat {
  speaker: 'amy' | 'cream' | 'sally' | 'sally_exe' | 'cheese_exe' | 'sonic_exe' | 'amy_exe' | 'cream_exe';
  name: string;
  line: string;
}

const SALLY_DUO_INTRO_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'This fog is so thick I can barely see my own hands... Who’s there?!',
  },
  {
    speaker: 'amy_exe',
    name: 'AMY.EXE',
    line: 'You left us behind in the dark, Sally... Why didn’t you save us?',
  },
  {
    speaker: 'cream_exe',
    name: 'CREAM.EXE',
    line: 'Now you can stay lost in the mist with us forever, Miss Sally...',
  },
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Amy... Cream... I’m sorry! Stay back—I’ll fight through with my Sword and Shield!',
  },
];

const SALLY_EXE_INTRO_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Gah—! That kick shoved me straight back! Sonic.exe?!',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Impressive reflexes, Princess... surviving my fog AND breaking past Amy and Cream.',
  },
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'What you did to my friends is unforgivable! My Shield won’t break—come at me!',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Bold words for a cornered chipmunk. Let’s end your solo right here!',
  },
];

const SALLY_FAIL_BOSS1_BEATS: SoloFailBeat[] = [
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'N-no... my shield cracked... I can’t see through the mist...',
  },
  {
    speaker: 'amy_exe',
    name: 'AMY.EXE',
    line: 'You couldn’t protect us... now you’ll never leave this forest.',
  },
  {
    speaker: 'cream_exe',
    name: 'CREAM.EXE',
    line: 'Sweet dreams, Princess Sally...',
  },
];

const SALLY_FAIL_BOSS2_BEATS: SoloFailBeat[] = [
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Agh... my sword... dropped from my hand...',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Shield up or down, your kingdom has fallen, Princess.',
  },
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: '...Forgive me... everyone...',
  },
];

const AMY_FAIL_BOSS1_BEATS: SoloFailBeat[] = [
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'N-no... my legs won’t move... Sally, please remember who you are...',
  },
  {
    speaker: 'sally_exe',
    name: 'SALLY.EXE',
    line: '... (Stitched silence — she raises her crimson blade above Amy.)',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Too slow, Amy. Even alone, you couldn’t save your friend.',
  },
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: '...Sonic... forgive me...',
  },
];

const AMY_FAIL_BOSS2_BEATS: SoloFailBeat[] = [
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Ugh... I fell so far... I don’t have any strength left...',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Did you really think a hammer could stop a god?',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'No Tails. No Knuckles. No one is left to hear you scream.',
  },
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: '...I tried... everyone...',
  },
];

const CREAM_FAIL_BOSS1_BEATS: SoloFailBeat[] = [
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'Cheese... why...? Please stop... I don’t want to fight you...',
  },
  {
    speaker: 'cheese_exe',
    name: 'CHEESE.EXE',
    line: 'Chao... chao... chao...!!',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Look how easily your precious friend turned on you, little rabbit.',
  },
  {
    speaker: 'cream',
    name: 'CREAM',
    line: '...Mama... Mr. Sonic... help me...',
  },
];

const CREAM_FAIL_BOSS2_BEATS: SoloFailBeat[] = [
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'Huff... I can’t run anymore... the red pillars are closing in...',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Nowhere left to run. No green door will open for you here.',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Time to join Amy and Sally forever, Cream.',
  },
  {
    speaker: 'cream',
    name: 'CREAM',
    line: '...No... please...',
  },
];

const AC_DUO_VOID_PRE_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'A red void...?! No—Sonic.exe! Why are you blocking the way out?!',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'No Cheese, no Amy, no Sally... Wait—what is that light behind you?!',
  },
];

const AC_DUO_VOID_AMY_DEAD_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'A red void...?! Sonic.exe! Where is Amy?! Didn’t she make it out?!',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Amy already fell. No Warp Ring is coming to save you now, little rabbit.',
  },
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'N-no... Amy...! Please stay back—!!',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Your turn, Cream!!',
  },
];

const AC_DUO_VOID_POST_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'Amy?! You jumped right out of that golden Warp Ring!',
  },
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Cream!! Thank goodness—that Warp Ring caught me in the pit and brought me straight to you!',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Two survivors together in my Red Void?! Fine—I’ll crush BOTH of you at once!',
  },
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Stay right beside me, Cream! Hammer and spin strike—let’s take him down together!',
  },
];

const AC_DUO_SALLY_ARRIVAL_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'Look out, Amy!! Someone else is walking out from the shadows!',
  },
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Sally?! Her eyes and mouth are stitched shut... he’s making her fight both of us!',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Ghh... finish them off, Princess... my loyal puppet won’t let either of you escape...',
  },
  {
    speaker: 'sally_exe',
    name: 'SALLY.EXE',
    line: '......',
  },
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Stay close, Cream! Let’s break past her shield together!',
  },
];

const AC_DUO_FAIL_BEATS: SoloFailBeat[] = [
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'N-no... Cream... get up... I can’t hold my hammer anymore...',
  },
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'Amy... I’m sorry... we were so close to escaping together...',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Even side by side, two little survivors could never stop me.',
  },
];

const CS_DUO_SALLY_AMY_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'This fog is pitch black... Wait—I hear heavy footsteps ahead!',
  },
  {
    speaker: 'amy_exe',
    name: 'AMY.EXE',
    line: 'You made it past the puzzle room, Sally... but Cream isn’t here to save you.',
  },
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Amy?! No—Cream IS still fighting somewhere! Stand down, Amy—I’ll push past you!',
  },
];

const CS_DUO_SALLY_EXE_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Gah—! That kick shoved me straight back! Sonic.exe?!',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'You broke past Amy in the mist... Wait until you see where I stashed your rabbit friend.',
  },
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Don’t you touch Cream! My Sword and Shield won’t break here!',
  },
];

const CS_DUO_REUNION_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'Where am I...? Everything is red... Wait—Miss Sally?!',
  },
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Cream! Thank goodness you’re alive! Sonic.exe vanished me right into this pillar chamber!',
  },
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'I was so scared all alone... Stay together, Miss Sally—something is coming!',
  },
];

const CS_DUO_EXE_VOID_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Reunited in my Red Void at last... how touching, Princess and little rabbit.',
  },
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'You brought me right to my friend—that was your mistake, Sonic.exe!',
  },
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'We aren’t afraid of you anymore! Right, Miss Sally?!',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Brave words! Come try and beat me together—no jumping allowed!',
  },
];

const CS_DUO_FAIL_BEATS: SoloFailBeat[] = [
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Urgh... Cream... stay behind me... my shield won’t hold...',
  },
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'Miss Sally... no... we came all this way together...',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'No Warp Ring is opening for either of you tonight.',
  },
];

const AS_DUO_KIND_FAIR_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Whoa—the puzzle exit didn’t lead outside... I teleported straight into Kind and Fair at midnight!',
  },
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'This rainbow track goes right past the carnival stairs... Maybe those speed-shoe boxes ahead can get me out!',
  },
];

const AS_DUO_SALLY_EXE_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Sonic.exe?! Wait—he just appeared in front of me in this fog... he didn’t even try to kick me!',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'A little princess standing all alone in the dark mist. Let’s test whether that royal shield saves you.',
  },
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Amy is still fighting out there—I won’t let you lay a claw on her!',
  },
];

const AS_DUO_REUNION_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Sally!! The Warp Ring from Kind and Fair dropped me right here! Sonic.exe is already down!',
  },
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Amy! You made it! Wait—stay sharp, something is charging straight at us through the fog!',
  },
];

const AS_DUO_CREAM_MID_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'cream_exe',
    name: 'CREAM.EXE',
    line: 'You two survived without me... so I stayed right here in the dark waiting for both of you.',
  },
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Cream?! Look at her eyes in the fog—she jumped right between us!',
  },
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Stay on the right, Amy—she’s turning toward me now!',
  },
];

const AS_DUO_SIDE_BY_SIDE_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Clear! Now we’re standing side by side, Amy!',
  },
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'My hammer and your sword together—let’s snap Cream.exe out of it and get home!',
  },
];

const AS_DUO_FAIL_BEATS: SoloFailBeat[] = [
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Amy... hold on... the mist is closing in around us...',
  },
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'My hammer... I couldn’t keep up... sorry, Sally...',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'No Warp Ring could carry the two of you out of this fog.',
  },
];

const AS_DUO_AMY_EARLY_FAIL_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'So Amy never made it out of Kind and Fair... That leaves just you in my fog, Princess.',
  },
  {
    speaker: 'cream_exe',
    name: 'CREAM.EXE',
    line: 'Look behind you, Sally! You survived without me—and now we have you cornered on both sides!',
  },
  {
    speaker: 'sally',
    name: 'PRINCESS SALLY',
    line: 'Cream.exe on the left... Sonic.exe on the right... No—I’m completely surrounded!!',
  },
];

const AS_DUO_SALLY_EARLY_FAIL_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'Sally?! No... Sally’s body is lying right there on the ground—and Sonic.exe is already floating in the air!',
  },
  {
    speaker: 'sonic_exe',
    name: 'SONIC.EXE',
    line: 'Your little Warp Ring arrived far too late, Amy Rose. The princess fell before you ever reached the forest.',
  },
  {
    speaker: 'amy',
    name: 'AMY ROSE',
    line: 'You monster!! Stay right where you are—wait... what’s dropping straight above me?!',
  },
];

// Cream Act 1 Easter Egg: Nasty Paradise (inspired by Sally.EXE: Finished Nightmare)
const NASTY_PARADISE_OPEN_LINES: string[] = [
  'Brrr!! Where did that Warp Ring bring me?! Everything is snow, ice roofs, and snowy mountains!',
  'Look—high ground drops into a lower path ahead! I can jump with [Z]! (Press [ENTER] to close)',
];

const NASTY_PARADISE_CREAM_SALLY_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'Miss Sally?! That Warp Ring spat you out here too?! Are you okay?!',
  },
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'Miss Sally...? Why aren’t you saying anything—wait, what’s happening to you?!',
  },
];

const NASTY_PARADISE_RAINBOW_SALLY_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'rainbow_sally',
    name: 'FAKE SALLY',
    line: 'What the?',
  },
  {
    speaker: 'rainbow_sally',
    name: 'FAKE SALLY',
    line: 'Did that little rabbit seriously just jump straight back into that Warp Ring?!',
  },
  {
    speaker: 'rainbow_sally',
    name: 'FAKE SALLY',
    line: 'Ugh... Sonic is going to be furious that she got out of Nasty Paradise...',
  },
];

const CREAM_MEADOW_RETURN_BEATS: ForestIntroBeat[] = [
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'Phew! That Warp Ring brought me right back to Cherrywood Meadow!',
  },
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'Whoever that rainbow Miss Sally was back there... I am NOT going back to the left!',
  },
  {
    speaker: 'cream',
    name: 'CREAM',
    line: 'Cheese and my friends need me—let’s keep heading right!',
  },
];

// Large non-square asymmetric 17x13 1991 Special Stage labyrinth
// G = Red Hazard GOAL (Amy falls -> dead), S = Green Escape GOAL (Amy survives!)
const SPECIAL_MAZE_MAP: string[] = [
  '   BBBBBB        ',
  '  BB....BB       ',
  ' BB..PP..BBBBBB  ',
  'BB..Y.........BB ',
  'B..P..BB..G.B..BB',
  'B.C........Y....B',
  'B...G..P......C.B',
  'BB...B....BB....B',
  ' BBB...Y....G..BB',
  '   BB..PP.....BB ',
  '   BB....B...BB  ',
  '    BB.G..SPBB   ',
  '     BBBBBBBB    ',
];

type AnimatedProp =
  | { type: 'followLight'; light: THREE.PointLight }
  | { type: 'eyeLook'; mesh: THREE.Group; pupil: THREE.Mesh; pupilBaseX: number }
  | { type: 'flickerLights'; lights: THREE.PointLight[] }
  | { type: 'rain'; mesh: THREE.Points }
  | { type: 'snow'; mesh: THREE.Points }
  | { type: 'petals'; mesh: THREE.Points }
  | { type: 'warpRing'; grp: THREE.Group }
  | { type: 'pendulum'; grp: THREE.Group; phase: number }
  | { type: 'greenGoalPulse'; light: THREE.PointLight; mesh: THREE.Mesh }
  | { type: 'ferrisWheel'; grp: THREE.Group; speed: number };

export class SonicEngine {
  private container: HTMLElement;
  private onState: (snap: UIStateSnapshot) => void;
  private onContextLost?: (lost: boolean) => void;
  private isSoftwareGl = false;

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private envTex: THREE.Texture | null = null;
  private levelGroup!: THREE.Group;

  private playerMesh: THREE.Group | null = null;
  private exeMesh: THREE.Group | null = null;
  private sonicMesh: THREE.Group | null = null;
  private boyMeshes: THREE.Group[] = [];
  private animatedProps: AnimatedProp[] = [];
  private disposableTextures: THREE.Texture[] = [];

  // Amy Act 1 Warp Ring + Left-Path Secret + Act 2 Special Stage 1991 + Falling
  private warpRingGroup: THREE.Group | null = null;
  private amyWarpPhase: 'none' | 'stand' | 'jump' | 'white' = 'none';
  private amyWarpTimer = 0;
  private amySecretIndex = 0;
  private amyKickPhase: 'none' | 'zoom' | 'kick' | 'launch' | 'fade_black' = 'none';
  private amyKickTimer = 0;

  private specialMazeGroup: THREE.Group | null = null;
  private specialGoalMeshes: THREE.Mesh[] = [];
  private specialStageTimer = 0;
  private specialGrid: string[] = [];
  private specialCellSize = 2.15;
  private specialBallLocalX = 0;
  private specialBallLocalY = 0;
  private specialBallVx = 0;
  private specialBallVy = 0;
  private specialMazeAngle = 0;
  private specialCamX = 0;
  private specialCamY = 0;
  private specialBounceCooldown = 0;

  private amyFallingPhase: 'black1' | 'fall' | 'black2' = 'black1';
  private amyFallingTimer = 0;
  private blackFadeMode: 'none' | 'out' | 'in' = 'none';

  // Cream Act 2 Mirror Conservatory: fast [T] QTE -> Jump -> Short EXE Chase -> Green Door
  private mirrorWallMesh: THREE.Mesh | null = null;
  private mirrorShatterStep = 0;
  private creamGreenDoorGroup: THREE.Group | null = null;
  private creamQteMode = false;
  private creamMirrorQteDone = false;
  private creamChaseActive = false;
  private creamJumpTimer = 0;
  private creamExeX = 46.8;

  // Sally Act 2 Midnight Snow Forest + 3 Slow-Mo QTEs
  private qteActive = false;
  private qteIndex = 0; // 1, 2, 3
  private qteCompleted = 0;
  private qteMissed = 0;
  private qteTarget: QteKey = 'Q';
  private qteLabel = '';
  private qteTimeLeft = 0;
  private qteDuration = 2.8;
  private qteFeedback = '';
  private qteProjectile: THREE.Group | null = null;
  private qteProjectileCleared = false;
  private dodgeTimer = 0;

  private clock = new THREE.Clock();
  private frameId = 0;
  private disposed = false;
  private timeoutIds: number[] = [];

  // Game progression state
  private screen: ScreenMode = 'TITLE';
  private unlockedIndex = 0;
  private deadVictims: [boolean, boolean, boolean] = [false, false, false];
  private survivedVictims: [boolean, boolean, boolean] = [false, false, false];
  private selectedVictim = 0;
  private currentVictim: 0 | 1 | 2 = 0;
  private currentAct: 1 | 2 = 1;

  // Movement & HUD
  private keys = { left: false, right: false, jump: false };
  private playerX = 0;
  private playerY = 0;
  private playerZ = 0;
  private playerVy = 0;
  private facing = 1;
  private walkCycle = 0;
  private stepTimer = 0;
  private hudSeconds = 0;
  private hudTicker = 0;
  private hudScore = 0;
  private eventTriggered = false;

  // Intro cutscene state (3 Boys alive -> walk away)
  private introIndex = 0;
  private introWalkTimer = 0;
  private introCam = { x: 0, y: 2.7, z: 11.2 };

  // UI Sync fields
  private titleZone = 'PETAL PALACE';
  private titleAct = 'ACT 1';
  private stagePrompt = '';
  private vignetteEye = false;
  private flashOpacity = 0;
  private staticIntensity = 0;

  // Worst Ending & Shared Black/White transitions
  private worstBlackOpacity = 0;
  private whiteFlashOpacity = 0;
  private whiteFlashFading = false;
  private whiteFadeMode: 'none' | 'in_to_select' | 'in_to_ending' = 'none';
  private worstButtonsVisible = false;

  // Solo Route Give Up / Continue + Failed Solo Cutscene state
  private soloContinueCountdown = 10;
  private soloContinueAccum = 0;
  private soloFailVictim: 'amy' | 'cream' | 'sally' | 'amy_cream' | 'cream_sally' | 'amy_sally' | 'trio' = 'amy';
  private soloFailStage: 'boss1' | 'boss2' = 'boss1';
  private soloFailIndex = 0;
  private soloFailFinished = false;
  private soloFailLunging = false;
  private soloFailTimer = 0;

  // ---- AMY SOLO ROUTE FIELDS ----
  private puzzleSwitches: {
    num: 1 | 2 | 3 | 4;
    x: number;
    activated: boolean;
    orb: THREE.Mesh;
    light: THREE.PointLight;
  }[] = [];
  private puzzleNextExpected: 1 | 2 | 3 | 4 = 1;
  private puzzleDoorGroup: THREE.Group | null = null;
  private puzzleDoorOpen = false;
  private puzzleDoorSlide = 0;
  private puzzleNearNum: number | null = null;
  private puzzleMessage = '';
  private soloExitTimer = 0;
  private soloExitPhase: 'door' | 'forest' = 'door';

  private forestIntroIndex = 0;
  private forestApproachDone = false;

  private sallyExeMesh: THREE.Group | null = null;
  private amyHp = 5;
  private amyMaxHp = 5;
  private amyInvuln = 0;
  private hammerSwingTimer = 0;
  private hammerHitDone = false;
  private hammerWaveMesh: THREE.Mesh | null = null;

  private bossHp = 6;
  private bossMaxHp = 6;
  private bossX = 4.5;
  private bossY = 0;
  private bossFacing = -1;
  private bossState = 'guard';
  private bossStateTimer = 0;
  private bossStatusText = '';
  private sallyWaveMesh: THREE.Mesh | null = null;
  private sallyWaveActive = false;
  private sallyWaveX = 0;
  private sallyWaveDir = -1;
  private lastSoloBoss: 'boss1' | 'boss2' = 'boss1';

  // Pit cutscene & Freefall Pit Boss 2 vs Sonic.exe
  private pitCutPhase: 'lay' | 'shake' | 'explode' | 'fall_intro' = 'lay';
  private pitCutTimer = 0;
  private forestFloorGroup: THREE.Group | null = null;
  private pitWallsGroup: THREE.Group | null = null;
  private pitWallSegments: THREE.Group[] = [];
  private pitTelegraphMesh: THREE.Mesh | null = null;
  private pitHazards: { mesh: THREE.Mesh; vx: number; vy: number }[] = [];
  private pitRound = 1;
  private pitDropsDone = 0;
  private pitSubPhase: 'hover' | 'drop' | 'stun' | 'rise' = 'hover';
  private pitDropTargetX = 0;
  private pitExeVy = 0;
  private pitHazardTimer = 0;

  private soloEndingTimer = 0;
  private soloEndingButtonsVisible = false;
  private soloDemoTitle = 'YOU GOT A SOLO!';
  private soloDemoSubtitle = 'You got a solo, but the Solo Route is not here yet!';

  // ---- CREAM SOLO ROUTE FIELDS ----
  private cheeseExeMesh: THREE.Group | null = null;
  private creamOrbMeshes: { mesh: THREE.Mesh; ring: THREE.Mesh; vx: number; vy: number }[] = [];
  private creamPuzzleStep = 0; // index into [2, 3, 1]
  private cheeseVx = 7.4;
  private cheeseVy = 6.2;
  private creamBoss2SubPhase: 'orbs' | 'spindash_prep' | 'spindash' | 'recover' = 'orbs';
  private creamOrbVolleys = 0;

  // ---- SALLY SOLO ROUTE FIELDS ----
  private amyExeMesh: THREE.Group | null = null;
  private creamExeMesh: THREE.Group | null = null;
  private sallyPuzzleStep = 0; // index into [3, 1, 4, 2]
  private shieldActive = false;
  private sallyBoss1Phase: 'amy_prep' | 'amy_dash' | 'cream_prep' | 'cream_swoop' | 'recover' = 'amy_prep';
  private sallyBoss2Phase: 'tp_prep' | 'phantom_slash' | 'shockwave' | 'recover' = 'tp_prep';
  private creamBossX = 24.5;
  private creamBossY = 0;
  private sallyExeCutPhase: 'run' | 'teleport' | 'kick_shove' | 'dialogue' = 'run';
  private sallyExeCutTimer = 0;
  private sallyLastBoss: 'duo' | 'exe' = 'duo';
  private sallyJogTimer = 0;
  private creamSpinDir = 1;
  private creamLastBoss: 'cheese' | 'void' = 'cheese';
  private creamWarpPhase: 'run' | 'leap' | 'white' | 'black' = 'run';
  private creamWarpTimer = 0;
  private creamExitTimer = 0;

  // ---- AMY & CREAM DUO DEMO ROUTE FIELDS ----
  private allyMesh: THREE.Group | null = null;
  private allyX = 0;
  private allyWaveMesh: THREE.Mesh | null = null;
  private acDuoWarpCatchPhase: 'fall' | 'warp_rise' | 'catch' | 'vanish' = 'fall';
  private acDuoWarpCatchTimer = 0;
  private acDuoVoidPhase:
    | 'pre_dialogue'
    | 'warp_appear'
    | 'amy_jump_out'
    | 'warp_vanish'
    | 'post_dialogue'
    | 'amy_dead_dialogue'
    | 'cream_killed'
    | 'cream_killed_black' = 'pre_dialogue';
  private acDuoVoidTimer = 0;
  private acDuoSallyArrPhase: 'walk' | 'dialogue' = 'walk';
  private acDuoSallyArrTimer = 0;
  private acDuoVictoryPhase: 'lay' | 'vanish' | 'walk_left' = 'lay';
  private acDuoVictoryTimer = 0;
  private acDuoFallenEarly: 'cream' | 'amy' | null = null;
  private acDuoAmbushPhase: 'lay' | 'appear' | 'static' | 'black' = 'lay';
  private acDuoAmbushTimer = 0;
  private acDuoLastBoss: 'cream_cheese' | 'amy_sally' | 'amy_pit' | 'team_exe' | 'team_sally' = 'cream_cheese';
  private acDuoExeBossPhase:
    | 'orbs'
    | 'spindash_prep'
    | 'spindash'
    | 'tp_slash_prep'
    | 'tp_slash'
    | 'recover' = 'orbs';

  // ---- CREAM & SALLY DUO DEMO ROUTE FIELDS ----
  private csDuoFallenEarly: 'cream' | 'sally' | null = null;
  private csDuoLastBoss: 'cream_cheese' | 'sally_amy' | 'sally_exe' | 'team_exe' = 'cream_cheese';
  private csDuoVanishPhase: 'lay' | 'vanish_sally' | 'fade_black' = 'lay';
  private csDuoVanishTimer = 0;
  private csDuoVoidPhase:
    | 'fade_in'
    | 'sally_appear'
    | 'reunion_dialogue'
    | 'exe_appear'
    | 'exe_dialogue' = 'fade_in';
  private csDuoVoidTimer = 0;
  private csDuoExeBossPhase:
    | 'orbs'
    | 'spindash_prep'
    | 'spindash'
    | 'tp_slash_prep'
    | 'tp_slash'
    | 'recover' = 'orbs';
  private csDuoWarpPhase:
    | 'exe_lay'
    | 'ring_appear'
    | 'run_to_ring'
    | 'leap'
    | 'exe_wait'
    | 'exe_vanish'
    | 'fade_black' = 'exe_lay';
  private csDuoWarpTimer = 0;
  private csDuoAmbushPhase: 'look' | 'launch' | 'black' = 'look';
  private csDuoAmbushTimer = 0;
  private csDuoFinishPhase: 'appear' | 'finish' | 'black' = 'appear';
  private csDuoFinishTimer = 0;

  // ---- AMY & SALLY DUO DEMO ROUTE FIELDS ----
  private asDuoFallenEarly: 'amy' | 'sally' | null = null;
  private asDuoLastStage: 'kind_fair' | 'sally_exe' | 'team_cream' = 'kind_fair';
  private asDuoKfBoxes: { x: number; mesh: THREE.Group; broken: boolean }[] = [];
  private asDuoKfRolling = false;
  private asDuoKfSpeed = 0;
  private asDuoKfJumpPrompt = false;
  private asDuoKfJumped = false;
  private asDuoKfPierced = false;
  private asDuoKfTimer = 0;
  private asDuoSallyFogPhase: 'walk' | 'exe_appear' | 'dialogue' = 'walk';
  private asDuoSallyFogTimer = 0;
  private asDuoSallyFailPhase:
    | 'walk'
    | 'exe_appear'
    | 'cream_drop'
    | 'look_around'
    | 'dialogue'
    | 'spindash_prep'
    | 'spindash_strike'
    | 'black' = 'walk';
  private asDuoSallyFailTimer = 0;
  private asDuoAmyFailPhase: 'walk_in' | 'dialogue' | 'cream_drop_ball' | 'black' = 'walk_in';
  private asDuoAmyFailTimer = 0;
  private asDuoReunionPhase:
    | 'warp_open'
    | 'amy_jump_out'
    | 'warp_vanish'
    | 'reunion_dialogue'
    | 'cream_rush'
    | 'amy_jump_over'
    | 'cream_mid_dialogue'
    | 'sally_jump_over'
    | 'side_by_side_dialogue' = 'warp_open';
  private asDuoReunionTimer = 0;
  private asDuoCreamBossPhase: 'spin_prep' | 'spin_rush' | 'orb_cast' | 'swoop_prep' | 'swoop' | 'recover' =
    'spin_prep';
  private asDuoWarpPhase: 'cream_lay' | 'ring_appear' | 'run_to_ring' | 'leap' | 'fade_black' = 'cream_lay';
  private asDuoWarpTimer = 0;

  // ---- CREAM ACT 1 EASTER EGG: NASTY PARADISE ----
  private creamNastyParadiseDone = false;
  private creamLeftWarpPhase: 'none' | 'vanish' | 'fade_black' = 'none';
  private creamLeftWarpTimer = 0;
  private npIntroPhase: 'fade_in' | 'ring_appear' | 'spit_out' | 'ring_vanish' = 'fade_in';
  private npIntroTimer = 0;
  private npDialogueActive = false;
  private npDialogueIndex = 0;
  private npSnowballMesh: THREE.Group | null = null;
  private npSnowballX = 28.8;
  private npSnowballR = 0.86;
  private npSnowballHits = 0;
  private npSnowballRolling = false;
  private npSnowballBounceCooldown = 0;
  private npSpikeCooldown = 0;
  private npIceWalls: { x: number; mesh: THREE.Group; broken: boolean }[] = [];
  private npIceShards: { mesh: THREE.Mesh; vx: number; vy: number; vz: number; life: number }[] = [];
  private npFakeSallyMesh: THREE.Group | null = null;
  private npSallyMaterials: THREE.MeshStandardMaterial[] = [];
  private npSallyCutPhase:
    | 'pan_to_ring'
    | 'sally_spit'
    | 'cream_run'
    | 'pre_dialogue'
    | 'rainbow_glitch'
    | 'cream_escape_jump'
    | 'sally_what_the'
    | 'fade_black' = 'pan_to_ring';
  private npSallyCutTimer = 0;
  private npSallyGlitching = false;
  private creamReturnPhase: 'fade_in' | 'spit_out' | 'ring_vanish' | 'dialogue' = 'fade_in';
  private creamReturnTimer = 0;

  // ---- GIRLS TRIO ROUTE (REVISED CANON BEST ENDING) ----
  private trioActiveChar: 0 | 1 | 2 = 2; // 0=Amy, 1=Cream, 2=Sally
  private trioHp = 6;
  private trioMaxHp = 6;
  private trioInvuln = 0;
  private trioFailStage: TrioFailStage = 'corridor';
  private trioActionHint = '';
  private trioDialogueIndex = 0;
  private trioGirlMeshes: (THREE.Group | null)[] = [null, null, null];
  private trioGirlPos: { x: number; y: number; vy: number; facing: number; attackTimer: number; aiTimer: number }[] = [
    { x: 0, y: 0, vy: 0, facing: 1, attackTimer: 0, aiTimer: 0.4 },
    { x: 0, y: 0, vy: 0, facing: 1, attackTimer: 0, aiTimer: 0.7 },
    { x: 0, y: 0, vy: 0, facing: 1, attackTimer: 0, aiTimer: 0.5 },
  ];
  private trioHeroShots: { mesh: THREE.Mesh; vx: number; vy: number; life: number }[] = [];
  private trioRoofMesh: THREE.Mesh | null = null;
  private trioRoofY = 6.2;
  private trioCorridorSpikes: number[] = [];
  private trioCorridorPhase: 'fade_in' | 'play' | 'warp_in' | 'fade_black' = 'fade_in';
  private trioCorridorTimer = 0;
  private trioSallyWarpPhase: 'walk_in' | 'dialogue' | 'leap' | 'fade_black' = 'walk_in';
  private trioSallyWarpTimer = 0;
  private trioVoidWalkPhase: 'fade_in' | 'dialogue' | 'play' = 'fade_in';
  private trioVoidWalkTimer = 0;
  private trioVoidReunionPhase:
    | 'cream_meet'
    | 'warp_appear'
    | 'sally_jump_out'
    | 'sally_dialogue'
    | 'exe_appear'
    | 'exe_dialogue'
    | 'corridor_fail_no_ring'
    | 'corridor_fail_exe_appear'
    | 'corridor_fail_exe_dialogue'
    | 'corridor_fail_sally_drop'
    | 'corridor_fail_sally_drop_land'
    | 'corridor_fail_sally_dialogue'
    | 'corridor_fail_exe_teleport_cream'
    | 'corridor_fail_fade_black' = 'cream_meet';
  private trioVoidReunionTimer = 0;
  private trioSallyDeadInCorridor = false;
  private trioCorridorDuoFailed = false;
  private trioScatteredHammer: THREE.Group | null = null;
  private trioHammerScatterTimer = 0;
  private trioBoss1KillTimer = 0;
  private trioBoss1KillFlags: [boolean, boolean, boolean] = [false, false, false];
  private trioBoss2FailPhase:
    | 'cream_shocked_wait'
    | 'exe_kill_cream'
    | 'boys_drop_behind'
    | 'exe_turn_around'
    | 'boys_dialogue'
    | 'exe_kill_tails_knux'
    | 'robotnik_chat'
    | 'exe_kill_robotnik'
    | 'fade_black' = 'cream_shocked_wait';
  private trioBoss2FailTimer = 0;
  private trioBoss2KillBoysFlags: [boolean, boolean] = [false, false];
  private trioBubbleOrbGlow: THREE.Mesh | null = null;
  private trioBossPhase: 'orbs' | 'spindash_prep' | 'spindash' | 'slam_prep' | 'slam' | 'recover' = 'orbs';
  private trioBoss1EndPhase: 'none' | 'ring_appear' | 'suck_in' | 'ring_vanish' | 'fade_black' = 'none';
  private trioBoss1EndTimer = 0;
  private trioNghPhase: 'fade_in' | 'spit_out' | 'arrival_dialogue' | 'exe_appear' | 'exe_dialogue' = 'fade_in';
  private trioNghTimer = 0;
  private trioBoysRescuePhase:
    | 'post_dialogue'
    | 'raise_hand'
    | 'in_bubbles'
    | 'exe_crush_windup'
    | 'tails_dropdash'
    | 'boys_land'
    | 'boys_dialogue'
    | 'pop_bubbles'
    | 'pop_dialogue' = 'post_dialogue';
  private trioBoysRescueTimer = 0;
  private trioBubbleMeshes: THREE.Group[] = [];
  private trioBoysHelperTimer = 0;
  private trioEndingWalkPhase: 'exe_vanish' | 'dialogue' | 'walk_away' | 'fade_black' = 'exe_vanish';
  private trioEndingWalkTimer = 0;
  private trioExeWarpRing: THREE.Group | null = null;

  constructor(
    container: HTMLElement,
    onState: (snap: UIStateSnapshot) => void,
    onContextLost?: (lost: boolean) => void,
  ) {
    this.container = container;
    this.onState = onState;
    this.onContextLost = onContextLost;
    this.initThree();
    this.emit();
    this.startLoop();
  }

  private detectSoftwareWebGL(): boolean {
    try {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    } catch {
      return true;
    }
  }

  private initThree() {
    this.isSoftwareGl = this.detectSoftwareWebGL();
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.setPixelRatio(
      this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
    this.renderer.setSize(w, h);
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x050000);
    this.camera = new THREE.PerspectiveCamera(44, w / Math.max(1, h), 0.1, 300);
    this.camera.position.set(0, 3.2, 13.5);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environment = this.envTex;
    pmrem.dispose();

    this.levelGroup = new THREE.Group();
    this.scene.add(this.levelGroup);

    window.addEventListener('resize', this.handleResize);
    this.renderer.domElement.addEventListener('webglcontextlost', this.handleContextLost);
    this.renderer.domElement.addEventListener('webglcontextrestored', this.handleContextRestored);
  }

  private handleResize = () => {
    if (this.disposed) return;
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    const aspect = w / Math.max(1, h);
    this.camera.fov = aspect < 0.85 ? 56 : 44;
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  };

  private handleContextLost = (e: Event) => {
    e.preventDefault();
    this.onContextLost?.(true);
  };

  private handleContextRestored = () => {
    this.onContextLost?.(false);
  };

  private later(fn: () => void, ms: number) {
    const id = window.setTimeout(() => {
      if (!this.disposed) fn();
    }, ms);
    this.timeoutIds.push(id);
  }

  private clearTimers() {
    this.timeoutIds.forEach((id) => clearTimeout(id));
    this.timeoutIds = [];
  }

  private trackTex<T extends THREE.Texture>(tex: T): T {
    this.disposableTextures.push(tex);
    return tex;
  }

  private emit() {
    const beat = INTRO_BEATS[Math.min(this.introIndex, INTRO_BEATS.length - 1)];
    const secretBeat = AMY_SECRET_BEATS[Math.min(this.amySecretIndex, AMY_SECRET_BEATS.length - 1)];
    let activeBeat: ForestIntroBeat =
      SALLY_BOSS_INTRO_BEATS[Math.min(this.forestIntroIndex, SALLY_BOSS_INTRO_BEATS.length - 1)];
    let activeTotal = SALLY_BOSS_INTRO_BEATS.length;
    if (
      this.screen === 'CREAM_SOLO_CHEESE_INTRO' ||
      this.screen === 'AC_DUO_CHEESE_INTRO' ||
      this.screen === 'CS_DUO_CHEESE_INTRO'
    ) {
      activeBeat = CREAM_CHEESE_BEATS[Math.min(this.forestIntroIndex, CREAM_CHEESE_BEATS.length - 1)];
      activeTotal = CREAM_CHEESE_BEATS.length;
    } else if (this.screen === 'CREAM_SOLO_VOID_INTRO') {
      activeBeat = CREAM_VOID_BEATS[Math.min(this.forestIntroIndex, CREAM_VOID_BEATS.length - 1)];
      activeTotal = CREAM_VOID_BEATS.length;
    } else if (this.screen === 'SALLY_SOLO_DUO_INTRO') {
      activeBeat = SALLY_DUO_INTRO_BEATS[Math.min(this.forestIntroIndex, SALLY_DUO_INTRO_BEATS.length - 1)];
      activeTotal = SALLY_DUO_INTRO_BEATS.length;
    } else if (this.screen === 'CS_DUO_SALLY_AMY_INTRO') {
      if (this.csDuoFallenEarly === 'cream') {
        activeBeat = SALLY_DUO_INTRO_BEATS[Math.min(this.forestIntroIndex, SALLY_DUO_INTRO_BEATS.length - 1)];
        activeTotal = SALLY_DUO_INTRO_BEATS.length;
      } else {
        activeBeat = CS_DUO_SALLY_AMY_BEATS[Math.min(this.forestIntroIndex, CS_DUO_SALLY_AMY_BEATS.length - 1)];
        activeTotal = CS_DUO_SALLY_AMY_BEATS.length;
      }
    } else if (this.screen === 'SALLY_SOLO_EXE_INTRO') {
      activeBeat = SALLY_EXE_INTRO_BEATS[Math.min(this.forestIntroIndex, SALLY_EXE_INTRO_BEATS.length - 1)];
      activeTotal = SALLY_EXE_INTRO_BEATS.length;
    } else if (this.screen === 'CS_DUO_SALLY_EXE_INTRO') {
      activeBeat = CS_DUO_SALLY_EXE_BEATS[Math.min(this.forestIntroIndex, CS_DUO_SALLY_EXE_BEATS.length - 1)];
      activeTotal = CS_DUO_SALLY_EXE_BEATS.length;
    } else if (this.screen === 'AC_DUO_CREAM_VOID_ARRIVAL') {
      if (this.acDuoVoidPhase === 'pre_dialogue') {
        activeBeat = AC_DUO_VOID_PRE_BEATS[Math.min(this.forestIntroIndex, AC_DUO_VOID_PRE_BEATS.length - 1)];
        activeTotal = AC_DUO_VOID_PRE_BEATS.length;
      } else if (this.acDuoVoidPhase === 'amy_dead_dialogue') {
        activeBeat =
          AC_DUO_VOID_AMY_DEAD_BEATS[Math.min(this.forestIntroIndex, AC_DUO_VOID_AMY_DEAD_BEATS.length - 1)];
        activeTotal = AC_DUO_VOID_AMY_DEAD_BEATS.length;
      } else {
        activeBeat = AC_DUO_VOID_POST_BEATS[Math.min(this.forestIntroIndex, AC_DUO_VOID_POST_BEATS.length - 1)];
        activeTotal = AC_DUO_VOID_POST_BEATS.length;
      }
    } else if (this.screen === 'AC_DUO_SALLY_ARRIVAL') {
      activeBeat = AC_DUO_SALLY_ARRIVAL_BEATS[Math.min(this.forestIntroIndex, AC_DUO_SALLY_ARRIVAL_BEATS.length - 1)];
      activeTotal = AC_DUO_SALLY_ARRIVAL_BEATS.length;
    } else if (this.screen === 'CS_DUO_VOID_REUNION') {
      if (this.csDuoVoidPhase === 'reunion_dialogue') {
        activeBeat = CS_DUO_REUNION_BEATS[Math.min(this.forestIntroIndex, CS_DUO_REUNION_BEATS.length - 1)];
        activeTotal = CS_DUO_REUNION_BEATS.length;
      } else {
        activeBeat = CS_DUO_EXE_VOID_BEATS[Math.min(this.forestIntroIndex, CS_DUO_EXE_VOID_BEATS.length - 1)];
        activeTotal = CS_DUO_EXE_VOID_BEATS.length;
      }
    } else if (this.screen === 'AS_DUO_KIND_AND_FAIR_INTRO') {
      activeBeat = AS_DUO_KIND_FAIR_BEATS[Math.min(this.forestIntroIndex, AS_DUO_KIND_FAIR_BEATS.length - 1)];
      activeTotal = AS_DUO_KIND_FAIR_BEATS.length;
    } else if (this.screen === 'AS_DUO_SALLY_FOG_INTRO') {
      activeBeat = AS_DUO_SALLY_EXE_BEATS[Math.min(this.forestIntroIndex, AS_DUO_SALLY_EXE_BEATS.length - 1)];
      activeTotal = AS_DUO_SALLY_EXE_BEATS.length;
    } else if (this.screen === 'AS_DUO_SALLY_AMBUSH_FAIL') {
      activeBeat =
        AS_DUO_AMY_EARLY_FAIL_BEATS[Math.min(this.forestIntroIndex, AS_DUO_AMY_EARLY_FAIL_BEATS.length - 1)];
      activeTotal = AS_DUO_AMY_EARLY_FAIL_BEATS.length;
    } else if (this.screen === 'AS_DUO_AMY_AMBUSH_FAIL') {
      activeBeat =
        AS_DUO_SALLY_EARLY_FAIL_BEATS[Math.min(this.forestIntroIndex, AS_DUO_SALLY_EARLY_FAIL_BEATS.length - 1)];
      activeTotal = AS_DUO_SALLY_EARLY_FAIL_BEATS.length;
    } else if (this.screen === 'AS_DUO_REUNION_CUTSCENE') {
      if (this.asDuoReunionPhase === 'reunion_dialogue') {
        activeBeat = AS_DUO_REUNION_BEATS[Math.min(this.forestIntroIndex, AS_DUO_REUNION_BEATS.length - 1)];
        activeTotal = AS_DUO_REUNION_BEATS.length;
      } else if (this.asDuoReunionPhase === 'cream_mid_dialogue') {
        activeBeat = AS_DUO_CREAM_MID_BEATS[Math.min(this.forestIntroIndex, AS_DUO_CREAM_MID_BEATS.length - 1)];
        activeTotal = AS_DUO_CREAM_MID_BEATS.length;
      } else {
        activeBeat = AS_DUO_SIDE_BY_SIDE_BEATS[Math.min(this.forestIntroIndex, AS_DUO_SIDE_BY_SIDE_BEATS.length - 1)];
        activeTotal = AS_DUO_SIDE_BY_SIDE_BEATS.length;
      }
    } else if (this.screen === 'NASTY_PARADISE_SALLY_CUTSCENE') {
      if (this.npSallyCutPhase === 'sally_what_the') {
        activeBeat =
          NASTY_PARADISE_RAINBOW_SALLY_BEATS[
            Math.min(this.forestIntroIndex, NASTY_PARADISE_RAINBOW_SALLY_BEATS.length - 1)
          ];
        activeTotal = NASTY_PARADISE_RAINBOW_SALLY_BEATS.length;
      } else {
        activeBeat =
          NASTY_PARADISE_CREAM_SALLY_BEATS[
            Math.min(this.forestIntroIndex, NASTY_PARADISE_CREAM_SALLY_BEATS.length - 1)
          ];
        activeTotal = NASTY_PARADISE_CREAM_SALLY_BEATS.length;
      }
    } else if (this.screen === 'CREAM_MEADOW_RETURN') {
      activeBeat =
        CREAM_MEADOW_RETURN_BEATS[Math.min(this.forestIntroIndex, CREAM_MEADOW_RETURN_BEATS.length - 1)];
      activeTotal = CREAM_MEADOW_RETURN_BEATS.length;
    }

    const isCreamPuzzle =
      this.screen === 'CREAM_SOLO_PUZZLE' ||
      this.screen === 'AC_DUO_CREAM_PUZZLE' ||
      this.screen === 'CS_DUO_CREAM_PUZZLE';
    const isSallyPuzzle =
      this.screen === 'SALLY_SOLO_PUZZLE' ||
      this.screen === 'CS_DUO_SALLY_PUZZLE' ||
      this.screen === 'AS_DUO_SALLY_PUZZLE';
    let bossName = 'SALLY.EXE';
    if (
      this.screen === 'AMY_SOLO_BOSS_2' ||
      this.screen === 'CREAM_SOLO_BOSS_2' ||
      this.screen === 'SALLY_SOLO_BOSS_2' ||
      this.screen === 'AC_DUO_AMY_BOSS_2' ||
      this.screen === 'AC_DUO_TEAM_BOSS_EXE' ||
      this.screen === 'CS_DUO_SALLY_BOSS_2' ||
      this.screen === 'CS_DUO_TEAM_BOSS_EXE' ||
      this.screen === 'AS_DUO_SALLY_BOSS_EXE'
    ) {
      bossName = 'SONIC.EXE';
    } else if (
      this.screen === 'CREAM_SOLO_BOSS_1' ||
      this.screen === 'AC_DUO_CREAM_BOSS_1' ||
      this.screen === 'CS_DUO_CREAM_BOSS_1'
    ) {
      bossName = 'CHEESE.EXE';
    } else if (this.screen === 'AS_DUO_TEAM_BOSS_CREAM') {
      bossName = 'CREAM.EXE';
    } else if (this.screen === 'SALLY_SOLO_BOSS_1') {
      bossName = this.bossHp > 4 ? 'AMY.EXE & CREAM.EXE' : 'CREAM.EXE';
    } else if (this.screen === 'CS_DUO_SALLY_BOSS_1') {
      if (this.csDuoFallenEarly === 'cream') {
        bossName = this.bossHp > 4 ? 'AMY.EXE & CREAM.EXE' : 'CREAM.EXE';
      } else {
        bossName = 'AMY.EXE';
      }
    }

    const acDuoDialogueActive =
      (this.screen === 'AC_DUO_CREAM_VOID_ARRIVAL' &&
        (this.acDuoVoidPhase === 'pre_dialogue' ||
          this.acDuoVoidPhase === 'post_dialogue' ||
          this.acDuoVoidPhase === 'amy_dead_dialogue')) ||
      (this.screen === 'AC_DUO_SALLY_ARRIVAL' && this.acDuoSallyArrPhase === 'dialogue');

    const csDuoDialogueActive =
      (this.screen === 'CS_DUO_SALLY_AMY_INTRO' && this.forestApproachDone) ||
      (this.screen === 'CS_DUO_SALLY_EXE_INTRO' && this.sallyExeCutPhase === 'dialogue') ||
      (this.screen === 'CS_DUO_VOID_REUNION' &&
        (this.csDuoVoidPhase === 'reunion_dialogue' || this.csDuoVoidPhase === 'exe_dialogue'));

    const asDuoDialogueActive =
      this.screen === 'AS_DUO_KIND_AND_FAIR_INTRO' ||
      (this.screen === 'AS_DUO_SALLY_FOG_INTRO' && this.asDuoSallyFogPhase === 'dialogue') ||
      (this.screen === 'AS_DUO_SALLY_AMBUSH_FAIL' && this.asDuoSallyFailPhase === 'dialogue') ||
      (this.screen === 'AS_DUO_AMY_AMBUSH_FAIL' && this.asDuoAmyFailPhase === 'dialogue') ||
      (this.screen === 'AS_DUO_REUNION_CUTSCENE' &&
        (this.asDuoReunionPhase === 'reunion_dialogue' ||
          this.asDuoReunionPhase === 'cream_mid_dialogue' ||
          this.asDuoReunionPhase === 'side_by_side_dialogue'));

    const failBeats = this.getCurrentSoloFailBeats();
    const failBeat = failBeats[Math.min(this.soloFailIndex, failBeats.length - 1)];
    const trioBeat = this.getCurrentTrioDialogueBeat();
    const trioCanJump =
      this.screen === 'TRIO_PUZZLE_AMY' ||
      this.screen === 'TRIO_PUZZLE_CREAM' ||
      this.screen === 'TRIO_PUZZLE_SALLY' ||
      this.screen === 'TRIO_SALLY_CORRIDOR' ||
      (this.screen === 'TRIO_AMY_VOID_WALK' && this.trioVoidWalkPhase === 'play') ||
      (this.screen === 'TRIO_BOSS_1_VOID' && this.trioBoss1EndPhase === 'none') ||
      this.screen === 'TRIO_BOSS_2_NGH' ||
      this.screen === 'TRIO_BOSS_3_FINALE';
    const trioLevelName =
      this.screen === 'TRIO_PUZZLE_AMY'
        ? 'TRIO PUZZLE 1 · AMY (1-2-3)'
        : this.screen === 'TRIO_PUZZLE_CREAM'
          ? 'TRIO PUZZLE 2 · CREAM (2-3-1)'
          : this.screen === 'TRIO_PUZZLE_SALLY'
            ? 'TRIO PUZZLE 3 · SALLY (3-1-4-2)'
            : this.screen === 'TRIO_SALLY_WARP_INTRO' || this.screen === 'TRIO_SALLY_CORRIDOR'
              ? 'CLOSING RED-BLACK CORRIDOR · SALLY'
              : this.screen === 'TRIO_AMY_VOID_WALK' ||
                  this.screen === 'TRIO_VOID_REUNION' ||
                  this.screen === 'TRIO_BOSS_1_VOID'
                ? 'RED VOID · THREE GIRLS VS SONIC.EXE'
                : this.screen === 'TRIO_NGH_INTRO' ||
                    this.screen === 'TRIO_BOSS_2_NGH' ||
                    this.screen === 'TRIO_BOYS_RESCUE'
                  ? 'NIGHT GREEN HILL · AMY VS SONIC.EXE'
                  : 'NIGHT GREEN HILL FINALE · 6 HEROES VS SONIC.EXE';
    const trioRoofPercent =
      this.screen === 'TRIO_SALLY_CORRIDOR'
        ? Math.max(0, Math.min(100, Math.round(((6.2 - this.trioRoofY) / (6.2 - 1.25)) * 100)))
        : 0;

    this.onState({
      screen: this.screen,
      unlockedIndex: this.unlockedIndex,
      deadVictims: [...this.deadVictims] as [boolean, boolean, boolean],
      survivedVictims: [...this.survivedVictims] as [boolean, boolean, boolean],
      selectedVictim: this.selectedVictim,
      currentVictim: this.currentVictim,
      currentAct: this.currentAct,
      hudSeconds: this.hudSeconds,
      hudScore: this.hudScore,
      titleZone: this.titleZone,
      titleAct: this.titleAct,
      stagePrompt: this.stagePrompt,
      vignetteEye: this.vignetteEye,
      flashOpacity: this.flashOpacity,
      staticIntensity: this.staticIntensity,
      introSpeaker: beat.speaker,
      introSpeakerName: beat.name,
      introLine: beat.line,
      introStep: this.introIndex + 1,
      introTotal: INTRO_BEATS.length,
      worstBlackOpacity: this.worstBlackOpacity,
      whiteFlashOpacity: this.whiteFlashOpacity,
      worstButtonsVisible: this.worstButtonsVisible,
      specialStageActive: this.screen === 'PLAYING' && this.currentVictim === 0 && this.currentAct === 2,
      qteActive: this.qteActive,
      qteTarget: this.qteTarget,
      qteLabel: this.qteLabel,
      qteRatio: this.qteDuration > 0 ? Math.max(0, Math.min(1, this.qteTimeLeft / this.qteDuration)) : 0,
      qteIndex: this.qteIndex,
      qteFeedback: this.qteFeedback,
      qteFastMode: this.creamQteMode,
      amySecretSpeaker: secretBeat.speaker,
      amySecretSpeakerName: secretBeat.name,
      amySecretLine: secretBeat.line,
      amySecretStep: this.amySecretIndex + 1,
      amySecretTotal: AMY_SECRET_BEATS.length,
      puzzleProgress: isSallyPuzzle || this.screen === 'TRIO_PUZZLE_SALLY'
        ? this.sallyPuzzleStep
        : isCreamPuzzle || this.screen === 'TRIO_PUZZLE_CREAM'
          ? this.creamPuzzleStep
          : this.puzzleNextExpected - 1,
      puzzleDoorOpen: this.puzzleDoorOpen,
      puzzleNearNum: this.puzzleNearNum,
      puzzleMessage: this.puzzleMessage,
      forestSpeaker: activeBeat.speaker,
      forestSpeakerName: activeBeat.name,
      forestLine: activeBeat.line,
      forestStep: this.forestIntroIndex + 1,
      forestTotal: activeTotal,
      amyHp: this.amyHp,
      amyMaxHp: this.amyMaxHp,
      bossHp: this.bossHp,
      bossMaxHp: this.bossMaxHp,
      bossName,
      bossRound: this.pitRound,
      bossVulnerable:
        ((this.screen === 'AMY_SOLO_BOSS_1' || this.screen === 'AC_DUO_AMY_BOSS_1') &&
          this.bossState === 'recover') ||
        ((this.screen === 'AMY_SOLO_BOSS_2' || this.screen === 'AC_DUO_AMY_BOSS_2') &&
          this.pitSubPhase === 'stun') ||
        ((this.screen === 'CREAM_SOLO_BOSS_1' ||
          this.screen === 'AC_DUO_CREAM_BOSS_1' ||
          this.screen === 'CS_DUO_CREAM_BOSS_1') &&
          this.bossState === 'stop') ||
        (this.screen === 'CREAM_SOLO_BOSS_2' && this.creamBoss2SubPhase === 'recover') ||
        ((this.screen === 'SALLY_SOLO_BOSS_1' || this.screen === 'CS_DUO_SALLY_BOSS_1') &&
          this.sallyBoss1Phase === 'recover') ||
        ((this.screen === 'SALLY_SOLO_BOSS_2' ||
          this.screen === 'CS_DUO_SALLY_BOSS_2' ||
          this.screen === 'AS_DUO_SALLY_BOSS_EXE') &&
          this.sallyBoss2Phase === 'recover') ||
        (this.screen === 'AC_DUO_TEAM_BOSS_EXE' && this.acDuoExeBossPhase === 'recover') ||
        (this.screen === 'AC_DUO_TEAM_BOSS_SALLY' && this.bossState === 'recover') ||
        (this.screen === 'CS_DUO_TEAM_BOSS_EXE' && this.csDuoExeBossPhase === 'recover') ||
        (this.screen === 'AS_DUO_TEAM_BOSS_CREAM' && this.asDuoCreamBossPhase === 'recover') ||
        ((this.screen === 'TRIO_BOSS_1_VOID' ||
          this.screen === 'TRIO_BOSS_2_NGH' ||
          this.screen === 'TRIO_BOSS_3_FINALE') &&
          this.trioBossPhase === 'recover'),
      bossStatusText: this.bossStatusText,
      shieldActive: this.shieldActive,
      acDuoDialogueActive,
      acDuoFallenEarly: this.acDuoFallenEarly,
      csDuoDialogueActive,
      csDuoFallenEarly: this.csDuoFallenEarly,
      asDuoDialogueActive,
      asDuoFallenEarly: this.asDuoFallenEarly,
      kindAndFairJumpPrompt: this.asDuoKfJumpPrompt,
      kindAndFairRolling: this.asDuoKfRolling,
      npDialogueActive: this.screen === 'NASTY_PARADISE_PLAY' && this.npDialogueActive,
      npDialogueLine:
        NASTY_PARADISE_OPEN_LINES[Math.min(this.npDialogueIndex, NASTY_PARADISE_OPEN_LINES.length - 1)],
      npDialogueStep: this.npDialogueIndex + 1,
      npDialogueTotal: NASTY_PARADISE_OPEN_LINES.length,
      npSnowballHits: this.npSnowballHits,
      npCutsceneDialogueActive:
        this.screen === 'NASTY_PARADISE_SALLY_CUTSCENE' &&
        (this.npSallyCutPhase === 'pre_dialogue' || this.npSallyCutPhase === 'sally_what_the'),
      creamReturnDialogueActive:
        this.screen === 'CREAM_MEADOW_RETURN' && this.creamReturnPhase === 'dialogue',
      soloEndingButtonsVisible: this.soloEndingButtonsVisible,
      soloDemoTitle: this.soloDemoTitle,
      soloDemoSubtitle: this.soloDemoSubtitle,
      soloContinueCountdown: this.soloContinueCountdown,
      soloFailVictim: this.soloFailVictim,
      soloFailSpeaker: failBeat.speaker,
      soloFailSpeakerName: failBeat.name,
      soloFailLine: failBeat.line,
      soloFailStep: this.soloFailIndex + 1,
      soloFailTotal: failBeats.length,
      soloFailFinished: this.soloFailFinished,
      trioActiveChar: this.trioActiveChar,
      trioHp: this.trioHp,
      trioMaxHp: this.trioMaxHp,
      trioDialogueActive: trioBeat !== null,
      trioDialogueSpeaker: trioBeat ? trioBeat.beat.speaker : 'sally',
      trioDialogueSpeakerName: trioBeat ? trioBeat.beat.name : '',
      trioDialogueLine: trioBeat ? trioBeat.beat.line : '',
      trioDialogueStep: this.trioDialogueIndex + 1,
      trioDialogueTotal: trioBeat ? trioBeat.total : 1,
      trioLevelName,
      trioActionHint: this.trioActionHint,
      trioCanSwitch: this.screen === 'TRIO_BOSS_3_FINALE',
      trioCanJump,
      trioCanShield:
        this.screen === 'TRIO_BOSS_1_VOID' ||
        (this.screen === 'TRIO_BOSS_3_FINALE' && this.trioActiveChar === 2),
      trioRoofPercent,
      trioFailStage: this.trioFailStage,
      trioCorridorDuoFailed: this.trioCorridorDuoFailed,
    });
  }

  private getCurrentSoloFailBeats(): {
    speaker:
      | 'amy'
      | 'cream'
      | 'sally'
      | 'sally_exe'
      | 'cheese_exe'
      | 'sonic_exe'
      | 'amy_exe'
      | 'cream_exe'
      | 'tails'
      | 'knuckles'
      | 'eggman';
    name: string;
    line: string;
  }[] {
    if (this.soloFailVictim === 'trio') {
      return getTrioFailBeats(this.trioFailStage);
    }
    if (this.soloFailVictim === 'amy_sally') {
      return AS_DUO_FAIL_BEATS;
    }
    if (this.soloFailVictim === 'amy_cream') {
      return this.acDuoFallenEarly === 'cream' ? AMY_FAIL_BOSS1_BEATS : AC_DUO_FAIL_BEATS;
    }
    if (this.soloFailVictim === 'cream_sally') {
      return this.csDuoFallenEarly === 'cream' ? SALLY_FAIL_BOSS1_BEATS : CS_DUO_FAIL_BEATS;
    }
    if (this.soloFailVictim === 'amy') {
      return this.soloFailStage === 'boss1' ? AMY_FAIL_BOSS1_BEATS : AMY_FAIL_BOSS2_BEATS;
    }
    if (this.soloFailVictim === 'sally') {
      return this.soloFailStage === 'boss1' ? SALLY_FAIL_BOSS1_BEATS : SALLY_FAIL_BOSS2_BEATS;
    }
    return this.soloFailStage === 'boss1' ? CREAM_FAIL_BOSS1_BEATS : CREAM_FAIL_BOSS2_BEATS;
  }

  private flash(op = 0.75, dur = 120) {
    this.flashOpacity = op;
    this.emit();
    this.later(() => {
      this.flashOpacity = 0;
      this.emit();
    }, dur);
  }

  private setStatic(intensity: number) {
    this.staticIntensity = Math.max(0, Math.min(0.95, intensity));
    this.emit();
  }

  public setKey(key: 'left' | 'right' | 'jump', pressed: boolean) {
    // Strictly NO jumping in Solo/Duo routes — jumping [Z] IS enabled in Girls Trio Route!
    if (key === 'jump') {
      const canTrioJump =
        this.screen === 'TRIO_PUZZLE_AMY' ||
        this.screen === 'TRIO_PUZZLE_CREAM' ||
        this.screen === 'TRIO_PUZZLE_SALLY' ||
        this.screen === 'TRIO_SALLY_CORRIDOR' ||
        (this.screen === 'TRIO_AMY_VOID_WALK' && this.trioVoidWalkPhase === 'play') ||
        (this.screen === 'TRIO_BOSS_1_VOID' && this.trioBoss1EndPhase === 'none') ||
        this.screen === 'TRIO_BOSS_2_NGH' ||
        this.screen === 'TRIO_BOSS_3_FINALE';
      this.keys.jump = canTrioJump ? pressed : false;
      return;
    }
    this.keys[key] = pressed;
  }

  private clearLevel() {
    this.levelGroup.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      if (mesh.material) {
        if (Array.isArray(mesh.material)) mesh.material.forEach((m) => m.dispose());
        else mesh.material.dispose();
      }
    });
    this.disposableTextures.forEach((t) => t.dispose());
    this.disposableTextures = [];

    while (this.levelGroup.children.length > 0) {
      this.levelGroup.remove(this.levelGroup.children[0]);
    }
    this.animatedProps = [];
    this.playerMesh = null;
    this.allyMesh = null;
    this.allyWaveMesh = null;
    this.exeMesh = null;
    this.sonicMesh = null;
    this.sallyExeMesh = null;
    this.cheeseExeMesh = null;
    this.amyExeMesh = null;
    this.creamExeMesh = null;
    this.creamOrbMeshes = [];
    this.boyMeshes = [];
    this.warpRingGroup = null;
    this.specialMazeGroup = null;
    this.specialGoalMeshes = [];
    this.mirrorWallMesh = null;
    this.creamGreenDoorGroup = null;
    this.qteProjectile = null;
    this.puzzleSwitches = [];
    this.puzzleDoorGroup = null;
    this.hammerWaveMesh = null;
    this.sallyWaveMesh = null;
    this.forestFloorGroup = null;
    this.pitWallsGroup = null;
    this.pitWallSegments = [];
    this.pitTelegraphMesh = null;
    this.pitHazards = [];
    this.npSnowballMesh = null;
    this.npIceWalls = [];
    this.npIceShards = [];
    this.npFakeSallyMesh = null;
    this.npSallyMaterials = [];
    this.trioGirlMeshes = [null, null, null];
    this.trioHeroShots = [];
    this.trioRoofMesh = null;
    this.trioCorridorSpikes = [];
    this.trioBubbleMeshes = [];
    this.trioExeWarpRing = null;
    this.trioScatteredHammer = null;
    this.trioBubbleOrbGlow = null;
    this.shieldActive = false;
    this.scene.fog = null;
    this.vignetteEye = false;
    this.setStatic(0);
    this.flashOpacity = 0;
  }

  private buildVictimModel(idx: 0 | 1 | 2): THREE.Group {
    if (idx === 0) return buildAmy();
    if (idx === 1) return buildCream();
    return buildSally();
  }

  private setSpinBallMode(mesh: THREE.Group, spinning: boolean) {
    const u = mesh.userData as CharacterUserData;
    if (u.bodyGroup) u.bodyGroup.visible = !spinning;
    if (u.spinBall) u.spinBall.visible = spinning;
  }

  private applyGirlJumpPose(
    mesh: THREE.Group,
    girl: 0 | 1 | 2,
    airborne: boolean,
    dt: number,
    isCreamHovering = false,
  ) {
    const u = mesh.userData as CharacterUserData;
    if (!u) return;
    if (girl === 0 || girl === 1) {
      // Amy & Cream turn into a spinning ball when jumping (Cream uncurls when actively ear-hovering in Finale)
      const useSpinBall = airborne && !isCreamHovering;
      this.setSpinBallMode(mesh, useSpinBall);
      if (useSpinBall && u.spinBall) {
        u.spinBall.rotation.z -= dt * 28;
      }
      if (u.headGroup) u.headGroup.rotation.z *= 0.72;
      return;
    }
    // Sally does NOT turn into a ball: she raises her head up, arms up, and legs raised back!
    this.setSpinBallMode(mesh, false);
    if (airborne) {
      if (u.headGroup) u.headGroup.rotation.z = 0.45;
      if (u.armL) u.armL.rotation.set(0, 0, 2.75);
      if (u.armR) u.armR.rotation.set(0, 0, 2.75);
      if (u.legL) u.legL.rotation.z = -0.95;
      if (u.legR) u.legR.rotation.z = -0.72;
    } else if (u.headGroup) {
      u.headGroup.rotation.z *= 0.72;
    }
  }

  private buildPikoHammerProp(): THREE.Group {
    const hammer = new THREE.Group();
    const gold = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.85, roughness: 0.2 });
    const red = new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.3, metalness: 0.12 });
    const collarMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.78, roughness: 0.22 });
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.062, 1.35, 10), gold);
    handle.rotation.z = -Math.PI / 2;
    handle.position.set(0.45, 0, 0);
    const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), red);
    pommel.position.set(-0.22, 0, 0);
    const headBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.86, 16), red);
    headBarrel.position.set(1.06, 0, 0);
    const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.14, 16), gold);
    capTop.position.set(1.06, 0.45, 0);
    const capBot = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.14, 16), gold);
    capBot.position.set(1.06, -0.45, 0);
    const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.036, 8, 18), collarMat);
    collarRing.rotation.x = Math.PI / 2;
    collarRing.position.set(1.06, 0, 0);
    hammer.add(handle, pommel, headBarrel, capTop, capBot, collarRing);
    return hammer;
  }

  private animateLimbs(
    mesh: THREE.Group,
    moving: boolean,
    dt: number,
    isHeavy = false,
    speedMult = 1,
  ) {
    const u = mesh.userData as CharacterUserData;
    if (!u || !u.legL || !u.legR) return;
    if (moving) {
      this.walkCycle += dt * (isHeavy ? 9.2 : 12.5) * speedMult;
      const s = Math.sin(this.walkCycle);
      u.legL.rotation.z = s * 0.66;
      u.legR.rotation.z = -s * 0.66;
      u.armL.rotation.z = -s * 0.52;
      u.armR.rotation.z = s * 0.52;
      if (u.tails) u.tails.rotation.y = Math.sin(this.walkCycle * 1.4) * 0.3;
      if (u.ears) u.ears.rotation.z = Math.sin(this.walkCycle * 1.3) * 0.14;
    } else {
      u.legL.rotation.z *= 0.8;
      u.legR.rotation.z *= 0.8;
      u.armL.rotation.z *= 0.8;
      u.armR.rotation.z *= 0.8;
      if (u.tails) u.tails.rotation.y = Math.sin(performance.now() * 0.004) * 0.1;
      if (u.ears) u.ears.rotation.z = Math.sin(performance.now() * 0.003) * 0.05;
    }
  }

  // ---- INTRO CUTSCENE: 3 BOYS STANDING ALIVE (CANON BEST ENDING) -> WALK AWAY ----
  public enterIntro() {
    sound.init();
    this.clearTimers();
    this.clearLevel();
    this.keys.left = false;
    this.keys.right = false;

    this.worstBlackOpacity = 0;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.worstButtonsVisible = false;

    this.introIndex = 0;
    this.introWalkTimer = 0;
    this.screen = 'INTRO_CUTSCENE';

    const sky = this.trackTex(texSky('#0ea5e9', '#fde68a', '#fda4af'));
    this.scene.background = sky;
    this.scene.fog = new THREE.FogExp2(0x7dd3fc, 0.011);

    const amb = new THREE.AmbientLight(0xfffbeb, 0.9);
    const sun = new THREE.DirectionalLight(0xffe4b5, 2.2);
    sun.position.set(14, 24, 16);
    sun.castShadow = !this.isSoftwareGl;
    this.levelGroup.add(amb, sun);

    const grassTex = this.trackTex(texChecker('#22c55e', '#16a34a', 6));
    grassTex.repeat.set(30, 5);
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(140, 28),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.72 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.levelGroup.add(ground);

    const dirtTex = this.trackTex(texChecker('#92400e', '#78350f', 4));
    dirtTex.repeat.set(30, 1);
    const frontWall = new THREE.Mesh(
      new THREE.BoxGeometry(140, 2.2, 6.2),
      new THREE.MeshStandardMaterial({ map: dirtTex, roughness: 0.85 }),
    );
    frontWall.position.set(0, -1.11, 0);
    this.levelGroup.add(frontWall);

    for (let x = -28; x <= 32; x += 12) {
      const hill = new THREE.Mesh(
        new THREE.ConeGeometry(4.5, 5.2, 16),
        new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.75 }),
      );
      hill.position.set(x, 2.1, -9);
      this.levelGroup.add(hill);

      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.36, 4.8, 10),
        new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85 }),
      );
      trunk.position.set(x + 4, 2.4, -5.5);
      const crown = new THREE.Mesh(
        new THREE.DodecahedronGeometry(1.7, 1),
        new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.65 }),
      );
      crown.position.set(x + 4, 5.2, -5.5);
      this.levelGroup.add(trunk, crown);
    }

    const tails = buildTails();
    tails.position.set(-2.6, 0, 0.3);
    tails.rotation.y = -Math.PI / 2.25;

    const knuckles = buildKnuckles();
    knuckles.position.set(-0.2, 0, -0.1);
    knuckles.rotation.y = -Math.PI / 2;

    const eggman = buildEggman();
    eggman.position.set(2.4, 0, 0.25);
    eggman.rotation.y = -Math.PI / 1.75;

    this.boyMeshes = [tails, knuckles, eggman];
    this.levelGroup.add(tails, knuckles, eggman);

    const first = INTRO_BEATS[0];
    this.introCam = { x: first.camX, y: first.camY, z: first.camZ };
    this.camera.position.set(first.camX, first.camY, first.camZ);
    this.camera.lookAt(0, 1.3, 0);

    sound.introBoysMusic();
    this.emit();
  }

  public advanceIntro() {
    if (this.screen !== 'INTRO_CUTSCENE') return;
    sound.tone(620, 0.06, 'triangle', 0.1);
    if (this.introIndex + 1 < INTRO_BEATS.length) {
      this.introIndex++;
      const beat = INTRO_BEATS[this.introIndex];
      this.introCam = { x: beat.camX, y: beat.camY, z: beat.camZ };
      this.emit();
    } else {
      this.screen = 'INTRO_WALK';
      this.introWalkTimer = 0;
      this.introCam = { x: 0.5, y: 2.7, z: 11.8 };
      this.boyMeshes.forEach((m) => {
        m.rotation.y = 0;
      });
      this.emit();
    }
  }

  public skipIntroToSelect() {
    this.enterSelect();
  }

  // ---- GIRLS CHARACTER SELECT ----
  public enterSelect(preserveWhiteFade = false) {
    sound.init();
    this.clearTimers();
    this.clearLevel();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;

    this.worstBlackOpacity = 0;
    this.whiteFadeMode = 'none';
    if (preserveWhiteFade) {
      this.whiteFlashOpacity = 1;
      this.whiteFlashFading = true;
    } else {
      this.whiteFlashOpacity = 0;
      this.whiteFlashFading = false;
    }
    this.worstButtonsVisible = false;
    this.qteActive = false;
    this.creamQteMode = false;
    this.creamMirrorQteDone = false;
    this.creamChaseActive = false;
    this.creamJumpTimer = 0;
    this.shieldActive = false;
    this.acDuoFallenEarly = null;
    this.csDuoFallenEarly = null;
    this.asDuoFallenEarly = null;

    // Check if all 3 victims are resolved (deceased or survived)
    const allResolved = [0, 1, 2].every(
      (idx) => this.deadVictims[idx] || this.survivedVictims[idx],
    );
    if (allResolved) {
      if (this.survivedVictims[0] && !this.survivedVictims[1] && !this.survivedVictims[2]) {
        this.startAmySoloRoute();
        return;
      }
      if (!this.survivedVictims[0] && this.survivedVictims[1] && !this.survivedVictims[2]) {
        this.startCreamSoloRoute();
        return;
      }
      if (!this.survivedVictims[0] && !this.survivedVictims[1] && this.survivedVictims[2]) {
        this.startSallySoloRoute();
        return;
      }
      if (this.survivedVictims[0] && this.survivedVictims[1] && !this.survivedVictims[2]) {
        this.startAmyCreamDuoRoute();
        return;
      }
      if (!this.survivedVictims[0] && this.survivedVictims[1] && this.survivedVictims[2]) {
        this.startCreamSallyDuoRoute();
        return;
      }
      if (this.survivedVictims[0] && !this.survivedVictims[1] && this.survivedVictims[2]) {
        this.startAmySallyDuoRoute();
        return;
      }
      if (!this.survivedVictims[0] && !this.survivedVictims[1] && !this.survivedVictims[2]) {
        this.startWorstEnding();
        return;
      }
      this.startTrioRoute();
      return;
    }

    this.screen = 'SELECT';
    // Point cursor at next unresolved victim if unlocked
    const nextAvail = [0, 1, 2].find(
      (idx) => idx <= this.unlockedIndex && !this.deadVictims[idx] && !this.survivedVictims[idx],
    );
    this.selectedVictim = nextAvail !== undefined ? nextAvail : this.unlockedIndex;
    sound.wind();
    this.emit();
  }

  public moveCursor(dir: -1 | 1) {
    if (this.screen !== 'SELECT') return;
    this.selectedVictim = (this.selectedVictim + dir + 3) % 3;
    sound.tone(540, 0.05, 'square', 0.12);
    this.emit();
  }

  public selectVictimCard(idx: number) {
    if (this.screen !== 'SELECT') return;
    this.selectedVictim = idx;
    sound.tone(540, 0.05, 'square', 0.12);
    this.confirmSelect();
  }

  public confirmSelect() {
    if (this.screen !== 'SELECT') return;
    const i = this.selectedVictim as 0 | 1 | 2;
    if (i > this.unlockedIndex) {
      sound.tone(130, 0.16, 'sawtooth', 0.15);
      return;
    }
    if (this.deadVictims[i] || this.survivedVictims[i]) {
      sound.tone(110, 0.2, 'sawtooth', 0.15);
      return;
    }
    sound.tone(760, 0.09, 'square', 0.15);
    this.startStage(i, 1);
  }

  // ---- LEVEL SELECT ----
  public openLevelSelect() {
    sound.init();
    this.clearTimers();
    this.clearLevel();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.worstBlackOpacity = 0;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstButtonsVisible = false;
    this.qteActive = false;
    this.creamQteMode = false;
    this.creamMirrorQteDone = false;
    this.creamChaseActive = false;
    this.creamJumpTimer = 0;
    this.shieldActive = false;
    this.trioSallyDeadInCorridor = false;
    this.trioCorridorDuoFailed = false;

    this.screen = 'LEVEL_SELECT';
    sound.levelSelectMusic();
    this.emit();
  }

  public launchLevel(lvl: LevelDef) {
    sound.init();
    sound.tone(760, 0.09, 'square', 0.14);
    this.acDuoFallenEarly = null;
    this.csDuoFallenEarly = null;
    this.asDuoFallenEarly = null;
    this.trioSallyDeadInCorridor = false;
    this.trioCorridorDuoFailed = false;
    if (lvl.soloStage === 'puzzle') {
      this.startAmySoloRoute();
    } else if (lvl.soloStage === 'boss1') {
      this.startAmySoloBoss1(true);
    } else if (lvl.soloStage === 'boss2') {
      this.startAmySoloBoss2();
    } else if (lvl.soloStage === 'cream_puzzle') {
      this.startCreamSoloRoute();
    } else if (lvl.soloStage === 'cream_cheese') {
      this.startCreamSoloBoss1(true);
    } else if (lvl.soloStage === 'cream_void') {
      this.startCreamSoloBoss2(true);
    } else if (lvl.soloStage === 'sally_puzzle') {
      this.startSallySoloRoute();
    } else if (lvl.soloStage === 'sally_duo') {
      this.startSallySoloBoss1(true);
    } else if (lvl.soloStage === 'sally_exe') {
      this.startSallySoloBoss2(true);
    } else if (lvl.duoStage === 'ac_puzzle') {
      this.startAmyCreamDuoRoute();
    } else if (lvl.duoStage === 'ac_amy_sally') {
      this.startAcDuoSallyIntro();
    } else if (lvl.duoStage === 'ac_void_finale') {
      this.startAcDuoCreamVoidArrival();
    } else if (lvl.duoStage === 'cs_puzzle') {
      this.startCreamSallyDuoRoute();
    } else if (lvl.duoStage === 'cs_sally_part') {
      this.startCsDuoSallyTransition();
    } else if (lvl.duoStage === 'cs_void_finale') {
      this.startCsDuoVoidReunion(false);
    } else if (lvl.duoStage === 'as_puzzle') {
      this.startAmySallyDuoRoute();
    } else if (lvl.duoStage === 'as_kind_fair') {
      this.startAsDuoKindAndFairIntro();
    } else if (lvl.duoStage === 'as_fog_finale') {
      this.startAsDuoSallyFogIntro();
    } else if (lvl.trioStage === 'puzzles') {
      this.startTrioRoute();
    } else if (lvl.trioStage === 'corridor') {
      this.startTrioSallyCorridor();
    } else if (lvl.trioStage === 'void') {
      this.startTrioAmyVoidWalk();
    } else if (lvl.trioStage === 'ngh') {
      this.startTrioNghIntro();
    } else if (lvl.trioStage === 'finale') {
      this.startTrioBoss3Finale(true);
    } else {
      if (lvl.id === 'cream_meadow') {
        this.creamNastyParadiseDone = false;
      }
      this.startStage(lvl.char, lvl.act);
    }
  }

  // ---- STORY STAGE LAUNCH ----
  public startStage(charIdx: 0 | 1 | 2, act: 1 | 2, skipTitleCard = false) {
    this.clearTimers();
    this.clearLevel();

    this.currentVictim = charIdx;
    this.currentAct = act;
    if (charIdx === 1 && act === 1 && !skipTitleCard) {
      this.creamNastyParadiseDone = false;
    }
    this.creamLeftWarpPhase = 'none';
    this.creamLeftWarpTimer = 0;
    this.playerX = 0;
    this.playerY = 0;
    this.playerZ = 0;
    this.facing = 1;
    this.hudSeconds = 0;
    this.hudTicker = 0;
    if (act === 1) this.hudScore = 0;
    this.eventTriggered = false;
    this.amyWarpPhase = 'none';
    this.amyWarpTimer = 0;
    this.amySecretIndex = 0;
    this.amyKickPhase = 'none';
    this.amyKickTimer = 0;
    this.specialStageTimer = 0;
    this.mirrorShatterStep = 0;
    this.creamQteMode = false;
    this.creamMirrorQteDone = false;
    this.creamChaseActive = false;
    this.creamJumpTimer = 0;
    this.creamExeX = 46.8;
    this.qteActive = false;
    this.qteIndex = 0;
    this.qteCompleted = 0;
    this.qteMissed = 0;
    this.qteFeedback = '';
    this.dodgeTimer = 0;
    this.keys.left = false;
    this.keys.right = false;
    if (!skipTitleCard) {
      this.worstBlackOpacity = 0;
      this.blackFadeMode = 'none';
    }
    this.worstButtonsVisible = false;

    const zoneNames = [
      ['PETAL PALACE', 'SPECIAL STAGE 1991'],
      ['CHERRYWOOD MEADOW', 'MIRROR CONSERVATORY'],
      ['KNOTHOLE RUINS', 'MIDNIGHT SNOW FOREST'],
    ];
    this.titleZone = zoneNames[charIdx][act - 1];
    this.titleAct = act === 2 && charIdx === 2 ? 'FINAL ACT' : `ACT ${act}`;

    if (skipTitleCard) {
      this.screen = 'PLAYING';
      this.buildLevel(charIdx, act);
      this.emit();
      return;
    }

    this.whiteFlashOpacity = 0;
    this.screen = 'TITLE_CARD';
    sound.stopAll();
    sound.tone(440, 0.1, 'triangle', 0.1);
    this.emit();

    this.later(() => {
      if (this.disposed) return;
      this.screen = 'PLAYING';
      this.buildLevel(charIdx, act);
      this.emit();
    }, 1350);
  }

  private buildLevel(charIdx: 0 | 1 | 2, act: 1 | 2) {
    this.clearLevel();
    this.playerMesh = this.buildVictimModel(charIdx);
    this.playerMesh.position.set(0, 0, 0);
    this.levelGroup.add(this.playerMesh);

    if (charIdx === 0 && act === 1) this.buildAmyAct1();
    else if (charIdx === 0 && act === 2) this.buildAmySpecialStage1991();
    else if (charIdx === 1 && act === 1) this.buildCreamAct1();
    else if (charIdx === 1 && act === 2) this.buildCreamAct2();
    else if (charIdx === 2 && act === 1) this.buildSallyAct1();
    else this.buildSallyAct2();
  }

  // ---- AMY ACT 1: PETAL PALACE + GIANT WARP RING AT THE END (NO EXE!) ----
  private buildAmyAct1() {
    this.stagePrompt = 'WALK RIGHT [▶] THROUGH PETAL PALACE';
    this.vignetteEye = true;

    const sky = this.trackTex(texSky('#3b0764', '#be185d', '#4c0519'));
    this.scene.background = sky;
    this.scene.fog = new THREE.FogExp2(0x3a061e, 0.018);

    const amb = new THREE.AmbientLight(0xfbcfe8, 0.72);
    const sun = new THREE.DirectionalLight(0xf9a8d4, 1.45);
    sun.position.set(16, 26, 18);
    sun.castShadow = !this.isSoftwareGl;
    this.levelGroup.add(amb, sun);

    const pathTex = this.trackTex(texChecker('#4c0519', '#831843', 4));
    pathTex.repeat.set(38, 4);
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(155, 24),
      new THREE.MeshStandardMaterial({ map: pathTex, roughness: 0.62 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.x = 38;
    ground.receiveShadow = true;
    this.levelGroup.add(ground);

    const trimTex = this.trackTex(texChecker('#9f1239', '#4c0519', 4));
    trimTex.repeat.set(38, 1);
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(155, 2.2, 6),
      new THREE.MeshStandardMaterial({ map: trimTex, roughness: 0.75 }),
    );
    wall.position.set(38, -1.11, 0);
    this.levelGroup.add(wall);

    const eyeGrp = new THREE.Group();
    eyeGrp.position.set(36, 7.6, -15);
    const sclera = new THREE.Mesh(
      new THREE.SphereGeometry(2.8, 22, 22),
      new THREE.MeshBasicMaterial({ color: 0xffe4e6 }),
    );
    sclera.scale.set(1.2, 0.9, 0.35);
    const pupil = new THREE.Mesh(
      new THREE.SphereGeometry(0.95, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0x9f1239 }),
    );
    pupil.position.z = 0.85;
    eyeGrp.add(sclera, pupil);
    this.levelGroup.add(eyeGrp);
    this.animatedProps.push({ type: 'eyeLook', mesh: eyeGrp, pupil, pupilBaseX: 0 });

    for (let x = -32; x < 74; x += 8) {
      const corrupted = x > 42 || x < -14;
      const archPillarMat = new THREE.MeshStandardMaterial({
        color: corrupted ? 0x1e1b24 : 0xfce7f3,
        roughness: 0.6,
      });
      const roseMat = new THREE.MeshStandardMaterial({
        color: corrupted ? 0x450a0a : 0xf43f5e,
        emissive: corrupted ? 0x3b0000 : 0x831843,
        emissiveIntensity: 0.25,
        roughness: 0.45,
      });

      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 4.2, 10), archPillarMat);
      pillar.position.set(x, 2.1, -3.4);
      this.levelGroup.add(pillar);

      const roseHead = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 0), roseMat);
      roseHead.position.set(x, 4.4, -3.4);
      this.levelGroup.add(roseHead);
    }

    // NO Sonic.exe at the end — Giant Spinning Golden Warp Ring instead!
    const warp = new THREE.Group();
    warp.position.set(77.5, 2.55, 0);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xd97706,
      emissiveIntensity: 0.45,
      metalness: 0.88,
      roughness: 0.16,
    });
    const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.25, 18, 48), ringMat);
    const innerPortal = new THREE.Mesh(
      new THREE.CircleGeometry(1.92, 32),
      new THREE.MeshBasicMaterial({
        color: 0xfef08a,
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide,
      }),
    );
    const warpLight = new THREE.PointLight(0xfacc15, 3.2, 14);
    warp.add(ringMesh, innerPortal, warpLight);
    this.levelGroup.add(warp);
    this.warpRingGroup = warp;
    this.animatedProps.push({ type: 'warpRing', grp: warp });

    sound.roseMusic();
  }

  private startAmySecretCutscene() {
    this.eventTriggered = true;
    this.keys.left = false;
    this.keys.right = false;
    this.playerX = -18.0;
    this.facing = -1;
    if (this.playerMesh) {
      this.playerMesh.position.set(-18.0, 0, 0);
      this.playerMesh.rotation.y = Math.PI;
    }

    // Spawn Sonic illusion looking straight at Amy from the left
    const sonic = buildSonic();
    sonic.position.set(-24.2, 0, 0);
    sonic.rotation.y = 0;
    this.levelGroup.add(sonic);
    this.sonicMesh = sonic;

    this.amySecretIndex = 0;
    this.screen = 'AMY_SECRET_CUTSCENE';
    this.stagePrompt = '';
    sound.stopAll();
    sound.tone(330, 0.22, 'triangle', 0.1);
    this.emit();
  }

  public advanceAmySecret() {
    if (this.screen !== 'AMY_SECRET_CUTSCENE') return;
    sound.tone(580, 0.06, 'triangle', 0.1);
    if (this.amySecretIndex + 1 < AMY_SECRET_BEATS.length) {
      this.amySecretIndex++;
      this.emit();
    } else {
      this.screen = 'AMY_SECRET_KICK';
      this.amyKickPhase = 'zoom';
      this.amyKickTimer = 0;
      this.emit();
    }
  }

  // ---- AMY ACT 2: BIG NON-SQUARE 1991 SPECIAL STAGE (ROTATING LABYRINTH + GRAVITY ROLLING) ----
  private mazeCellCenter(col: number, row: number): { x: number; y: number } {
    const rows = this.specialGrid.length;
    const cols = this.specialGrid[0]?.length ?? 1;
    const x = (col - (cols - 1) / 2) * this.specialCellSize;
    const y = ((rows - 1) / 2 - row) * this.specialCellSize;
    return { x, y };
  }

  private buildAmySpecialStage1991() {
    this.stagePrompt = 'ROTATE [◀ / ▶] · TOUCH THE GREEN GOAL TO SURVIVE (AVOID RED!)';
    this.vignetteEye = false;
    this.specialGrid = SPECIAL_MAZE_MAP;
    this.specialCellSize = 2.15;
    this.specialMazeAngle = 0;
    this.specialBallVx = 0;
    this.specialBallVy = 0;
    this.specialBounceCooldown = 0;

    // Classic 1991 Special Stage deep cosmic blue/purple backdrop
    const sky = this.trackTex(texSky('#0f172a', '#1e1b4b', '#312e81'));
    this.scene.background = sky;
    this.scene.fog = new THREE.FogExp2(0x17143b, 0.011);

    const amb = new THREE.AmbientLight(0xffffff, 0.96);
    const dir = new THREE.DirectionalLight(0xfef08a, 1.45);
    dir.position.set(8, 16, 22);
    this.levelGroup.add(amb, dir);

    // Floating background pastel geometric shapes across wide cosmic field
    for (let i = 0; i < 34; i++) {
      const shp = new THREE.Mesh(
        i % 2 === 0 ? new THREE.OctahedronGeometry(1.1, 0) : new THREE.TorusGeometry(1.0, 0.2, 8, 18),
        new THREE.MeshBasicMaterial({
          color: i % 3 === 0 ? 0x38bdf8 : i % 3 === 1 ? 0xf472b6 : 0xa78bfa,
          transparent: true,
          opacity: 0.4,
        }),
      );
      shp.position.set(
        (Math.random() - 0.5) * 58,
        (Math.random() - 0.5) * 44,
        -12 - Math.random() * 14,
      );
      this.levelGroup.add(shp);
    }

    // Rotating BIG non-square 1991 labyrinth container
    const maze = new THREE.Group();
    maze.position.set(0, 0, 0);
    this.levelGroup.add(maze);
    this.specialMazeGroup = maze;
    this.specialGoalMeshes = [];

    const blueTex = this.trackTex(texChecker('#2563eb', '#1d4ed8', 2));
    const yelTex = this.trackTex(texChecker('#eab308', '#ca8a04', 2));
    const purTex = this.trackTex(texChecker('#9333ea', '#6b21a8', 2));
    const cynTex = this.trackTex(texChecker('#06b6d4', '#0891b2', 2));
    const goalTex = this.trackTex(texLabelBadge('GOAL', '#dc2626', '#fef08a'));
    const greenGoalTex = this.trackTex(texLabelBadge('GOAL', '#16a34a', '#ecfdf5'));

    const blueMat = new THREE.MeshStandardMaterial({ map: blueTex, roughness: 0.35 });
    const yelMat = new THREE.MeshStandardMaterial({ map: yelTex, roughness: 0.35 });
    const purMat = new THREE.MeshStandardMaterial({ map: purTex, roughness: 0.35 });
    const cynMat = new THREE.MeshStandardMaterial({ map: cynTex, roughness: 0.3 });
    const goalMat = new THREE.MeshStandardMaterial({
      map: goalTex,
      emissive: 0x991b1b,
      emissiveIntensity: 0.38,
      roughness: 0.25,
    });
    const greenGoalMat = new THREE.MeshStandardMaterial({
      map: greenGoalTex,
      emissive: 0x16a34a,
      emissiveIntensity: 0.72,
      roughness: 0.2,
    });

    const blockGeo = new THREE.BoxGeometry(2.04, 2.04, 1.85);
    for (let row = 0; row < this.specialGrid.length; row++) {
      const line = this.specialGrid[row];
      for (let col = 0; col < line.length; col++) {
        const ch = line[col];
        if (ch === ' ' || ch === '.') continue;
        const pos = this.mazeCellCenter(col, row);
        let mat = blueMat;
        if (ch === 'Y') mat = yelMat;
        else if (ch === 'P') mat = purMat;
        else if (ch === 'C') mat = cynMat;
        else if (ch === 'G') mat = goalMat;
        else if (ch === 'S') mat = greenGoalMat;

        const b = new THREE.Mesh(blockGeo, mat);
        b.position.set(pos.x, pos.y, 0);
        maze.add(b);
        if (ch === 'G') {
          this.specialGoalMeshes.push(b);
        } else if (ch === 'S') {
          const gLight = new THREE.PointLight(0x22c55e, 3.6, 12);
          gLight.position.set(pos.x, pos.y, 2.2);
          maze.add(gLight);
          this.animatedProps.push({ type: 'greenGoalPulse', light: gLight, mesh: b });
        }
      }
    }

    // Spawn Amy curled in her spinning pink ball in open space at (6, 1) above row 2 'PP' so gravity drops her onto the floor!
    const startPos = this.mazeCellCenter(6, 1);
    this.specialBallLocalX = startPos.x;
    this.specialBallLocalY = startPos.y;
    this.specialCamX = startPos.x;
    this.specialCamY = startPos.y;
    this.playerX = startPos.x;
    this.playerY = startPos.y;

    if (this.playerMesh) {
      this.setSpinBallMode(this.playerMesh, true);
      this.playerMesh.position.set(this.specialBallLocalX, this.specialBallLocalY - 0.95, 0);
    }

    this.camera.position.set(this.specialCamX, this.specialCamY, 22.0);
    this.camera.lookAt(this.specialCamX, this.specialCamY, 0);
    sound.specialStageMusic();
  }

  private startAmyFalling() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;

    // 1. Screen goes BLACK first
    this.screen = 'AMY_FALLING';
    this.amyFallingPhase = 'black1';
    this.amyFallingTimer = 0;
    this.worstBlackOpacity = 1;
    this.whiteFlashOpacity = 0;
    this.emit();

    // 2. Show Amy falling helplessly in vertical abyss shaft
    this.later(() => {
      if (this.disposed || this.screen !== 'AMY_FALLING') return;
      this.amyFallingPhase = 'fall';
      this.amyFallingTimer = 0;
      this.worstBlackOpacity = 0;

      const sky = this.trackTex(texSky('#090208', '#3b0724', '#020002'));
      this.scene.background = sky;
      this.scene.fog = new THREE.FogExp2(0x1f0312, 0.03);

      const amb = new THREE.AmbientLight(0xfbcfe8, 0.72);
      const rim = new THREE.DirectionalLight(0xf43f5e, 1.8);
      rim.position.set(-4, 6, 8);
      this.levelGroup.add(amb, rim);

      // Vertical streaking sky particles rushing upward around Amy
      const streakCount = 340;
      const pos = new Float32Array(streakCount * 3);
      for (let i = 0; i < streakCount; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 16;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 24;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 12;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const streaks = new THREE.Points(
        geo,
        new THREE.PointsMaterial({ color: 0xf9a8d4, size: 0.14, transparent: true, opacity: 0.78 }),
      );
      this.levelGroup.add(streaks);
      this.animatedProps.push({ type: 'rain', mesh: streaks }); // reused vertical stream

      this.playerMesh = buildAmy();
      this.setSpinBallMode(this.playerMesh, false);
      this.playerMesh.position.set(0, 0.2, 0);
      this.playerMesh.rotation.set(0.35, -Math.PI / 2, 0.22);
      this.levelGroup.add(this.playerMesh);

      this.camera.position.set(0, 1.4, 7.6);
      this.camera.lookAt(0, 1.1, 0);
      sound.scream();
      this.emit();

      // 3. Screen goes BLACK again -> return to Character Select with Amy DECEASED
      this.later(() => {
        if (this.disposed || this.screen !== 'AMY_FALLING') return;
        this.amyFallingPhase = 'black2';
        this.worstBlackOpacity = 1;
        this.clearLevel();
        sound.stopAll();
        this.deadVictims[0] = true;
        this.unlockedIndex = Math.max(this.unlockedIndex, 1);
        this.emit();

        this.later(() => {
          if (this.disposed) return;
          this.enterSelect();
        }, 900);
      }, 2400);
    }, 850);
  }

  // ---- CREAM ACT 1: CHERRYWOOD MEADOW (NO CHEESE + LEFT WARP RING TO NASTY PARADISE) ----
  private buildCreamAct1() {
    this.stagePrompt = 'WALK RIGHT [▶] THROUGH CHERRYWOOD MEADOW';
    const sky = this.trackTex(texSky('#1e1b4b', '#581c87', '#3b0764'));
    this.scene.background = sky;
    this.scene.fog = new THREE.FogExp2(0x2e1065, 0.02);

    const amb = new THREE.AmbientLight(0xe9d5ff, 0.65);
    const dir = new THREE.DirectionalLight(0xf5d0fe, 1.35);
    dir.position.set(12, 22, 16);
    dir.castShadow = !this.isSoftwareGl;
    this.levelGroup.add(amb, dir);

    const meadowTex = this.trackTex(texChecker('#312e81', '#4c1d95', 4));
    meadowTex.repeat.set(42, 4);
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(165, 24),
      new THREE.MeshStandardMaterial({ map: meadowTex, roughness: 0.72 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.x = 22;
    this.levelGroup.add(ground);

    const dirt = new THREE.Mesh(
      new THREE.BoxGeometry(165, 2.2, 6),
      new THREE.MeshStandardMaterial({ map: this.trackTex(texWood()), roughness: 0.85 }),
    );
    dirt.position.set(22, -1.11, 0);
    this.levelGroup.add(dirt);

    for (let x = -30; x < 72; x += 9) {
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.4, 4.4, 10),
        new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.88 }),
      );
      trunk.position.set(x, 2.2, -4.2);
      const canopy = new THREE.Mesh(
        new THREE.SphereGeometry(2.1, 14, 14),
        new THREE.MeshStandardMaterial({
          color: x > 38 ? 0x831843 : 0xf472b6,
          roughness: 0.75,
        }),
      );
      canopy.scale.set(1.2, 0.85, 1.0);
      canopy.position.set(x, 4.7, -4.2);
      this.levelGroup.add(trunk, canopy);

      const post = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 1.15, 0.24),
        new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.65 }),
      );
      post.position.set(x + 4, 0.58, -2.5);
      this.levelGroup.add(post);
    }

    // Easter Egg Warp Ring waiting on the LEFT path (no cutscenes/dialogue!)
    if (!this.creamNastyParadiseDone) {
      const warp = this.buildWarpRingMesh(2.0);
      warp.position.set(-16.5, 2.45, 0);
      this.levelGroup.add(warp);
      this.warpRingGroup = warp;
      this.animatedProps.push({ type: 'warpRing', grp: warp });
    }

    const petalCount = 260;
    const pos = new Float32Array(petalCount * 3);
    for (let i = 0; i < petalCount; i++) {
      pos[i * 3] = Math.random() * 102 - 26;
      pos[i * 3 + 1] = Math.random() * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const petals = new THREE.Points(
      geo,
      new THREE.PointsMaterial({ color: 0xf9a8d4, size: 0.16, transparent: true, opacity: 0.8 }),
    );
    this.levelGroup.add(petals);
    this.animatedProps.push({ type: 'petals', mesh: petals });

    sound.roseMusic();
  }

  // ---- CREAM ACT 2: MIRROR CONSERVATORY (FAST [T] QTE -> JUMP -> SHORT CHASE -> GREEN DOOR) ----
  private buildCreamAct2() {
    this.stagePrompt = 'WALK RIGHT [▶] THROUGH THE MIRROR CONSERVATORY';
    this.scene.background = new THREE.Color(0x090412);
    this.scene.fog = new THREE.FogExp2(0x1b0b2e, 0.036);

    const amb = new THREE.AmbientLight(0xd8b4fe, 0.5);
    this.levelGroup.add(amb);

    const pLight = new THREE.PointLight(0xfef3c7, 2.7, 22);
    pLight.position.set(0, 3.8, 3.4);
    this.levelGroup.add(pLight);
    this.animatedProps.push({ type: 'followLight', light: pLight });

    // Ivory & violet checkered marble floor
    const tileTex = this.trackTex(texChecker('#2e1065', '#4c1d95', 4));
    tileTex.repeat.set(34, 4);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(130, 16),
      new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.3, metalness: 0.15 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.x = 22;
    this.levelGroup.add(floor);

    // Tall ornate arched conservatory mirrors + swinging clockwork pendulums
    const frameMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.72, roughness: 0.25 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x312e81, metalness: 0.85, roughness: 0.12 });

    for (let x = 6; x <= 44; x += 6.5) {
      const mFrame = new THREE.Mesh(new THREE.BoxGeometry(2.6, 5.2, 0.35), frameMat);
      mFrame.position.set(x, 2.6, -4.4);
      const mGlass = new THREE.Mesh(new THREE.PlaneGeometry(2.15, 4.6), glassMat);
      mGlass.position.set(x, 2.6, -4.2);
      this.levelGroup.add(mFrame, mGlass);

      // Faint red reflection eyes inside mirrors
      for (const s of [-1, 1]) {
        const eye = new THREE.Mesh(
          new THREE.SphereGeometry(0.08, 8, 8),
          new THREE.MeshBasicMaterial({ color: 0xef4444 }),
        );
        eye.position.set(x + s * 0.26, 2.35, -4.15);
        this.levelGroup.add(eye);
      }

      // Swinging clockwork pendulum high above path
      const pend = new THREE.Group();
      pend.position.set(x + 3.2, 6.2, -1.8);
      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, 3.8, 8),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.2 }),
      );
      rod.position.y = -1.9;
      const bob = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.16, 16), frameMat);
      bob.rotation.x = Math.PI / 2;
      bob.position.y = -3.8;
      pend.add(rod, bob);
      this.levelGroup.add(pend);
      this.animatedProps.push({ type: 'pendulum', grp: pend, phase: x * 0.4 });
    }

    // Dark conservatory dead-end wall behind starting spot
    const startWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 6.0, 8.0),
      new THREE.MeshStandardMaterial({ color: 0x1e1b4b, roughness: 0.85 }),
    );
    startWall.position.set(-5.8, 3.0, 0);
    this.levelGroup.add(startWall);

    // GLOWING GREEN EXIT DOOR at x = 11.5 (reveals & opens when the short chase begins!)
    const greenDoor = new THREE.Group();
    greenDoor.position.set(11.5, 0, 0);

    const doorFrameMat = new THREE.MeshStandardMaterial({
      color: 0x14532d,
      metalness: 0.65,
      roughness: 0.3,
    });
    const doorPillarL = new THREE.Mesh(new THREE.BoxGeometry(0.42, 4.4, 0.45), doorFrameMat);
    doorPillarL.position.set(0, 2.2, -1.35);
    const doorPillarR = new THREE.Mesh(new THREE.BoxGeometry(0.42, 4.4, 0.45), doorFrameMat);
    doorPillarR.position.set(0, 2.2, 1.35);
    const doorHeader = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.55, 3.15), doorFrameMat);
    doorHeader.position.set(0, 4.45, 0);

    const greenDoorLeaf = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 4.15, 2.35),
      new THREE.MeshStandardMaterial({
        color: 0x22c55e,
        emissive: 0x16a34a,
        emissiveIntensity: 0.9,
        roughness: 0.18,
        metalness: 0.25,
      }),
    );
    greenDoorLeaf.position.set(-0.08, 2.08, 0);

    const greenWindow = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 1.25, 1.3),
      new THREE.MeshBasicMaterial({ color: 0x86efac }),
    );
    greenWindow.position.set(-0.08, 2.95, 0);

    const doorKnob = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 12, 12),
      frameMat,
    );
    doorKnob.position.set(0.12, 1.85, 0.72);

    const exitSign = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.48, 1.5),
      new THREE.MeshBasicMaterial({ color: 0x4ade80 }),
    );
    exitSign.position.set(0, 4.95, 0);

    const greenDoorLight = new THREE.PointLight(0x22c55e, 4.2, 16);
    greenDoorLight.position.set(1.4, 2.6, 0.8);

    greenDoor.add(
      doorPillarL,
      doorPillarR,
      doorHeader,
      greenDoorLeaf,
      greenWindow,
      doorKnob,
      exitSign,
      greenDoorLight,
    );
    greenDoor.visible = false;
    this.levelGroup.add(greenDoor);
    this.creamGreenDoorGroup = greenDoor;
    this.animatedProps.push({ type: 'greenGoalPulse', light: greenDoorLight, mesh: greenDoorLeaf });

    // Grand Mirror Altar at x = 47.5 (EXE lunges out of this mirror!)
    const grandFrame = new THREE.Mesh(new THREE.BoxGeometry(0.6, 5.6, 4.2), frameMat);
    grandFrame.position.set(47.8, 2.8, 0);
    const grandGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 5.0, 3.6),
      new THREE.MeshStandardMaterial({ color: 0x450a0a, metalness: 0.9, roughness: 0.1 }),
    );
    grandGlass.position.set(47.5, 2.8, 0);
    this.levelGroup.add(grandFrame, grandGlass);

    this.exeMesh = buildExe();
    this.exeMesh.position.set(47.2, 0, 0);
    this.exeMesh.rotation.y = Math.PI;
    this.exeMesh.visible = false;
    this.levelGroup.add(this.exeMesh);

    sound.musicBoxMusic();
  }

  // ---- SALLY ACT 1: KNOTHOLE RUINS ----
  private buildSallyAct1() {
    this.stagePrompt = 'WALK RIGHT [▶] THROUGH KNOTHOLE RUINS';
    this.scene.background = new THREE.Color(0x020617);
    this.scene.fog = new THREE.FogExp2(0x090f24, 0.032);

    const amb = new THREE.AmbientLight(0x94a3b8, 0.55);
    const moon = new THREE.DirectionalLight(0xbae6fd, 1.15);
    moon.position.set(8, 22, -16);
    this.levelGroup.add(amb, moon);

    const plankTex = this.trackTex(texWood());
    plankTex.repeat.set(34, 3);
    const bridge = new THREE.Mesh(
      new THREE.PlaneGeometry(140, 14),
      new THREE.MeshStandardMaterial({ map: plankTex, roughness: 0.8 }),
    );
    bridge.rotation.x = -Math.PI / 2;
    bridge.position.x = 32;
    this.levelGroup.add(bridge);

    const earth = new THREE.Mesh(
      new THREE.BoxGeometry(140, 2.2, 6),
      new THREE.MeshStandardMaterial({ map: this.trackTex(texConcrete()), roughness: 0.88 }),
    );
    earth.position.set(32, -1.11, 0);
    this.levelGroup.add(earth);

    const flickerLights: THREE.PointLight[] = [];
    for (let x = 6; x < 64; x += 8) {
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.3, 4.8, 10),
        new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.85 }),
      );
      post.position.set(x, 2.4, -3.2);
      this.levelGroup.add(post);

      const banner = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 1.8, 0.08),
        new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.65 }),
      );
      banner.position.set(x + 1.1, 3.2, -3.15);
      this.levelGroup.add(banner);

      const lantern = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.45, 0.32),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24 }),
      );
      lantern.position.set(x, 3.8, -2.5);
      this.levelGroup.add(lantern);

      const l = new THREE.PointLight(0xf59e0b, 1.8, 11);
      l.position.set(x, 3.6, -2.3);
      this.levelGroup.add(l);
      flickerLights.push(l);
    }
    this.animatedProps.push({ type: 'flickerLights', lights: flickerLights });

    const rainCount = 420;
    const pos = new Float32Array(rainCount * 3);
    for (let i = 0; i < rainCount; i++) {
      pos[i * 3] = Math.random() * 72;
      pos[i * 3 + 1] = Math.random() * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const rain = new THREE.Points(
      geo,
      new THREE.PointsMaterial({ color: 0x93c5fd, size: 0.09, transparent: true, opacity: 0.65 }),
    );
    this.levelGroup.add(rain);
    this.animatedProps.push({ type: 'rain', mesh: rain });

    sound.rainAmbient();
  }

  // ---- SALLY ACT 2: MIDNIGHT SNOW FOREST + 3 SLOW-MO QTEs (Q STICK, T SPIKE, E ROCK) ----
  private buildSallyAct2() {
    this.stagePrompt = 'WALK RIGHT [▶] THROUGH THE MIDNIGHT SNOW FOREST';
    const sky = this.trackTex(texSky('#020617', '#0f172a', '#1e293b'));
    this.scene.background = sky;
    this.scene.fog = new THREE.FogExp2(0x0b1528, 0.026);

    const amb = new THREE.AmbientLight(0xcbd5e1, 0.62);
    const moon = new THREE.DirectionalLight(0xe0f2fe, 1.35);
    moon.position.set(-10, 26, 14);
    moon.castShadow = !this.isSoftwareGl;
    this.levelGroup.add(amb, moon);

    const pLight = new THREE.PointLight(0x93c5fd, 2.2, 20);
    pLight.position.set(0, 3.4, 3.5);
    this.levelGroup.add(pLight);
    this.animatedProps.push({ type: 'followLight', light: pLight });

    // Snowy forest ground + dark frosty dirt bank
    const snowTex = this.trackTex(texChecker('#e2e8f0', '#cbd5e1', 4));
    snowTex.repeat.set(34, 4);
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(140, 28),
      new THREE.MeshStandardMaterial({ map: snowTex, roughness: 0.82 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.x = 30;
    ground.receiveShadow = true;
    this.levelGroup.add(ground);

    const earth = new THREE.Mesh(
      new THREE.BoxGeometry(140, 2.2, 6),
      new THREE.MeshStandardMaterial({ map: this.trackTex(texConcrete()), roughness: 0.9 }),
    );
    earth.position.set(30, -1.11, 0);
    this.levelGroup.add(earth);

    // Snow-laden midnight pine trees along forest edge
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3b1f0e, roughness: 0.9 });
    const pineMat = new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.78 });
    const snowCapMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.65 });

    for (let x = -4; x < 64; x += 5.5) {
      const z = -3.8 - (Math.abs(Math.sin(x * 1.3)) * 3.8);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 3.0, 8), trunkMat);
      trunk.position.set(x, 1.5, z);
      const cone1 = new THREE.Mesh(new THREE.ConeGeometry(1.55, 3.2, 10), pineMat);
      cone1.position.set(x, 3.8, z);
      const cone2 = new THREE.Mesh(new THREE.ConeGeometry(1.15, 2.6, 10), pineMat);
      cone2.position.set(x, 5.4, z);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.72, 1.4, 10), snowCapMat);
      cap.position.set(x, 6.2, z);
      this.levelGroup.add(trunk, cone1, cone2, cap);
    }

    // Falling midnight snow particles
    const snowCount = 520;
    const pos = new Float32Array(snowCount * 3);
    for (let i = 0; i < snowCount; i++) {
      pos[i * 3] = Math.random() * 72 - 6;
      pos[i * 3 + 1] = Math.random() * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const snow = new THREE.Points(
      geo,
      new THREE.PointsMaterial({ color: 0xf8fafc, size: 0.14, transparent: true, opacity: 0.88 }),
    );
    this.levelGroup.add(snow);
    this.animatedProps.push({ type: 'snow', mesh: snow });

    this.exeMesh = buildExe();
    this.exeMesh.visible = false;
    this.levelGroup.add(this.exeMesh);

    sound.wind();
  }

  private spawnSallyQte(idx: 1 | 2 | 3) {
    this.qteActive = true;
    this.qteIndex = idx;
    this.qteDuration = 2.7;
    this.qteTimeLeft = this.qteDuration;
    this.qteProjectileCleared = false;
    this.qteFeedback = '';

    if (this.qteProjectile) {
      this.levelGroup.remove(this.qteProjectile);
      this.qteProjectile = null;
    }

    const proj = new THREE.Group();
    if (idx === 1) {
      this.qteTarget = 'Q';
      this.qteLabel = 'BRANCH ZOOMING IN! DODGE!';
      const stick = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.16, 2.2, 8),
        new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.78 }),
      );
      stick.rotation.z = Math.PI / 2;
      const twig = new THREE.Mesh(
        new THREE.ConeGeometry(0.08, 0.6, 6),
        new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.8 }),
      );
      twig.position.set(0.2, 0.25, 0);
      twig.rotation.z = -0.5;
      proj.add(stick, twig);
    } else if (idx === 2) {
      this.qteTarget = 'T';
      this.qteLabel = 'SPIKE THROWN AT YOU! DODGE!';
      const spike = new THREE.Mesh(
        new THREE.ConeGeometry(0.28, 1.85, 8),
        new THREE.MeshStandardMaterial({
          color: 0xdc2626,
          emissive: 0x991b1b,
          emissiveIntensity: 0.45,
          metalness: 0.6,
          roughness: 0.25,
        }),
      );
      spike.rotation.z = Math.PI / 2;
      proj.add(spike);
    } else {
      this.qteTarget = 'E';
      this.qteLabel = 'HEAVY ROCK THROWN! DODGE!';
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.58, 0),
        new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.88 }),
      );
      proj.add(rock);
    }

    proj.position.set(this.playerX + 11.5, 1.35, 0);
    this.levelGroup.add(proj);
    this.qteProjectile = proj;

    sound.qteTrigger();
    this.emit();
  }

  private spawnCreamMirrorQte() {
    this.creamQteMode = true;
    this.qteActive = true;
    this.qteIndex = 1;
    this.qteDuration = 0.85;
    this.qteTimeLeft = this.qteDuration;
    this.qteTarget = 'T';
    this.qteLabel = 'SONIC.EXE IS LUNGING OUT! PRESS [T]!';
    this.qteFeedback = '';
    this.creamExeX = 46.8;
    if (this.exeMesh) {
      this.exeMesh.visible = true;
      this.exeMesh.position.set(this.creamExeX, 0, 0);
      this.exeMesh.rotation.y = Math.PI;
    }
    sound.qteTrigger();
    this.flash(0.45, 90);
    this.emit();
  }

  private resolveCreamMirrorQte(success: boolean) {
    this.qteActive = false;
    this.creamQteMode = false;

    if (!success) {
      this.eventTriggered = true;
      this.keys.left = false;
      this.keys.right = false;
      if (this.exeMesh) {
        this.exeMesh.visible = true;
        this.exeMesh.position.set(this.playerX + 1.15, 0, 0);
        this.exeMesh.rotation.y = Math.PI;
      }
      this.die(1);
      return;
    }

    // Pressed T in time -> Cream JUMPS UP + Short Chase begins -> Run Left to Green Door!
    sound.qteDodge();
    sound.mirrorChaseMusic();
    this.creamMirrorQteDone = true;
    this.creamChaseActive = true;
    this.creamJumpTimer = 0.56;
    this.creamExeX = 46.5;
    this.facing = -1;
    if (this.playerMesh) {
      this.playerMesh.rotation.y = Math.PI;
    }
    if (this.creamGreenDoorGroup) {
      this.creamGreenDoorGroup.visible = true;
    }
    this.stagePrompt = 'RUN LEFT [◀] TO THE GREEN DOOR!';
    this.qteFeedback = 'JUMPED!';
    this.hudScore += 400;
    this.emit();
    this.later(() => {
      this.qteFeedback = '';
      this.emit();
    }, 550);
  }

  public triggerQteInput(key: QteKey) {
    if (!this.qteActive || this.screen !== 'PLAYING') return;
    if (this.creamQteMode) {
      this.resolveCreamMirrorQte(key === 'T');
      return;
    }
    if (key === this.qteTarget) {
      this.resolveQte(true);
    } else {
      this.resolveQte(false);
    }
  }

  private resolveQte(success: boolean) {
    this.qteActive = false;
    this.qteCompleted++;
    this.qteProjectileCleared = true;

    if (success) {
      sound.qteDodge();
      this.dodgeTimer = 0.58;
      this.hudScore += 250;
      this.qteFeedback = 'DODGED!';
    } else {
      sound.staticBurst();
      this.flash(0.75, 150);
      this.qteMissed++;
      this.qteFeedback = 'STRUCK!';
    }

    this.emit();
    this.later(() => {
      this.qteFeedback = '';
      if (this.qteProjectile) {
        this.levelGroup.remove(this.qteProjectile);
        this.qteProjectile = null;
      }
      this.emit();
    }, 650);
  }

  // ---- DEATH & WORST ENDING / SOLO ROUTING ----
  private die(idx: 0 | 1 | 2) {
    this.deadVictims[idx] = true;
    this.survivedVictims[idx] = false;
    this.unlockedIndex = Math.max(this.unlockedIndex, Math.min(2, idx + 1));

    sound.scream();
    this.flash(0.95, 160);
    this.setStatic(0.95);
    this.screen = 'TRANSITION_DEAD';
    this.emit();

    this.later(() => {
      if (this.disposed) return;
      this.setStatic(0);
      if (idx === 2 || this.deadVictims.every((d, i) => d || this.survivedVictims[i])) {
        if (this.survivedVictims[0] && !this.survivedVictims[1] && !this.survivedVictims[2]) {
          this.startAmySoloRoute();
        } else if (!this.survivedVictims[0] && this.survivedVictims[1] && !this.survivedVictims[2]) {
          this.startCreamSoloRoute();
        } else if (!this.survivedVictims[0] && !this.survivedVictims[1] && this.survivedVictims[2]) {
          this.startSallySoloRoute();
        } else if (this.survivedVictims[0] && this.survivedVictims[1] && !this.survivedVictims[2]) {
          this.startAmyCreamDuoRoute();
        } else if (!this.survivedVictims[0] && this.survivedVictims[1] && this.survivedVictims[2]) {
          this.startCreamSallyDuoRoute();
        } else if (this.survivedVictims[0] && !this.survivedVictims[1] && this.survivedVictims[2]) {
          this.startAmySallyDuoRoute();
        } else if (this.deadVictims.every(Boolean)) {
          this.startWorstEnding();
        } else {
          this.enterSelect();
        }
      } else {
        this.enterSelect();
      }
    }, 1650);
  }

  public startWorstEnding() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.qteActive = false;
    this.creamQteMode = false;
    this.creamMirrorQteDone = false;
    this.creamChaseActive = false;
    this.creamJumpTimer = 0;

    this.deadVictims = [true, true, true];
    this.survivedVictims = [false, false, false];
    this.unlockedIndex = 2;

    // Step 1: Pure Black Screen
    this.screen = 'WORST_ENDING';
    this.worstBlackOpacity = 1;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstButtonsVisible = false;
    this.emit();

    // Step 2: Flash White & Reveal Sonic.exe Crossing His Arms (NO "I AM GOD", Nothing Happening)
    this.later(() => {
      if (this.disposed || this.screen !== 'WORST_ENDING') return;
      this.buildWorstEndingStage();
      this.worstBlackOpacity = 0;
      this.whiteFlashOpacity = 1;
      this.whiteFlashFading = true;
      sound.worstEndingHum();
      this.emit();

      this.later(() => {
        if (this.disposed || this.screen !== 'WORST_ENDING') return;
        this.worstButtonsVisible = true;
        this.emit();
      }, 1350);
    }, 950);
  }

  private buildWorstEndingStage() {
    this.clearLevel();
    this.scene.background = new THREE.Color(0x040203);
    this.scene.fog = new THREE.FogExp2(0x080305, 0.045);

    const amb = new THREE.AmbientLight(0x94a3b8, 0.42);
    const rim = new THREE.DirectionalLight(0xe11d48, 1.35);
    rim.position.set(-4, 5, -5);
    const key = new THREE.DirectionalLight(0xe2e8f0, 1.25);
    key.position.set(3, 6, 7);
    this.levelGroup.add(amb, rim, key);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(14, 32),
      new THREE.MeshStandardMaterial({ color: 0x0b0608, roughness: 0.72 }),
    );
    floor.rotation.x = -Math.PI / 2;
    this.levelGroup.add(floor);

    this.exeMesh = buildExe();
    this.exeMesh.position.set(0, 0, 0);
    this.exeMesh.rotation.y = -Math.PI / 2;
    poseExeArmsCrossed(this.exeMesh);
    this.levelGroup.add(this.exeMesh);

    this.camera.position.set(0, 1.9, 6.2);
    this.camera.lookAt(0, 1.45, 0);
  }

  public resetAll() {
    this.unlockedIndex = 0;
    this.deadVictims = [false, false, false];
    this.survivedVictims = [false, false, false];
    this.selectedVictim = 0;
    this.worstBlackOpacity = 0;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstButtonsVisible = false;
    this.creamNastyParadiseDone = false;
    this.acDuoFallenEarly = null;
    this.csDuoFallenEarly = null;
    this.asDuoFallenEarly = null;
    this.trioSallyDeadInCorridor = false;
    this.trioCorridorDuoFailed = false;
    this.enterIntro();
  }

  private updateAnimatedProps(worldDt: number, elapsedMs: number) {
    for (const p of this.animatedProps) {
      if (p.type === 'followLight') {
        p.light.position.x = this.playerX;
      } else if (p.type === 'eyeLook') {
        p.mesh.position.x = THREE.MathUtils.lerp(p.mesh.position.x, this.playerX + 1.5, worldDt * 1.8);
        p.pupil.position.x = p.pupilBaseX + Math.sin(elapsedMs * 0.002) * 0.2;
      } else if (p.type === 'flickerLights') {
        p.lights.forEach((l, i) => {
          l.intensity = Math.sin(elapsedMs * 0.015 + i * 3.1) > -0.65 ? 1.85 : 0.15;
        });
      } else if (p.type === 'rain') {
        const pos = p.mesh.geometry.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < pos.count; i++) {
          let y = pos.getY(i) - 18 * worldDt;
          if (y < 0) y = 14;
          pos.setY(i, y);
        }
        pos.needsUpdate = true;
      } else if (p.type === 'snow') {
        const pos = p.mesh.geometry.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < pos.count; i++) {
          let y = pos.getY(i) - 3.2 * worldDt;
          let x = pos.getX(i) + Math.sin(elapsedMs * 0.0015 + i) * 0.65 * worldDt;
          if (y < 0) {
            y = 14;
            x = this.playerX + (Math.random() - 0.5) * 48;
          }
          pos.setXY(i, x, y);
        }
        pos.needsUpdate = true;
      } else if (p.type === 'petals') {
        const pos = p.mesh.geometry.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < pos.count; i++) {
          let y = pos.getY(i) - 1.6 * worldDt;
          let x = pos.getX(i) - 0.8 * worldDt;
          if (y < 0) {
            y = 12;
            x = Math.random() * 78;
          }
          pos.setXY(i, x, y);
        }
        pos.needsUpdate = true;
      } else if (p.type === 'warpRing') {
        p.grp.rotation.y += worldDt * 2.4;
      } else if (p.type === 'pendulum') {
        p.grp.rotation.z = Math.sin(elapsedMs * 0.0022 + p.phase) * 0.65;
      } else if (p.type === 'greenGoalPulse') {
        const pulse = 0.5 + 0.5 * Math.sin(elapsedMs * 0.007);
        p.light.intensity = 2.6 + pulse * 2.0;
        const mat = p.mesh.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = 0.55 + pulse * 0.4;
      } else if (p.type === 'ferrisWheel') {
        p.grp.rotation.z += worldDt * p.speed;
      }
    }
  }

  // ---- MAIN SIMULATION STEP ----
  private stepSimulation(dt: number, elapsedMs: number) {
    // Global smooth white fade-in / fade-out transitions across screens
    if (this.whiteFadeMode === 'in_to_select') {
      this.whiteFlashOpacity = Math.min(1, this.whiteFlashOpacity + dt * 1.4);
      this.emit();
      if (this.whiteFlashOpacity >= 1) {
        this.whiteFadeMode = 'none';
        this.enterSelect(true);
      }
      return;
    }
    if (this.whiteFadeMode === 'in_to_ending') {
      this.whiteFlashOpacity = Math.min(1, this.whiteFlashOpacity + dt * 1.15);
      this.emit();
      if (this.whiteFlashOpacity >= 1) {
        this.whiteFadeMode = 'none';
        this.startAmySoloEnding();
      }
      return;
    }
    if (this.whiteFlashFading && this.whiteFlashOpacity > 0) {
      this.whiteFlashOpacity = Math.max(0, this.whiteFlashOpacity - dt * 1.45);
      if (this.whiteFlashOpacity === 0) {
        this.whiteFlashFading = false;
      }
      this.emit();
    }

    if (this.screen === 'TITLE') {
      this.camera.position.set(Math.sin(elapsedMs * 0.0005) * 0.4, 3.2, 13.5);
      this.camera.lookAt(0, 1.4, 0);
      return;
    }

    if (this.screen === 'INTRO_CUTSCENE') {
      this.boyMeshes.forEach((m, idx) => {
        const u = m.userData as CharacterUserData;
        if (u?.tails) u.tails.rotation.y = Math.sin(elapsedMs * 0.004 + idx) * 0.12;
        if (u?.headGroup) u.headGroup.rotation.z = Math.sin(elapsedMs * 0.002 + idx) * 0.03;
      });
      this.camera.position.x += (this.introCam.x - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y += (this.introCam.y - this.camera.position.y) * Math.min(1, dt * 4);
      this.camera.position.z += (this.introCam.z - this.camera.position.z) * Math.min(1, dt * 4);
      this.camera.lookAt(this.camera.position.x * 0.35, 1.35, 0);
      return;
    }

    if (this.screen === 'INTRO_WALK') {
      this.introWalkTimer += dt;
      this.boyMeshes.forEach((m, idx) => {
        const isEgg = idx === 2;
        m.position.x += 5.4 * dt;
        const u = m.userData as CharacterUserData;
        const cyc = this.introWalkTimer * (isEgg ? 9.5 : 12.5) + idx * 0.9;
        const s = Math.sin(cyc);
        if (u?.legL && u?.legR) {
          u.legL.rotation.z = s * 0.64;
          u.legR.rotation.z = -s * 0.64;
          u.armL.rotation.z = -s * 0.52;
          u.armR.rotation.z = s * 0.52;
        }
        if (u?.tails) u.tails.rotation.y = Math.sin(cyc * 1.4) * 0.28;
      });
      this.camera.position.x += (2.5 - this.camera.position.x) * Math.min(1, dt * 2.5);
      this.camera.lookAt(this.camera.position.x * 0.6, 1.35, 0);

      if (this.introWalkTimer >= 2.25) {
        this.enterSelect();
      }
      return;
    }

    if (this.screen === 'AMY_FALLING') {
      if (this.amyFallingPhase === 'fall' && this.playerMesh) {
        this.amyFallingTimer += dt;
        const u = this.playerMesh.userData as CharacterUserData;
        for (const p of this.animatedProps) {
          if (p.type === 'rain') {
            const pos = p.mesh.geometry.attributes.position as THREE.BufferAttribute;
            for (let i = 0; i < pos.count; i++) {
              let y = pos.getY(i) + 28 * dt;
              if (y > 12) y = -12;
              pos.setY(i, y);
            }
            pos.needsUpdate = true;
          }
        }
        this.playerMesh.rotation.z = Math.sin(this.amyFallingTimer * 5.5) * 0.45 + 0.2;
        this.playerMesh.position.y = Math.sin(this.amyFallingTimer * 3.8) * 0.28;
        if (u?.armL && u?.armR && u?.legL && u?.legR) {
          const f = Math.sin(this.amyFallingTimer * 18);
          u.armL.rotation.z = 2.4 + f * 0.45;
          u.armR.rotation.z = 2.4 - f * 0.45;
          u.legL.rotation.z = f * 0.55;
          u.legR.rotation.z = -f * 0.55;
        }
      }
      return;
    }

    if (this.screen === 'WORST_ENDING') {
      if (this.exeMesh) {
        poseExeArmsCrossed(this.exeMesh);
        this.camera.position.set(0, 1.9, 6.2);
        this.camera.lookAt(0, 1.45, 0);
      }
      return;
    }

    // ---- AMY ACT 1 LEFT-PATH SECRET CUTSCENE & KICK SEQUENCE ----
    if (this.screen === 'AMY_SECRET_CUTSCENE') {
      if (this.playerMesh) this.animateLimbs(this.playerMesh, false, dt, false, 1);
      if (this.sonicMesh) this.animateLimbs(this.sonicMesh, false, dt, false, 1);
      this.camera.position.x += (-21.0 - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y = 2.55;
      this.camera.position.z = 10.6;
      this.camera.lookAt(-21.0, 1.35, 0);
      return;
    }

    if (this.screen === 'AMY_SECRET_KICK' && this.playerMesh && this.sonicMesh) {
      this.amyKickTimer += dt;
      for (const p of this.animatedProps) {
        if (p.type === 'warpRing') p.grp.rotation.y += dt * 2.4;
      }

      if (this.amyKickPhase === 'zoom') {
        const t = Math.min(1, this.amyKickTimer / 0.25);
        const sx = THREE.MathUtils.lerp(-24.2, -19.25, t * t);
        this.sonicMesh.position.set(sx, 0, 0);
        this.animateLimbs(this.sonicMesh, true, dt, false, 2.5);
        this.camera.position.x += (-20.0 - this.camera.position.x) * Math.min(1, dt * 6);
        this.camera.lookAt(this.camera.position.x, 1.4, 0);
        if (t >= 1) {
          this.amyKickPhase = 'kick';
          this.amyKickTimer = 0;
          const su = this.sonicMesh.userData as CharacterUserData;
          if (su?.legR && su?.legL && su?.armL && su?.armR) {
            su.legR.rotation.z = 1.42;
            su.legL.rotation.z = -0.35;
            su.armL.rotation.z = -0.95;
            su.armR.rotation.z = 0.85;
          }
          sound.kickImpact();
          this.flash(0.7, 110);
        }
      } else if (this.amyKickPhase === 'kick') {
        if (this.amyKickTimer >= 0.16) {
          this.amyKickPhase = 'launch';
          this.amyKickTimer = 0;
          this.setSpinBallMode(this.playerMesh, true);
        }
      } else if (this.amyKickPhase === 'launch') {
        const dur = 1.25;
        const t = Math.min(1, this.amyKickTimer / dur);
        this.playerX = THREE.MathUtils.lerp(-18.0, 77.5, t);
        this.playerY = Math.sin(t * Math.PI) * 3.8 + t * 1.6;
        this.playerMesh.position.set(this.playerX, this.playerY, 0);
        const au = this.playerMesh.userData as CharacterUserData;
        if (au?.spinBall) au.spinBall.rotation.z -= dt * 30;

        this.camera.position.x += (this.playerX + 2.5 - this.camera.position.x) * Math.min(1, dt * 11);
        this.camera.position.y = 2.9 + Math.sin(t * Math.PI) * 1.2;
        this.camera.position.z = 12.2;
        this.camera.lookAt(this.playerX, this.playerY + 1.2, 0);

        if (t >= 1) {
          this.amyKickPhase = 'fade_black';
          this.amyKickTimer = 0;
          this.blackFadeMode = 'out';
          sound.teleport();
          this.emit();
        }
      } else if (this.amyKickPhase === 'fade_black') {
        this.worstBlackOpacity = Math.min(1, this.worstBlackOpacity + dt * 1.55);
        this.emit();
        if (this.worstBlackOpacity >= 1) {
          this.startStage(0, 2, true);
          this.worstBlackOpacity = 1;
          this.blackFadeMode = 'in';
          this.emit();
        }
      }
      return;
    }

    // ---- AMY SOLO / AS DUO: 1-2-3 PUZZLE CHAMBER ----
    if ((this.screen === 'AMY_SOLO_PUZZLE' || this.screen === 'AS_DUO_AMY_PUZZLE') && this.playerMesh) {
      let move = 0;
      if (this.keys.left) move -= 1;
      if (this.keys.right) move += 1;

      const moving = move !== 0;
      if (moving) {
        this.facing = move;
        this.playerX += move * 7.6 * dt;
        const maxWalkX = this.puzzleDoorOpen ? 19.2 : 16.6;
        this.playerX = Math.max(-9.5, Math.min(maxWalkX, this.playerX));
        this.playerMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
        this.stepTimer += dt;
        if (this.stepTimer >= 0.27) {
          this.stepTimer = 0;
          sound.step(false);
        }
      } else {
        this.stepTimer = 0.2;
      }

      this.playerMesh.position.set(this.playerX, 0, 0);
      this.animateLimbs(this.playerMesh, moving, dt, false, 1);

      if (this.hammerSwingTimer > 0) {
        this.hammerSwingTimer = Math.max(0, this.hammerSwingTimer - dt);
        const u = this.playerMesh.userData as CharacterUserData;
        if (u?.hammerGroup) u.hammerGroup.visible = this.hammerSwingTimer > 0;
        if (u?.armR) u.armR.rotation.z = -1.6 + (1 - this.hammerSwingTimer / 0.28) * 2.5;
      }

      if (this.puzzleDoorOpen && this.puzzleDoorGroup) {
        this.puzzleDoorSlide = Math.min(4.8, this.puzzleDoorSlide + dt * 3.4);
        this.puzzleDoorGroup.position.y = 2.4 + this.puzzleDoorSlide;
      }

      // Detect nearest active unpressed switch
      let near: number | null = null;
      for (const sw of this.puzzleSwitches) {
        sw.orb.position.y = 1.65 + Math.sin(elapsedMs * 0.005 + sw.num) * 0.08;
        if (!sw.activated && Math.abs(this.playerX - sw.x) < 1.65) {
          near = sw.num;
        }
      }
      if (near !== this.puzzleNearNum) {
        this.puzzleNearNum = near;
        this.emit();
      }

      this.camera.position.x += (this.playerX + 1.5 - this.camera.position.x) * Math.min(1, dt * 6);
      this.camera.position.y = 3.0;
      this.camera.position.z = 11.4;
      this.camera.lookAt(this.camera.position.x, 1.6, 0);

      if (this.puzzleDoorOpen && this.playerX >= 17.6 && !this.eventTriggered) {
        this.eventTriggered = true;
        if (this.screen === 'AS_DUO_AMY_PUZZLE') {
          sound.teleport();
          this.flash(0.75, 160);
          this.startAsDuoKindAndFairIntro();
        } else {
          this.startAmySoloExitCutscene();
        }
      }
      return;
    }

    // ---- AMY SOLO ROUTE: WALKING OUT OF PUZZLE DOOR INTO SNOWY FOREST CUTSCENE ----
    if (this.screen === 'AMY_SOLO_EXIT_CUTSCENE' && this.playerMesh) {
      this.soloExitTimer += dt;
      this.updateAnimatedProps(dt, elapsedMs);

      this.playerX = Math.min(9.5, this.playerX + 4.4 * dt);
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.animateLimbs(this.playerMesh, this.playerX < 9.5, dt, false, 0.95);
      this.stepTimer += dt;
      if (this.playerX < 9.5 && this.stepTimer >= 0.3) {
        this.stepTimer = 0;
        sound.step(false);
      }

      if (this.playerX > 2.2 && this.soloExitPhase === 'door') {
        this.soloExitPhase = 'forest';
        this.stagePrompt = 'AMY STEPPED OUTSIDE INTO THE MIDNIGHT SNOW FOREST...';
        this.emit();
      }

      this.camera.position.x += (this.playerX + 1.8 - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y = 2.85;
      this.camera.position.z = 10.6;
      this.camera.lookAt(this.playerX + 0.8, 1.45, 0);

      if (this.soloExitTimer >= 3.1) {
        this.startAmySoloForestIntro();
      }
      return;
    }

    // ---- AMY SOLO / DUO: BOSS 1 INTRO DIALOGUE WITH SALLY.EXE (STITCHED EYES & MOUTH) ----
    if (
      (this.screen === 'AMY_SOLO_FOREST_INTRO' || this.screen === 'AC_DUO_SALLY_INTRO') &&
      this.playerMesh &&
      this.sallyExeMesh
    ) {
      this.updateAnimatedProps(dt, elapsedMs);
      if (!this.forestApproachDone) {
        this.bossX = Math.max(5.2, this.bossX - 4.8 * dt);
        this.sallyExeMesh.position.set(this.bossX, 0, 0);
        this.animateLimbs(this.sallyExeMesh, this.bossX > 5.2, dt, false, 0.85);
        if (this.bossX <= 5.2) {
          this.forestApproachDone = true;
          this.animateLimbs(this.sallyExeMesh, false, dt, false, 1);
        }
      } else {
        this.animateLimbs(this.sallyExeMesh, false, dt, false, 1);
      }
      this.animateLimbs(this.playerMesh, false, dt, false, 1);
      this.camera.position.x += (0 - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y = 2.8;
      this.camera.position.z = 12.2;
      this.camera.lookAt(0, 1.45, 0);
      return;
    }

    // ---- AMY SOLO / DUO: BOSS 1 — AMY VS SALLY.EXE (GROUND-ONLY, NO JUMPING!) ----
    if (
      (this.screen === 'AMY_SOLO_BOSS_1' || this.screen === 'AC_DUO_AMY_BOSS_1') &&
      this.playerMesh &&
      this.sallyExeMesh
    ) {
      this.updateAnimatedProps(dt, elapsedMs);
      if (this.amyInvuln > 0) this.amyInvuln = Math.max(0, this.amyInvuln - dt);

      // Amy ground-only movement (NO jump in Solo routes!)
      let move = 0;
      if (this.keys.left) move -= 1;
      if (this.keys.right) move += 1;
      const moving = move !== 0;
      if (moving) {
        this.facing = move;
        this.playerX = Math.max(-9.8, Math.min(9.8, this.playerX + move * 9.3 * dt));
        this.playerMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
      }
      this.playerY = 0;
      this.playerVy = 0;

      this.playerMesh.position.set(this.playerX, 0, 0);
      this.playerMesh.visible = this.amyInvuln <= 0 || Math.floor(elapsedMs / 65) % 2 === 0;
      this.animateLimbs(this.playerMesh, moving, dt, false, 1.15);

      const au = this.playerMesh.userData as CharacterUserData;
      if (au?.hammerGroup) au.hammerGroup.visible = true;

      // Hammer swing & hitbox
      if (this.hammerSwingTimer > 0) {
        this.hammerSwingTimer = Math.max(0, this.hammerSwingTimer - dt);
        const prog = 1 - this.hammerSwingTimer / 0.32;
        if (au?.armR) au.armR.rotation.z = -1.7 + prog * 2.85;
        if (this.hammerWaveMesh) {
          this.hammerWaveMesh.visible = true;
          this.hammerWaveMesh.position.set(this.playerX + this.facing * 1.45, 1.05, 0.2);
          this.hammerWaveMesh.scale.setScalar(0.8 + prog * 0.7);
        }
        if (!this.hammerHitDone && prog >= 0.25) {
          const hitX = this.playerX + this.facing * 1.45;
          if (Math.abs(hitX - this.bossX) < 2.2) {
            this.hammerHitDone = true;
            const hittingFront = Math.sign(this.playerX - this.bossX) === this.bossFacing;
            if (this.bossState === 'guard' && hittingFront) {
              sound.shieldClang();
              this.flash(0.35, 80);
              this.playerX = Math.max(-9.8, Math.min(9.8, this.playerX - this.facing * 1.6));
              this.bossStatusText = 'BLOCKED BY HER SHIELD! STRIKE BEHIND OR AFTER HER LUNGE!';
              this.emit();
            } else {
              this.applySoloBossDamage('boss1');
              return;
            }
          }
        }
      } else if (this.hammerWaveMesh) {
        this.hammerWaveMesh.visible = false;
      }

      // Sally.exe AI (Shield Guard -> Sword Telegraph -> Capped Lunge -> Recover)
      this.bossStateTimer -= dt;
      const su = this.sallyExeMesh.userData as CharacterUserData;
      const dirToAmy = this.playerX >= this.bossX ? 1 : -1;

      if (this.bossState === 'guard') {
        this.bossFacing = dirToAmy;
        this.sallyExeMesh.rotation.y = this.bossFacing === 1 ? 0 : Math.PI;
        this.bossX += this.bossFacing * (this.bossHp <= 3 ? 2.5 : 2.0) * dt;
        this.bossX = Math.max(-9.2, Math.min(9.2, this.bossX));
        this.animateLimbs(this.sallyExeMesh, true, dt, false, 0.65);
        if (su?.armL) su.armL.rotation.z = -1.25;
        if (su?.armR) su.armR.rotation.z = 0.45;
        if (this.bossStateTimer <= 0) {
          this.bossState = 'telegraph';
          this.bossStateTimer = this.bossHp <= 3 ? 0.56 : 0.68;
          this.bossFacing = dirToAmy;
          this.sallyExeMesh.rotation.y = this.bossFacing === 1 ? 0 : Math.PI;
          this.bossStatusText = 'SWORD LUNGE INCOMING! RUN CLEAR [◀ / ▶]!';
          this.emit();
        }
      } else if (this.bossState === 'telegraph') {
        this.animateLimbs(this.sallyExeMesh, false, dt, false, 1);
        if (su?.armR) su.armR.rotation.z = 1.65;
        if (su?.armL) su.armL.rotation.z = -0.35;
        if (this.bossStateTimer <= 0) {
          this.bossState = 'lunge';
          this.bossStateTimer = 0.42;
          sound.swordSlash();
          if (this.bossHp <= 3 && !this.sallyWaveActive) {
            this.sallyWaveActive = true;
            this.sallyWaveX = this.bossX + this.bossFacing * 1.1;
            this.sallyWaveDir = this.bossFacing;
            this.sallyWaveOriginX = this.sallyWaveX;
          }
          this.emit();
        }
      } else if (this.bossState === 'lunge') {
        this.bossX += this.bossFacing * (this.bossHp <= 3 ? 13.4 : 11.4) * dt;
        this.bossX = Math.max(-9.3, Math.min(9.3, this.bossX));
        this.animateLimbs(this.sallyExeMesh, true, dt, false, 1.8);
        if (su?.armR) su.armR.rotation.z = -1.45;
        if (su?.armL) su.armL.rotation.z = 0.35;

        if (this.amyInvuln <= 0 && Math.abs(this.playerX - this.bossX) < 1.38) {
          this.damageAmy('boss1');
          return;
        }

        if (this.bossStateTimer <= 0) {
          this.bossState = 'recover';
          this.bossStateTimer = 1.8;
          this.bossStatusText = 'SHIELD LOWERED! HIT SALLY.EXE WITH YOUR HAMMER [X]!';
          this.emit();
        }
      } else if (this.bossState === 'recover') {
        this.animateLimbs(this.sallyExeMesh, false, dt, false, 1);
        if (su?.armL) su.armL.rotation.z = 0.25;
        if (su?.armR) su.armR.rotation.z = -0.55;
        if (this.bossStateTimer <= 0) {
          this.bossState = 'guard';
          this.bossStateTimer = this.bossHp <= 3 ? 0.95 : 1.25;
          this.bossStatusText = 'SHE RAISED HER SHIELD AGAIN!';
          this.emit();
        }
      }

      // Short-range crimson sword slash wave (dissipates after 5.6 units so running back dodges cleanly!)
      if (this.sallyWaveActive && this.sallyWaveMesh) {
        this.sallyWaveMesh.visible = true;
        this.sallyWaveX += this.sallyWaveDir * 9.5 * dt;
        this.sallyWaveMesh.position.set(this.sallyWaveX, 0.85, 0);
        if (this.amyInvuln <= 0 && Math.abs(this.playerX - this.sallyWaveX) < 0.9) {
          this.sallyWaveActive = false;
          this.sallyWaveMesh.visible = false;
          this.damageAmy('boss1');
          return;
        }
        if (Math.abs(this.sallyWaveX - this.sallyWaveOriginX) > 5.6 || Math.abs(this.sallyWaveX) > 12.5) {
          this.sallyWaveActive = false;
          this.sallyWaveMesh.visible = false;
        }
      }

      this.sallyExeMesh.position.set(this.bossX, this.bossY, 0);
      this.camera.position.x += (this.playerX * 0.25 - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y = 3.2;
      this.camera.position.z = 13.4;
      this.camera.lookAt(this.camera.position.x, 1.5, 0);
      return;
    }

    // ---- AMY SOLO / DUO: SALLY DEFEATED -> GROUND EXPLODES INTO PIT CUTSCENE (NO DIALOGUES) ----
    if (
      (this.screen === 'AMY_SOLO_PIT_CUTSCENE' || this.screen === 'AC_DUO_PIT_CUTSCENE') &&
      this.playerMesh
    ) {
      this.pitCutTimer += dt;
      this.updateAnimatedProps(dt, elapsedMs);

      if (this.pitCutPhase === 'lay') {
        if (this.sallyExeMesh) {
          this.sallyExeMesh.rotation.z = Math.PI / 2;
          this.sallyExeMesh.position.y = 0.38;
        }
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        this.camera.position.set(0, 3.0, 12.8);
        this.camera.lookAt(0, 1.4, 0);
        if (this.pitCutTimer >= 1.15) {
          this.pitCutPhase = 'shake';
          this.pitCutTimer = 0;
          sound.doorRumble();
        }
      } else if (this.pitCutPhase === 'shake') {
        const jx = (Math.random() - 0.5) * 0.42;
        const jy = (Math.random() - 0.5) * 0.35;
        this.camera.position.set(jx, 3.0 + jy, 12.8);
        this.camera.lookAt(0, 1.4, 0);
        if (this.pitCutTimer >= 1.25) {
          this.pitCutPhase = 'explode';
          this.pitCutTimer = 0;
          sound.pitExplosion();
          this.flash(0.95, 220);
          this.setStatic(0.65);
          this.later(() => this.setStatic(0), 220);
          if (this.sallyExeMesh) this.sallyExeMesh.visible = false;
          if (this.forestFloorGroup) this.forestFloorGroup.visible = false;
          this.buildFreefallPitWalls();
        }
      } else if (this.pitCutPhase === 'explode') {
        for (const seg of this.pitWallSegments) {
          seg.position.y += 22 * dt;
          if (seg.position.y > 22) seg.position.y -= 44;
        }
        this.playerY -= 4.5 * dt;
        this.playerMesh.position.set(this.playerX, this.playerY, 0);
        this.playerMesh.rotation.z = Math.sin(this.pitCutTimer * 12) * 0.25;
        this.camera.position.set((Math.random() - 0.5) * 0.3, 1.2, 16.5);
        this.camera.lookAt(0, 0.8, 0);

        if (this.pitCutTimer >= 0.75) {
          this.pitCutPhase = 'fall_intro';
          this.pitCutTimer = 0;
          if (!this.exeMesh) {
            this.exeMesh = buildExe();
            this.levelGroup.add(this.exeMesh);
          }
          this.exeMesh.visible = true;
          this.exeMesh.position.set(0, 11.5, 0);
          this.exeMesh.rotation.y = -Math.PI / 2;
        }
      } else if (this.pitCutPhase === 'fall_intro') {
        for (const seg of this.pitWallSegments) {
          seg.position.y += 24 * dt;
          if (seg.position.y > 22) seg.position.y -= 44;
        }
        this.playerX = THREE.MathUtils.lerp(this.playerX, 0, dt * 4);
        this.playerY = THREE.MathUtils.lerp(this.playerY, -2.4, dt * 4);
        this.playerMesh.rotation.z = THREE.MathUtils.lerp(this.playerMesh.rotation.z, 0, dt * 6);
        this.playerMesh.position.set(this.playerX, this.playerY, 0);

        if (this.exeMesh) {
          this.exeMesh.position.y = THREE.MathUtils.lerp(this.exeMesh.position.y, 4.9, dt * 3.5);
        }
        this.camera.position.set(0, 1.1, 16.5);
        this.camera.lookAt(0, 1.0, 0);

        if (this.pitCutTimer >= 1.55) {
          if (this.screen === 'AC_DUO_PIT_CUTSCENE') {
            this.startAcDuoAmyBoss2(true);
          } else {
            this.startAmySoloBoss2(true);
          }
        }
      }
      return;
    }

    // ---- AMY SOLO / DUO: FINAL PIT BOSS — FREEFALL WALLED PIT VS SONIC.EXE (5 ESCALATING DROPS) ----
    if (
      (this.screen === 'AMY_SOLO_BOSS_2' || this.screen === 'AC_DUO_AMY_BOSS_2') &&
      this.playerMesh &&
      this.exeMesh
    ) {
      if (this.amyInvuln > 0) this.amyInvuln = Math.max(0, this.amyInvuln - dt);

      // Scroll vertical pit walls & wind particles upward to create intense freefall velocity
      const scrollSpd = 24 + this.pitRound * 2.5;
      for (const seg of this.pitWallSegments) {
        seg.position.y += scrollSpd * dt;
        if (seg.position.y > 22) seg.position.y -= 44;
      }
      for (const p of this.animatedProps) {
        if (p.type === 'rain') {
          const pos = p.mesh.geometry.attributes.position as THREE.BufferAttribute;
          for (let i = 0; i < pos.count; i++) {
            let y = pos.getY(i) + (scrollSpd + 6) * dt;
            if (y > 14) y = -14;
            pos.setY(i, y);
          }
          pos.needsUpdate = true;
        }
      }

      // Amy lateral freefall movement (NO jump in Solo routes!)
      let move = 0;
      if (this.keys.left) move -= 1;
      if (this.keys.right) move += 1;
      if (move !== 0) {
        this.facing = move;
        this.playerX = Math.max(-7.3, Math.min(7.3, this.playerX + move * 9.8 * dt));
        this.playerMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
      }

      this.playerY = -2.4;
      this.playerVy = 0;
      this.playerMesh.position.set(this.playerX, this.playerY, 0);
      this.playerMesh.rotation.z = -move * 0.16;
      this.playerMesh.visible = this.amyInvuln <= 0 || Math.floor(elapsedMs / 65) % 2 === 0;
      const au = this.playerMesh.userData as CharacterUserData;
      if (au?.hammerGroup) au.hammerGroup.visible = true;
      if (au?.armL) au.armL.rotation.z = 1.95 + Math.sin(elapsedMs * 0.015) * 0.2;

      // Hammer swing & hit check against stunned Sonic.exe
      if (this.hammerSwingTimer > 0) {
        this.hammerSwingTimer = Math.max(0, this.hammerSwingTimer - dt);
        const prog = 1 - this.hammerSwingTimer / 0.32;
        if (au?.armR) au.armR.rotation.z = -1.7 + prog * 2.85;
        if (this.hammerWaveMesh) {
          this.hammerWaveMesh.visible = true;
          this.hammerWaveMesh.position.set(this.playerX + this.facing * 1.4, this.playerY + 1.15, 0.25);
          this.hammerWaveMesh.scale.setScalar(0.85 + prog * 0.7);
        }
        if (!this.hammerHitDone && this.pitSubPhase === 'stun' && prog >= 0.2) {
          const d = Math.hypot(this.playerX - this.bossX, this.playerY - this.bossY);
          if (d < 2.95) {
            this.hammerHitDone = true;
            this.applySoloBossDamage('boss2');
            return;
          }
        }
      } else {
        if (au?.armR) au.armR.rotation.z = 1.8 - Math.sin(elapsedMs * 0.015) * 0.2;
        if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;
      }

      // Falling crimson orb hazards
      for (let i = this.pitHazards.length - 1; i >= 0; i--) {
        const hz = this.pitHazards[i];
        hz.mesh.position.x += hz.vx * dt;
        hz.mesh.position.y += hz.vy * dt;
        hz.mesh.rotation.z += 5 * dt;
        if (
          this.amyInvuln <= 0 &&
          Math.hypot(hz.mesh.position.x - this.playerX, hz.mesh.position.y - (this.playerY + 0.9)) < 1.1
        ) {
          this.levelGroup.remove(hz.mesh);
          this.pitHazards.splice(i, 1);
          this.damageAmy('boss2');
          return;
        }
        if (hz.mesh.position.y < -10) {
          this.levelGroup.remove(hz.mesh);
          this.pitHazards.splice(i, 1);
        }
      }

      // Sonic.exe 5-drop pattern: Hover & Hazard barrage -> High-speed Drop -> Stop so Amy can hit him -> Rise & escalate!
      this.bossStateTimer -= dt;
      const round = this.pitRound;

      if (this.pitSubPhase === 'hover') {
        const trackSpeed = 4.5 + round * 1.25;
        this.bossX += Math.sign(this.playerX - this.bossX) * Math.min(Math.abs(this.playerX - this.bossX), trackSpeed * dt);
        this.bossY = 4.9 + Math.sin(elapsedMs * 0.008) * 0.25;
        this.pitDropTargetX = this.bossX;

        if (this.pitTelegraphMesh) {
          this.pitTelegraphMesh.visible = true;
          this.pitTelegraphMesh.position.set(this.bossX, 1.0, -0.35);
          const m = this.pitTelegraphMesh.material as THREE.MeshBasicMaterial;
          m.opacity = 0.22 + 0.18 * Math.sin(elapsedMs * 0.02);
        }

        // Spawn falling crimson hazards during hover depending on difficulty round
        this.pitHazardTimer -= dt;
        if (this.pitHazardTimer <= 0 && round >= 2) {
          this.pitHazardTimer = Math.max(0.28, 0.72 - round * 0.09);
          this.spawnPitHazard(
            this.bossX + (Math.random() - 0.5) * 3.8,
            this.bossY - 0.5,
            (Math.random() - 0.5) * (round >= 4 ? 2.4 : 0.8),
            -(9.5 + round * 1.3),
          );
        }

        if (this.bossStateTimer <= 0) {
          this.pitSubPhase = 'drop';
          this.pitDropTargetX = this.playerX;
          this.pitExeVy = -(12.5 + round * 2.5);
          sound.swordSlash();
          this.bossStatusText = `ROUND ${round}/5 — SONIC.EXE DROPPING! DODGE [◀ / ▶]!`;
          this.emit();
        }
      } else if (this.pitSubPhase === 'drop') {
        if (this.pitTelegraphMesh) {
          this.pitTelegraphMesh.visible = true;
          this.pitTelegraphMesh.position.set(this.pitDropTargetX, 1.0, -0.35);
        }
        // Track slightly on rounds 4-5 for high tension
        const homeRate = round >= 4 ? 2.3 : 0;
        this.bossX += (this.pitDropTargetX - this.bossX) * Math.min(1, dt * 8) + Math.sign(this.playerX - this.bossX) * homeRate * dt;
        this.bossY += this.pitExeVy * dt;

        if (
          this.amyInvuln <= 0 &&
          Math.abs(this.playerX - this.bossX) < 1.3 &&
          Math.abs(this.playerY - this.bossY) < 1.45
        ) {
          this.damageAmy('boss2');
          return;
        }

        if (this.bossY <= -2.2) {
          this.bossY = -2.2;
          if (this.pitTelegraphMesh) this.pitTelegraphMesh.visible = false;
          this.pitDropsDone++;
          const requiredPasses = round >= 4 ? 2 : 1;
          if (this.pitDropsDone < requiredPasses) {
            // Multiple rapid drop-passes on late rounds before stopping!
            this.pitSubPhase = 'rise';
            this.bossStateTimer = 0.55;
            this.bossStatusText = `DOUBLE DIVE! KEEP DODGING!`;
            this.emit();
          } else {
            // He STOPS right in the pit to give Amy time to hit him!
            this.pitSubPhase = 'stun';
            this.bossStateTimer = Math.max(1.55, 2.55 - round * 0.16);
            this.bossStatusText = `HE STOPPED! HIT HIM NOW WITH YOUR HAMMER [X]!`;
            sound.tone(540, 0.1, 'triangle', 0.12);
            this.emit();
          }
        }
      } else if (this.pitSubPhase === 'stun') {
        // Sonic.exe hovers motionless/reeling inside reach so Amy can move in & smash him with [X]
        this.bossY = -2.1 + Math.sin(elapsedMs * 0.012) * 0.12;
        if (this.bossStateTimer <= 0) {
          this.pitSubPhase = 'rise';
          this.bossStateTimer = 0.85;
          this.bossStatusText = `MISSED! HE IS RISING BACK UP FOR ANOTHER DROP!`;
          this.emit();
        }
      } else if (this.pitSubPhase === 'rise') {
        this.bossY = THREE.MathUtils.lerp(this.bossY, 4.9, dt * 5.2);
        if (this.bossStateTimer <= 0 || this.bossY >= 4.7) {
          this.bossY = 4.9;
          this.pitSubPhase = 'hover';
          this.bossStateTimer = Math.max(0.62, 1.25 - round * 0.11);
          this.pitHazardTimer = 0.15;
          this.bossStatusText = `ROUND ${round}/5 — DODGE HIS DROP!`;
          this.emit();
        }
      }

      this.exeMesh.position.set(this.bossX, this.bossY, 0);
      this.exeMesh.rotation.y = this.playerX >= this.bossX ? 0 : Math.PI;
      this.camera.position.set(0, 1.1, 16.5);
      this.camera.lookAt(0, 1.0, 0);
      return;
    }

    // ---- AMY SOLO ROUTE: VOID ENDING SCENE ----
    if (this.screen === 'AMY_SOLO_ENDING' && this.playerMesh) {
      this.soloEndingTimer += dt;
      this.camera.position.set(Math.sin(this.soloEndingTimer * 0.25) * 0.45, 2.5, 7.6);
      this.camera.lookAt(0, 0.35, 0);
      return;
    }

    // ---- CREAM SOLO / DUO: 2-3-1 PUZZLE ROOM ----
    if (
      (this.screen === 'CREAM_SOLO_PUZZLE' ||
        this.screen === 'AC_DUO_CREAM_PUZZLE' ||
        this.screen === 'CS_DUO_CREAM_PUZZLE') &&
      this.playerMesh
    ) {
      let move = 0;
      if (this.keys.left) move -= 1;
      if (this.keys.right) move += 1;
      const moving = move !== 0;
      if (moving) {
        this.facing = move;
        this.playerX += move * 7.8 * dt;
        const maxWalkX = this.puzzleDoorOpen ? 18.8 : 16.4;
        this.playerX = Math.max(-9.5, Math.min(maxWalkX, this.playerX));
        this.playerMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
        this.stepTimer += dt;
        if (this.stepTimer >= 0.27) {
          this.stepTimer = 0;
          sound.step(false);
        }
      } else {
        this.stepTimer = 0.2;
      }

      this.playerMesh.position.set(this.playerX, 0, 0);
      this.animateLimbs(this.playerMesh, moving, dt, false, 1);

      if (this.hammerSwingTimer > 0) {
        this.hammerSwingTimer = Math.max(0, this.hammerSwingTimer - dt);
        const u = this.playerMesh.userData as CharacterUserData;
        if (u?.armR) u.armR.rotation.z = -1.3 + (1 - this.hammerSwingTimer / 0.26) * 2.1;
      }

      if (this.puzzleDoorOpen && this.puzzleDoorGroup) {
        this.puzzleDoorSlide = Math.min(4.8, this.puzzleDoorSlide + dt * 3.4);
        this.puzzleDoorGroup.position.y = 2.4 + this.puzzleDoorSlide;
      }

      let near: number | null = null;
      for (const sw of this.puzzleSwitches) {
        sw.orb.position.y = 1.65 + Math.sin(elapsedMs * 0.005 + sw.num) * 0.08;
        if (!sw.activated && Math.abs(this.playerX - sw.x) < 1.65) {
          near = sw.num;
        }
      }
      if (near !== this.puzzleNearNum) {
        this.puzzleNearNum = near;
        this.emit();
      }

      this.camera.position.x += (this.playerX + 1.5 - this.camera.position.x) * Math.min(1, dt * 6);
      this.camera.position.y = 3.0;
      this.camera.position.z = 11.4;
      this.camera.lookAt(this.camera.position.x, 1.6, 0);

      // Right as Cream approaches the open exit to escape -> Cheese.exe ambushes her!
      if (this.puzzleDoorOpen && this.playerX >= 16.4 && !this.eventTriggered) {
        this.eventTriggered = true;
        if (this.screen === 'CS_DUO_CREAM_PUZZLE') {
          this.startCsDuoCheeseIntro();
        } else if (this.screen === 'AC_DUO_CREAM_PUZZLE') {
          this.startAcDuoCheeseIntro();
        } else {
          this.startCreamCheeseIntro();
        }
      }
      return;
    }

    // ---- CREAM SOLO / DUO: CHEESE.EXE DIALOGUE CUTSCENE INSIDE PUZZLE ROOM ----
    if (
      (this.screen === 'CREAM_SOLO_CHEESE_INTRO' ||
        this.screen === 'AC_DUO_CHEESE_INTRO' ||
        this.screen === 'CS_DUO_CHEESE_INTRO') &&
      this.playerMesh &&
      this.cheeseExeMesh
    ) {
      this.animateLimbs(this.playerMesh, false, dt, false, 1);
      this.cheeseExeMesh.position.y = 1.2 + Math.sin(elapsedMs * 0.0045) * 0.25;
      this.animateLimbs(this.cheeseExeMesh, false, dt, false, 1.5);
      this.camera.position.x += (0 - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y = 2.9;
      this.camera.position.z = 12.2;
      this.camera.lookAt(0, 1.45, 0);
      return;
    }

    // ---- CREAM SOLO / DUO: BOSS 1 — CREAM VS CHEESE.EXE INSIDE PUZZLE ROOM (NO JUMP, HP = 3) ----
    if (
      (this.screen === 'CREAM_SOLO_BOSS_1' ||
        this.screen === 'AC_DUO_CREAM_BOSS_1' ||
        this.screen === 'CS_DUO_CREAM_BOSS_1') &&
      this.playerMesh &&
      this.cheeseExeMesh
    ) {
      if (this.amyInvuln > 0) this.amyInvuln = Math.max(0, this.amyInvuln - dt);

      let move = 0;
      if (this.keys.left) move -= 1;
      if (this.keys.right) move += 1;
      const moving = move !== 0;
      if (moving) {
        this.facing = move;
        this.playerX = Math.max(-9.3, Math.min(9.3, this.playerX + move * 9.0 * dt));
        this.playerMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
      }
      this.playerY = 0;
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.playerMesh.visible = this.amyInvuln <= 0 || Math.floor(elapsedMs / 65) % 2 === 0;
      this.animateLimbs(this.playerMesh, moving, dt, false, 1.15);

      // Cream strike wave (no jumping!)
      const cu = this.playerMesh.userData as CharacterUserData;
      if (this.hammerSwingTimer > 0) {
        this.hammerSwingTimer = Math.max(0, this.hammerSwingTimer - dt);
        const prog = 1 - this.hammerSwingTimer / 0.3;
        if (cu?.armR) cu.armR.rotation.z = -1.4 + prog * 2.4;
        if (this.hammerWaveMesh) {
          this.hammerWaveMesh.visible = true;
          this.hammerWaveMesh.position.set(this.playerX + this.facing * 1.25, 1.0, 0.2);
          this.hammerWaveMesh.scale.setScalar(0.75 + prog * 0.65);
        }
        if (!this.hammerHitDone && prog >= 0.2) {
          const hitX = this.playerX + this.facing * 1.25;
          if (this.bossState === 'stop' && Math.hypot(hitX - this.bossX, 1.0 - this.bossY) < 2.25) {
            this.hammerHitDone = true;
            this.damageCheeseExe();
            return;
          }
        }
      } else if (this.hammerWaveMesh) {
        this.hammerWaveMesh.visible = false;
      }

      // Cheese.exe AI: bounces all over the puzzle room walls/floor/ceiling, then stops low!
      this.bossStateTimer -= dt;
      if (this.bossState === 'bounce') {
        const enragedMult = this.bossHp === 1 ? 1.28 : this.bossHp === 2 ? 1.14 : 1.0;
        this.bossX += this.cheeseVx * enragedMult * dt;
        this.bossY += this.cheeseVy * enragedMult * dt;

        if (this.bossX >= 8.9) {
          this.bossX = 8.9;
          this.cheeseVx = -Math.abs(this.cheeseVx);
          sound.cheeseBounce();
        } else if (this.bossX <= -8.9) {
          this.bossX = -8.9;
          this.cheeseVx = Math.abs(this.cheeseVx);
          sound.cheeseBounce();
        }
        if (this.bossY >= 5.6) {
          this.bossY = 5.6;
          this.cheeseVy = -Math.abs(this.cheeseVy);
          sound.cheeseBounce();
        } else if (this.bossY <= 0.65) {
          this.bossY = 0.65;
          this.cheeseVy = Math.abs(this.cheeseVy);
          sound.cheeseBounce();
        }

        this.cheeseExeMesh.rotation.y = this.cheeseVx >= 0 ? 0 : Math.PI;
        this.animateLimbs(this.cheeseExeMesh, true, dt, false, 1.7);

        if (this.amyInvuln <= 0 && Math.hypot(this.playerX - this.bossX, 0.9 - this.bossY) < 1.15) {
          this.damageCream('cheese');
          return;
        }

        if (this.bossStateTimer <= 0) {
          this.bossState = 'stop';
          this.bossStateTimer = 2.45;
          this.bossStatusText = 'CHEESE.EXE STOPPED! RUN OVER AND HIT HIM [X]!';
          sound.tone(540, 0.1, 'triangle', 0.12);
          this.emit();
        }
      } else {
        // 'stop' — lowers gently to reachable ground hover so Cream can walk over and strike!
        this.bossY = THREE.MathUtils.lerp(this.bossY, 0.92, dt * 6.5);
        this.cheeseExeMesh.rotation.y = this.playerX >= this.bossX ? 0 : Math.PI;
        this.animateLimbs(this.cheeseExeMesh, false, dt, false, 1);
        if (this.bossStateTimer <= 0) {
          this.bossState = 'bounce';
          this.bossStateTimer = 4.2;
          this.cheeseVx = (this.bossX > 0 ? -1 : 1) * (7.2 + (3 - this.bossHp) * 0.9);
          this.cheeseVy = 6.8 + (3 - this.bossHp) * 0.7;
          this.bossStatusText = 'HE IS BOUNCING AROUND THE ROOM! DODGE [◀ / ▶]!';
          this.emit();
        }
      }

      this.cheeseExeMesh.position.set(this.bossX, this.bossY, 0);
      this.camera.position.x += (this.playerX * 0.25 - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y = 3.2;
      this.camera.position.z = 13.4;
      this.camera.lookAt(this.camera.position.x, 1.6, 0);
      return;
    }

    // ---- CREAM SOLO / DUO: RUNNING OUT OF PUZZLE ROOM CUTSCENE ----
    if (
      (this.screen === 'CREAM_SOLO_RUN_EXIT' ||
        this.screen === 'AC_DUO_CREAM_RUN_EXIT' ||
        this.screen === 'CS_DUO_CREAM_RUN_EXIT') &&
      this.playerMesh
    ) {
      this.creamExitTimer += dt;
      this.playerX = Math.min(19.2, this.playerX + 7.2 * dt);
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.playerMesh.rotation.y = 0;
      this.animateLimbs(this.playerMesh, true, dt, false, 1.25);
      this.stepTimer += dt;
      if (this.stepTimer >= 0.25) {
        this.stepTimer = 0;
        sound.step(false);
      }

      this.camera.position.x += (this.playerX + 1.5 - this.camera.position.x) * Math.min(1, dt * 5);
      this.camera.position.y = 3.0;
      this.camera.position.z = 11.4;
      this.camera.lookAt(this.playerX + 0.5, 1.5, 0);

      if (this.creamExitTimer >= 1.45) {
        this.worstBlackOpacity = Math.min(1, (this.creamExitTimer - 1.45) / 0.55);
        this.emit();
      }
      if (this.creamExitTimer >= 2.05) {
        if (this.screen === 'CS_DUO_CREAM_RUN_EXIT') {
          this.startCsDuoSallyTransition();
        } else if (this.screen === 'AC_DUO_CREAM_RUN_EXIT') {
          this.startAcDuoAmyTransition();
        } else {
          this.startCreamRedVoidIntro();
        }
      }
      return;
    }

    // ---- CREAM SOLO ROUTE: RED VOID WITH PILLARS DIALOGUE (EXE ON LEFT, CREAM ON RIGHT) ----
    if (this.screen === 'CREAM_SOLO_VOID_INTRO' && this.playerMesh && this.exeMesh) {
      if (this.worstBlackOpacity > 0) {
        this.worstBlackOpacity = Math.max(0, this.worstBlackOpacity - dt * 1.8);
        this.emit();
      }
      this.animateLimbs(this.playerMesh, false, dt, false, 1);
      this.animateLimbs(this.exeMesh, false, dt, false, 1);
      this.camera.position.x += (0 - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y = 2.9;
      this.camera.position.z = 12.6;
      this.camera.lookAt(0, 1.45, 0);
      return;
    }

    // ---- CREAM SOLO ROUTE: BOSS 2 — RED VOID VS SONIC.EXE (RED ORBS + SPIN DASH, NO JUMP!) ----
    if (this.screen === 'CREAM_SOLO_BOSS_2' && this.playerMesh && this.exeMesh) {
      if (this.amyInvuln > 0) this.amyInvuln = Math.max(0, this.amyInvuln - dt);

      let move = 0;
      if (this.keys.left) move -= 1;
      if (this.keys.right) move += 1;
      const moving = move !== 0;
      if (moving) {
        this.facing = move;
        this.playerX = Math.max(-9.3, Math.min(9.3, this.playerX + move * 9.4 * dt));
        this.playerMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
      }
      this.playerY = 0;
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.playerMesh.visible = this.amyInvuln <= 0 || Math.floor(elapsedMs / 65) % 2 === 0;
      this.animateLimbs(this.playerMesh, moving, dt, false, 1.2);

      // Cream Strike FX & Damage Check
      const cu = this.playerMesh.userData as CharacterUserData;
      if (this.hammerSwingTimer > 0) {
        this.hammerSwingTimer = Math.max(0, this.hammerSwingTimer - dt);
        const prog = 1 - this.hammerSwingTimer / 0.3;
        if (cu?.armR) cu.armR.rotation.z = -1.4 + prog * 2.4;
        if (this.hammerWaveMesh) {
          this.hammerWaveMesh.visible = true;
          this.hammerWaveMesh.position.set(this.playerX + this.facing * 1.3, 1.0, 0.2);
          this.hammerWaveMesh.scale.setScalar(0.8 + prog * 0.65);
        }
        if (!this.hammerHitDone && this.creamBoss2SubPhase === 'recover' && prog >= 0.2) {
          const hitX = this.playerX + this.facing * 1.3;
          if (Math.abs(hitX - this.bossX) < 2.25) {
            this.hammerHitDone = true;
            this.damageSonicExeInVoid();
            return;
          }
        }
      } else if (this.hammerWaveMesh) {
        this.hammerWaveMesh.visible = false;
      }

      // Update falling/arcing Red Orbs (spaced safely so Cream weaves left/right on floor!)
      for (let i = this.creamOrbMeshes.length - 1; i >= 0; i--) {
        const ob = this.creamOrbMeshes[i];
        ob.vy -= 14.5 * dt;
        ob.mesh.position.x += ob.vx * dt;
        ob.mesh.position.y += ob.vy * dt;
        ob.mesh.rotation.y += 5 * dt;

        // Project shadow warning ring along floor
        ob.ring.position.set(ob.mesh.position.x, 0.04, 0);
        const s = Math.max(0.45, Math.min(1.25, 1.25 - ob.mesh.position.y * 0.1));
        ob.ring.scale.setScalar(s);

        if (this.amyInvuln <= 0 && Math.hypot(ob.mesh.position.x - this.playerX, ob.mesh.position.y - 0.9) < 0.95) {
          this.levelGroup.remove(ob.mesh, ob.ring);
          this.creamOrbMeshes.splice(i, 1);
          this.damageCream('void');
          return;
        }
        if (ob.mesh.position.y <= 0.15) {
          this.levelGroup.remove(ob.mesh, ob.ring);
          this.creamOrbMeshes.splice(i, 1);
        }
      }

      // Sonic.exe AI: Throw Red Orbs -> Spin Dash Charge -> Spin Dash -> Stop so Cream can hit him!
      this.bossStateTimer -= dt;
      const eu = this.exeMesh.userData as CharacterUserData;

      if (this.creamBoss2SubPhase === 'orbs') {
        this.setSpinBallMode(this.exeMesh, false);
        this.bossY = THREE.MathUtils.lerp(this.bossY, 0, dt * 8);
        this.exeMesh.rotation.y = this.playerX >= this.bossX ? 0 : Math.PI;
        this.animateLimbs(this.exeMesh, false, dt, false, 1);
        if (eu?.armR) eu.armR.rotation.z = -0.9 + Math.sin(elapsedMs * 0.014) * 0.5;

        if (this.bossStateTimer <= 0) {
          if (this.creamOrbVolleys < 2) {
            this.creamOrbVolleys++;
            this.spawnCreamVoidOrbVolley();
            this.bossStateTimer = 1.05;
            this.bossStatusText = 'RED ORBS INCOMING! WEAVE THROUGH THE GAPS [◀ / ▶]!';
            this.emit();
          } else {
            this.creamBoss2SubPhase = 'spindash_prep';
            this.bossStateTimer = 0.72;
            this.creamSpinDir = this.playerX >= this.bossX ? 1 : -1;
            this.setSpinBallMode(this.exeMesh, true);
            sound.spinDashRev();
            this.bossStatusText = 'HE IS CHARGING A SPIN DASH! MOVE CLEAR [◀ / ▶]!';
            this.emit();
          }
        }
      } else if (this.creamBoss2SubPhase === 'spindash_prep') {
        this.setSpinBallMode(this.exeMesh, true);
        if (eu?.spinBall) eu.spinBall.rotation.z -= this.creamSpinDir * dt * 28;
        this.exeMesh.position.x = this.bossX + (Math.random() - 0.5) * 0.12;
        if (this.bossStateTimer <= 0) {
          this.creamBoss2SubPhase = 'spindash';
          this.bossStateTimer = 0.56; // fixed-distance horizontal Spin Dash (~8.4 units) so positioning dodges cleanly
          sound.swordSlash();
          this.bossStatusText = 'SPIN DASH!!';
          this.emit();
        }
      } else if (this.creamBoss2SubPhase === 'spindash') {
        this.setSpinBallMode(this.exeMesh, true);
        if (eu?.spinBall) eu.spinBall.rotation.z -= this.creamSpinDir * dt * 36;
        const dashSpd = 14.2 + (5 - this.bossHp) * 0.6;
        this.bossX += this.creamSpinDir * dashSpd * dt;
        if (this.bossX >= 9.1 || this.bossX <= -9.1) {
          this.bossX = Math.max(-9.1, Math.min(9.1, this.bossX));
          this.creamSpinDir *= -1;
        }
        if (this.amyInvuln <= 0 && Math.abs(this.playerX - this.bossX) < 1.25) {
          this.damageCream('void');
          return;
        }
        if (this.bossStateTimer <= 0) {
          this.creamBoss2SubPhase = 'recover';
          this.bossStateTimer = 2.25;
          this.setSpinBallMode(this.exeMesh, false);
          this.bossStatusText = 'SONIC.EXE STOPPED! RUN UP AND STRIKE HIM [X]!';
          sound.tone(540, 0.1, 'triangle', 0.12);
          this.emit();
        }
      } else if (this.creamBoss2SubPhase === 'recover') {
        this.setSpinBallMode(this.exeMesh, false);
        this.exeMesh.rotation.y = this.playerX >= this.bossX ? 0 : Math.PI;
        this.animateLimbs(this.exeMesh, false, dt, false, 1);
        if (this.bossStateTimer <= 0) {
          this.creamBoss2SubPhase = 'orbs';
          this.creamOrbVolleys = 0;
          this.bossStateTimer = 0.65;
          this.bossStatusText = 'WATCH OUT FOR MORE RED ORBS!';
          this.emit();
        }
      }

      if (this.creamBoss2SubPhase !== 'spindash_prep') {
        this.exeMesh.position.set(this.bossX, this.bossY, 0);
      } else {
        this.exeMesh.position.y = this.bossY;
      }

      this.camera.position.x += (this.playerX * 0.25 - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y = 3.2;
      this.camera.position.z = 13.6;
      this.camera.lookAt(this.camera.position.x, 1.5, 0);
      return;
    }

    // ---- CREAM SOLO ROUTE: RUN RIGHT -> LEAP AS SPINNING BALL -> VANISH IN WARP RING -> WHITE -> BLACK ----
    if (this.screen === 'CREAM_SOLO_WARP_ENDING' && this.playerMesh) {
      this.creamWarpTimer += dt;
      if (this.warpRingGroup) {
        this.warpRingGroup.rotation.y += dt * 3.0;
      }

      if (this.creamWarpPhase === 'run') {
        this.playerX += 7.5 * dt;
        this.playerMesh.rotation.y = 0; // facing right
        this.playerMesh.position.set(this.playerX, 0, 0);
        this.animateLimbs(this.playerMesh, true, dt, false, 1.25);
        this.stepTimer += dt;
        if (this.stepTimer >= 0.24) {
          this.stepTimer = 0;
          sound.step(false);
        }
        this.camera.position.x += (this.playerX + 1.8 - this.camera.position.x) * Math.min(1, dt * 5);
        this.camera.lookAt(this.playerX + 1.5, 1.5, 0);

        if (this.playerX >= 3.2) {
          this.creamWarpPhase = 'leap';
          this.creamWarpTimer = 0;
          this.setSpinBallMode(this.playerMesh, true);
          sound.jump();
        }
      } else if (this.creamWarpPhase === 'leap') {
        const t = Math.min(1, this.creamWarpTimer / 0.85);
        this.playerX = THREE.MathUtils.lerp(3.2, 9.6, t);
        this.playerY = Math.sin(t * Math.PI) * 3.2 + t * 2.3;
        this.playerMesh.position.set(this.playerX, this.playerY, 0);
        const cu = this.playerMesh.userData as CharacterUserData;
        if (cu?.spinBall) cu.spinBall.rotation.z -= dt * 26;

        this.camera.position.x += (7.2 - this.camera.position.x) * Math.min(1, dt * 4);
        this.camera.lookAt(7.8, 2.2, 0);

        if (t >= 1) {
          // Cream & Giant Warp Ring vanish into pure WHITE!
          this.playerMesh.visible = false;
          if (this.warpRingGroup) this.warpRingGroup.visible = false;
          this.creamWarpPhase = 'white';
          this.creamWarpTimer = 0;
          this.whiteFlashOpacity = 0;
          this.whiteFlashFading = false;
          sound.teleport();
          this.emit();
        }
      } else if (this.creamWarpPhase === 'white') {
        this.whiteFlashOpacity = Math.min(1, this.whiteFlashOpacity + dt * 2.1);
        this.emit();
        if (this.whiteFlashOpacity >= 1 && this.creamWarpTimer >= 0.7) {
          this.creamWarpPhase = 'black';
          this.creamWarpTimer = 0;
          this.worstBlackOpacity = 1;
          this.emit();
        }
      } else if (this.creamWarpPhase === 'black') {
        this.whiteFlashOpacity = Math.max(0, this.whiteFlashOpacity - dt * 1.9);
        this.emit();
        if (this.whiteFlashOpacity <= 0 && this.creamWarpTimer >= 0.8) {
          this.startCreamSoloEnding();
        }
      }
      return;
    }

    if (this.screen === 'CREAM_SOLO_ENDING' && this.playerMesh) {
      this.soloEndingTimer += dt;
      this.camera.position.set(Math.sin(this.soloEndingTimer * 0.25) * 0.45, 2.5, 7.6);
      this.camera.lookAt(0, 0.35, 0);
      return;
    }

    // ---- SALLY SOLO / CS DUO / AS DUO: 3-1-4-2 PUZZLE CHAMBER ----
    if (
      (this.screen === 'SALLY_SOLO_PUZZLE' ||
        this.screen === 'CS_DUO_SALLY_PUZZLE' ||
        this.screen === 'AS_DUO_SALLY_PUZZLE') &&
      this.playerMesh
    ) {
      let move = 0;
      if (this.keys.left) move -= 1;
      if (this.keys.right) move += 1;
      const moving = move !== 0;
      if (moving) {
        this.facing = move;
        this.playerX += move * 7.8 * dt;
        const maxWalkX = this.puzzleDoorOpen ? 19.2 : 16.4;
        this.playerX = Math.max(-10.0, Math.min(maxWalkX, this.playerX));
        this.playerMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
        this.stepTimer += dt;
        if (this.stepTimer >= 0.27) {
          this.stepTimer = 0;
          sound.step(false);
        }
      } else {
        this.stepTimer = 0.2;
      }

      this.playerMesh.position.set(this.playerX, 0, 0);
      this.animateLimbs(this.playerMesh, moving, dt, false, 1);

      const su = this.playerMesh.userData as CharacterUserData;
      if (su?.swordGroup) su.swordGroup.visible = true;
      if (su?.shieldGroup) su.shieldGroup.visible = true;
      if (this.hammerSwingTimer > 0) {
        this.hammerSwingTimer = Math.max(0, this.hammerSwingTimer - dt);
        if (su?.armR) su.armR.rotation.z = -1.55 + (1 - this.hammerSwingTimer / 0.26) * 2.35;
      }

      if (this.puzzleDoorOpen && this.puzzleDoorGroup) {
        this.puzzleDoorSlide = Math.min(4.8, this.puzzleDoorSlide + dt * 3.4);
        this.puzzleDoorGroup.position.y = 2.4 + this.puzzleDoorSlide;
      }

      let near: number | null = null;
      for (const sw of this.puzzleSwitches) {
        sw.orb.position.y = 1.65 + Math.sin(elapsedMs * 0.005 + sw.num) * 0.08;
        if (!sw.activated && Math.abs(this.playerX - sw.x) < 1.65) {
          near = sw.num;
        }
      }
      if (near !== this.puzzleNearNum) {
        this.puzzleNearNum = near;
        this.emit();
      }

      this.camera.position.x += (this.playerX + 1.5 - this.camera.position.x) * Math.min(1, dt * 6);
      this.camera.position.y = 3.0;
      this.camera.position.z = 11.8;
      this.camera.lookAt(this.camera.position.x, 1.6, 0);

      if (this.puzzleDoorOpen && this.playerX >= 17.6 && !this.eventTriggered) {
        this.eventTriggered = true;
        if (this.screen === 'AS_DUO_SALLY_PUZZLE') {
          this.startAsDuoAmyPuzzleTransition();
        } else if (this.screen === 'CS_DUO_SALLY_PUZZLE') {
          this.startCsDuoSallyExitCutscene();
        } else {
          this.startSallySoloExitCutscene();
        }
      }
      return;
    }

    // ---- SALLY SOLO / CS DUO: WALK OUT OF DOOR INTO PITCH-BLACK FOGGY FOREST (NO SNOW) ----
    if (
      (this.screen === 'SALLY_SOLO_EXIT_CUTSCENE' || this.screen === 'CS_DUO_SALLY_EXIT_CUTSCENE') &&
      this.playerMesh
    ) {
      this.soloExitTimer += dt;
      this.playerX = Math.min(6.5, this.playerX + 4.2 * dt);
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.playerMesh.rotation.y = 0;
      this.animateLimbs(this.playerMesh, this.playerX < 6.5, dt, false, 0.95);
      this.stepTimer += dt;
      if (this.playerX < 6.5 && this.stepTimer >= 0.3) {
        this.stepTimer = 0;
        sound.step(false);
      }

      if (this.playerX > 0.4 && this.soloExitPhase === 'door') {
        this.soloExitPhase = 'forest';
        setPitchBlackSilhouette(this.playerMesh, true, false);
        this.stagePrompt = 'THE THICK FOG SWALLOWS EVERYTHING IN PITCH BLACK...';
        this.emit();
      }

      this.camera.position.x += (this.playerX + 1.6 - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y = 2.85;
      this.camera.position.z = 10.6;
      this.camera.lookAt(this.playerX + 0.8, 1.45, 0);

      if (this.soloExitTimer >= 2.8) {
        if (this.screen === 'CS_DUO_SALLY_EXIT_CUTSCENE') {
          this.startCsDuoSallyFogWalk();
        } else {
          this.startSallyFogWalk();
        }
      }
      return;
    }

    // ---- SALLY SOLO / CS DUO: FOG WALK (RIGHT-ONLY CONTROL, NO GOING LEFT!) ----
    if (
      (this.screen === 'SALLY_SOLO_FOG_WALK' || this.screen === 'CS_DUO_SALLY_FOG_WALK') &&
      this.playerMesh
    ) {
      // Strictly right-only movement! Left key is ignored!
      const moving = this.keys.right;
      if (moving) {
        this.facing = 1;
        this.playerX = Math.min(22.5, this.playerX + 6.4 * dt);
        this.playerMesh.rotation.y = 0;
        this.stepTimer += dt;
        if (this.stepTimer >= 0.29) {
          this.stepTimer = 0;
          sound.step(false);
        }
      } else {
        this.stepTimer = 0.2;
      }

      this.playerMesh.position.set(this.playerX, 0, 0);
      this.animateLimbs(this.playerMesh, moving, dt, false, 0.9);
      this.camera.position.x += (this.playerX + 2.4 - this.camera.position.x) * Math.min(1, dt * 5);
      this.camera.position.y = 2.85;
      this.camera.position.z = 11.2;
      this.camera.lookAt(this.playerX + 1.4, 1.45, 0);

      if (this.playerX >= 22.0 && !this.eventTriggered) {
        this.eventTriggered = true;
        if (this.screen === 'CS_DUO_SALLY_FOG_WALK') {
          this.startCsDuoSallyAmyIntro();
        } else {
          this.startSallyDuoIntro();
        }
      }
      return;
    }

    // ---- SALLY SOLO / CS DUO: PITCH-BLACK AMY.EXE (+ OPTIONAL CREAM.EXE IF DEAD) APPROACH + DIALOGUE ----
    if (
      (this.screen === 'SALLY_SOLO_DUO_INTRO' || this.screen === 'CS_DUO_SALLY_AMY_INTRO') &&
      this.playerMesh &&
      this.amyExeMesh
    ) {
      if (!this.forestApproachDone) {
        this.bossX = Math.max(4.4, this.bossX - 4.4 * dt);
        this.amyExeMesh.position.set(this.bossX, 0, this.creamExeMesh ? -0.5 : 0);
        this.animateLimbs(this.amyExeMesh, this.bossX > 4.4, dt, false, 0.85);
        if (this.creamExeMesh) {
          this.creamBossX = Math.max(6.2, this.creamBossX - 4.4 * dt);
          this.creamExeMesh.position.set(this.creamBossX, 0, 0.7);
          this.animateLimbs(this.creamExeMesh, this.creamBossX > 6.2, dt, false, 0.85);
        }
        if (this.bossX <= 4.4) {
          this.forestApproachDone = true;
          this.animateLimbs(this.amyExeMesh, false, dt, false, 1);
          if (this.creamExeMesh) {
            this.animateLimbs(this.creamExeMesh, false, dt, false, 1);
          }
          this.emit();
        }
      } else {
        this.animateLimbs(this.amyExeMesh, false, dt, false, 1);
        if (this.creamExeMesh) {
          this.animateLimbs(this.creamExeMesh, false, dt, false, 1);
        }
      }
      this.animateLimbs(this.playerMesh, false, dt, false, 1);
      this.camera.position.x += (0 - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y = 2.9;
      this.camera.position.z = 12.6;
      this.camera.lookAt(0, 1.45, 0);
      return;
    }

    // ---- SALLY SOLO / CS DUO: BOSS 1 — SALLY VS AMY.EXE (& CREAM.EXE IF DEAD) ----
    if (
      (this.screen === 'SALLY_SOLO_BOSS_1' || this.screen === 'CS_DUO_SALLY_BOSS_1') &&
      this.playerMesh &&
      this.amyExeMesh
    ) {
      const amyOnly = this.screen === 'CS_DUO_SALLY_BOSS_1' && this.csDuoFallenEarly !== 'cream';
      if (this.amyInvuln > 0) this.amyInvuln = Math.max(0, this.amyInvuln - dt);

      let move = 0;
      if (this.keys.left) move -= 1;
      if (this.keys.right) move += 1;
      const moveSpeed = this.shieldActive && this.hammerSwingTimer <= 0 ? 4.6 : 8.8;
      const moving = move !== 0;
      if (moving) {
        this.facing = move;
        this.playerX = Math.max(-9.3, Math.min(9.3, this.playerX + move * moveSpeed * dt));
        this.playerMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
      }
      this.playerY = 0;
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.playerMesh.visible = this.amyInvuln <= 0 || Math.floor(elapsedMs / 65) % 2 === 0;
      this.animateLimbs(this.playerMesh, moving, dt, false, 1.1);

      const su = this.playerMesh.userData as CharacterUserData;
      if (su?.swordGroup) su.swordGroup.visible = true;
      if (su?.shieldGroup) su.shieldGroup.visible = true;

      // Shield pose vs Sword slash
      const guarding = this.shieldActive && this.hammerSwingTimer <= 0;
      if (guarding && su?.armL) {
        su.armL.rotation.set(0.32, 0.52, 1.08);
      } else if (su?.armL) {
        su.armL.rotation.x = 0;
        su.armL.rotation.y = 0;
      }

      const amyAlive = amyOnly ? this.bossHp > 0 : this.bossHp > 4;

      if (this.hammerSwingTimer > 0) {
        this.hammerSwingTimer = Math.max(0, this.hammerSwingTimer - dt);
        const prog = 1 - this.hammerSwingTimer / 0.28;
        if (su?.armR) su.armR.rotation.z = -1.65 + prog * 2.85;
        if (this.hammerWaveMesh) {
          this.hammerWaveMesh.visible = true;
          this.hammerWaveMesh.position.set(this.playerX + this.facing * 1.4, 1.1, 0.2);
          this.hammerWaveMesh.scale.setScalar(0.85 + prog * 0.65);
        }
        if (!this.hammerHitDone && prog >= 0.2) {
          const hitX = this.playerX + this.facing * 1.4;
          const hitAmy = amyAlive && Math.abs(hitX - this.bossX) < 2.3;
          const hitCream = !amyOnly && this.creamExeMesh && Math.abs(hitX - this.creamBossX) < 2.3;
          if (this.sallyBoss1Phase === 'recover' && (hitAmy || hitCream)) {
            this.hammerHitDone = true;
            this.applySallySoloBossDamage('duo');
            return;
          }
        }
      } else if (this.hammerWaveMesh) {
        this.hammerWaveMesh.visible = false;
      }

      this.amyExeMesh.visible = amyAlive;
      this.bossStateTimer -= dt;

      if (this.sallyBoss1Phase === 'amy_prep') {
        if (!amyAlive && !amyOnly) {
          this.sallyBoss1Phase = 'cream_prep';
          this.bossStateTimer = 0.72;
        } else {
          this.bossFacing = this.playerX >= this.bossX ? 1 : -1;
          this.amyExeMesh.rotation.y = this.bossFacing === 1 ? 0 : Math.PI;
          this.animateLimbs(this.amyExeMesh, false, dt, false, 1);
          const au = this.amyExeMesh.userData as CharacterUserData;
          if (au?.armR) au.armR.rotation.z = 1.45;
          if (this.bossStateTimer <= 0) {
            this.sallyBoss1Phase = 'amy_dash';
            this.bossStateTimer = 0.46;
            sound.hammerSwing();
            this.bossStatusText = 'AMY.EXE HAMMER CHARGE! BLOCK WITH SHIELD [S / ▼] OR DODGE!';
            this.emit();
          }
        }
      } else if (this.sallyBoss1Phase === 'amy_dash') {
        const dashSpd = amyOnly ? 13.8 + (5 - this.bossHp) * 0.55 : 13.4;
        this.bossX = Math.max(-9.2, Math.min(9.2, this.bossX + this.bossFacing * dashSpd * dt));
        this.animateLimbs(this.amyExeMesh, true, dt, false, 1.85);
        const au = this.amyExeMesh.userData as CharacterUserData;
        if (au?.armR) au.armR.rotation.z = -1.5;

        if (Math.abs(this.playerX - this.bossX) < 1.38) {
          const facingAttacker = Math.sign(this.bossX - this.playerX) === this.facing || Math.abs(this.bossX - this.playerX) < 0.65;
          if (guarding && facingAttacker) {
            sound.shieldBlock();
            this.flash(0.35, 80);
            this.bossX = Math.max(-9.2, Math.min(9.2, this.bossX - this.bossFacing * 1.45));
            this.sallyBoss1Phase = 'recover';
            this.bossStateTimer = 1.95;
            this.bossStatusText = 'SHIELD BLOCK! SLASH NOW WITH YOUR SWORD [X]!';
            this.emit();
            return;
          } else if (this.amyInvuln <= 0) {
            this.damageSally('duo');
            return;
          }
        }

        if (this.bossStateTimer <= 0) {
          if (amyOnly) {
            this.sallyBoss1Phase = 'recover';
            this.bossStateTimer = 1.95;
            this.bossStatusText = 'AMY.EXE PAUSED IN THE MIST! SLASH HER NOW [X]!';
            sound.tone(540, 0.1, 'triangle', 0.12);
          } else {
            this.sallyBoss1Phase = 'cream_prep';
            this.bossStateTimer = 0.72;
            this.bossStatusText = 'CREAM.EXE IS LINING UP A MIST SWOOP!';
          }
          this.emit();
        }
      } else if (this.sallyBoss1Phase === 'cream_prep' && this.creamExeMesh) {
        const dirC = this.playerX >= this.creamBossX ? 1 : -1;
        this.creamExeMesh.rotation.y = dirC === 1 ? 0 : Math.PI;
        this.creamBossY = THREE.MathUtils.lerp(this.creamBossY, 0.35, dt * 6);
        this.animateLimbs(this.creamExeMesh, false, dt, false, 1.2);
        if (this.bossStateTimer <= 0) {
          this.sallyBoss1Phase = 'cream_swoop';
          this.bossStateTimer = 0.48;
          this.creamSpinDir = dirC;
          sound.swordSlash();
          this.bossStatusText = 'CREAM.EXE SWOOPING! SHIELD [S / ▼] TO STAGGER HER!';
          this.emit();
        }
      } else if (this.sallyBoss1Phase === 'cream_swoop' && this.creamExeMesh) {
        this.creamBossX = Math.max(-9.2, Math.min(9.2, this.creamBossX + this.creamSpinDir * (amyAlive ? 13.8 : 15.2) * dt));
        this.creamBossY = Math.sin((this.bossStateTimer / 0.48) * Math.PI) * 0.7;
        this.creamExeMesh.rotation.y = this.creamSpinDir === 1 ? 0 : Math.PI;
        this.animateLimbs(this.creamExeMesh, true, dt, false, 1.9);

        if (Math.abs(this.playerX - this.creamBossX) < 1.35) {
          const facingAttacker = Math.sign(this.creamBossX - this.playerX) === this.facing || Math.abs(this.creamBossX - this.playerX) < 0.65;
          if (guarding && facingAttacker) {
            sound.shieldBlock();
            this.flash(0.35, 80);
            this.creamBossX = Math.max(-9.2, Math.min(9.2, this.creamBossX - this.creamSpinDir * 1.4));
            this.creamBossY = 0;
            this.sallyBoss1Phase = 'recover';
            this.bossStateTimer = 2.0;
            this.bossStatusText = 'BLOCKED! STRIKE BACK WITH SWORD [X]!';
            this.emit();
            return;
          } else if (this.amyInvuln <= 0) {
            this.damageSally('duo');
            return;
          }
        }

        if (this.bossStateTimer <= 0) {
          this.creamBossY = 0;
          this.sallyBoss1Phase = 'recover';
          this.bossStateTimer = 1.95;
          this.bossStatusText = 'THEY PAUSED IN THE MIST! SLASH THEM NOW [X]!';
          sound.tone(540, 0.1, 'triangle', 0.12);
          this.emit();
        }
      } else if (this.sallyBoss1Phase === 'recover') {
        if (amyAlive) this.animateLimbs(this.amyExeMesh, false, dt, false, 1);
        if (!amyOnly && this.creamExeMesh) {
          this.animateLimbs(this.creamExeMesh, false, dt, false, 1);
          this.creamBossY = THREE.MathUtils.lerp(this.creamBossY, 0, dt * 8);
        }
        if (this.bossStateTimer <= 0) {
          this.sallyBoss1Phase = amyAlive ? 'amy_prep' : 'cream_prep';
          this.bossStateTimer = 0.72;
          this.bossStatusText = amyAlive
            ? 'AMY.EXE RECOVERED — WATCH OUT!'
            : 'CREAM.EXE IS CHARGING AGAIN!';
          this.emit();
        }
      }

      this.amyExeMesh.position.set(this.bossX, 0, this.creamExeMesh ? -0.35 : 0);
      if (this.creamExeMesh) {
        this.creamExeMesh.position.set(this.creamBossX, this.creamBossY, 0.35);
      }
      this.camera.position.x += (this.playerX * 0.25 - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y = 3.2;
      this.camera.position.z = 13.5;
      this.camera.lookAt(this.camera.position.x, 1.5, 0);
      return;
    }

    // ---- SALLY SOLO / CS DUO: POST-BOSS 1 CUTSCENE (RUN RIGHT -> SONIC.EXE TELEPORT -> KICK SHOVE BACK UPRIGHT -> DIALOGUE) ----
    if (
      (this.screen === 'SALLY_SOLO_EXE_INTRO' || this.screen === 'CS_DUO_SALLY_EXE_INTRO') &&
      this.playerMesh &&
      this.exeMesh
    ) {
      this.sallyExeCutTimer += dt;
      const su = this.playerMesh.userData as CharacterUserData;
      if (su?.swordGroup) su.swordGroup.visible = true;
      if (su?.shieldGroup) su.shieldGroup.visible = true;

      if (this.sallyExeCutPhase === 'run') {
        this.playerX = Math.min(1.0, this.playerX + 7.4 * dt);
        this.playerMesh.position.set(this.playerX, 0, 0);
        this.playerMesh.rotation.y = 0;
        this.animateLimbs(this.playerMesh, true, dt, false, 1.25);
        this.stepTimer += dt;
        if (this.stepTimer >= 0.24) {
          this.stepTimer = 0;
          sound.step(false);
        }
        this.camera.position.x += (this.playerX + 1.5 - this.camera.position.x) * Math.min(1, dt * 5);
        this.camera.lookAt(this.playerX + 1.0, 1.45, 0);

        if (this.playerX >= 1.0) {
          this.sallyExeCutPhase = 'teleport';
          this.sallyExeCutTimer = 0;
          this.bossX = 2.45;
          this.exeMesh.visible = true;
          this.exeMesh.position.set(this.bossX, 0, 0);
          this.exeMesh.rotation.y = Math.PI;
          sound.teleport();
          this.flash(0.7, 110);
        }
      } else if (this.sallyExeCutPhase === 'teleport') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        const eu = this.exeMesh.userData as CharacterUserData;
        if (eu?.legR) eu.legR.rotation.z = Math.min(1.42, this.sallyExeCutTimer * 7.5);
        if (this.sallyExeCutTimer >= 0.22) {
          this.sallyExeCutPhase = 'kick_shove';
          this.sallyExeCutTimer = 0;
          sound.kickImpact();
          this.flash(0.65, 110);
        }
      } else if (this.sallyExeCutPhase === 'kick_shove') {
        // Shoved straight backward UPRIGHT (she does NOT fall down!)
        const t = Math.min(1, this.sallyExeCutTimer / 0.52);
        const ease = 1 - Math.pow(1 - t, 3);
        this.playerX = THREE.MathUtils.lerp(1.0, -4.8, ease);
        this.playerMesh.position.set(this.playerX, 0, 0);
        this.playerMesh.rotation.set(0, 0, 0); // strictly upright!
        if (su?.armL) su.armL.rotation.set(0.32, 0.45, 1.0); // braced behind shield while skidding back
        if (su?.legL && su?.legR) {
          su.legL.rotation.z = -0.25 * (1 - t);
          su.legR.rotation.z = 0.22 * (1 - t);
        }
        this.bossX = THREE.MathUtils.lerp(2.45, 4.4, t);
        this.exeMesh.position.set(this.bossX, 0, 0);
        this.animateLimbs(this.exeMesh, false, dt, false, 1);

        this.camera.position.x += (0 - this.camera.position.x) * Math.min(1, dt * 4);
        this.camera.position.z = 12.6;
        this.camera.lookAt(0, 1.45, 0);

        if (t >= 1) {
          this.sallyExeCutPhase = 'dialogue';
          this.sallyExeCutTimer = 0;
          if (su?.armL) su.armL.rotation.set(0, 0, 0);
          this.emit();
        }
      } else {
        // 'dialogue'
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        this.animateLimbs(this.exeMesh, false, dt, false, 1);
        this.camera.position.x += (0 - this.camera.position.x) * Math.min(1, dt * 4);
        this.camera.position.y = 2.9;
        this.camera.position.z = 12.6;
        this.camera.lookAt(0, 1.45, 0);
      }
      return;
    }

    // ---- SALLY SOLO / CS DUO / AS DUO: BOSS 2 — SALLY VS SONIC.EXE (SWORD & SHIELD, NO JUMP!) ----
    if (
      (this.screen === 'SALLY_SOLO_BOSS_2' ||
        this.screen === 'CS_DUO_SALLY_BOSS_2' ||
        this.screen === 'AS_DUO_SALLY_BOSS_EXE') &&
      this.playerMesh &&
      this.exeMesh
    ) {
      if (this.amyInvuln > 0) this.amyInvuln = Math.max(0, this.amyInvuln - dt);

      let move = 0;
      if (this.keys.left) move -= 1;
      if (this.keys.right) move += 1;
      const moveSpeed = this.shieldActive && this.hammerSwingTimer <= 0 ? 4.8 : 9.1;
      const moving = move !== 0;
      if (moving) {
        this.facing = move;
        this.playerX = Math.max(-9.3, Math.min(9.3, this.playerX + move * moveSpeed * dt));
        this.playerMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
      }
      this.playerY = 0;
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.playerMesh.visible = this.amyInvuln <= 0 || Math.floor(elapsedMs / 65) % 2 === 0;
      this.animateLimbs(this.playerMesh, moving, dt, false, 1.15);

      const su = this.playerMesh.userData as CharacterUserData;
      if (su?.swordGroup) su.swordGroup.visible = true;
      if (su?.shieldGroup) su.shieldGroup.visible = true;

      const guarding = this.shieldActive && this.hammerSwingTimer <= 0;
      if (guarding && su?.armL) {
        su.armL.rotation.set(0.34, 0.55, 1.1);
      } else if (su?.armL) {
        su.armL.rotation.x = 0;
        su.armL.rotation.y = 0;
      }

      if (this.hammerSwingTimer > 0) {
        this.hammerSwingTimer = Math.max(0, this.hammerSwingTimer - dt);
        const prog = 1 - this.hammerSwingTimer / 0.28;
        if (su?.armR) su.armR.rotation.z = -1.65 + prog * 2.85;
        if (this.hammerWaveMesh) {
          this.hammerWaveMesh.visible = true;
          this.hammerWaveMesh.position.set(this.playerX + this.facing * 1.45, 1.1, 0.2);
          this.hammerWaveMesh.scale.setScalar(0.85 + prog * 0.68);
        }
        if (!this.hammerHitDone && this.sallyBoss2Phase === 'recover' && prog >= 0.2) {
          const hitX = this.playerX + this.facing * 1.45;
          if (Math.abs(hitX - this.bossX) < 2.35) {
            this.hammerHitDone = true;
            this.applySallySoloBossDamage('exe');
            return;
          }
        }
      } else if (this.hammerWaveMesh) {
        this.hammerWaveMesh.visible = false;
      }

      // Shockwave projectile update
      if (this.sallyWaveActive && this.sallyWaveMesh) {
        this.sallyWaveMesh.visible = true;
        this.sallyWaveX += this.sallyWaveDir * 11.2 * dt;
        this.sallyWaveMesh.position.set(this.sallyWaveX, 1.0, 0);
        if (Math.abs(this.playerX - this.sallyWaveX) < 1.05) {
          this.sallyWaveActive = false;
          this.sallyWaveMesh.visible = false;
          const facingWave = this.facing !== this.sallyWaveDir;
          if (guarding && facingWave) {
            sound.shieldBlock();
            this.flash(0.32, 75);
            this.bossStatusText = 'SHOCKWAVE BLOCKED BY YOUR SHIELD!';
            this.emit();
          } else if (this.amyInvuln <= 0) {
            this.damageSally('exe');
            return;
          }
        }
        if (Math.abs(this.sallyWaveX) > 12.5) {
          this.sallyWaveActive = false;
          this.sallyWaveMesh.visible = false;
        }
      }

      // Sonic.exe AI: Teleport Prep -> Phantom Slash / Kick -> Optional Shockwave -> Recover Stun!
      this.bossStateTimer -= dt;
      const eu = this.exeMesh.userData as CharacterUserData;

      if (this.sallyBoss2Phase === 'tp_prep') {
        this.exeMesh.visible = Math.floor(elapsedMs / 75) % 2 === 0;
        this.animateLimbs(this.exeMesh, false, dt, false, 1);
        if (this.bossStateTimer <= 0) {
          // Teleport 5.5 units away facing Sally!
          const side = this.playerX >= 0 ? -1 : 1;
          this.bossX = Math.max(-8.8, Math.min(8.8, this.playerX + side * 5.6));
          this.bossFacing = this.playerX >= this.bossX ? 1 : -1;
          this.exeMesh.visible = true;
          this.exeMesh.rotation.y = this.bossFacing === 1 ? 0 : Math.PI;
          this.sallyBoss2Phase = 'phantom_slash';
          this.bossStateTimer = 0.48;
          sound.teleport();
          sound.swordSlash();
          this.bossStatusText = 'SONIC.EXE TELEPORT LUNGE! SHIELD [S / ▼] TO PARRY!';
          this.emit();
        }
      } else if (this.sallyBoss2Phase === 'phantom_slash') {
        this.exeMesh.visible = true;
        this.bossX = Math.max(-9.2, Math.min(9.2, this.bossX + this.bossFacing * (13.6 + (6 - this.bossHp) * 0.55) * dt));
        this.animateLimbs(this.exeMesh, true, dt, false, 2.0);
        if (eu?.armR) eu.armR.rotation.z = -1.35;

        if (Math.abs(this.playerX - this.bossX) < 1.38) {
          const facingExe = Math.sign(this.bossX - this.playerX) === this.facing || Math.abs(this.bossX - this.playerX) < 0.65;
          if (guarding && facingExe) {
            sound.shieldBlock();
            this.flash(0.4, 90);
            this.bossX = Math.max(-9.2, Math.min(9.2, this.bossX - this.bossFacing * 1.65));
            this.sallyBoss2Phase = 'recover';
            this.bossStateTimer = 2.0;
            this.bossStatusText = 'PARRIED! STRIKE SONIC.EXE WITH YOUR SWORD [X]!';
            this.emit();
            return;
          } else if (this.amyInvuln <= 0) {
            this.damageSally('exe');
            return;
          }
        }

        if (this.bossStateTimer <= 0) {
          if (this.bossHp <= 4 && !this.sallyWaveActive) {
            this.sallyBoss2Phase = 'shockwave';
            this.bossStateTimer = 0.65;
            this.bossFacing = this.playerX >= this.bossX ? 1 : -1;
            this.exeMesh.rotation.y = this.bossFacing === 1 ? 0 : Math.PI;
            this.sallyWaveActive = true;
            this.sallyWaveX = this.bossX + this.bossFacing * 1.1;
            this.sallyWaveDir = this.bossFacing;
            sound.orbCast();
            this.bossStatusText = 'CRIMSON WAVE INCOMING — RAISE SHIELD [S / ▼]!';
            this.emit();
          } else {
            this.sallyBoss2Phase = 'recover';
            this.bossStateTimer = 1.9;
            this.bossStatusText = 'SONIC.EXE PAUSED! SLASH HIM NOW [X]!';
            sound.tone(540, 0.1, 'triangle', 0.12);
            this.emit();
          }
        }
      } else if (this.sallyBoss2Phase === 'shockwave') {
        this.animateLimbs(this.exeMesh, false, dt, false, 1);
        if (this.bossStateTimer <= 0) {
          this.sallyBoss2Phase = 'recover';
          this.bossStateTimer = 1.85;
          this.bossStatusText = 'SONIC.EXE LOWERED HIS GUARD! SLASH HIM [X]!';
          sound.tone(540, 0.1, 'triangle', 0.12);
          this.emit();
        }
      } else if (this.sallyBoss2Phase === 'recover') {
        this.exeMesh.visible = true;
        this.animateLimbs(this.exeMesh, false, dt, false, 1);
        if (this.bossStateTimer <= 0) {
          this.sallyBoss2Phase = 'tp_prep';
          this.bossStateTimer = Math.max(0.55, 0.85 - (6 - this.bossHp) * 0.05);
          this.bossStatusText = 'SONIC.EXE IS VANISHING TO STRIKE AGAIN!';
          this.emit();
        }
      }

      this.exeMesh.position.set(this.bossX, 0, 0);
      this.camera.position.x += (this.playerX * 0.25 - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y = 3.2;
      this.camera.position.z = 13.6;
      this.camera.lookAt(this.camera.position.x, 1.5, 0);
      return;
    }

    // ---- SALLY SOLO ROUTE: ENDING CUTSCENE (EXE LAYING ON GROUND -> SALLY JOGS RIGHT -> FADE TO BLACK) ----
    if (this.screen === 'SALLY_SOLO_JOG_ENDING' && this.playerMesh) {
      this.sallyJogTimer += dt;
      this.playerX += 4.9 * dt;
      this.playerMesh.rotation.y = 0;
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.animateLimbs(this.playerMesh, true, dt, false, 0.98);

      const su = this.playerMesh.userData as CharacterUserData;
      if (su?.swordGroup) su.swordGroup.visible = true;
      if (su?.shieldGroup) su.shieldGroup.visible = true;

      this.stepTimer += dt;
      if (this.stepTimer >= 0.29) {
        this.stepTimer = 0;
        sound.step(false);
      }

      this.camera.position.x += (this.playerX + 1.4 - this.camera.position.x) * Math.min(1, dt * 3.5);
      this.camera.position.y = 2.8;
      this.camera.position.z = 11.4;
      this.camera.lookAt(this.playerX + 0.8, 1.4, 0);

      if (this.sallyJogTimer >= 1.75) {
        this.worstBlackOpacity = Math.min(1, (this.sallyJogTimer - 1.75) / 1.15);
        this.emit();
      }
      if (this.sallyJogTimer >= 3.05) {
        this.startSallySoloEnding();
      }
      return;
    }

    if (this.screen === 'SALLY_SOLO_ENDING') {
      return;
    }

    // ---- AMY & CREAM DUO DEMO: CREAM ALREADY DIED -> NO PIT SHAKE -> SONIC.EXE BEHIND AMY -> STATIC -> BLACK -> FAILED DUO ----
    if (this.screen === 'AC_DUO_AMY_AMBUSH_FAIL' && this.playerMesh) {
      this.acDuoAmbushTimer += dt;
      this.updateAnimatedProps(dt, elapsedMs);

      if (this.acDuoAmbushPhase === 'lay') {
        if (this.sallyExeMesh) {
          this.sallyExeMesh.rotation.z = Math.PI / 2;
          this.sallyExeMesh.position.y = 0.38;
        }
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        this.camera.position.set(this.playerX * 0.2, 2.9, 12.6);
        this.camera.lookAt(this.playerX * 0.2, 1.4, 0);

        if (this.acDuoAmbushTimer >= 0.9) {
          this.acDuoAmbushPhase = 'appear';
          this.acDuoAmbushTimer = 0;
          const behindX = Math.max(-9.8, Math.min(9.8, this.playerX - this.facing * 2.15));
          this.exeMesh = buildExe();
          this.exeMesh.position.set(behindX, 0, -0.15);
          this.exeMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
          this.levelGroup.add(this.exeMesh);
          sound.teleport();
          sound.voidSilenceHum();
          this.flash(0.45, 110);
          this.stagePrompt = 'THE GROUND NEVER SHOOK... SONIC.EXE APPEARED BEHIND AMY!';
          this.emit();
        }
      } else if (this.acDuoAmbushPhase === 'appear') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        if (this.exeMesh) {
          this.animateLimbs(this.exeMesh, false, dt, false, 1);
          const eu = this.exeMesh.userData as CharacterUserData;
          if (eu?.armR) eu.armR.rotation.z = 1.45;
        }
        this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, this.playerX - this.facing * 0.8, dt * 4);
        this.camera.position.y = THREE.MathUtils.lerp(this.camera.position.y, 2.55, dt * 4);
        this.camera.position.z = THREE.MathUtils.lerp(this.camera.position.z, 9.2, dt * 4);
        this.camera.lookAt(this.playerX - this.facing * 0.7, 1.3, 0);

        if (this.acDuoAmbushTimer >= 0.95) {
          this.acDuoAmbushPhase = 'static';
          this.acDuoAmbushTimer = 0;
          sound.staticBurst();
          sound.scream();
          this.flash(0.85, 150);
          this.setStatic(0.95);
          this.emit();
        }
      } else if (this.acDuoAmbushPhase === 'static') {
        if (this.exeMesh) {
          this.exeMesh.position.x = THREE.MathUtils.lerp(this.exeMesh.position.x, this.playerX, dt * 7);
        }
        this.camera.position.set(
          this.playerX + (Math.random() - 0.5) * 0.25,
          2.3 + (Math.random() - 0.5) * 0.2,
          7.6,
        );
        this.camera.lookAt(this.playerX, 1.2, 0);
        if (this.acDuoAmbushTimer >= 1.15) {
          this.acDuoAmbushPhase = 'black';
          this.acDuoAmbushTimer = 0;
          this.setStatic(0);
          sound.stopAll();
          this.worstBlackOpacity = 1;
          this.stagePrompt = '';
          this.emit();
        }
      } else if (this.acDuoAmbushPhase === 'black') {
        this.worstBlackOpacity = 1;
        if (this.acDuoAmbushTimer >= 0.85) {
          this.finishDuoEarlyFail();
        }
      }
      return;
    }

    // ---- AMY & CREAM DUO DEMO: PIT WARP RING CATCH CUTSCENE ----
    if (this.screen === 'AC_DUO_AMY_WARP_CATCH' && this.playerMesh) {
      this.acDuoWarpCatchTimer += dt;
      for (const seg of this.pitWallSegments) {
        seg.position.y += 26 * dt;
        if (seg.position.y > 22) seg.position.y -= 44;
      }
      for (const p of this.animatedProps) {
        if (p.type === 'rain') {
          const pos = p.mesh.geometry.attributes.position as THREE.BufferAttribute;
          for (let i = 0; i < pos.count; i++) {
            let y = pos.getY(i) + 30 * dt;
            if (y > 14) y = -14;
            pos.setY(i, y);
          }
          pos.needsUpdate = true;
        }
      }

      if (this.exeMesh && this.exeMesh.visible) {
        this.exeMesh.position.y += 14 * dt;
        if (this.exeMesh.position.y > 13.5) {
          this.exeMesh.visible = false;
        }
      }
      if (this.warpRingGroup) {
        this.warpRingGroup.rotation.y += dt * 3.4;
      }

      if (this.acDuoWarpCatchPhase === 'fall') {
        this.playerX = THREE.MathUtils.lerp(this.playerX, 0, dt * 3.5);
        this.playerY = THREE.MathUtils.lerp(this.playerY, -0.8, dt * 2.5);
        this.playerMesh.position.set(this.playerX, this.playerY, 0);
        this.playerMesh.rotation.z = Math.sin(elapsedMs * 0.01) * 0.14;
        if (this.acDuoWarpCatchTimer >= 1.15) {
          this.acDuoWarpCatchPhase = 'warp_rise';
          this.acDuoWarpCatchTimer = 0;
          if (this.warpRingGroup) {
            this.warpRingGroup.visible = true;
            this.warpRingGroup.position.set(0, -11.5, 0);
          }
          sound.surviveChime();
          this.stagePrompt = 'A GIANT WARP RING ROSE FROM BELOW TO CATCH AMY!';
          this.emit();
        }
      } else if (this.acDuoWarpCatchPhase === 'warp_rise') {
        const t = Math.min(1, this.acDuoWarpCatchTimer / 1.15);
        if (this.warpRingGroup) {
          this.warpRingGroup.position.set(0, THREE.MathUtils.lerp(-11.5, this.playerY + 0.5, t), 0);
        }
        this.playerMesh.rotation.z = Math.sin(elapsedMs * 0.012) * 0.12;
        if (t >= 1) {
          this.acDuoWarpCatchPhase = 'catch';
          this.acDuoWarpCatchTimer = 0;
          this.setSpinBallMode(this.playerMesh, true);
          this.playerMesh.rotation.z = 0;
          sound.teleport();
          this.flash(0.75, 160);
        }
      } else if (this.acDuoWarpCatchPhase === 'catch') {
        const cu = this.playerMesh.userData as CharacterUserData;
        if (cu?.spinBall) cu.spinBall.rotation.z -= dt * 28;
        if (this.warpRingGroup) {
          this.playerMesh.position.set(this.warpRingGroup.position.x, this.warpRingGroup.position.y, 0);
          const shrink = Math.max(0.01, 1 - Math.max(0, (this.acDuoWarpCatchTimer - 0.55) / 0.55));
          this.warpRingGroup.scale.setScalar(shrink);
          this.playerMesh.scale.setScalar(shrink);
        }
        if (this.acDuoWarpCatchTimer >= 1.1) {
          this.acDuoWarpCatchPhase = 'vanish';
          this.acDuoWarpCatchTimer = 0;
          this.playerMesh.visible = false;
          if (this.warpRingGroup) this.warpRingGroup.visible = false;
          this.worstBlackOpacity = 0;
          this.emit();
        }
      } else if (this.acDuoWarpCatchPhase === 'vanish') {
        this.worstBlackOpacity = Math.min(1, this.acDuoWarpCatchTimer / 0.65);
        this.emit();
        if (this.acDuoWarpCatchTimer >= 0.72) {
          this.startAcDuoCreamVoidArrival();
        }
      }

      this.camera.position.set(0, 0.8, 16.5);
      this.camera.lookAt(0, 0.2, 0);
      return;
    }

    // ---- AMY & CREAM DUO DEMO: RED VOID CUTSCENE -> WARP RING BEHIND CREAM -> AMY JUMPS OUT -> VANISH -> DIALOGUE ----
    if (this.screen === 'AC_DUO_CREAM_VOID_ARRIVAL' && this.playerMesh && this.exeMesh) {
      if (this.worstBlackOpacity > 0) {
        this.worstBlackOpacity = Math.max(0, this.worstBlackOpacity - dt * 1.9);
        this.emit();
      }
      this.acDuoVoidTimer += dt;
      if (this.warpRingGroup && this.warpRingGroup.visible) {
        this.warpRingGroup.rotation.y += dt * 3.5;
      }

      this.animateLimbs(this.exeMesh, false, dt, false, 1);
      this.animateLimbs(this.playerMesh, false, dt, false, 1);

      if (this.acDuoVoidPhase === 'warp_appear') {
        const t = Math.min(1, this.acDuoVoidTimer / 0.75);
        if (this.warpRingGroup) {
          this.warpRingGroup.visible = true;
          this.warpRingGroup.scale.setScalar(Math.max(0.05, t));
        }
        if (t >= 1) {
          this.acDuoVoidPhase = 'amy_jump_out';
          this.acDuoVoidTimer = 0;
          if (this.allyMesh) {
            this.allyMesh.visible = true;
            this.allyMesh.position.set(7.8, 2.3, -0.2);
            this.allyMesh.rotation.y = Math.PI;
            this.setSpinBallMode(this.allyMesh, true);
          }
          sound.jump();
          this.stagePrompt = 'AMY JUMPED OUT OF THE WARP RING BEHIND CREAM!';
          this.emit();
        }
      } else if (this.acDuoVoidPhase === 'amy_jump_out') {
        const t = Math.min(1, this.acDuoVoidTimer / 0.85);
        if (this.allyMesh) {
          this.allyMesh.position.x = THREE.MathUtils.lerp(7.8, 3.8, t);
          this.allyMesh.position.y = THREE.MathUtils.lerp(2.3, 0, t) + Math.sin(t * Math.PI) * 2.8;
          this.allyMesh.position.z = THREE.MathUtils.lerp(-0.2, 0.6, t);
          const au = this.allyMesh.userData as CharacterUserData;
          if (t < 0.75) {
            this.setSpinBallMode(this.allyMesh, true);
            if (au?.spinBall) au.spinBall.rotation.z += dt * 26;
          } else {
            this.setSpinBallMode(this.allyMesh, false);
            if (au?.hammerGroup) au.hammerGroup.visible = true;
          }
        }
        if (t >= 1) {
          this.acDuoVoidPhase = 'warp_vanish';
          this.acDuoVoidTimer = 0;
          if (this.allyMesh) {
            this.allyMesh.position.set(3.8, 0, 0.6);
            this.setSpinBallMode(this.allyMesh, false);
          }
          sound.step(false);
        }
      } else if (this.acDuoVoidPhase === 'warp_vanish') {
        const t = Math.min(1, this.acDuoVoidTimer / 0.6);
        if (this.warpRingGroup) {
          this.warpRingGroup.scale.setScalar(Math.max(0.01, 1 - t));
        }
        if (t >= 1) {
          if (this.warpRingGroup) this.warpRingGroup.visible = false;
          this.acDuoVoidPhase = 'post_dialogue';
          this.forestIntroIndex = 0;
          this.stagePrompt = '';
          this.emit();
        }
      } else if (this.acDuoVoidPhase === 'post_dialogue' && this.allyMesh) {
        this.animateLimbs(this.allyMesh, false, dt, false, 1);
      } else if (this.acDuoVoidPhase === 'cream_killed') {
        this.bossX = THREE.MathUtils.lerp(this.bossX, this.playerX - 0.45, dt * 11);
        this.exeMesh.position.set(this.bossX, 0, 0);
        this.exeMesh.rotation.y = 0;
        const eu = this.exeMesh.userData as CharacterUserData;
        if (eu?.armR) eu.armR.rotation.z = -1.35;
        this.playerMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
        this.playerMesh.position.y = 0.48;
        if (this.acDuoVoidTimer >= 0.95) {
          this.acDuoVoidPhase = 'cream_killed_black';
          this.acDuoVoidTimer = 0;
          this.setStatic(0);
          sound.stopAll();
          this.worstBlackOpacity = 1;
          this.stagePrompt = '';
          this.emit();
        }
      } else if (this.acDuoVoidPhase === 'cream_killed_black') {
        this.worstBlackOpacity = 1;
        if (this.acDuoVoidTimer >= 0.85) {
          this.finishDuoEarlyFail();
        }
      }

      if (this.acDuoVoidPhase === 'cream_killed') {
        this.camera.position.set((Math.random() - 0.5) * 0.3, 2.35, 8.8);
        this.camera.lookAt(this.playerX - 0.8, 1.1, 0);
      } else {
        this.camera.position.x += (0 - this.camera.position.x) * Math.min(1, dt * 4);
        this.camera.position.y = 2.9;
        this.camera.position.z = 12.8;
        this.camera.lookAt(0, 1.45, 0);
      }
      return;
    }

    // ---- AMY & CREAM DUO DEMO: TEAM BOSS 1 — SONIC.EXE VS AMY & CREAM (GROUND ONLY, NO JUMP) ----
    if (
      this.screen === 'AC_DUO_TEAM_BOSS_EXE' &&
      this.playerMesh &&
      this.allyMesh &&
      this.exeMesh
    ) {
      if (this.amyInvuln > 0) this.amyInvuln = Math.max(0, this.amyInvuln - dt);

      let move = 0;
      if (this.keys.left) move -= 1;
      if (this.keys.right) move += 1;
      const moving = move !== 0;
      if (moving) {
        this.facing = move;
        this.playerX = Math.max(-9.2, Math.min(9.2, this.playerX + move * 9.6 * dt));
        this.playerMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
      }
      this.playerY = 0;
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.playerMesh.visible = this.amyInvuln <= 0 || Math.floor(elapsedMs / 65) % 2 === 0;
      this.animateLimbs(this.playerMesh, moving, dt, false, 1.2);
      const au = this.playerMesh.userData as CharacterUserData;
      if (au?.hammerGroup) au.hammerGroup.visible = true;

      // Companion Cream trails closely behind/beside Amy on ground
      const creamTargetX = Math.max(-9.5, Math.min(9.5, this.playerX - this.facing * 1.45));
      const allyDiff = creamTargetX - this.allyX;
      this.allyX += allyDiff * Math.min(1, dt * 10);
      this.allyMesh.position.set(this.allyX, 0, 0.72);
      this.allyMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
      this.allyMesh.visible = this.playerMesh.visible;
      this.animateLimbs(this.allyMesh, Math.abs(allyDiff) > 0.08 || moving, dt, false, 1.2);

      // Synchronized Duo Strike FX (Amy Hammer + Cream Crescent Wave)
      const cu = this.allyMesh.userData as CharacterUserData;
      if (this.hammerSwingTimer > 0) {
        this.hammerSwingTimer = Math.max(0, this.hammerSwingTimer - dt);
        const prog = 1 - this.hammerSwingTimer / 0.32;
        if (au?.armR) au.armR.rotation.z = -1.7 + prog * 2.85;
        if (cu?.armR) cu.armR.rotation.z = -1.4 + prog * 2.4;

        if (this.hammerWaveMesh) {
          this.hammerWaveMesh.visible = true;
          this.hammerWaveMesh.position.set(this.playerX + this.facing * 1.45, 1.05, 0.2);
          this.hammerWaveMesh.scale.setScalar(0.85 + prog * 0.7);
        }
        if (this.allyWaveMesh) {
          this.allyWaveMesh.visible = true;
          this.allyWaveMesh.position.set(this.allyX + this.facing * 1.35, 1.0, 0.8);
          this.allyWaveMesh.scale.setScalar(0.8 + prog * 0.65);
        }

        if (!this.hammerHitDone && this.acDuoExeBossPhase === 'recover' && prog >= 0.2) {
          const hitAmy = Math.abs(this.playerX + this.facing * 1.45 - this.bossX) < 2.45;
          const hitCream = Math.abs(this.allyX + this.facing * 1.35 - this.bossX) < 2.45;
          if (hitAmy || hitCream) {
            this.hammerHitDone = true;
            this.damageAcDuoBoss('team_exe');
            return;
          }
        }
      } else {
        if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;
        if (this.allyWaveMesh) this.allyWaveMesh.visible = false;
      }

      // Falling crimson orbs
      for (let i = this.creamOrbMeshes.length - 1; i >= 0; i--) {
        const ob = this.creamOrbMeshes[i];
        ob.vy -= 14.5 * dt;
        ob.mesh.position.x += ob.vx * dt;
        ob.mesh.position.y += ob.vy * dt;
        ob.mesh.rotation.y += 5 * dt;
        ob.ring.position.set(ob.mesh.position.x, 0.04, 0);
        const s = Math.max(0.45, Math.min(1.25, 1.25 - ob.mesh.position.y * 0.1));
        ob.ring.scale.setScalar(s);

        if (this.amyInvuln <= 0 && Math.hypot(ob.mesh.position.x - this.playerX, ob.mesh.position.y - 0.9) < 0.95) {
          this.levelGroup.remove(ob.mesh, ob.ring);
          this.creamOrbMeshes.splice(i, 1);
          this.damageAcDuo('team_exe');
          return;
        }
        if (ob.mesh.position.y <= 0.15) {
          this.levelGroup.remove(ob.mesh, ob.ring);
          this.creamOrbMeshes.splice(i, 1);
        }
      }

      // Sonic.exe AI: Orbs -> Spin Dash -> Teleport Slash -> Recover
      this.bossStateTimer -= dt;
      const eu = this.exeMesh.userData as CharacterUserData;

      if (this.acDuoExeBossPhase === 'orbs') {
        this.setSpinBallMode(this.exeMesh, false);
        this.bossY = THREE.MathUtils.lerp(this.bossY, 0, dt * 8);
        this.exeMesh.rotation.y = this.playerX >= this.bossX ? 0 : Math.PI;
        this.animateLimbs(this.exeMesh, false, dt, false, 1);
        if (eu?.armR) eu.armR.rotation.z = -0.9 + Math.sin(elapsedMs * 0.014) * 0.5;

        if (this.bossStateTimer <= 0) {
          if (this.creamOrbVolleys < 2) {
            this.creamOrbVolleys++;
            this.spawnCreamVoidOrbVolley();
            this.bossStateTimer = 1.0;
            this.bossStatusText = 'RED ORBS! WEAVE THROUGH THE GAPS [◀ / ▶]!';
            this.emit();
          } else {
            this.acDuoExeBossPhase = 'spindash_prep';
            this.bossStateTimer = 0.68;
            this.creamSpinDir = this.playerX >= this.bossX ? 1 : -1;
            this.setSpinBallMode(this.exeMesh, true);
            sound.spinDashRev();
            this.bossStatusText = 'SONIC.EXE IS CHARGING A SPIN DASH!';
            this.emit();
          }
        }
      } else if (this.acDuoExeBossPhase === 'spindash_prep') {
        this.setSpinBallMode(this.exeMesh, true);
        if (eu?.spinBall) eu.spinBall.rotation.z -= this.creamSpinDir * dt * 28;
        this.exeMesh.position.x = this.bossX + (Math.random() - 0.5) * 0.12;
        if (this.bossStateTimer <= 0) {
          this.acDuoExeBossPhase = 'spindash';
          this.bossStateTimer = 0.56;
          sound.swordSlash();
          this.bossStatusText = 'SPIN DASH!!';
          this.emit();
        }
      } else if (this.acDuoExeBossPhase === 'spindash') {
        this.setSpinBallMode(this.exeMesh, true);
        if (eu?.spinBall) eu.spinBall.rotation.z -= this.creamSpinDir * dt * 36;
        const dashSpd = 14.5 + (6 - this.bossHp) * 0.55;
        this.bossX += this.creamSpinDir * dashSpd * dt;
        if (this.bossX >= 9.1 || this.bossX <= -9.1) {
          this.bossX = Math.max(-9.1, Math.min(9.1, this.bossX));
          this.creamSpinDir *= -1;
        }
        if (this.amyInvuln <= 0 && Math.abs(this.playerX - this.bossX) < 1.25) {
          this.damageAcDuo('team_exe');
          return;
        }
        if (this.bossStateTimer <= 0) {
          this.acDuoExeBossPhase = 'tp_slash_prep';
          this.bossStateTimer = 0.62;
          this.setSpinBallMode(this.exeMesh, false);
          this.bossX = this.playerX >= 0 ? -7.2 : 7.2;
          this.creamSpinDir = this.playerX >= this.bossX ? 1 : -1;
          sound.teleport();
          this.flash(0.35, 90);
          this.bossStatusText = 'TELEPORT SURGE! DODGE HIS RUSH [◀ / ▶]!';
          this.emit();
        }
      } else if (this.acDuoExeBossPhase === 'tp_slash_prep') {
        this.exeMesh.rotation.y = this.creamSpinDir === 1 ? 0 : Math.PI;
        this.animateLimbs(this.exeMesh, false, dt, false, 1);
        if (eu?.armR) eu.armR.rotation.z = 1.65;
        if (this.bossStateTimer <= 0) {
          this.acDuoExeBossPhase = 'tp_slash';
          this.bossStateTimer = 0.44;
          sound.swordSlash();
        }
      } else if (this.acDuoExeBossPhase === 'tp_slash') {
        this.bossX += this.creamSpinDir * 13.6 * dt;
        this.bossX = Math.max(-9.1, Math.min(9.1, this.bossX));
        this.animateLimbs(this.exeMesh, true, dt, false, 1.8);
        if (this.amyInvuln <= 0 && Math.abs(this.playerX - this.bossX) < 1.25) {
          this.damageAcDuo('team_exe');
          return;
        }
        if (this.bossStateTimer <= 0) {
          this.acDuoExeBossPhase = 'recover';
          this.bossStateTimer = 2.35;
          this.bossStatusText = 'HE STOPPED! DUO STRIKE WITH AMY & CREAM [X]!';
          sound.tone(540, 0.1, 'triangle', 0.12);
          this.emit();
        }
      } else if (this.acDuoExeBossPhase === 'recover') {
        this.setSpinBallMode(this.exeMesh, false);
        this.exeMesh.rotation.y = this.playerX >= this.bossX ? 0 : Math.PI;
        this.animateLimbs(this.exeMesh, false, dt, false, 1);
        if (this.bossStateTimer <= 0) {
          this.acDuoExeBossPhase = 'orbs';
          this.creamOrbVolleys = 0;
          this.bossStateTimer = 0.6;
          this.bossStatusText = 'WATCH OUT FOR MORE RED ORBS!';
          this.emit();
        }
      }

      if (this.acDuoExeBossPhase !== 'spindash_prep') {
        this.exeMesh.position.set(this.bossX, this.bossY, 0);
      } else {
        this.exeMesh.position.y = this.bossY;
      }

      this.camera.position.x += (this.playerX * 0.25 - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y = 3.2;
      this.camera.position.z = 13.6;
      this.camera.lookAt(this.camera.position.x, 1.5, 0);
      return;
    }

    // ---- AMY & CREAM DUO DEMO: SALLY.EXE WALKS INTO RED VOID + DIALOGUE ----
    if (
      this.screen === 'AC_DUO_SALLY_ARRIVAL' &&
      this.playerMesh &&
      this.allyMesh &&
      this.sallyExeMesh
    ) {
      this.acDuoSallyArrTimer += dt;
      this.animateLimbs(this.playerMesh, false, dt, false, 1);
      this.animateLimbs(this.allyMesh, false, dt, false, 1);

      if (this.acDuoSallyArrPhase === 'walk') {
        this.bossX = Math.min(-3.8, this.bossX + 4.4 * dt);
        this.sallyExeMesh.position.set(this.bossX, 0, 0);
        this.sallyExeMesh.rotation.y = 0;
        this.animateLimbs(this.sallyExeMesh, this.bossX < -3.8, dt, false, 0.85);
        this.stepTimer += dt;
        if (this.stepTimer >= 0.34) {
          this.stepTimer = 0;
          sound.step(true);
        }
        if (this.bossX >= -3.8) {
          this.acDuoSallyArrPhase = 'dialogue';
          this.stagePrompt = '';
          this.animateLimbs(this.sallyExeMesh, false, dt, false, 1);
          this.emit();
        }
      } else {
        this.animateLimbs(this.sallyExeMesh, false, dt, false, 1);
      }

      this.camera.position.x += (0 - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y = 2.95;
      this.camera.position.z = 12.8;
      this.camera.lookAt(0, 1.45, 0);
      return;
    }

    // ---- AMY & CREAM DUO DEMO: TEAM FINAL BOSS — AMY & CREAM VS SALLY.EXE ----
    if (
      this.screen === 'AC_DUO_TEAM_BOSS_SALLY' &&
      this.playerMesh &&
      this.allyMesh &&
      this.sallyExeMesh
    ) {
      if (this.amyInvuln > 0) this.amyInvuln = Math.max(0, this.amyInvuln - dt);

      let move = 0;
      if (this.keys.left) move -= 1;
      if (this.keys.right) move += 1;
      const moving = move !== 0;
      if (moving) {
        this.facing = move;
        this.playerX = Math.max(-9.2, Math.min(9.2, this.playerX + move * 9.5 * dt));
        this.playerMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
      }
      this.playerY = 0;
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.playerMesh.visible = this.amyInvuln <= 0 || Math.floor(elapsedMs / 65) % 2 === 0;
      this.animateLimbs(this.playerMesh, moving, dt, false, 1.2);
      const au = this.playerMesh.userData as CharacterUserData;
      if (au?.hammerGroup) au.hammerGroup.visible = true;

      const creamTargetX = Math.max(-9.5, Math.min(9.5, this.playerX - this.facing * 1.45));
      const allyDiff = creamTargetX - this.allyX;
      this.allyX += allyDiff * Math.min(1, dt * 10);
      this.allyMesh.position.set(this.allyX, 0, 0.72);
      this.allyMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
      this.allyMesh.visible = this.playerMesh.visible;
      this.animateLimbs(this.allyMesh, Math.abs(allyDiff) > 0.08 || moving, dt, false, 1.2);

      // Synchronized Duo Strike FX & shield check
      const cu = this.allyMesh.userData as CharacterUserData;
      if (this.hammerSwingTimer > 0) {
        this.hammerSwingTimer = Math.max(0, this.hammerSwingTimer - dt);
        const prog = 1 - this.hammerSwingTimer / 0.32;
        if (au?.armR) au.armR.rotation.z = -1.7 + prog * 2.85;
        if (cu?.armR) cu.armR.rotation.z = -1.4 + prog * 2.4;

        if (this.hammerWaveMesh) {
          this.hammerWaveMesh.visible = true;
          this.hammerWaveMesh.position.set(this.playerX + this.facing * 1.45, 1.05, 0.2);
          this.hammerWaveMesh.scale.setScalar(0.85 + prog * 0.7);
        }
        if (this.allyWaveMesh) {
          this.allyWaveMesh.visible = true;
          this.allyWaveMesh.position.set(this.allyX + this.facing * 1.35, 1.0, 0.8);
          this.allyWaveMesh.scale.setScalar(0.8 + prog * 0.65);
        }

        if (!this.hammerHitDone && prog >= 0.22) {
          const hitAmy = Math.abs(this.playerX + this.facing * 1.45 - this.bossX) < 2.35;
          const hitCream = Math.abs(this.allyX + this.facing * 1.35 - this.bossX) < 2.35;
          if (hitAmy || hitCream) {
            this.hammerHitDone = true;
            const hittingFront = Math.sign(this.playerX - this.bossX) === this.bossFacing;
            if (this.bossState === 'guard' && hittingFront) {
              sound.shieldClang();
              this.flash(0.35, 80);
              this.playerX = Math.max(-9.2, Math.min(9.2, this.playerX - this.facing * 1.6));
              this.bossStatusText = 'BLOCKED BY HER SHIELD! HIT BEHIND OR AFTER HER LUNGE!';
              this.emit();
            } else {
              this.damageAcDuoBoss('team_sally');
              return;
            }
          }
        }
      } else {
        if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;
        if (this.allyWaveMesh) this.allyWaveMesh.visible = false;
      }

      // Sally.exe AI (Guard -> Telegraph -> Lunge + crimson wave -> Recover)
      this.bossStateTimer -= dt;
      const su = this.sallyExeMesh.userData as CharacterUserData;
      const dirToDuo = this.playerX >= this.bossX ? 1 : -1;

      if (this.bossState === 'guard') {
        this.bossFacing = dirToDuo;
        this.sallyExeMesh.rotation.y = this.bossFacing === 1 ? 0 : Math.PI;
        this.bossX += this.bossFacing * (this.bossHp <= 4 ? 2.6 : 2.1) * dt;
        this.bossX = Math.max(-9.1, Math.min(9.1, this.bossX));
        this.animateLimbs(this.sallyExeMesh, true, dt, false, 0.7);
        if (su?.armL) su.armL.rotation.z = -1.25;
        if (su?.armR) su.armR.rotation.z = 0.45;
        if (this.bossStateTimer <= 0) {
          this.bossState = 'telegraph';
          this.bossStateTimer = this.bossHp <= 4 ? 0.54 : 0.66;
          this.bossFacing = dirToDuo;
          this.sallyExeMesh.rotation.y = this.bossFacing === 1 ? 0 : Math.PI;
          this.bossStatusText = 'SWORD LUNGE INCOMING! RUN CLEAR [◀ / ▶]!';
          this.emit();
        }
      } else if (this.bossState === 'telegraph') {
        this.animateLimbs(this.sallyExeMesh, false, dt, false, 1);
        if (su?.armR) su.armR.rotation.z = 1.65;
        if (su?.armL) su.armL.rotation.z = -0.35;
        if (this.bossStateTimer <= 0) {
          this.bossState = 'lunge';
          this.bossStateTimer = 0.44;
          sound.swordSlash();
          if (this.bossHp <= 4 && !this.sallyWaveActive) {
            this.sallyWaveActive = true;
            this.sallyWaveX = this.bossX + this.bossFacing * 1.1;
            this.sallyWaveDir = this.bossFacing;
            this.sallyWaveOriginX = this.sallyWaveX;
          }
          this.emit();
        }
      } else if (this.bossState === 'lunge') {
        this.bossX += this.bossFacing * (this.bossHp <= 4 ? 13.6 : 11.8) * dt;
        this.bossX = Math.max(-9.2, Math.min(9.2, this.bossX));
        this.animateLimbs(this.sallyExeMesh, true, dt, false, 1.8);
        if (su?.armR) su.armR.rotation.z = -1.45;
        if (su?.armL) su.armL.rotation.z = 0.35;

        if (this.amyInvuln <= 0 && Math.abs(this.playerX - this.bossX) < 1.38) {
          this.damageAcDuo('team_sally');
          return;
        }
        if (this.bossStateTimer <= 0) {
          this.bossState = 'recover';
          this.bossStateTimer = 1.95;
          this.bossStatusText = 'SHIELD DOWN! HIT HER WITH AMY & CREAM [X]!';
          sound.tone(540, 0.1, 'triangle', 0.12);
          this.emit();
        }
      } else if (this.bossState === 'recover') {
        this.animateLimbs(this.sallyExeMesh, false, dt, false, 1);
        if (su?.armL) su.armL.rotation.z = 0.25;
        if (su?.armR) su.armR.rotation.z = -0.55;
        if (this.bossStateTimer <= 0) {
          this.bossState = 'guard';
          this.bossStateTimer = this.bossHp <= 4 ? 0.9 : 1.2;
          this.bossStatusText = 'SALLY.EXE RAISED HER SHIELD AGAIN!';
          this.emit();
        }
      }

      if (this.sallyWaveActive && this.sallyWaveMesh) {
        this.sallyWaveMesh.visible = true;
        this.sallyWaveX += this.sallyWaveDir * 9.8 * dt;
        this.sallyWaveMesh.position.set(this.sallyWaveX, 0.85, 0);
        if (this.amyInvuln <= 0 && Math.abs(this.playerX - this.sallyWaveX) < 0.9) {
          this.sallyWaveActive = false;
          this.sallyWaveMesh.visible = false;
          this.damageAcDuo('team_sally');
          return;
        }
        if (Math.abs(this.sallyWaveX - this.sallyWaveOriginX) > 5.8 || Math.abs(this.sallyWaveX) > 12.5) {
          this.sallyWaveActive = false;
          this.sallyWaveMesh.visible = false;
        }
      }

      this.sallyExeMesh.position.set(this.bossX, 0, 0);
      this.camera.position.x += (this.playerX * 0.25 - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y = 3.2;
      this.camera.position.z = 13.6;
      this.camera.lookAt(this.camera.position.x, 1.5, 0);
      return;
    }

    // ---- AMY & CREAM DUO DEMO: VICTORY WALK -> BOTH EXE LAY & VANISH -> WALK LEFT -> BLACK ENDING ----
    if (
      this.screen === 'AC_DUO_VICTORY_WALK' &&
      this.playerMesh &&
      this.allyMesh
    ) {
      this.acDuoVictoryTimer += dt;
      if (this.acDuoVictoryPhase === 'lay') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        this.animateLimbs(this.allyMesh, false, dt, false, 1);
        if (this.acDuoVictoryTimer >= 1.25) {
          this.acDuoVictoryPhase = 'vanish';
          this.acDuoVictoryTimer = 0;
          sound.staticBurst();
          this.flash(0.4, 120);
          this.stagePrompt = 'SONIC.EXE AND SALLY.EXE VANISHED...';
          this.emit();
        }
      } else if (this.acDuoVictoryPhase === 'vanish') {
        const t = Math.min(1, this.acDuoVictoryTimer / 0.95);
        const blink = Math.floor(elapsedMs / 55) % 2 === 0;
        const sc = Math.max(0.02, 1 - t);
        if (this.exeMesh) {
          this.exeMesh.visible = blink && t < 0.95;
          this.exeMesh.scale.setScalar(sc);
        }
        if (this.sallyExeMesh) {
          this.sallyExeMesh.visible = blink && t < 0.95;
          this.sallyExeMesh.scale.setScalar(sc);
        }
        if (t >= 1) {
          if (this.exeMesh) this.exeMesh.visible = false;
          if (this.sallyExeMesh) this.sallyExeMesh.visible = false;
          this.acDuoVictoryPhase = 'walk_left';
          this.acDuoVictoryTimer = 0;
          this.playerMesh.rotation.y = Math.PI;
          this.allyMesh.rotation.y = Math.PI;
          this.stagePrompt = 'AMY & CREAM WALKED AWAY TOGETHER...';
          this.emit();
        }
      } else if (this.acDuoVictoryPhase === 'walk_left') {
        this.playerX -= 4.8 * dt;
        this.allyX = this.playerX + 1.5;
        this.playerMesh.position.set(this.playerX, 0, -0.2);
        this.allyMesh.position.set(this.allyX, 0, 0.55);
        this.animateLimbs(this.playerMesh, true, dt, false, 1.0);
        this.animateLimbs(this.allyMesh, true, dt, false, 1.0);
        this.stepTimer += dt;
        if (this.stepTimer >= 0.3) {
          this.stepTimer = 0;
          sound.step(false);
        }
        this.camera.position.x += (this.playerX - 0.5 - this.camera.position.x) * Math.min(1, dt * 4);
        this.camera.lookAt(this.playerX - 0.2, 1.35, 0);

        if (this.acDuoVictoryTimer >= 1.65) {
          this.worstBlackOpacity = Math.min(1, (this.acDuoVictoryTimer - 1.65) / 1.15);
          this.emit();
        }
        if (this.acDuoVictoryTimer >= 2.9) {
          this.startAcDuoEnding();
        }
      }
      return;
    }

    if (this.screen === 'AC_DUO_ENDING') {
      return;
    }

    // ---- CREAM & SALLY DUO DEMO: SALLY BEATS EXE -> EXE LAYS ON GROUND -> VANISHES SALLY IN THIN AIR -> FADE BLACK ----
    if (this.screen === 'CS_DUO_SALLY_EXE_VANISH' && this.playerMesh && this.exeMesh) {
      this.csDuoVanishTimer += dt;
      if (this.csDuoVanishPhase === 'lay') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        this.camera.position.set(0, 2.9, 12.6);
        this.camera.lookAt(0, 1.4, 0);
        if (this.csDuoVanishTimer >= 1.15) {
          this.csDuoVanishPhase = 'vanish_sally';
          this.csDuoVanishTimer = 0;
          sound.teleport();
          this.flash(0.65, 130);
          this.stagePrompt = 'SONIC.EXE LAY ON THE GROUND... AND VANISHED SALLY IN THIN AIR!';
          this.emit();
        }
      } else if (this.csDuoVanishPhase === 'vanish_sally') {
        const t = Math.min(1, this.csDuoVanishTimer / 0.85);
        const blink = Math.floor(elapsedMs / 50) % 2 === 0;
        this.playerMesh.visible = blink && t < 0.94;
        this.playerMesh.scale.setScalar(Math.max(0.02, 1 - t));
        if (t >= 1) {
          this.playerMesh.visible = false;
          this.csDuoVanishPhase = 'fade_black';
          this.csDuoVanishTimer = 0;
        }
      } else {
        this.worstBlackOpacity = Math.min(1, this.csDuoVanishTimer / 0.95);
        this.emit();
        if (this.csDuoVanishTimer >= 1.05) {
          this.startCsDuoVoidReunion(false);
        }
      }
      return;
    }

    // ---- CREAM & SALLY DUO DEMO: EARLY FAIL A (CREAM DIED -> SALLY BEAT DUO -> EXE FINISHES SALLY WITHOUT KICK -> BLACK) ----
    if (this.screen === 'CS_DUO_SALLY_FINISH_FAIL' && this.playerMesh) {
      this.csDuoFinishTimer += dt;
      if (this.csDuoFinishPhase === 'appear') {
        if (this.amyExeMesh) {
          this.amyExeMesh.rotation.z = Math.PI / 2;
          this.amyExeMesh.position.y = 0.36;
        }
        if (this.creamExeMesh) {
          this.creamExeMesh.rotation.z = Math.PI / 2;
          this.creamExeMesh.position.y = 0.34;
        }
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        if (this.exeMesh) {
          this.exeMesh.visible = true;
          this.animateLimbs(this.exeMesh, false, dt, false, 1);
          const eu = this.exeMesh.userData as CharacterUserData;
          if (eu?.armR) eu.armR.rotation.z = 1.65;
        }
        this.camera.position.set(this.playerX + 0.8, 2.5, 9.2);
        this.camera.lookAt(this.playerX + 0.8, 1.35, 0);
        if (this.csDuoFinishTimer >= 0.85) {
          this.csDuoFinishPhase = 'finish';
          this.csDuoFinishTimer = 0;
          sound.scream();
          sound.staticBurst();
          this.flash(0.95, 160);
          this.setStatic(0.92);
          this.stagePrompt = 'SONIC.EXE DID NOT HOLD BACK — HE FINISHED SALLY ON THE SPOT!';
          this.emit();
        }
      } else if (this.csDuoFinishPhase === 'finish') {
        if (this.exeMesh) {
          this.exeMesh.position.x = THREE.MathUtils.lerp(this.exeMesh.position.x, this.playerX + 0.65, dt * 10);
          const eu = this.exeMesh.userData as CharacterUserData;
          if (eu?.armR) eu.armR.rotation.z = -1.4;
        }
        this.playerMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
        this.playerMesh.position.y = 0.44;
        this.camera.position.set(this.playerX + (Math.random() - 0.5) * 0.25, 2.3, 7.6);
        this.camera.lookAt(this.playerX, 1.15, 0);
        if (this.csDuoFinishTimer >= 0.95) {
          this.csDuoFinishPhase = 'black';
          this.csDuoFinishTimer = 0;
          this.setStatic(0);
          sound.stopAll();
          this.worstBlackOpacity = 1;
          this.stagePrompt = '';
          this.emit();
        }
      } else {
        this.worstBlackOpacity = 1;
        if (this.csDuoFinishTimer >= 0.85) {
          this.finishCsDuoEarlyFail();
        }
      }
      return;
    }

    // ---- CREAM & SALLY DUO DEMO: EARLY FAIL B (SALLY DIED -> CREAM LOOKS AROUND ALONE -> CHEESE.EXE LAUNCHES FAST -> INSTANT BLACK) ----
    if (this.screen === 'CS_DUO_CREAM_AMBUSH_FAIL' && this.playerMesh && this.cheeseExeMesh) {
      this.csDuoAmbushTimer += dt;
      if (this.worstBlackOpacity > 0 && this.csDuoAmbushPhase !== 'black') {
        this.worstBlackOpacity = Math.max(0, this.worstBlackOpacity - dt * 1.9);
        this.emit();
      }

      if (this.csDuoAmbushPhase === 'look') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        // Cream looks nervously left then right around the empty Red Void
        const lookPhase = this.csDuoAmbushTimer;
        if (lookPhase < 0.55) {
          this.playerMesh.rotation.y = Math.PI;
        } else if (lookPhase < 1.15) {
          this.playerMesh.rotation.y = 0;
        } else {
          this.playerMesh.rotation.y = Math.PI;
        }
        this.camera.position.set(0, 2.8, 12.2);
        this.camera.lookAt(this.playerX * 0.4, 1.4, 0);

        if (this.csDuoAmbushTimer >= 1.55) {
          this.csDuoAmbushPhase = 'launch';
          this.csDuoAmbushTimer = 0;
          this.cheeseExeMesh.visible = true;
          this.bossX = -12.5;
          this.bossY = 1.42;
          this.cheeseExeMesh.position.set(this.bossX, this.bossY, 0);
          this.cheeseExeMesh.rotation.y = 0;
          sound.cheeseChirp();
          this.stagePrompt = 'SOMETHING FAST SHOT OUT FROM THE LEFT!!';
          this.emit();
        }
      } else if (this.csDuoAmbushPhase === 'launch') {
        // Super fast horizontal missile launch straight toward Cream's head!
        this.bossX += 31.5 * dt;
        this.bossY = THREE.MathUtils.lerp(this.bossY, 1.28, dt * 6);
        this.cheeseExeMesh.position.set(this.bossX, this.bossY, 0);
        this.animateLimbs(this.cheeseExeMesh, true, dt, false, 2.4);

        this.camera.position.set(0, 2.8, 12.2);
        this.camera.lookAt(this.playerX * 0.4, 1.4, 0);

        // Instant blackout the exact moment Cheese.exe touches Cream's head!
        if (this.bossX >= this.playerX - 0.55) {
          this.csDuoAmbushPhase = 'black';
          this.csDuoAmbushTimer = 0;
          sound.stopAll();
          sound.kickImpact();
          this.worstBlackOpacity = 1;
          this.stagePrompt = '';
          this.emit();
        }
      } else {
        this.worstBlackOpacity = 1;
        if (this.csDuoAmbushTimer >= 0.85) {
          this.finishCsDuoEarlyFail();
        }
      }
      return;
    }

    // ---- CREAM & SALLY DUO DEMO: RED VOID REUNION (CREAM ALONE -> SALLY APPEARS -> DIALOGUE -> EXE APPEARS -> DIALOGUE) ----
    if (this.screen === 'CS_DUO_VOID_REUNION' && this.playerMesh && this.allyMesh && this.exeMesh) {
      this.csDuoVoidTimer += dt;
      this.animateLimbs(this.playerMesh, false, dt, false, 1);
      if (this.allyMesh.visible) this.animateLimbs(this.allyMesh, false, dt, false, 1);
      if (this.exeMesh.visible) this.animateLimbs(this.exeMesh, false, dt, false, 1);

      if (this.csDuoVoidPhase === 'fade_in') {
        this.worstBlackOpacity = Math.max(0, 1 - this.csDuoVoidTimer / 0.85);
        this.emit();
        if (this.csDuoVoidTimer >= 0.95) {
          this.worstBlackOpacity = 0;
          this.csDuoVoidPhase = 'sally_appear';
          this.csDuoVoidTimer = 0;
          this.allyMesh.visible = true;
          this.allyMesh.scale.setScalar(0.1);
          sound.teleport();
          this.flash(0.6, 120);
          this.stagePrompt = 'SALLY APPEARED IN FRONT OF CREAM!';
          this.emit();
        }
      } else if (this.csDuoVoidPhase === 'sally_appear') {
        const t = Math.min(1, this.csDuoVoidTimer / 0.65);
        this.allyMesh.scale.setScalar(0.1 + 0.9 * t);
        if (t >= 1) {
          this.allyMesh.scale.setScalar(1);
          this.csDuoVoidPhase = 'reunion_dialogue';
          this.csDuoVoidTimer = 0;
          this.forestIntroIndex = 0;
          this.stagePrompt = '';
          this.emit();
        }
      } else if (this.csDuoVoidPhase === 'exe_appear') {
        const t = Math.min(1, this.csDuoVoidTimer / 0.65);
        this.exeMesh.scale.setScalar(0.1 + 0.9 * t);
        if (t >= 1) {
          this.exeMesh.scale.setScalar(1);
          this.csDuoVoidPhase = 'exe_dialogue';
          this.csDuoVoidTimer = 0;
          this.forestIntroIndex = 0;
          this.stagePrompt = '';
          sound.worstEndingHum();
          this.emit();
        }
      }

      this.camera.position.x += (0 - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y = 2.95;
      this.camera.position.z = 12.8;
      this.camera.lookAt(0, 1.45, 0);
      return;
    }

    // ---- CREAM & SALLY DUO DEMO: TEAM FINAL BOSS — SONIC.EXE VS SALLY & CREAM (SWORD & SHIELD, NO JUMP) ----
    if (
      this.screen === 'CS_DUO_TEAM_BOSS_EXE' &&
      this.playerMesh &&
      this.allyMesh &&
      this.exeMesh
    ) {
      if (this.amyInvuln > 0) this.amyInvuln = Math.max(0, this.amyInvuln - dt);

      let move = 0;
      if (this.keys.left) move -= 1;
      if (this.keys.right) move += 1;
      const moveSpeed = this.shieldActive && this.hammerSwingTimer <= 0 ? 4.8 : 9.4;
      const moving = move !== 0;
      if (moving) {
        this.facing = move;
        this.playerX = Math.max(-9.2, Math.min(9.2, this.playerX + move * moveSpeed * dt));
        this.playerMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
      }
      this.playerY = 0;
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.playerMesh.visible = this.amyInvuln <= 0 || Math.floor(elapsedMs / 65) % 2 === 0;
      this.animateLimbs(this.playerMesh, moving, dt, false, 1.15);

      const su = this.playerMesh.userData as CharacterUserData;
      if (su?.swordGroup) su.swordGroup.visible = true;
      if (su?.shieldGroup) su.shieldGroup.visible = true;

      const guarding = this.shieldActive && this.hammerSwingTimer <= 0;
      if (guarding && su?.armL) {
        su.armL.rotation.set(0.34, 0.55, 1.1);
      } else if (su?.armL) {
        su.armL.rotation.x = 0;
        su.armL.rotation.y = 0;
      }

      // Companion Cream trails closely behind Sally on the ground
      const creamTargetX = Math.max(-9.5, Math.min(9.5, this.playerX - this.facing * 1.45));
      const allyDiff = creamTargetX - this.allyX;
      this.allyX += allyDiff * Math.min(1, dt * 10);
      this.allyMesh.position.set(this.allyX, 0, 0.72);
      this.allyMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
      this.allyMesh.visible = this.playerMesh.visible;
      this.animateLimbs(this.allyMesh, Math.abs(allyDiff) > 0.08 || moving, dt, false, 1.15);

      const cu = this.allyMesh.userData as CharacterUserData;
      if (this.hammerSwingTimer > 0) {
        this.hammerSwingTimer = Math.max(0, this.hammerSwingTimer - dt);
        const prog = 1 - this.hammerSwingTimer / 0.3;
        if (su?.armR) su.armR.rotation.z = -1.65 + prog * 2.85;
        if (cu?.armR) cu.armR.rotation.z = -1.4 + prog * 2.4;

        if (this.hammerWaveMesh) {
          this.hammerWaveMesh.visible = true;
          this.hammerWaveMesh.position.set(this.playerX + this.facing * 1.45, 1.1, 0.2);
          this.hammerWaveMesh.scale.setScalar(0.85 + prog * 0.7);
        }
        if (this.allyWaveMesh) {
          this.allyWaveMesh.visible = true;
          this.allyWaveMesh.position.set(this.allyX + this.facing * 1.35, 1.0, 0.8);
          this.allyWaveMesh.scale.setScalar(0.8 + prog * 0.65);
        }

        if (!this.hammerHitDone && this.csDuoExeBossPhase === 'recover' && prog >= 0.2) {
          const hitSally = Math.abs(this.playerX + this.facing * 1.45 - this.bossX) < 2.45;
          const hitCream = Math.abs(this.allyX + this.facing * 1.35 - this.bossX) < 2.45;
          if (hitSally || hitCream) {
            this.hammerHitDone = true;
            this.damageCsDuoBoss();
            return;
          }
        }
      } else {
        if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;
        if (this.allyWaveMesh) this.allyWaveMesh.visible = false;
      }

      // Falling crimson orbs (can be blocked by Sally's Shield or dodged!)
      for (let i = this.creamOrbMeshes.length - 1; i >= 0; i--) {
        const ob = this.creamOrbMeshes[i];
        ob.vy -= 14.5 * dt;
        ob.mesh.position.x += ob.vx * dt;
        ob.mesh.position.y += ob.vy * dt;
        ob.mesh.rotation.y += 5 * dt;
        ob.ring.position.set(ob.mesh.position.x, 0.04, 0);
        const s = Math.max(0.45, Math.min(1.25, 1.25 - ob.mesh.position.y * 0.1));
        ob.ring.scale.setScalar(s);

        if (Math.hypot(ob.mesh.position.x - this.playerX, ob.mesh.position.y - 0.9) < 0.98) {
          this.levelGroup.remove(ob.mesh, ob.ring);
          this.creamOrbMeshes.splice(i, 1);
          if (guarding) {
            sound.shieldBlock();
            this.flash(0.28, 70);
          } else if (this.amyInvuln <= 0) {
            this.damageCsDuo();
            return;
          }
          continue;
        }
        if (ob.mesh.position.y <= 0.15) {
          this.levelGroup.remove(ob.mesh, ob.ring);
          this.creamOrbMeshes.splice(i, 1);
        }
      }

      // Sonic.exe AI: Orbs -> Spin Dash -> Teleport Slash -> Recover
      this.bossStateTimer -= dt;
      const eu = this.exeMesh.userData as CharacterUserData;

      if (this.csDuoExeBossPhase === 'orbs') {
        this.setSpinBallMode(this.exeMesh, false);
        this.bossY = THREE.MathUtils.lerp(this.bossY, 0, dt * 8);
        this.exeMesh.rotation.y = this.playerX >= this.bossX ? 0 : Math.PI;
        this.animateLimbs(this.exeMesh, false, dt, false, 1);
        if (eu?.armR) eu.armR.rotation.z = -0.9 + Math.sin(elapsedMs * 0.014) * 0.5;

        if (this.bossStateTimer <= 0) {
          if (this.creamOrbVolleys < 2) {
            this.creamOrbVolleys++;
            this.spawnCreamVoidOrbVolley();
            this.bossStateTimer = 1.0;
            this.bossStatusText = 'RED ORBS! DODGE [◀ / ▶] OR SHIELD [S / ▼]!';
            this.emit();
          } else {
            this.csDuoExeBossPhase = 'spindash_prep';
            this.bossStateTimer = 0.68;
            this.creamSpinDir = this.playerX >= this.bossX ? 1 : -1;
            this.setSpinBallMode(this.exeMesh, true);
            sound.spinDashRev();
            this.bossStatusText = 'SPIN DASH INCOMING — PARRY WITH SHIELD [S / ▼]!';
            this.emit();
          }
        }
      } else if (this.csDuoExeBossPhase === 'spindash_prep') {
        this.setSpinBallMode(this.exeMesh, true);
        if (eu?.spinBall) eu.spinBall.rotation.z -= this.creamSpinDir * dt * 28;
        this.exeMesh.position.x = this.bossX + (Math.random() - 0.5) * 0.12;
        if (this.bossStateTimer <= 0) {
          this.csDuoExeBossPhase = 'spindash';
          this.bossStateTimer = 0.56;
          sound.swordSlash();
          this.bossStatusText = 'SPIN DASH!!';
          this.emit();
        }
      } else if (this.csDuoExeBossPhase === 'spindash') {
        this.setSpinBallMode(this.exeMesh, true);
        if (eu?.spinBall) eu.spinBall.rotation.z -= this.creamSpinDir * dt * 36;
        const dashSpd = 14.5 + (6 - this.bossHp) * 0.55;
        this.bossX += this.creamSpinDir * dashSpd * dt;
        if (this.bossX >= 9.1 || this.bossX <= -9.1) {
          this.bossX = Math.max(-9.1, Math.min(9.1, this.bossX));
          this.creamSpinDir *= -1;
        }
        if (Math.abs(this.playerX - this.bossX) < 1.32) {
          const facingExe =
            Math.sign(this.bossX - this.playerX) === this.facing || Math.abs(this.bossX - this.playerX) < 0.65;
          if (guarding && facingExe) {
            sound.shieldBlock();
            this.flash(0.38, 90);
            this.setSpinBallMode(this.exeMesh, false);
            this.bossX = Math.max(-9.1, Math.min(9.1, this.bossX - this.creamSpinDir * 1.6));
            this.csDuoExeBossPhase = 'recover';
            this.bossStateTimer = 2.2;
            this.bossStatusText = 'SPIN DASH PARRIED! DUO STRIKE WITH SALLY & CREAM [X]!';
            this.emit();
            return;
          } else if (this.amyInvuln <= 0) {
            this.damageCsDuo();
            return;
          }
        }
        if (this.bossStateTimer <= 0) {
          this.csDuoExeBossPhase = 'tp_slash_prep';
          this.bossStateTimer = 0.62;
          this.setSpinBallMode(this.exeMesh, false);
          this.bossX = this.playerX >= 0 ? -7.2 : 7.2;
          this.creamSpinDir = this.playerX >= this.bossX ? 1 : -1;
          sound.teleport();
          this.flash(0.35, 90);
          this.bossStatusText = 'TELEPORT SURGE! SHIELD [S / ▼] TO STAGGER HIM!';
          this.emit();
        }
      } else if (this.csDuoExeBossPhase === 'tp_slash_prep') {
        this.exeMesh.rotation.y = this.creamSpinDir === 1 ? 0 : Math.PI;
        this.animateLimbs(this.exeMesh, false, dt, false, 1);
        if (eu?.armR) eu.armR.rotation.z = 1.65;
        if (this.bossStateTimer <= 0) {
          this.csDuoExeBossPhase = 'tp_slash';
          this.bossStateTimer = 0.44;
          sound.swordSlash();
        }
      } else if (this.csDuoExeBossPhase === 'tp_slash') {
        this.bossX += this.creamSpinDir * 13.6 * dt;
        this.bossX = Math.max(-9.1, Math.min(9.1, this.bossX));
        this.animateLimbs(this.exeMesh, true, dt, false, 1.8);
        if (Math.abs(this.playerX - this.bossX) < 1.32) {
          const facingExe =
            Math.sign(this.bossX - this.playerX) === this.facing || Math.abs(this.bossX - this.playerX) < 0.65;
          if (guarding && facingExe) {
            sound.shieldBlock();
            this.flash(0.38, 90);
            this.bossX = Math.max(-9.1, Math.min(9.1, this.bossX - this.creamSpinDir * 1.6));
            this.csDuoExeBossPhase = 'recover';
            this.bossStateTimer = 2.3;
            this.bossStatusText = 'PARRIED! STRIKE SONIC.EXE TOGETHER [X]!';
            this.emit();
            return;
          } else if (this.amyInvuln <= 0) {
            this.damageCsDuo();
            return;
          }
        }
        if (this.bossStateTimer <= 0) {
          this.csDuoExeBossPhase = 'recover';
          this.bossStateTimer = 2.35;
          this.bossStatusText = 'HE STOPPED! DUO STRIKE WITH SALLY & CREAM [X]!';
          sound.tone(540, 0.1, 'triangle', 0.12);
          this.emit();
        }
      } else if (this.csDuoExeBossPhase === 'recover') {
        this.setSpinBallMode(this.exeMesh, false);
        this.exeMesh.rotation.y = this.playerX >= this.bossX ? 0 : Math.PI;
        this.animateLimbs(this.exeMesh, false, dt, false, 1);
        if (this.bossStateTimer <= 0) {
          this.csDuoExeBossPhase = 'orbs';
          this.creamOrbVolleys = 0;
          this.bossStateTimer = 0.6;
          this.bossStatusText = 'WATCH OUT FOR MORE RED ORBS!';
          this.emit();
        }
      }

      if (this.csDuoExeBossPhase !== 'spindash_prep') {
        this.exeMesh.position.set(this.bossX, this.bossY, 0);
      } else {
        this.exeMesh.position.y = this.bossY;
      }

      this.camera.position.x += (this.playerX * 0.25 - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y = 3.2;
      this.camera.position.z = 13.6;
      this.camera.lookAt(this.camera.position.x, 1.5, 0);
      return;
    }

    // ---- CREAM & SALLY DUO DEMO: GIANT WARP RING ESCAPE + EXE LIES & VANISHES -> BLACK ENDING ----
    if (
      this.screen === 'CS_DUO_WARP_ENDING' &&
      this.playerMesh &&
      this.allyMesh &&
      this.exeMesh
    ) {
      this.csDuoWarpTimer += dt;
      if (this.warpRingGroup && this.warpRingGroup.visible) {
        this.warpRingGroup.rotation.y += dt * 3.0;
      }

      if (this.csDuoWarpPhase === 'exe_lay') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        this.animateLimbs(this.allyMesh, false, dt, false, 1);
        this.camera.position.set(0, 2.95, 13.0);
        this.camera.lookAt(0, 1.4, 0);
        if (this.csDuoWarpTimer >= 1.15) {
          this.csDuoWarpPhase = 'ring_appear';
          this.csDuoWarpTimer = 0;
          if (this.warpRingGroup) {
            this.warpRingGroup.visible = true;
            this.warpRingGroup.scale.setScalar(0.05);
          }
          sound.surviveChime();
          this.stagePrompt = 'A GIANT WARP RING APPEARED IN FRONT OF SALLY & CREAM!';
          this.emit();
        }
      } else if (this.csDuoWarpPhase === 'ring_appear') {
        const t = Math.min(1, this.csDuoWarpTimer / 0.7);
        if (this.warpRingGroup) {
          this.warpRingGroup.scale.setScalar(0.05 + 0.95 * t);
        }
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        this.animateLimbs(this.allyMesh, false, dt, false, 1);
        if (t >= 1) {
          this.csDuoWarpPhase = 'run_to_ring';
          this.csDuoWarpTimer = 0;
          this.playerMesh.rotation.y = 0;
          this.allyMesh.rotation.y = 0;
        }
      } else if (this.csDuoWarpPhase === 'run_to_ring') {
        this.playerX += 6.2 * dt;
        this.allyX = this.playerX - 1.35;
        this.playerMesh.position.set(this.playerX, 0, -0.2);
        this.allyMesh.position.set(this.allyX, 0, 0.55);
        this.animateLimbs(this.playerMesh, true, dt, false, 1.2);
        this.animateLimbs(this.allyMesh, true, dt, false, 1.2);
        this.stepTimer += dt;
        if (this.stepTimer >= 0.24) {
          this.stepTimer = 0;
          sound.step(false);
        }
        this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, 3.8, dt * 3);
        this.camera.lookAt(3.8, 1.6, 0);

        if (this.playerX >= 3.2) {
          this.csDuoWarpPhase = 'leap';
          this.csDuoWarpTimer = 0;
          // Cream turns into a spinning ball; Sally does NOT turn into a ball!
          this.setSpinBallMode(this.allyMesh, true);
          this.setSpinBallMode(this.playerMesh, false);
          sound.jump();
          this.stagePrompt = 'THEY LEAPT INTO THE GIANT WARP RING!';
          this.emit();
        }
      } else if (this.csDuoWarpPhase === 'leap') {
        const t = Math.min(1, this.csDuoWarpTimer / 0.92);
        // Sally arcs gracefully upright (head up, arms raised up, legs raised back!)
        this.playerX = THREE.MathUtils.lerp(3.2, 9.2, t);
        const sallyY = Math.sin(t * Math.PI) * 3.1 + t * 2.5;
        this.playerMesh.position.set(this.playerX, sallyY, -0.2);
        const su = this.playerMesh.userData as CharacterUserData;
        if (su) {
          if (su.headGroup) su.headGroup.rotation.z = 0.45;
          if (su.armL) su.armL.rotation.set(0, 0, 2.75);
          if (su.armR) su.armR.rotation.set(0, 0, 2.75);
          if (su.legL) su.legL.rotation.z = -0.95;
          if (su.legR) su.legR.rotation.z = -0.72;
        }

        // Cream leaps right behind Sally as a fast spinning ball
        const ct = Math.max(0, Math.min(1, (this.csDuoWarpTimer - 0.08) / 0.88));
        this.allyX = THREE.MathUtils.lerp(1.85, 9.2, ct);
        const creamY = Math.sin(ct * Math.PI) * 3.0 + ct * 2.45;
        this.allyMesh.position.set(this.allyX, creamY, 0.55);
        const cu = this.allyMesh.userData as CharacterUserData;
        if (cu?.spinBall) cu.spinBall.rotation.z -= dt * 26;

        this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, 5.2, dt * 3);
        this.camera.lookAt(5.6, 2.0, 0);

        if (t >= 1) {
          this.playerMesh.visible = false;
          this.allyMesh.visible = false;
          if (this.warpRingGroup) {
            this.warpRingGroup.visible = false;
          }
          sound.teleport();
          this.csDuoWarpPhase = 'exe_wait';
          this.csDuoWarpTimer = 0;
          this.stagePrompt = 'SONIC.EXE STILL LAY ALONE IN THE RED VOID...';
          this.emit();
        }
      } else if (this.csDuoWarpPhase === 'exe_wait') {
        // Pan back over to defeated Sonic.exe lying on the ground for a few seconds
        this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, -4.0, dt * 3.2);
        this.camera.position.y = 2.7;
        this.camera.position.z = 11.4;
        this.camera.lookAt(-4.2, 0.7, 0);
        if (this.csDuoWarpTimer >= 2.15) {
          this.csDuoWarpPhase = 'exe_vanish';
          this.csDuoWarpTimer = 0;
          sound.staticBurst();
          this.flash(0.35, 110);
          this.stagePrompt = '';
          this.emit();
        }
      } else if (this.csDuoWarpPhase === 'exe_vanish') {
        const t = Math.min(1, this.csDuoWarpTimer / 0.9);
        const blink = Math.floor(elapsedMs / 55) % 2 === 0;
        this.exeMesh.visible = blink && t < 0.94;
        this.exeMesh.scale.setScalar(Math.max(0.02, 1 - t));
        if (t >= 1) {
          this.exeMesh.visible = false;
          this.csDuoWarpPhase = 'fade_black';
          this.csDuoWarpTimer = 0;
        }
      } else {
        this.worstBlackOpacity = Math.min(1, this.csDuoWarpTimer / 0.85);
        this.emit();
        if (this.csDuoWarpTimer >= 0.95) {
          this.startCsDuoEnding();
        }
      }
      return;
    }

    if (this.screen === 'CS_DUO_ENDING') {
      return;
    }

    // ---- AMY & SALLY DUO: KIND & FAIR INTRO (MIDNIGHT STAIRS + CARNIVALS + RAINBOW GROUND + DIALOGUE) ----
    if (this.screen === 'AS_DUO_KIND_AND_FAIR_INTRO' && this.playerMesh) {
      this.updateAnimatedProps(dt, elapsedMs);
      this.animateLimbs(this.playerMesh, false, dt, false, 1);
      this.camera.position.set(this.playerX + 1.5, 3.0, 12.2);
      this.camera.lookAt(this.playerX + 1.2, 1.8, 0);
      return;
    }

    // ---- AMY & SALLY DUO: KIND & FAIR RUN (LEFT INVISIBLE WALL -> SPEED SHOE BOXES -> UNCONTROLLABLE ROLL -> "JUMP" [Z] -> SPIKED WALL / WARP RING) ----
    if (this.screen === 'AS_DUO_KIND_AND_FAIR_RUN' && this.playerMesh) {
      this.updateAnimatedProps(dt, elapsedMs);

      if (this.asDuoKfPierced) {
        this.asDuoKfTimer += dt;
        this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, this.playerX - 0.8, dt * 6);
        this.camera.position.y = 2.6;
        this.camera.position.z = 9.4;
        this.camera.lookAt(this.playerX + 0.5, 1.3, 0);
        if (this.asDuoKfTimer >= 1.15) {
          this.startAsDuoContinue('kind_fair');
        }
        return;
      }

      // Entering warp ring on success
      if (this.asDuoKfJumped && this.playerX >= 84.4) {
        this.asDuoKfRolling = false;
        this.asDuoKfJumpPrompt = false;
        this.asDuoKfTimer += dt;
        this.playerMesh.visible = false;
        if (this.warpRingGroup) {
          const s = Math.max(0.02, 1 - this.asDuoKfTimer / 0.7);
          this.warpRingGroup.scale.setScalar(s);
          this.warpRingGroup.rotation.y += dt * 7;
        }
        this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, 82.0, dt * 4);
        this.camera.lookAt(85.0, 2.5, 0);
        if (this.asDuoKfTimer >= 0.72) {
          this.startAsDuoSallyFogIntro();
        }
        return;
      }

      if (!this.asDuoKfRolling) {
        // Player controls Amy left/right with invisible barrier at x = -6.5
        let move = 0;
        if (this.keys.left) move -= 1;
        if (this.keys.right) move += 1;
        const moving = move !== 0;
        if (moving) {
          this.facing = move;
          this.playerX = Math.max(-6.5, Math.min(82.0, this.playerX + move * 7.8 * dt));
          this.playerMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
          this.stepTimer += dt;
          if (this.stepTimer >= 0.25) {
            this.stepTimer = 0;
            sound.step(false);
          }
        }
        this.playerMesh.position.set(this.playerX, 0, 0);
        this.animateLimbs(this.playerMesh, moving, dt, false, 1.05);

        // First speed-shoe metal box at x = 4.5 turns Amy into uncontrollable rolling ball!
        const firstBox = this.asDuoKfBoxes[0];
        if (firstBox && !firstBox.broken && this.playerX >= firstBox.x - 0.75) {
          firstBox.broken = true;
          firstBox.mesh.scale.set(1.2, 0.22, 1.2);
          firstBox.mesh.position.y = 0.14;
          this.asDuoKfRolling = true;
          this.asDuoKfSpeed = 16.8;
          this.facing = 1;
          this.keys.left = false;
          this.keys.right = false;
          this.playerMesh.rotation.y = 0;
          this.setSpinBallMode(this.playerMesh, true);
          sound.speedShoeBoost();
          this.flash(0.35, 90);
          this.stagePrompt = 'SUPER SPEED!!';
          this.emit();
        }
      } else {
        // Uncontrollable ultra-fast rolling ball!
        this.playerX += this.asDuoKfSpeed * dt;
        const au = this.playerMesh.userData as CharacterUserData;
        if (au?.spinBall) {
          au.spinBall.rotation.z -= dt * (18 + this.asDuoKfSpeed * 0.9);
        }

        // Subsequent speed-shoe boxes boost her even faster!
        for (const box of this.asDuoKfBoxes) {
          if (!box.broken && this.playerX >= box.x - 0.75) {
            box.broken = true;
            box.mesh.scale.set(1.2, 0.22, 1.2);
            box.mesh.position.y = 0.14;
            this.asDuoKfSpeed = Math.min(34, this.asDuoKfSpeed + 5.6);
            sound.speedShoeBoost();
            this.flash(0.28, 70);
          }
        }

        // Show floating "JUMP" text above Amy before spiked wall (NO QTE!)
        if (!this.asDuoKfJumped && !this.asDuoKfJumpPrompt && this.playerX >= 52.0 && this.playerX < 74.5) {
          this.asDuoKfJumpPrompt = true;
          this.stagePrompt = '';
          this.emit();
        }

        if (this.asDuoKfJumped) {
          this.playerVy -= 26.5 * dt;
          this.playerY = Math.max(0, this.playerY + this.playerVy * dt);
        }

        this.playerMesh.position.set(this.playerX, this.playerY, 0);

        // Collision check with spiked short wall at x = 76 if player did NOT jump!
        if (!this.asDuoKfJumped && this.playerX >= 74.6) {
          this.asDuoKfPierced = true;
          this.asDuoKfRolling = false;
          this.asDuoKfJumpPrompt = false;
          this.asDuoKfTimer = 0;
          this.playerX = 75.05;
          this.playerY = 1.05;
          this.setSpinBallMode(this.playerMesh, false);
          this.playerMesh.position.set(this.playerX, this.playerY, 0);
          this.playerMesh.rotation.set(0, 0, -Math.PI / 3);
          sound.scream();
          sound.kickImpact();
          this.flash(0.9, 170);
          this.stagePrompt = 'PIERCED BY THE SPIKES!';
          this.emit();
          return;
        }
      }

      this.camera.position.x += (this.playerX + 3.2 - this.camera.position.x) * Math.min(1, dt * 8);
      this.camera.position.y = 3.2 + this.playerY * 0.35;
      this.camera.position.z = 12.6;
      this.camera.lookAt(this.camera.position.x + 0.8, 1.7 + this.playerY * 0.25, 0);
      return;
    }

    // ---- AMY & SALLY DUO: SALLY IN FOGGY FOREST -> SONIC.EXE APPEARS WITHOUT KICKING HER -> DIALOGUE ----
    if (this.screen === 'AS_DUO_SALLY_FOG_INTRO' && this.playerMesh && this.exeMesh) {
      this.asDuoSallyFogTimer += dt;
      const su = this.playerMesh.userData as CharacterUserData;
      if (su?.swordGroup) su.swordGroup.visible = true;
      if (su?.shieldGroup) su.shieldGroup.visible = true;

      if (this.asDuoSallyFogPhase === 'walk') {
        this.playerX = Math.min(-3.8, this.playerX + 4.4 * dt);
        this.playerMesh.position.set(this.playerX, 0, 0);
        this.animateLimbs(this.playerMesh, this.playerX < -3.8, dt, false, 1.0);
        this.stepTimer += dt;
        if (this.playerX < -3.8 && this.stepTimer >= 0.28) {
          this.stepTimer = 0;
          sound.step(false);
        }
        if (this.playerX >= -3.8 && this.asDuoSallyFogTimer >= 0.9) {
          this.asDuoSallyFogPhase = 'exe_appear';
          this.asDuoSallyFogTimer = 0;
          this.bossX = 2.6;
          this.exeMesh.visible = true;
          this.exeMesh.position.set(this.bossX, 0, 0);
          this.exeMesh.rotation.y = Math.PI;
          this.exeMesh.scale.setScalar(0.15);
          sound.teleport();
          this.flash(0.55, 110);
          this.stagePrompt = 'SONIC.EXE APPEARED A FEW FEET AWAY — HE DID NOT KICK SALLY!';
          this.emit();
        }
      } else if (this.asDuoSallyFogPhase === 'exe_appear') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        const t = Math.min(1, this.asDuoSallyFogTimer / 0.55);
        this.exeMesh.scale.setScalar(0.15 + 0.85 * t);
        if (t >= 1) {
          this.exeMesh.scale.setScalar(1);
          this.asDuoSallyFogPhase = 'dialogue';
          this.forestIntroIndex = 0;
          this.stagePrompt = '';
          this.emit();
        }
      } else {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        this.animateLimbs(this.exeMesh, false, dt, false, 1);
      }

      this.camera.position.set(0, 2.9, 12.6);
      this.camera.lookAt(0, 1.45, 0);
      return;
    }

    // ---- AMY & SALLY DUO: REUNION CUTSCENE IN PITCH-BLACK FOG (WARP RING -> AMY JUMPS OUT -> CREAM.EXE RUSHES -> AMY JUMPS -> SALLY JUMPS BESIDE AMY) ----
    if (
      this.screen === 'AS_DUO_REUNION_CUTSCENE' &&
      this.playerMesh &&
      this.allyMesh &&
      this.creamExeMesh &&
      this.exeMesh
    ) {
      this.asDuoReunionTimer += dt;
      if (this.warpRingGroup && this.warpRingGroup.visible) {
        this.warpRingGroup.rotation.y += dt * 3.1;
      }

      if (this.asDuoReunionPhase === 'warp_open') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        const t = Math.min(1, this.asDuoReunionTimer / 0.65);
        if (this.warpRingGroup) {
          this.warpRingGroup.visible = true;
          this.warpRingGroup.scale.setScalar(0.05 + 0.95 * t);
        }
        if (t >= 1) {
          this.asDuoReunionPhase = 'amy_jump_out';
          this.asDuoReunionTimer = 0;
          this.allyMesh.visible = true;
          this.setSpinBallMode(this.allyMesh, true);
          sound.jump();
          this.stagePrompt = 'AMY JUMPED OUT OF THE WARP RING!';
          this.emit();
        }
      } else if (this.asDuoReunionPhase === 'amy_jump_out') {
        const t = Math.min(1, this.asDuoReunionTimer / 0.72);
        this.allyX = THREE.MathUtils.lerp(-1.1, 0.2, t);
        const ay = (1 - t) * 2.1 + Math.sin(t * Math.PI) * 1.45;
        this.allyMesh.position.set(this.allyX, ay, 0);
        const au = this.allyMesh.userData as CharacterUserData;
        if (au?.spinBall) au.spinBall.rotation.z -= dt * 24;
        if (t >= 0.75) {
          this.setSpinBallMode(this.allyMesh, false);
          this.allyMesh.rotation.y = Math.PI; // lands facing Sally!
        }
        if (t >= 1) {
          this.allyMesh.position.set(0.2, 0, 0);
          this.asDuoReunionPhase = 'warp_vanish';
          this.asDuoReunionTimer = 0;
          sound.teleport();
        }
      } else if (this.asDuoReunionPhase === 'warp_vanish') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        this.animateLimbs(this.allyMesh, false, dt, false, 1);
        const t = Math.min(1, this.asDuoReunionTimer / 0.45);
        if (this.warpRingGroup) {
          this.warpRingGroup.scale.setScalar(Math.max(0.02, 1 - t));
          if (t >= 1) this.warpRingGroup.visible = false;
        }
        if (t >= 1) {
          this.asDuoReunionPhase = 'reunion_dialogue';
          this.asDuoReunionTimer = 0;
          this.forestIntroIndex = 0;
          this.stagePrompt = '';
          this.emit();
        }
      } else if (this.asDuoReunionPhase === 'reunion_dialogue') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        this.animateLimbs(this.allyMesh, false, dt, false, 1);
      } else if (this.asDuoReunionPhase === 'cream_rush') {
        // Cream.exe rushes from right as a pitch-black spinning ball!
        this.creamExeMesh.visible = true;
        this.setSpinBallMode(this.creamExeMesh, true);
        this.bossX -= 15.5 * dt;
        this.creamExeMesh.position.set(this.bossX, 0, 0);
        const cu = this.creamExeMesh.userData as CharacterUserData;
        if (cu?.spinBall) cu.spinBall.rotation.z += dt * 28;
        if (this.bossX <= 4.0) {
          this.asDuoReunionPhase = 'amy_jump_over';
          this.asDuoReunionTimer = 0;
          sound.jump();
          this.stagePrompt = 'AMY LEAPT OVER CREAM.EXE’S SPINNING BALL!';
          this.emit();
        }
      } else if (this.asDuoReunionPhase === 'amy_jump_over') {
        const t = Math.min(1, this.asDuoReunionTimer / 0.85);
        // Amy leaps high from x = 0.2 -> 4.2 landing on the right facing left!
        this.allyX = THREE.MathUtils.lerp(0.2, 4.2, t);
        const ay = Math.sin(t * Math.PI) * 3.5;
        this.allyMesh.position.set(this.allyX, ay, 0);
        this.setSpinBallMode(this.allyMesh, t < 0.8);
        const au = this.allyMesh.userData as CharacterUserData;
        if (t < 0.8 && au?.spinBall) au.spinBall.rotation.z -= dt * 24;
        if (t >= 0.8) this.allyMesh.rotation.y = Math.PI;

        // Cream.exe rolls into the middle (-0.2) and stands up between Sally (left) & Amy (right)!
        this.bossX = THREE.MathUtils.lerp(4.0, -0.2, Math.min(1, t * 1.25));
        this.creamExeMesh.position.set(this.bossX, 0, 0);
        if (t >= 0.72) {
          this.setSpinBallMode(this.creamExeMesh, false);
          this.creamExeMesh.rotation.y = 0;
        } else if (this.creamExeMesh.userData?.spinBall) {
          (this.creamExeMesh.userData as CharacterUserData).spinBall!.rotation.z += dt * 22;
        }

        if (t >= 1) {
          this.setSpinBallMode(this.allyMesh, false);
          this.setSpinBallMode(this.creamExeMesh, false);
          this.allyMesh.position.set(4.2, 0, 0);
          this.allyMesh.rotation.y = Math.PI;
          this.creamExeMesh.position.set(-0.2, 0, 0);
          this.asDuoReunionPhase = 'cream_mid_dialogue';
          this.asDuoReunionTimer = 0;
          this.forestIntroIndex = 0;
          this.stagePrompt = '';
          this.emit();
        }
      } else if (this.asDuoReunionPhase === 'cream_mid_dialogue') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        this.animateLimbs(this.allyMesh, false, dt, false, 1);
        this.animateLimbs(this.creamExeMesh, false, dt, false, 1);
      } else if (this.asDuoReunionPhase === 'sally_jump_over') {
        const t = Math.min(1, this.asDuoReunionTimer / 0.92);
        // Cream.exe lunges left at Sally (-0.2 -> -3.8)
        this.bossX = THREE.MathUtils.lerp(-0.2, -3.8, Math.min(1, t * 1.15));
        this.creamExeMesh.position.set(this.bossX, 0, 0);
        this.creamExeMesh.rotation.y = Math.PI;
        this.animateLimbs(this.creamExeMesh, this.bossX > -3.75, dt, false, 1.9);

        // Sally jumps over Cream.exe (-4.2 -> 2.4) and lands right beside Amy (x = 4.2)!
        this.playerX = THREE.MathUtils.lerp(-4.2, 2.4, t);
        const sy = Math.sin(t * Math.PI) * 3.7;
        this.playerMesh.position.set(this.playerX, sy, -0.15);
        this.playerMesh.rotation.y = t < 0.82 ? 0 : Math.PI;
        const su = this.playerMesh.userData as CharacterUserData;
        if (su) {
          if (su.armL) su.armL.rotation.z = 1.6;
          if (su.armR) su.armR.rotation.z = -1.2;
        }

        if (t >= 1) {
          this.playerMesh.position.set(2.4, 0, -0.15);
          this.playerMesh.rotation.y = Math.PI;
          this.creamExeMesh.rotation.y = 0; // Cream.exe now faces both Sally & Amy on the right!
          this.asDuoReunionPhase = 'side_by_side_dialogue';
          this.asDuoReunionTimer = 0;
          this.forestIntroIndex = 0;
          this.stagePrompt = '';
          this.emit();
        }
      } else {
        // 'side_by_side_dialogue'
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        this.animateLimbs(this.allyMesh, false, dt, false, 1);
        this.animateLimbs(this.creamExeMesh, false, dt, false, 1);
      }

      this.camera.position.set(0, 2.95, 13.0);
      this.camera.lookAt(0, 1.45, 0);
      return;
    }

    // ---- AMY & SALLY DUO: BOSS VS CREAM.EXE (PITCH-BLACK FOG, SONIC.EXE STILL LYING ON GROUND, NO JUMP) ----
    if (
      this.screen === 'AS_DUO_TEAM_BOSS_CREAM' &&
      this.playerMesh &&
      this.allyMesh &&
      this.creamExeMesh
    ) {
      if (this.amyInvuln > 0) this.amyInvuln = Math.max(0, this.amyInvuln - dt);

      let move = 0;
      if (this.keys.left) move -= 1;
      if (this.keys.right) move += 1;
      const moveSpeed = this.shieldActive && this.hammerSwingTimer <= 0 ? 4.8 : 9.4;
      const moving = move !== 0;
      if (moving) {
        this.facing = move;
        this.playerX = Math.max(-9.2, Math.min(9.2, this.playerX + move * moveSpeed * dt));
        this.playerMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
      }
      this.playerY = 0;
      this.playerMesh.position.set(this.playerX, 0, -0.15);
      this.playerMesh.visible = this.amyInvuln <= 0 || Math.floor(elapsedMs / 65) % 2 === 0;
      this.animateLimbs(this.playerMesh, moving, dt, false, 1.15);

      const su = this.playerMesh.userData as CharacterUserData;
      if (su?.swordGroup) su.swordGroup.visible = true;
      if (su?.shieldGroup) su.shieldGroup.visible = true;

      const guarding = this.shieldActive && this.hammerSwingTimer <= 0;
      if (guarding && su?.armL) {
        su.armL.rotation.set(0.34, 0.55, 1.1);
      } else if (su?.armL) {
        su.armL.rotation.x = 0;
        su.armL.rotation.y = 0;
      }

      // Companion Amy trails side-by-side beside Sally with Piko Hammer!
      const amyTargetX = Math.max(-9.4, Math.min(9.4, this.playerX - this.facing * 1.45));
      const allyDiff = amyTargetX - this.allyX;
      this.allyX += allyDiff * Math.min(1, dt * 10);
      this.allyMesh.position.set(this.allyX, 0, 0.72);
      this.allyMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
      this.allyMesh.visible = this.playerMesh.visible;
      this.animateLimbs(this.allyMesh, Math.abs(allyDiff) > 0.08 || moving, dt, false, 1.15);

      const au = this.allyMesh.userData as CharacterUserData;
      if (au?.hammerGroup) au.hammerGroup.visible = true;

      if (this.hammerSwingTimer > 0) {
        this.hammerSwingTimer = Math.max(0, this.hammerSwingTimer - dt);
        const prog = 1 - this.hammerSwingTimer / 0.3;
        if (su?.armR) su.armR.rotation.z = -1.65 + prog * 2.85;
        if (au?.armR) au.armR.rotation.z = -1.65 + prog * 2.85;

        if (this.hammerWaveMesh) {
          this.hammerWaveMesh.visible = true;
          this.hammerWaveMesh.position.set(this.playerX + this.facing * 1.45, 1.1, 0.1);
          this.hammerWaveMesh.scale.setScalar(0.85 + prog * 0.7);
        }
        if (this.allyWaveMesh) {
          this.allyWaveMesh.visible = true;
          this.allyWaveMesh.position.set(this.allyX + this.facing * 1.45, 1.05, 0.8);
          this.allyWaveMesh.scale.setScalar(0.85 + prog * 0.7);
        }

        if (!this.hammerHitDone && this.asDuoCreamBossPhase === 'recover' && prog >= 0.2) {
          const hitSally = Math.abs(this.playerX + this.facing * 1.45 - this.bossX) < 2.45;
          const hitAmy = Math.abs(this.allyX + this.facing * 1.45 - this.bossX) < 2.45;
          if (hitSally || hitAmy) {
            this.hammerHitDone = true;
            this.damageAsDuoCreamBoss();
            return;
          }
        }
      } else {
        if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;
        if (this.allyWaveMesh) this.allyWaveMesh.visible = false;
      }

      // Dark falling orbs from Cream.exe (block with Shield [S / ▼] or dodge!)
      for (let i = this.creamOrbMeshes.length - 1; i >= 0; i--) {
        const ob = this.creamOrbMeshes[i];
        ob.vy -= 14.2 * dt;
        ob.mesh.position.x += ob.vx * dt;
        ob.mesh.position.y += ob.vy * dt;
        ob.mesh.rotation.y += 5 * dt;
        ob.ring.position.set(ob.mesh.position.x, 0.04, 0);
        const s = Math.max(0.45, Math.min(1.25, 1.25 - ob.mesh.position.y * 0.1));
        ob.ring.scale.setScalar(s);

        if (Math.hypot(ob.mesh.position.x - this.playerX, ob.mesh.position.y - 0.9) < 0.98) {
          this.levelGroup.remove(ob.mesh, ob.ring);
          this.creamOrbMeshes.splice(i, 1);
          if (guarding) {
            sound.shieldBlock();
            this.flash(0.28, 70);
          } else if (this.amyInvuln <= 0) {
            this.damageAsDuo('team_cream');
            return;
          }
          continue;
        }
        if (ob.mesh.position.y <= 0.15) {
          this.levelGroup.remove(ob.mesh, ob.ring);
          this.creamOrbMeshes.splice(i, 1);
        }
      }

      // Cream.exe AI: Spin Prep -> Spin Rush -> Orb Cast -> Swoop Prep -> Swoop -> Recover
      this.bossStateTimer -= dt;
      const cu = this.creamExeMesh.userData as CharacterUserData;
      if (this.asDuoCreamBossPhase === 'spin_prep') {
        this.setSpinBallMode(this.creamExeMesh, true);
        this.bossY = 0;
        this.creamSpinDir = this.playerX >= this.bossX ? 1 : -1;
        if (cu?.spinBall) cu.spinBall.rotation.z -= this.creamSpinDir * dt * 26;
        this.creamExeMesh.position.set(this.bossX + (Math.random() - 0.5) * 0.1, 0, 0);
        if (this.bossStateTimer <= 0) {
          this.asDuoCreamBossPhase = 'spin_rush';
          this.bossStateTimer = 0.65;
          sound.swordSlash();
          this.bossStatusText = 'CREAM.EXE SPIN RUSH — PARRY WITH SHIELD [S / ▼]!';
          this.emit();
        }
      } else if (this.asDuoCreamBossPhase === 'spin_rush') {
        this.setSpinBallMode(this.creamExeMesh, true);
        if (cu?.spinBall) cu.spinBall.rotation.z -= this.creamSpinDir * dt * 36;
        this.bossX += this.creamSpinDir * (14.2 + (6 - this.bossHp) * 0.5) * dt;
        if (this.bossX >= 9.1 || this.bossX <= -9.1) {
          this.bossX = Math.max(-9.1, Math.min(9.1, this.bossX));
          this.creamSpinDir *= -1;
        }
        this.creamExeMesh.position.set(this.bossX, 0, 0);
        if (Math.abs(this.playerX - this.bossX) < 1.32) {
          const facingCream =
            Math.sign(this.bossX - this.playerX) === this.facing || Math.abs(this.bossX - this.playerX) < 0.65;
          if (guarding && facingCream) {
            sound.shieldBlock();
            this.flash(0.38, 90);
            this.setSpinBallMode(this.creamExeMesh, false);
            this.bossX = Math.max(-9.1, Math.min(9.1, this.bossX - this.creamSpinDir * 1.65));
            this.asDuoCreamBossPhase = 'recover';
            this.bossStateTimer = 2.25;
            this.bossStatusText = 'PARRIED CREAM.EXE! HIT WITH DUO STRIKE [X]!';
            this.emit();
            return;
          } else if (this.amyInvuln <= 0) {
            this.damageAsDuo('team_cream');
            return;
          }
        }
        if (this.bossStateTimer <= 0) {
          this.setSpinBallMode(this.creamExeMesh, false);
          this.asDuoCreamBossPhase = 'orb_cast';
          this.bossStateTimer = 0.65;
          this.spawnCreamVoidOrbVolley();
          this.bossStatusText = 'CRIMSON ORBS INCOMING — DODGE OR SHIELD [S / ▼]!';
          this.emit();
        }
      } else if (this.asDuoCreamBossPhase === 'orb_cast') {
        this.setSpinBallMode(this.creamExeMesh, false);
        this.creamExeMesh.rotation.y = this.playerX >= this.bossX ? 0 : Math.PI;
        this.animateLimbs(this.creamExeMesh, false, dt, false, 1);
        this.creamExeMesh.position.set(this.bossX, 0, 0);
        if (this.bossStateTimer <= 0) {
          this.asDuoCreamBossPhase = 'swoop_prep';
          this.bossStateTimer = 0.58;
          this.creamSpinDir = this.playerX >= this.bossX ? 1 : -1;
          sound.cheeseChirp();
          this.bossStatusText = 'CREAM.EXE LEAPING LUNGE — RAISE SHIELD [S / ▼]!';
          this.emit();
        }
      } else if (this.asDuoCreamBossPhase === 'swoop_prep') {
        this.bossY = THREE.MathUtils.lerp(this.bossY, 1.3, dt * 8);
        this.creamExeMesh.rotation.y = this.creamSpinDir === 1 ? 0 : Math.PI;
        this.creamExeMesh.position.set(this.bossX, this.bossY, 0);
        if (this.bossStateTimer <= 0) {
          this.asDuoCreamBossPhase = 'swoop';
          this.bossStateTimer = 0.48;
          sound.swordSlash();
        }
      } else if (this.asDuoCreamBossPhase === 'swoop') {
        this.bossX += this.creamSpinDir * 13.8 * dt;
        this.bossX = Math.max(-9.1, Math.min(9.1, this.bossX));
        this.bossY = Math.max(0, this.bossY - 2.6 * dt);
        this.creamExeMesh.position.set(this.bossX, this.bossY, 0);
        this.animateLimbs(this.creamExeMesh, true, dt, false, 1.9);
        if (Math.abs(this.playerX - this.bossX) < 1.32) {
          const facingCream =
            Math.sign(this.bossX - this.playerX) === this.facing || Math.abs(this.bossX - this.playerX) < 0.65;
          if (guarding && facingCream) {
            sound.shieldBlock();
            this.flash(0.38, 90);
            this.bossX = Math.max(-9.1, Math.min(9.1, this.bossX - this.creamSpinDir * 1.6));
            this.bossY = 0;
            this.asDuoCreamBossPhase = 'recover';
            this.bossStateTimer = 2.3;
            this.bossStatusText = 'PARRIED! STRIKE CREAM.EXE TOGETHER [X]!';
            this.emit();
            return;
          } else if (this.amyInvuln <= 0) {
            this.damageAsDuo('team_cream');
            return;
          }
        }
        if (this.bossStateTimer <= 0) {
          this.bossY = 0;
          this.asDuoCreamBossPhase = 'recover';
          this.bossStateTimer = 2.2;
          this.bossStatusText = 'SHE PAUSED! USE DUO STRIKE [X]!';
          sound.tone(540, 0.1, 'triangle', 0.12);
          this.emit();
        }
      } else if (this.asDuoCreamBossPhase === 'recover') {
        this.setSpinBallMode(this.creamExeMesh, false);
        this.bossY = 0;
        this.creamExeMesh.position.set(this.bossX, 0, 0);
        this.creamExeMesh.rotation.y = this.playerX >= this.bossX ? 0 : Math.PI;
        this.animateLimbs(this.creamExeMesh, false, dt, false, 1);
        if (this.bossStateTimer <= 0) {
          this.asDuoCreamBossPhase = 'spin_prep';
          this.bossStateTimer = 0.66;
          sound.spinDashRev();
          this.bossStatusText = 'CREAM.EXE IS CURLING UP AGAIN!';
          this.emit();
        }
      }

      this.camera.position.x += (this.playerX * 0.25 - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y = 3.2;
      this.camera.position.z = 13.6;
      this.camera.lookAt(this.camera.position.x, 1.5, 0);
      return;
    }

    // ---- AMY & SALLY DUO: WARP RING RETURN -> BOTH JUMP IN (NO WORDS!) WHILE CREAM.EXE & SONIC.EXE LIE ON GROUND -> BLACK ENDING ----
    if (
      this.screen === 'AS_DUO_WARP_ENDING' &&
      this.playerMesh &&
      this.allyMesh
    ) {
      this.asDuoWarpTimer += dt;
      if (this.warpRingGroup && this.warpRingGroup.visible) {
        this.warpRingGroup.rotation.y += dt * 3.1;
      }

      if (this.asDuoWarpPhase === 'cream_lay') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        this.animateLimbs(this.allyMesh, false, dt, false, 1);
        this.camera.position.set(0, 2.95, 13.0);
        this.camera.lookAt(0, 1.4, 0);
        if (this.asDuoWarpTimer >= 1.1) {
          this.asDuoWarpPhase = 'ring_appear';
          this.asDuoWarpTimer = 0;
          if (this.warpRingGroup) {
            this.warpRingGroup.visible = true;
            this.warpRingGroup.scale.setScalar(0.05);
          }
          sound.surviveChime();
        }
      } else if (this.asDuoWarpPhase === 'ring_appear') {
        const t = Math.min(1, this.asDuoWarpTimer / 0.65);
        if (this.warpRingGroup) this.warpRingGroup.scale.setScalar(0.05 + 0.95 * t);
        if (t >= 1) {
          this.asDuoWarpPhase = 'run_to_ring';
          this.asDuoWarpTimer = 0;
          this.playerMesh.rotation.y = 0;
          this.allyMesh.rotation.y = 0;
        }
      } else if (this.asDuoWarpPhase === 'run_to_ring') {
        this.playerX += 6.2 * dt;
        this.allyX = this.playerX - 1.3;
        this.playerMesh.position.set(this.playerX, 0, -0.2);
        this.allyMesh.position.set(this.allyX, 0, 0.55);
        this.animateLimbs(this.playerMesh, true, dt, false, 1.2);
        this.animateLimbs(this.allyMesh, true, dt, false, 1.2);
        this.stepTimer += dt;
        if (this.stepTimer >= 0.24) {
          this.stepTimer = 0;
          sound.step(false);
        }
        this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, 3.4, dt * 3);
        this.camera.lookAt(3.4, 1.6, 0);
        if (this.playerX >= 2.8) {
          this.asDuoWarpPhase = 'leap';
          this.asDuoWarpTimer = 0;
          this.setSpinBallMode(this.allyMesh, true);
          sound.jump();
        }
      } else if (this.asDuoWarpPhase === 'leap') {
        const t = Math.min(1, this.asDuoWarpTimer / 0.88);
        this.playerX = THREE.MathUtils.lerp(2.8, 7.6, t);
        const sallyY = Math.sin(t * Math.PI) * 3.0 + t * 2.3;
        this.playerMesh.position.set(this.playerX, sallyY, -0.2);
        const su = this.playerMesh.userData as CharacterUserData;
        if (su) {
          if (su.headGroup) su.headGroup.rotation.z = 0.45;
          if (su.armL) su.armL.rotation.set(0, 0, 2.75);
          if (su.armR) su.armR.rotation.set(0, 0, 2.75);
          if (su.legL) su.legL.rotation.z = -0.95;
          if (su.legR) su.legR.rotation.z = -0.72;
        }

        const ct = Math.max(0, Math.min(1, (this.asDuoWarpTimer - 0.08) / 0.82));
        this.allyX = THREE.MathUtils.lerp(1.5, 7.6, ct);
        const amyY = Math.sin(ct * Math.PI) * 2.9 + ct * 2.3;
        this.allyMesh.position.set(this.allyX, amyY, 0.55);
        const au = this.allyMesh.userData as CharacterUserData;
        if (au?.spinBall) au.spinBall.rotation.z -= dt * 26;

        this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, 4.8, dt * 3);
        this.camera.lookAt(5.0, 1.9, 0);

        if (t >= 1) {
          this.playerMesh.visible = false;
          this.allyMesh.visible = false;
          if (this.warpRingGroup) this.warpRingGroup.visible = false;
          sound.teleport();
          this.asDuoWarpPhase = 'fade_black';
          this.asDuoWarpTimer = 0;
        }
      } else {
        this.worstBlackOpacity = Math.min(1, this.asDuoWarpTimer / 0.95);
        this.emit();
        if (this.asDuoWarpTimer >= 1.05) {
          this.startAsDuoEnding();
        }
      }
      return;
    }

    // ---- AMY & SALLY DUO: PRE-FAIL A (AMY GAVE UP -> SALLY WALKS -> EXE ON RIGHT -> CREAM.EXE DROPS ON LEFT -> LOOK LEFT/RIGHT -> BOTH SPIN DASH SALLY -> BLACK) ----
    if (
      this.screen === 'AS_DUO_SALLY_AMBUSH_FAIL' &&
      this.playerMesh &&
      this.exeMesh &&
      this.creamExeMesh
    ) {
      this.asDuoSallyFailTimer += dt;
      const su = this.playerMesh.userData as CharacterUserData;
      if (su?.swordGroup) su.swordGroup.visible = true;
      if (su?.shieldGroup) su.shieldGroup.visible = true;

      if (this.asDuoSallyFailPhase === 'walk') {
        this.playerX = Math.min(-0.3, this.playerX + 4.4 * dt);
        this.playerMesh.position.set(this.playerX, 0, 0);
        this.playerMesh.rotation.y = 0;
        this.animateLimbs(this.playerMesh, this.playerX < -0.3, dt, false, 1.0);
        this.stepTimer += dt;
        if (this.playerX < -0.3 && this.stepTimer >= 0.28) {
          this.stepTimer = 0;
          sound.step(false);
        }
        if (this.playerX >= -0.3 && this.asDuoSallyFailTimer >= 0.75) {
          this.asDuoSallyFailPhase = 'exe_appear';
          this.asDuoSallyFailTimer = 0;
          this.bossX = 4.8;
          this.exeMesh.visible = true;
          this.exeMesh.position.set(this.bossX, 0, 0);
          this.exeMesh.rotation.y = Math.PI;
          this.exeMesh.scale.setScalar(0.15);
          sound.teleport();
          this.flash(0.5, 110);
          this.stagePrompt = 'SONIC.EXE APPEARED ON THE RIGHT — NO KICKING!';
          this.emit();
        }
      } else if (this.asDuoSallyFailPhase === 'exe_appear') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        const t = Math.min(1, this.asDuoSallyFailTimer / 0.55);
        this.exeMesh.scale.setScalar(0.15 + 0.85 * t);
        if (t >= 1) {
          this.exeMesh.scale.setScalar(1);
          this.asDuoSallyFailPhase = 'cream_drop';
          this.asDuoSallyFailTimer = 0;
          this.allyX = -5.4;
          this.bossY = 8.6;
          this.creamExeMesh.visible = true;
          this.setSpinBallMode(this.creamExeMesh, false);
          this.creamExeMesh.position.set(this.allyX, this.bossY, 0);
          this.creamExeMesh.rotation.y = 0;
          sound.scream();
          this.stagePrompt = 'CREAM.EXE DROPPED DOWN FROM THE LEFT!!';
          this.emit();
        }
      } else if (this.asDuoSallyFailPhase === 'cream_drop') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        this.animateLimbs(this.exeMesh, false, dt, false, 1);
        this.bossY = Math.max(0, this.bossY - 14.5 * dt);
        this.creamExeMesh.position.set(this.allyX, this.bossY, 0);
        this.animateLimbs(this.creamExeMesh, false, dt, false, 1);
        if (this.bossY <= 0.02) {
          this.bossY = 0;
          this.creamExeMesh.position.set(this.allyX, 0, 0);
          sound.kickImpact();
          this.flash(0.45, 95);
          this.asDuoSallyFailPhase = 'look_around';
          this.asDuoSallyFailTimer = 0;
          this.stagePrompt = 'SALLY LOOKED LEFT AT CREAM.EXE... THEN BACK RIGHT AT SONIC.EXE!';
          this.emit();
        }
      } else if (this.asDuoSallyFailPhase === 'look_around') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        this.animateLimbs(this.exeMesh, false, dt, false, 1);
        this.animateLimbs(this.creamExeMesh, false, dt, false, 1);
        if (this.asDuoSallyFailTimer < 0.72) {
          this.playerMesh.rotation.y = Math.PI; // look left at Cream.exe
        } else {
          this.playerMesh.rotation.y = 0; // look back right at Sonic.exe
        }
        if (this.asDuoSallyFailTimer >= 1.45) {
          this.asDuoSallyFailPhase = 'dialogue';
          this.asDuoSallyFailTimer = 0;
          this.forestIntroIndex = 0;
          this.stagePrompt = '';
          this.emit();
        }
      } else if (this.asDuoSallyFailPhase === 'dialogue') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        this.animateLimbs(this.exeMesh, false, dt, false, 1);
        this.animateLimbs(this.creamExeMesh, false, dt, false, 1);
        // Sally looks left while Cream.exe speaks (beat 1), then back right for Sonic.exe / Sally (beat 0 & 2)
        this.playerMesh.rotation.y = this.forestIntroIndex === 1 ? Math.PI : 0;
      } else if (this.asDuoSallyFailPhase === 'spindash_prep') {
        this.playerMesh.rotation.y = 0;
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        this.setSpinBallMode(this.exeMesh, true);
        this.setSpinBallMode(this.creamExeMesh, true);
        const eu = this.exeMesh.userData as CharacterUserData;
        const cu = this.creamExeMesh.userData as CharacterUserData;
        if (eu?.spinBall) eu.spinBall.rotation.z += dt * 32;
        if (cu?.spinBall) cu.spinBall.rotation.z -= dt * 32;
        this.exeMesh.position.x = this.bossX + (Math.random() - 0.5) * 0.14;
        this.creamExeMesh.position.x = this.allyX + (Math.random() - 0.5) * 0.14;
        if (this.asDuoSallyFailTimer >= 0.68) {
          this.asDuoSallyFailPhase = 'spindash_strike';
          this.asDuoSallyFailTimer = 0;
          sound.swordSlash();
          this.stagePrompt = 'SPIN DASH FROM BOTH SIDES!!';
          this.emit();
        }
      } else if (this.asDuoSallyFailPhase === 'spindash_strike') {
        this.setSpinBallMode(this.exeMesh, true);
        this.setSpinBallMode(this.creamExeMesh, true);
        this.bossX -= 16.5 * dt;
        this.allyX += 16.5 * dt;
        this.exeMesh.position.set(this.bossX, 0, 0);
        this.creamExeMesh.position.set(this.allyX, 0, 0);
        const eu = this.exeMesh.userData as CharacterUserData;
        const cu = this.creamExeMesh.userData as CharacterUserData;
        if (eu?.spinBall) eu.spinBall.rotation.z += dt * 38;
        if (cu?.spinBall) cu.spinBall.rotation.z -= dt * 38;

        if (Math.abs(this.bossX - this.playerX) <= 0.72 || Math.abs(this.allyX - this.playerX) <= 0.72) {
          this.asDuoSallyFailPhase = 'black';
          this.asDuoSallyFailTimer = 0;
          sound.stopAll();
          sound.kickImpact();
          this.worstBlackOpacity = 1;
          this.stagePrompt = '';
          this.emit();
        }
      } else {
        this.worstBlackOpacity = 1;
        if (this.asDuoSallyFailTimer >= 0.85) {
          this.finishAsDuoEarlyFail('amy');
        }
      }

      this.camera.position.set(0, 2.9, 13.0);
      this.camera.lookAt(0, 1.4, 0);
      return;
    }

    // ---- AMY & SALLY DUO: PRE-FAIL B (SALLY DIED -> AMY ARRIVES IN FOG -> SEES SALLY BODY + FLOATING EXE -> DIALOGUE -> CREAM.EXE DROPS ON AMY AS SPIN BALL -> BLACK) ----
    if (
      this.screen === 'AS_DUO_AMY_AMBUSH_FAIL' &&
      this.playerMesh &&
      this.allyMesh &&
      this.exeMesh &&
      this.creamExeMesh
    ) {
      this.asDuoAmyFailTimer += dt;
      // Sonic.exe already floating in mid-air above Sally's body
      this.exeMesh.position.y = 2.7 + Math.sin(elapsedMs * 0.004) * 0.16;

      if (this.asDuoAmyFailPhase === 'walk_in') {
        this.playerX = Math.min(-2.5, this.playerX + 4.8 * dt);
        this.playerMesh.position.set(this.playerX, 0, 0);
        this.animateLimbs(this.playerMesh, this.playerX < -2.5, dt, false, 1.05);
        this.stepTimer += dt;
        if (this.playerX < -2.5 && this.stepTimer >= 0.28) {
          this.stepTimer = 0;
          sound.step(false);
        }
        if (this.playerX >= -2.5 && this.asDuoAmyFailTimer >= 0.85) {
          this.asDuoAmyFailPhase = 'dialogue';
          this.asDuoAmyFailTimer = 0;
          this.forestIntroIndex = 0;
          this.stagePrompt = '';
          this.emit();
        }
      } else if (this.asDuoAmyFailPhase === 'dialogue') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
      } else if (this.asDuoAmyFailPhase === 'cream_drop_ball') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        this.creamExeMesh.visible = true;
        this.setSpinBallMode(this.creamExeMesh, true);
        this.bossY -= 16.5 * dt;
        this.creamExeMesh.position.set(this.playerX, Math.max(0.45, this.bossY), 0);
        const cu = this.creamExeMesh.userData as CharacterUserData;
        if (cu?.spinBall) cu.spinBall.rotation.z -= dt * 36;

        // Instant blackout the exact moment Cream.exe's spinning ball touches Amy!
        if (this.bossY <= 1.25) {
          this.asDuoAmyFailPhase = 'black';
          this.asDuoAmyFailTimer = 0;
          sound.stopAll();
          sound.kickImpact();
          this.worstBlackOpacity = 1;
          this.stagePrompt = '';
          this.emit();
        }
      } else {
        this.worstBlackOpacity = 1;
        if (this.asDuoAmyFailTimer >= 0.85) {
          this.finishAsDuoEarlyFail('sally');
        }
      }

      this.camera.position.set(0.3, 2.95, 13.0);
      this.camera.lookAt(0.3, 1.5, 0);
      return;
    }

    if (this.screen === 'AS_DUO_ENDING') {
      return;
    }

    // ---- CREAM ACT 1 EASTER EGG: NASTY PARADISE INTRO (RING APPEARS -> SPITS CREAM OUT -> RING VANISHES) ----
    if (this.screen === 'NASTY_PARADISE_INTRO' && this.playerMesh) {
      this.npIntroTimer += dt;
      this.updateAnimatedProps(dt, elapsedMs);

      if (this.npIntroPhase === 'fade_in') {
        this.worstBlackOpacity = Math.max(0, 1 - this.npIntroTimer / 0.65);
        this.emit();
        if (this.npIntroTimer >= 0.7) {
          this.worstBlackOpacity = 0;
          this.npIntroPhase = 'ring_appear';
          this.npIntroTimer = 0;
          if (this.warpRingGroup) {
            this.warpRingGroup.visible = true;
            this.warpRingGroup.position.set(-1.5, 5.75, 0);
            this.warpRingGroup.scale.setScalar(0.05);
          }
          sound.teleport();
          this.emit();
        }
      } else if (this.npIntroPhase === 'ring_appear') {
        const s = Math.min(1, this.npIntroTimer / 0.55);
        if (this.warpRingGroup) this.warpRingGroup.scale.setScalar(0.05 + 0.95 * s);
        if (this.npIntroTimer >= 0.65) {
          this.npIntroPhase = 'spit_out';
          this.npIntroTimer = 0;
          this.playerMesh.visible = true;
          this.setSpinBallMode(this.playerMesh, true);
          this.playerX = -1.5;
          this.playerY = 5.75;
          this.facing = 1;
          this.playerMesh.rotation.y = 0;
          this.playerMesh.position.set(this.playerX, this.playerY, 0);
          sound.jump();
          this.emit();
        }
      } else if (this.npIntroPhase === 'spit_out') {
        const t = Math.min(1, this.npIntroTimer / 0.75);
        this.playerX = THREE.MathUtils.lerp(-1.5, 2.2, t);
        this.playerY = THREE.MathUtils.lerp(5.75, 3.4, t) + Math.sin(t * Math.PI) * 1.45;
        this.playerMesh.position.set(this.playerX, this.playerY, 0);
        const u = this.playerMesh.userData as CharacterUserData;
        if (u?.spinBall) u.spinBall.rotation.z -= dt * 24;
        if (t >= 1) {
          this.setSpinBallMode(this.playerMesh, false);
          this.playerY = 3.4;
          this.playerMesh.position.set(this.playerX, this.playerY, 0);
          this.npIntroPhase = 'ring_vanish';
          this.npIntroTimer = 0;
        }
      } else if (this.npIntroPhase === 'ring_vanish') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        const s = Math.max(0.02, 1 - this.npIntroTimer / 0.45);
        if (this.warpRingGroup) this.warpRingGroup.scale.setScalar(s);
        if (this.npIntroTimer >= 0.48) {
          if (this.warpRingGroup) this.warpRingGroup.visible = false;
          this.startNastyParadisePlay();
        }
      }

      this.camera.position.set(this.playerX + 1.4, 5.9, 12.2);
      this.camera.lookAt(this.playerX + 1.4, 4.4, 0);
      return;
    }

    // ---- NASTY PARADISE GAMEPLAY (MOVABLE OPENING DIALOGUE + [Z] JUMP + HIGH->LOW + ICE SPIKES + 3-HIT SNOWBALL) ----
    if (this.screen === 'NASTY_PARADISE_PLAY' && this.playerMesh) {
      this.updateAnimatedProps(dt, elapsedMs);
      if (this.npSnowballBounceCooldown > 0) this.npSnowballBounceCooldown = Math.max(0, this.npSnowballBounceCooldown - dt);
      if (this.npSpikeCooldown > 0) this.npSpikeCooldown = Math.max(0, this.npSpikeCooldown - dt);

      // Flying ice shard particles when ice walls shatter
      for (let i = this.npIceShards.length - 1; i >= 0; i--) {
        const sh = this.npIceShards[i];
        sh.life -= dt;
        sh.vy -= 20 * dt;
        sh.mesh.position.x += sh.vx * dt;
        sh.mesh.position.y += sh.vy * dt;
        sh.mesh.position.z += sh.vz * dt;
        sh.mesh.rotation.x += dt * 7;
        sh.mesh.rotation.z += dt * 9;
        if (sh.life <= 0 || sh.mesh.position.y < -1) {
          sh.mesh.visible = false;
          this.npIceShards.splice(i, 1);
        }
      }

      // Movement works freely EVEN while npDialogueActive is open!
      let move = 0;
      if (this.keys.left) move -= 1;
      if (this.keys.right) move += 1;
      const moving = move !== 0;
      if (moving) {
        this.facing = move;
        this.playerX += move * 7.8 * dt;
        this.facing = move;
        this.playerMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
        this.stepTimer += dt;
        if (this.playerY <= (this.playerX < 12 ? 3.45 : 0.08) && this.stepTimer >= 0.25) {
          this.stepTimer = 0;
          sound.step(false);
        }
      } else {
        this.stepTimer = 0.2;
      }

      // Left boundary at x = -6.8 & ledge wall when dropping down from high ground (x = 12)
      this.playerX = Math.max(-6.8, Math.min(72, this.playerX));
      if (this.playerX >= 12 && this.playerX < 12.6 && this.playerY < 3.15 && move < 0) {
        // Cannot walk straight left through the vertical cliff face from lower ground
        this.playerX = 12.6;
      }

      // Stationary snowball blocks walking past unless Cream jumps on it 3 times
      if (!this.npSnowballRolling) {
        const blockLeft = this.npSnowballX - (this.npSnowballR + 0.48);
        if (this.playerX > blockLeft && this.playerX < this.npSnowballX && this.playerY < this.npSnowballR * 1.45) {
          this.playerX = blockLeft;
        }
      }

      // Intact ice walls block walking past until the rolling snowball smashes them
      for (const wall of this.npIceWalls) {
        if (wall.broken) continue;
        if (this.playerX > wall.x - 0.85 && this.playerX < wall.x + 0.85 && this.playerY < 4.5) {
          this.playerX = wall.x - 0.85;
        }
      }

      // Vertical physics (gravity & ground landing)
      this.playerVy -= 28.0 * dt;
      this.playerY += this.playerVy * dt;
      const currentGroundY = this.playerX < 12 ? 3.4 : 0;
      if (this.playerY <= currentGroundY) {
        this.playerY = currentGroundY;
        this.playerVy = 0;
      }

      // Stomp check on stationary snowball (3 hits -> starts rolling & smashes 3 ice walls)
      if (!this.npSnowballRolling && this.npSnowballMesh && this.npSnowballBounceCooldown <= 0) {
        const horizDist = Math.abs(this.playerX - this.npSnowballX);
        const ballTop = this.npSnowballR * 2.0;
        if (
          this.playerVy <= 0.5 &&
          horizDist <= this.npSnowballR + 0.55 &&
          this.playerY >= this.npSnowballR * 1.15 &&
          this.playerY <= ballTop + 0.52
        ) {
          this.npSnowballHits++;
          this.npSnowballBounceCooldown = 0.22;
          this.playerVy = 11.4;
          this.playerY = ballTop + 0.15;
          // Grows slightly up to R = 1.04 (height 2.08 — strictly lower than Cream's ~3.40 jump apex so she can jump over it!)
          this.npSnowballR = 0.86 + Math.min(3, this.npSnowballHits) * 0.06;
          this.npSnowballMesh.scale.setScalar(this.npSnowballR / 0.86);
          this.npSnowballMesh.position.set(this.npSnowballX, this.npSnowballR, 0);
          sound.snowballThud();

          if (this.npSnowballHits >= 3) {
            this.npSnowballRolling = true;
            this.stagePrompt = 'THE SNOWBALL IS ROLLING — SMASHING THE ICE WALLS!';
            sound.iceShatter();
          } else {
            this.stagePrompt = `SNOWBALL HIT ${this.npSnowballHits} / 3 — JUMP ON IT AGAIN!`;
          }
          this.emit();
        }
      }

      // Rolling snowball advances right and shatters the 3 ice walls!
      if (this.npSnowballRolling && this.npSnowballMesh) {
        this.npSnowballX += 7.4 * dt;
        this.npSnowballMesh.position.set(this.npSnowballX, this.npSnowballR, 0);
        this.npSnowballMesh.rotation.z -= (7.4 * dt) / this.npSnowballR;

        for (const wall of this.npIceWalls) {
          if (!wall.broken && this.npSnowballX + this.npSnowballR >= wall.x - 0.45) {
            wall.broken = true;
            wall.mesh.visible = false;
            sound.iceShatter();
            this.flash(0.35, 80);
            for (let s = 0; s < 10; s++) {
              const shard = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.22 + Math.random() * 0.18, 0),
                new THREE.MeshStandardMaterial({
                  color: 0xbae6fd,
                  emissive: 0x38bdf8,
                  emissiveIntensity: 0.35,
                  roughness: 0.12,
                }),
              );
              shard.position.set(wall.x, 0.8 + Math.random() * 2.8, (Math.random() - 0.5) * 1.2);
              this.levelGroup.add(shard);
              this.npIceShards.push({
                mesh: shard,
                vx: 2.5 + Math.random() * 6.5,
                vy: 3.0 + Math.random() * 6.5,
                vz: (Math.random() - 0.5) * 4.5,
                life: 1.25,
              });
            }
          }
        }
        if (this.npSnowballX > 88) {
          this.npSnowballMesh.visible = false;
        }
      }

      // Ice Spikes on lower ground (x = 17.5 and x = 22.8) — bump Cream back-left if touched
      const spikeXs = [17.5, 22.8];
      for (const sx of spikeXs) {
        if (Math.abs(this.playerX - sx) < 0.92 && this.playerY < 1.05 && this.npSpikeCooldown <= 0) {
          this.npSpikeCooldown = 0.45;
          this.playerX = Math.max(12.6, sx - 1.55);
          this.playerVy = 6.2;
          sound.tone(240, 0.1, 'sawtooth', 0.12);
          this.flash(0.35, 90);
          this.stagePrompt = 'OUCH! WATCH THE ICE SPIKES — JUMP WITH [Z]!';
          this.emit();
        }
      }

      // Render Cream mesh (spin ball mid-jump if airborne!)
      const airborne = this.playerY > currentGroundY + 0.08;
      this.setSpinBallMode(this.playerMesh, airborne);
      this.playerMesh.position.set(this.playerX, this.playerY, 0);
      if (airborne) {
        const cu = this.playerMesh.userData as CharacterUserData;
        if (cu?.spinBall) cu.spinBall.rotation.z -= dt * 22 * this.facing;
      } else {
        this.animateLimbs(this.playerMesh, moving, dt, false, 1.05);
      }

      // Smooth camera tracking across high ground -> lower ground
      const camTargetX = this.playerX + 2.4 * this.facing;
      const camTargetY = THREE.MathUtils.lerp(this.camera.position.y, currentGroundY + 2.9, Math.min(1, dt * 4.5));
      this.camera.position.x += (camTargetX - this.camera.position.x) * Math.min(1, dt * 6);
      this.camera.position.y = camTargetY;
      this.camera.position.z = 12.2;
      this.camera.lookAt(this.camera.position.x, camTargetY - 1.25, 0);

      // Reach right lower ground (x >= 60) -> trigger Fake Sally & Rainbow Glitch cutscene!
      if (this.playerX >= 60.0) {
        this.startNastyParadiseSallyCutscene();
      }
      return;
    }

    // ---- NASTY PARADISE: FAKE SALLY + RAINBOW GLITCH + CREAM ESCAPE CUTSCENE ----
    if (this.screen === 'NASTY_PARADISE_SALLY_CUTSCENE' && this.playerMesh && this.npFakeSallyMesh) {
      this.npSallyCutTimer += dt;
      this.updateAnimatedProps(dt, elapsedMs);

      if (this.npSallyGlitching) {
        const hue = (elapsedMs * 0.0045) % 1;
        this.npSallyMaterials.forEach((mat, idx) => {
          const h = (hue + idx * 0.14) % 1;
          mat.color.setHSL(h, 0.95, 0.56);
          mat.emissive.setHSL((h + 0.18) % 1, 1.0, 0.42);
          mat.emissiveIntensity = 0.65;
        });
        this.npFakeSallyMesh.position.set(
          72.0 + (Math.random() - 0.5) * 0.34,
          Math.max(0, (Math.random() - 0.5) * 0.22),
          (Math.random() - 0.5) * 0.2,
        );
        this.npFakeSallyMesh.rotation.y = (Math.random() - 0.5) * 0.32;
      }

      if (this.npSallyCutPhase === 'pan_to_ring') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, 73.5, Math.min(1, dt * 3.8));
        this.camera.position.y = THREE.MathUtils.lerp(this.camera.position.y, 2.9, Math.min(1, dt * 4));
        this.camera.lookAt(this.camera.position.x, 1.45, 0);

        if (this.warpRingGroup) {
          this.warpRingGroup.visible = true;
          const s = Math.min(1, this.npSallyCutTimer / 0.7);
          this.warpRingGroup.scale.setScalar(0.05 + 0.95 * s);
        }
        if (this.npSallyCutTimer >= 1.05) {
          this.npSallyCutPhase = 'sally_spit';
          this.npSallyCutTimer = 0;
          this.npFakeSallyMesh.visible = true;
          this.npFakeSallyMesh.rotation.y = 0; // Facing right!
          this.npFakeSallyMesh.position.set(75.5, 2.25, 0);
          sound.jump();
          this.stagePrompt = 'A WARP RING SPAT SALLY OUT ON THE ICE!';
          this.emit();
        }
      } else if (this.npSallyCutPhase === 'sally_spit') {
        const t = Math.min(1, this.npSallyCutTimer / 0.85);
        const sx = THREE.MathUtils.lerp(75.5, 72.0, t);
        const sy = THREE.MathUtils.lerp(2.25, 0, t) + Math.sin(t * Math.PI) * 1.4;
        this.npFakeSallyMesh.position.set(sx, sy, 0);
        this.animateLimbs(this.npFakeSallyMesh, false, dt, false, 1);
        this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, 70.5, Math.min(1, dt * 3));
        this.camera.lookAt(this.camera.position.x, 1.45, 0);

        if (t >= 1) {
          this.npFakeSallyMesh.position.set(72.0, 0, 0);
          this.npFakeSallyMesh.rotation.y = 0; // Keep facing right!
          this.npSallyCutPhase = 'cream_run';
          this.npSallyCutTimer = 0;
          this.stagePrompt = 'CREAM RAN UP TO SALLY — THE WARP RING STAYED OPEN!';
          this.emit();
        }
      } else if (this.npSallyCutPhase === 'cream_run') {
        this.playerX = Math.min(67.2, this.playerX + 6.4 * dt);
        this.playerMesh.position.set(this.playerX, 0, 0);
        this.animateLimbs(this.playerMesh, this.playerX < 67.2, dt, false, 1.15);
        this.stepTimer += dt;
        if (this.playerX < 67.2 && this.stepTimer >= 0.24) {
          this.stepTimer = 0;
          sound.step(false);
        }
        this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, 70.5, Math.min(1, dt * 4));
        this.camera.lookAt(this.camera.position.x, 1.45, 0);

        if (this.playerX >= 67.2 && this.npSallyCutTimer >= 0.45) {
          this.npSallyCutPhase = 'pre_dialogue';
          this.npSallyCutTimer = 0;
          this.forestIntroIndex = 0;
          this.stagePrompt = '';
          this.emit();
        }
      } else if (this.npSallyCutPhase === 'pre_dialogue') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        this.camera.position.x = 70.5;
        this.camera.lookAt(70.5, 1.45, 0);
      } else if (this.npSallyCutPhase === 'rainbow_glitch') {
        // Back Cream slightly in alarm while Sally glitches rainbow!
        this.playerX = Math.max(65.2, this.playerX - 1.5 * dt);
        this.playerMesh.position.set(this.playerX, 0, 0);
        this.animateLimbs(this.playerMesh, this.playerX > 65.2, dt, false, 1);
        if (Math.random() < 0.25) {
          this.setStatic(0.42);
        } else {
          this.setStatic(0.12);
        }
        this.camera.position.x = 70.5;
        this.camera.lookAt(70.5, 1.45, 0);

        if (this.npSallyCutTimer >= 1.6) {
          this.setStatic(0);
          this.npSallyCutPhase = 'cream_escape_jump';
          this.npSallyCutTimer = 0;
          this.setSpinBallMode(this.playerMesh, true);
          sound.jump();
          this.stagePrompt = 'CREAM TOOK NO RISK — LEAPING STRAIGHT INTO THE WARP RING!';
          this.emit();
        }
      } else if (this.npSallyCutPhase === 'cream_escape_jump') {
        const t = Math.min(1, this.npSallyCutTimer / 0.92);
        const startX = 65.2;
        const endX = 75.5;
        this.playerX = THREE.MathUtils.lerp(startX, endX, t);
        this.playerY = Math.sin(t * Math.PI) * 3.8 + t * 2.25;
        this.playerMesh.position.set(this.playerX, this.playerY, 0);
        const cu = this.playerMesh.userData as CharacterUserData;
        if (cu?.spinBall) cu.spinBall.rotation.z -= dt * 28;
        this.camera.position.x = 70.8;
        this.camera.lookAt(70.8, 1.65, 0);

        if (t >= 1) {
          // Cream and the Warp Ring vanish immediately!
          this.playerMesh.visible = false;
          if (this.warpRingGroup) this.warpRingGroup.visible = false;
          // Stop glitching — Fake Sally stands still in full rainbow colors
          this.npSallyGlitching = false;
          this.npFakeSallyMesh.position.set(72.0, 0, 0);
          this.npFakeSallyMesh.rotation.y = 0;
          this.setStatic(0);
          sound.teleport();
          this.npSallyCutPhase = 'sally_what_the';
          this.npSallyCutTimer = 0;
          this.forestIntroIndex = 0;
          this.stagePrompt = '';
          this.emit();
        }
      } else if (this.npSallyCutPhase === 'sally_what_the') {
        this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, 72.0, Math.min(1, dt * 4));
        this.camera.lookAt(this.camera.position.x, 1.45, 0);
      } else {
        // fade_black -> return to Cherrywood Meadow
        this.worstBlackOpacity = Math.min(1, this.npSallyCutTimer / 0.78);
        this.emit();
        if (this.npSallyCutTimer >= 0.85) {
          this.startCreamMeadowReturn();
        }
      }
      return;
    }

    // ---- RETURN TO CREAM ACT 1 (WARP RING ON LEFT SPITS CREAM OUT -> DIALOGUE -> RESUME ACT 1) ----
    if (this.screen === 'CREAM_MEADOW_RETURN' && this.playerMesh) {
      this.creamReturnTimer += dt;
      this.updateAnimatedProps(dt, elapsedMs);

      if (this.creamReturnPhase === 'fade_in') {
        this.worstBlackOpacity = Math.max(0, 1 - this.creamReturnTimer / 0.65);
        this.emit();
        if (this.creamReturnTimer >= 0.7) {
          this.worstBlackOpacity = 0;
          this.creamReturnPhase = 'spit_out';
          this.creamReturnTimer = 0;
          this.playerMesh.visible = true;
          this.setSpinBallMode(this.playerMesh, true);
          this.playerX = -2.2;
          this.playerY = 2.35;
          this.playerMesh.position.set(this.playerX, this.playerY, 0);
          sound.teleport();
          this.stagePrompt = 'THE WARP RING SPAT CREAM BACK INTO CHERRYWOOD MEADOW!';
          this.emit();
        }
      } else if (this.creamReturnPhase === 'spit_out') {
        const t = Math.min(1, this.creamReturnTimer / 0.75);
        this.playerX = THREE.MathUtils.lerp(-2.2, 0.8, t);
        this.playerY = THREE.MathUtils.lerp(2.35, 0, t) + Math.sin(t * Math.PI) * 1.35;
        this.playerMesh.position.set(this.playerX, this.playerY, 0);
        const cu = this.playerMesh.userData as CharacterUserData;
        if (cu?.spinBall) cu.spinBall.rotation.z -= dt * 24;
        if (t >= 1) {
          this.setSpinBallMode(this.playerMesh, false);
          this.playerY = 0;
          this.playerMesh.position.set(this.playerX, 0, 0);
          this.creamReturnPhase = 'ring_vanish';
          this.creamReturnTimer = 0;
        }
      } else if (this.creamReturnPhase === 'ring_vanish') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        const s = Math.max(0.02, 1 - this.creamReturnTimer / 0.45);
        if (this.warpRingGroup) this.warpRingGroup.scale.setScalar(s);
        if (this.creamReturnTimer >= 0.5) {
          if (this.warpRingGroup) this.warpRingGroup.visible = false;
          this.creamReturnPhase = 'dialogue';
          this.creamReturnTimer = 0;
          this.forestIntroIndex = 0;
          this.stagePrompt = '';
          this.emit();
        }
      } else {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
      }

      this.camera.position.set(this.playerX + 1.5, 2.9, 11.4);
      this.camera.lookAt(this.playerX + 1.5, 1.35, 0);
      return;
    }

    // ---- SOLO, DUO & TRIO GIVE UP / CONTINUE SCREEN (3D COLLAPSED HERO + 10s COUNTDOWN + ROCK MUSIC) ----
    if (
      (this.screen === 'AMY_SOLO_KO' ||
        this.screen === 'CREAM_SOLO_KO' ||
        this.screen === 'SALLY_SOLO_KO' ||
        this.screen === 'AC_DUO_KO' ||
        this.screen === 'CS_DUO_KO' ||
        this.screen === 'AS_DUO_KO' ||
        this.screen === 'TRIO_KO') &&
      this.playerMesh
    ) {
      this.playerMesh.position.y = 0.48 + Math.sin(elapsedMs * 0.004) * 0.018;
      if (this.allyMesh && this.allyMesh.visible) {
        this.allyMesh.position.y = 0.46 + Math.cos(elapsedMs * 0.004) * 0.018;
      }
      this.camera.position.set(Math.sin(elapsedMs * 0.0011) * 0.48, 2.35, 6.9);
      this.camera.lookAt(0, 0.45, 0);

      this.soloContinueAccum += dt;
      if (this.soloContinueAccum >= 1.0) {
        this.soloContinueAccum -= 1.0;
        this.soloContinueCountdown = Math.max(0, this.soloContinueCountdown - 1);
        if (this.soloContinueCountdown > 0) {
          sound.continueTick(this.soloContinueCountdown);
          this.emit();
        } else {
          this.handleSoloOrDuoGiveUp();
        }
      }
      return;
    }

    // ---- SOLO / DUO / TRIO FAIL CUTSCENE (COUNTDOWN HIT 0 -> FAILED AMY / CREAM / SALLY / DUO / TRIO) ----
    if (this.screen === 'SOLO_FAIL_CUTSCENE') {
      this.soloFailTimer += dt;
      if (this.cheeseExeMesh && this.cheeseExeMesh.visible) {
        this.cheeseExeMesh.position.y = 1.35 + Math.sin(elapsedMs * 0.006) * 0.16;
        if (this.soloFailLunging) {
          this.cheeseExeMesh.position.x = THREE.MathUtils.lerp(this.cheeseExeMesh.position.x, -1.0, dt * 8);
          this.cheeseExeMesh.position.y = THREE.MathUtils.lerp(this.cheeseExeMesh.position.y, 0.65, dt * 8);
        }
      }
      if (this.soloFailLunging) {
        if (this.soloFailVictim === 'trio' && this.trioFailStage === 'boss1' && this.exeMesh) {
          this.trioBoss1KillTimer += dt;
          const kt = Math.min(1, this.trioBoss1KillTimer / 1.12);
          this.setSpinBallMode(this.exeMesh, true);
          const eu = this.exeMesh.userData as CharacterUserData;
          if (eu?.spinBall) eu.spinBall.rotation.z += dt * 32;
          this.exeMesh.position.x = THREE.MathUtils.lerp(2.4, -5.2, kt);
          const hitXs = [-0.9, -2.5, -4.1];
          const fallYs = [0.48, 0.46, 0.48];
          hitXs.forEach((hx, idx) => {
            if (!this.trioBoss1KillFlags[idx] && this.exeMesh && this.exeMesh.position.x <= hx) {
              this.trioBoss1KillFlags[idx] = true;
              const girl = this.trioGirlMeshes[idx];
              if (girl) {
                girl.rotation.set(0, -Math.PI / 2, Math.PI / 2);
                girl.position.y = fallYs[idx];
              }
              sound.kickImpact();
              this.flash(0.7, 110);
            }
          });
          this.camera.position.set(Math.sin(this.soloFailTimer * 0.6) * 0.25, 2.4, 7.2);
          this.camera.lookAt(-1.2, 0.9, 0);
          return;
        }
        if (this.amyExeMesh && this.amyExeMesh.visible) {
          this.amyExeMesh.position.x = THREE.MathUtils.lerp(this.amyExeMesh.position.x, -0.7, dt * 8);
        }
        if (this.creamExeMesh && this.creamExeMesh.visible) {
          this.creamExeMesh.position.x = THREE.MathUtils.lerp(this.creamExeMesh.position.x, -0.5, dt * 7);
        }
        if (this.sallyExeMesh && this.sallyExeMesh.visible) {
          this.sallyExeMesh.position.x = THREE.MathUtils.lerp(this.sallyExeMesh.position.x, -0.7, dt * 8);
        } else if (this.exeMesh && this.exeMesh.visible) {
          this.exeMesh.position.x = THREE.MathUtils.lerp(this.exeMesh.position.x, -0.7, dt * 8);
        }
      }
      this.camera.position.x = Math.sin(this.soloFailTimer * 0.4) * 0.25;
      this.camera.position.y = 2.4;
      this.camera.position.z = this.soloFailLunging ? 5.6 : 7.6;
      this.camera.lookAt(0, 0.9, 0);
      return;
    }

    if (this.stepTrioSimulation(dt, elapsedMs)) return;

    if (this.screen !== 'PLAYING' || !this.playerMesh) return;

    // Smooth fade-from-black
    if (this.blackFadeMode === 'in' && this.worstBlackOpacity > 0) {
      this.worstBlackOpacity = Math.max(0, this.worstBlackOpacity - dt * 1.45);
      if (this.worstBlackOpacity === 0) {
        this.blackFadeMode = 'none';
      }
      this.emit();
    }

    const worldDt = this.qteActive && !this.creamQteMode ? dt * 0.16 : dt;
    this.updateAnimatedProps(worldDt, elapsedMs);

    // ---- SPECIAL CASE: AMY ACT 2 (1991 SPECIAL STAGE ROTATING MAZE + GREEN GOAL SURVIVAL!) ----
    if (this.currentVictim === 0 && this.currentAct === 2 && this.specialMazeGroup) {
      this.specialStageTimer += dt;
      if (this.specialBounceCooldown > 0) this.specialBounceCooldown -= dt;

      let rotDir = 0;
      if (!this.eventTriggered) {
        if (this.keys.left) rotDir += 1;
        if (this.keys.right) rotDir -= 1;
      }
      this.specialMazeAngle += rotDir * 2.15 * dt;
      this.specialMazeGroup.rotation.z = this.specialMazeAngle;

      const gravity = 24.0;
      const gx = -gravity * Math.sin(this.specialMazeAngle);
      const gy = -gravity * Math.cos(this.specialMazeAngle);

      const ballR = 0.74;
      const halfBlock = 1.02;
      const subSteps = 4;
      const subDt = dt / subSteps;
      let hitGoal = false;
      let hitGreenGoal = false;

      if (!this.eventTriggered) {
        for (let s = 0; s < subSteps; s++) {
          this.specialBallVx += gx * subDt;
          this.specialBallVy += gy * subDt;

          this.specialBallVx *= 1 - 0.18 * subDt;
          this.specialBallVy *= 1 - 0.18 * subDt;
          const speed = Math.hypot(this.specialBallVx, this.specialBallVy);
          if (speed > 17) {
            this.specialBallVx = (this.specialBallVx / speed) * 17;
            this.specialBallVy = (this.specialBallVy / speed) * 17;
          }

          this.specialBallLocalX += this.specialBallVx * subDt;
          this.specialBallLocalY += this.specialBallVy * subDt;

          for (let row = 0; row < this.specialGrid.length; row++) {
            const line = this.specialGrid[row];
            for (let col = 0; col < line.length; col++) {
              const ch = line[col];
              if (ch === ' ' || ch === '.') continue;
              const c = this.mazeCellCenter(col, row);
              const qx = Math.max(c.x - halfBlock, Math.min(this.specialBallLocalX, c.x + halfBlock));
              const qy = Math.max(c.y - halfBlock, Math.min(this.specialBallLocalY, c.y + halfBlock));
              const dx = this.specialBallLocalX - qx;
              const dy = this.specialBallLocalY - qy;
              const distSq = dx * dx + dy * dy;

              if (distSq < ballR * ballR) {
                if (ch === 'G') {
                  hitGoal = true;
                } else if (ch === 'S') {
                  hitGreenGoal = true;
                }
                const dist = Math.sqrt(distSq);
                let nx = 0;
                let ny = 1;
                if (dist > 0.0001) {
                  nx = dx / dist;
                  ny = dy / dist;
                }
                const pen = ballR - dist;
                this.specialBallLocalX += nx * pen;
                this.specialBallLocalY += ny * pen;

                const vn = this.specialBallVx * nx + this.specialBallVy * ny;
                if (vn < 0) {
                  const bounce = ch === 'C' ? 0.72 : 0.34;
                  if (vn < -4.2 && this.specialBounceCooldown <= 0) {
                    this.specialBounceCooldown = 0.12;
                    sound.tone(ch === 'C' ? 520 : 210, 0.05, 'triangle', 0.08);
                  }
                  this.specialBallVx -= (1 + bounce) * vn * nx;
                  this.specialBallVy -= (1 + bounce) * vn * ny;
                  const tx = -ny;
                  const ty = nx;
                  const vt = this.specialBallVx * tx + this.specialBallVy * ty;
                  this.specialBallVx -= vt * 0.06 * tx;
                  this.specialBallVy -= vt * 0.06 * ty;
                }
              }
            }
          }
        }
      }

      const cosA = Math.cos(this.specialMazeAngle);
      const sinA = Math.sin(this.specialMazeAngle);
      const wx = cosA * this.specialBallLocalX - sinA * this.specialBallLocalY;
      const wy = sinA * this.specialBallLocalX + cosA * this.specialBallLocalY;
      this.playerX = wx;
      this.playerY = wy;

      this.playerMesh.position.set(wx, wy - 0.95, 0);
      const u = this.playerMesh.userData as CharacterUserData;
      if (u.spinBall) {
        u.spinBall.rotation.z -= dt * 18 + (this.specialBallVx * 0.35 * dt);
      }

      this.specialCamX += (wx - this.specialCamX) * Math.min(1, dt * 8);
      this.specialCamY += (wy - this.specialCamY) * Math.min(1, dt * 8);
      this.camera.position.set(this.specialCamX, this.specialCamY, 22.0);
      this.camera.lookAt(this.specialCamX, this.specialCamY, 0);

      if (hitGreenGoal && !this.eventTriggered) {
        this.eventTriggered = true;
        this.keys.left = false;
        this.keys.right = false;
        this.survivedVictims[0] = true;
        this.deadVictims[0] = false;
        this.unlockedIndex = Math.max(this.unlockedIndex, 1);
        sound.stopAll();
        sound.surviveChime();
        this.whiteFlashOpacity = 0;
        this.whiteFlashFading = false;
        this.whiteFadeMode = 'in_to_select';
        this.emit();
      } else if (hitGoal && !this.eventTriggered) {
        this.eventTriggered = true;
        this.startAmyFalling();
      }
      return;
    }

    // ---- STANDARD SIDE-SCROLLING MOVEMENT & AMY WARP RING SEQUENCE ----
    if (this.currentVictim === 0 && this.currentAct === 1 && this.amyWarpPhase !== 'none') {
      this.amyWarpTimer += dt;
      if (this.amyWarpPhase === 'stand') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
        if (this.amyWarpTimer >= 0.72) {
          this.amyWarpPhase = 'jump';
          this.amyWarpTimer = 0;
          this.setSpinBallMode(this.playerMesh, true);
          sound.jump();
        }
      } else if (this.amyWarpPhase === 'jump') {
        const t = Math.min(1, this.amyWarpTimer / 0.72);
        const startX = 72.0;
        const endX = 77.5;
        this.playerX = THREE.MathUtils.lerp(startX, endX, t);
        this.playerY = Math.sin(t * Math.PI) * 3.1 + t * 1.55;
        this.playerMesh.position.set(this.playerX, this.playerY, 0);
        const u = this.playerMesh.userData as CharacterUserData;
        if (u.spinBall) u.spinBall.rotation.z -= dt * 22;

        if (t >= 1) {
          this.amyWarpPhase = 'white';
          this.whiteFlashOpacity = 1;
          this.whiteFlashFading = false;
          sound.teleport();
          this.emit();
          this.later(() => {
            if (this.disposed) return;
            this.startStage(0, 2, true);
            this.whiteFlashOpacity = 1;
            this.whiteFlashFading = true;
            this.emit();
          }, 550);
        }
      }
      this.camera.position.x += (74.5 - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y = 2.9;
      this.camera.position.z = 11.4;
      this.camera.lookAt(this.camera.position.x, 1.55, 0);
      return;
    }

    // ---- CREAM ACT 1 LEFT WARP RING VANISH -> FADE BLACK -> NASTY PARADISE ----
    if (this.currentVictim === 1 && this.currentAct === 1 && this.creamLeftWarpPhase !== 'none') {
      this.creamLeftWarpTimer += dt;
      if (this.creamLeftWarpPhase === 'vanish') {
        const t = Math.min(1, this.creamLeftWarpTimer / 0.42);
        this.playerX = THREE.MathUtils.lerp(this.playerX, -16.5, Math.min(1, dt * 8));
        this.playerY = THREE.MathUtils.lerp(this.playerY, 1.65, Math.min(1, dt * 8));
        const sc = Math.max(0.02, 1 - t);
        this.playerMesh.position.set(this.playerX, this.playerY, 0);
        this.playerMesh.scale.setScalar(sc);
        if (this.warpRingGroup) this.warpRingGroup.scale.setScalar(sc);
        if (t >= 1) {
          this.playerMesh.visible = false;
          if (this.warpRingGroup) this.warpRingGroup.visible = false;
          this.creamLeftWarpPhase = 'fade_black';
          this.creamLeftWarpTimer = 0;
          sound.stopAll();
        }
      } else {
        this.worstBlackOpacity = Math.min(1, this.creamLeftWarpTimer / 0.55);
        this.emit();
        if (this.creamLeftWarpTimer >= 0.62) {
          this.startNastyParadiseIntro();
        }
      }
      this.camera.position.x += (-16.5 - this.camera.position.x) * Math.min(1, dt * 4);
      this.camera.position.y = 2.9;
      this.camera.position.z = 11.4;
      this.camera.lookAt(this.camera.position.x, 1.35, 0);
      return;
    }

    let move = 0;
    if (!this.qteActive) {
      if (this.keys.left) move -= 1;
      if (this.keys.right) move += 1;
    }

    const isCreamChase = this.currentVictim === 1 && this.currentAct === 2 && this.creamChaseActive;
    const baseSpeed =
      this.currentVictim === 0 ? 7.8 : this.currentVictim === 1 ? (isCreamChase ? 9.2 : 7.4) : 7.6;
    const moving = move !== 0 && !this.eventTriggered && !this.qteActive;
    const minX =
      this.currentVictim === 0 && this.currentAct === 1
        ? -28
        : this.currentVictim === 1 && this.currentAct === 1
          ? this.creamNastyParadiseDone
            ? -4.5
            : -20.5
          : this.currentVictim === 1 && this.currentAct === 2
            ? isCreamChase
              ? 11.2
              : -4.2
            : -5;
    const maxX = isCreamChase ? 45.2 : 82;

    if (moving) {
      this.facing = move;
      this.playerX += move * baseSpeed * dt;
      this.playerX = Math.max(minX, Math.min(maxX, this.playerX));
      this.playerMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
      this.stepTimer += dt;
      if (this.stepTimer >= 0.27) {
        this.stepTimer = 0;
        sound.step(false);
        this.hudScore += 10;
      }
    } else {
      this.stepTimer = 0.2;
    }

    if (this.creamJumpTimer > 0) {
      this.creamJumpTimer = Math.max(0, this.creamJumpTimer - dt);
      const jArc = Math.sin((this.creamJumpTimer / 0.56) * Math.PI);
      this.playerY = jArc * 2.85;
      this.playerZ = 0;
      // Give Cream a natural hop back-left away from the mirror while jumping
      if (!this.keys.left) {
        this.playerX = Math.max(minX, this.playerX - 5.2 * dt);
      }
    } else if (this.dodgeTimer > 0) {
      this.dodgeTimer = Math.max(0, this.dodgeTimer - dt);
      const d = Math.sin((this.dodgeTimer / 0.58) * Math.PI);
      this.playerY = d * 1.45;
      this.playerZ = d * 1.55;
    } else {
      this.playerY = 0;
      this.playerZ = 0;
    }

    this.playerMesh.position.set(this.playerX, this.playerY, this.playerZ);
    this.animateLimbs(
      this.playerMesh,
      moving && this.creamJumpTimer <= 0,
      worldDt,
      false,
      isCreamChase ? 1.35 : 1,
    );

    const targetCamX = isCreamChase ? this.playerX - 1.8 : this.playerX + 3.0 * this.facing;
    this.camera.position.x += (targetCamX - this.camera.position.x) * Math.min(1, dt * 6);
    this.camera.position.y = 2.9;
    this.camera.position.z = 11.4;
    this.camera.lookAt(this.camera.position.x, 1.35, 0);

    this.hudTicker += dt;
    if (this.hudTicker >= 1) {
      this.hudTicker -= 1;
      this.hudSeconds++;
      this.emit();
    }

    // ---- STAGE SCRIPTS ----
    if (this.currentVictim === 0 && this.currentAct === 1) {
      sound.setCorruption(Math.max(0, Math.min(0.95, (this.playerX - 24) / 48)));
      if (this.playerX <= -18 && !this.eventTriggered) {
        this.startAmySecretCutscene();
      } else if (this.playerX >= 72 && !this.eventTriggered) {
        this.eventTriggered = true;
        this.keys.left = false;
        this.keys.right = false;
        this.playerX = 72.0;
        this.amyWarpPhase = 'stand';
        this.amyWarpTimer = 0;
        this.stagePrompt = 'A GIANT WARP RING...?!';
        sound.stopAll();
        sound.tone(523.25, 0.22, 'triangle', 0.12);
        this.emit();
      }
    } else if (this.currentVictim === 1 && this.currentAct === 1) {
      if (moving && Math.random() < 0.022) {
        sound.staticBurst();
        this.flash(0.38, 70);
        this.setStatic(0.5);
        this.later(() => this.setStatic(0), 90);
      }
      if (!this.creamNastyParadiseDone && this.playerX <= -15.6 && !this.eventTriggered) {
        this.eventTriggered = true;
        this.keys.left = false;
        this.keys.right = false;
        this.creamLeftWarpPhase = 'vanish';
        this.creamLeftWarpTimer = 0;
        sound.teleport();
        this.emit();
        return;
      }
      if (this.creamNastyParadiseDone && this.playerX <= -4.45) {
        this.stagePrompt = 'INVISIBLE BARRIER — HEAD RIGHT TO CONTINUE!';
      }
      if (this.playerX >= 64 && !this.eventTriggered) {
        this.eventTriggered = true;
        sound.staticBurst();
        this.startStage(1, 2);
      }
    } else if (this.currentVictim === 1 && this.currentAct === 2) {
      sound.setCorruption(Math.max(0, Math.min(0.9, Math.max(0, this.playerX) / 46)));

      // Very fast [T] QTE when approaching the Grand Mirror where EXE grabs her
      if (this.qteActive && this.creamQteMode) {
        this.qteTimeLeft -= dt;
        if (this.exeMesh) {
          const lungeProgress = 1 - Math.max(0, this.qteTimeLeft / Math.max(0.01, this.qteDuration));
          this.creamExeX = THREE.MathUtils.lerp(46.8, this.playerX + 1.25, lungeProgress);
          this.exeMesh.position.set(this.creamExeX, 0, 0);
        }
        this.emit();
        if (this.qteTimeLeft <= 0) {
          this.resolveCreamMirrorQte(false);
        }
        return;
      }

      if (!this.creamMirrorQteDone && !this.creamChaseActive && !this.eventTriggered) {
        if (this.mirrorShatterStep === 0 && this.playerX >= 15) {
          this.mirrorShatterStep = 1;
          sound.staticBurst();
          this.flash(0.42, 90);
        } else if (this.mirrorShatterStep === 1 && this.playerX >= 30) {
          this.mirrorShatterStep = 2;
          sound.staticBurst();
          this.flash(0.55, 110);
        }
        if (this.playerX >= 43.0) {
          this.spawnCreamMirrorQte();
        }
      } else if (this.creamChaseActive && !this.eventTriggered) {
        // Short intense chase: EXE sprints LEFT after Cream toward the Green Door!
        if (this.creamJumpTimer <= 0.34) {
          this.creamExeX -= 8.3 * dt;
        } else {
          this.creamExeX -= 2.8 * dt;
        }
        if (this.exeMesh) {
          this.exeMesh.visible = true;
          this.exeMesh.position.set(this.creamExeX, 0, 0);
          this.exeMesh.rotation.y = Math.PI;
          const eu = this.exeMesh.userData as CharacterUserData;
          const es = Math.sin(elapsedMs * 0.02);
          if (eu.legL && eu.legR && eu.armL && eu.armR) {
            eu.legL.rotation.z = es * 0.72;
            eu.legR.rotation.z = -es * 0.72;
            eu.armL.rotation.z = -es * 0.6;
            eu.armR.rotation.z = es * 0.6;
          }
        }

        // Caught by Sonic.exe
        if (this.creamJumpTimer <= 0.1 && Math.abs(this.playerX - this.creamExeX) < 1.28) {
          this.creamChaseActive = false;
          this.eventTriggered = true;
          this.die(1);
          return;
        }

        // Escaped through the Green Door!
        if (this.playerX <= 12.4) {
          this.creamChaseActive = false;
          this.eventTriggered = true;
          this.keys.left = false;
          this.keys.right = false;
          this.survivedVictims[1] = true;
          this.deadVictims[1] = false;
          this.unlockedIndex = Math.max(this.unlockedIndex, 2);
          sound.stopAll();
          sound.surviveChime();
          this.whiteFlashOpacity = 0;
          this.whiteFlashFading = false;
          this.whiteFadeMode = 'in_to_select';
          this.emit();
          return;
        }
      }
    } else if (this.currentVictim === 2 && this.currentAct === 1) {
      if (this.playerX >= 58 && !this.eventTriggered) {
        this.eventTriggered = true;
        sound.staticBurst();
        this.startStage(2, 2);
      }
    } else if (this.currentVictim === 2 && this.currentAct === 2) {
      if (this.qteActive) {
        this.qteTimeLeft -= dt;
        if (this.qteProjectile) {
          this.qteProjectile.position.x -= 3.8 * dt;
          this.qteProjectile.rotation.y += 6 * dt;
        }
        this.emit();
        if (this.qteTimeLeft <= 0) {
          this.resolveQte(false);
        }
        return;
      }

      if (this.qteProjectile && this.qteProjectileCleared) {
        this.qteProjectile.position.x -= 24 * dt;
      }

      if (!this.eventTriggered) {
        if (this.qteCompleted === 0 && this.playerX >= 13) {
          this.spawnSallyQte(1);
        } else if (this.qteCompleted === 1 && this.playerX >= 26) {
          this.spawnSallyQte(2);
        } else if (this.qteCompleted === 2 && this.playerX >= 39) {
          this.spawnSallyQte(3);
        } else if (this.qteCompleted >= 3 && this.playerX >= 49) {
          this.eventTriggered = true;
          if (this.qteMissed === 0) {
            this.survivedVictims[2] = true;
            this.deadVictims[2] = false;
            sound.stopAll();
            sound.surviveChime();
            if (!this.survivedVictims[0] && !this.survivedVictims[1]) {
              this.startSallySoloRoute();
            } else if (!this.survivedVictims[0] && this.survivedVictims[1]) {
              this.startCreamSallyDuoRoute();
            } else if (this.survivedVictims[0] && !this.survivedVictims[1]) {
              this.startAmySallyDuoRoute();
            } else {
              this.startTrioRoute();
            }
          } else {
            if (this.exeMesh) {
              this.exeMesh.visible = true;
              this.exeMesh.position.set(this.playerX + 1.2, 0, 0);
              this.exeMesh.rotation.y = Math.PI;
            }
            this.die(2);
          }
        }
      }
    }
  }

  // ================================================================
  // AMY SOLO ROUTE DEMO: 1-2-3 PUZZLE -> EXIT CUTSCENE -> SALLY.EXE -> PIT -> SONIC.EXE -> VOID
  // ================================================================
  public startAmySoloRoute() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.currentVictim = 0;
    this.currentAct = 1;
    this.titleZone = '1-2-3 PUZZLE CHAMBER';
    this.titleAct = 'AMY SOLO ROUTE';
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;
    this.screen = 'TITLE_CARD';
    sound.tone(587.33, 0.14, 'triangle', 0.12);
    this.emit();

    this.later(() => {
      if (this.disposed) return;
      this.buildAmySoloPuzzle();
    }, 1250);
  }

  private buildAmySoloPuzzle() {
    this.clearTimers();
    this.clearLevel();
    this.screen = 'AMY_SOLO_PUZZLE';
    this.playerX = -7.5;
    this.playerY = 0;
    this.facing = 1;
    this.eventTriggered = false;
    this.puzzleNextExpected = 1;
    this.puzzleDoorOpen = false;
    this.puzzleDoorSlide = 0;
    this.puzzleNearNum = null;
    this.puzzleMessage = 'HIT THE NUMBERED ORBS IN ORDER: 1 -> 2 -> 3 USING [E] OR [X]!';
    this.hammerSwingTimer = 0;

    const sky = this.trackTex(texSky('#090514', '#1e1035', '#0b0414'));
    this.scene.background = sky;
    this.scene.fog = new THREE.FogExp2(0x130924, 0.024);

    const amb = new THREE.AmbientLight(0xd8b4fe, 0.65);
    const keyLight = new THREE.DirectionalLight(0xfbcfe8, 1.35);
    keyLight.position.set(4, 14, 12);
    this.levelGroup.add(amb, keyLight);

    // Stone puzzle floor & backdrop wall
    const stoneTex = this.trackTex(texChecker('#1e1b2e', '#312e4a', 4));
    stoneTex.repeat.set(16, 4);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(52, 18),
      new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.72 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(6, 0, 0);
    this.levelGroup.add(floor);

    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(48, 10, 1.2),
      new THREE.MeshStandardMaterial({ map: this.trackTex(texConcrete()), color: 0x3b3556, roughness: 0.85 }),
    );
    backWall.position.set(6, 5, -4.4);
    this.levelGroup.add(backWall);

    // Three numbered 1-2-3 switches placed across the chamber (x = -3, 3.5, 10)
    const switchSpecs: { num: 1 | 2 | 3; x: number }[] = [
      { num: 1, x: -3.0 },
      { num: 2, x: 3.5 },
      { num: 3, x: 10.0 },
    ];
    this.puzzleSwitches = switchSpecs.map((spec) => {
      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.85, 1.0, 12),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55 }),
      );
      ped.position.set(spec.x, 0.5, -1.3);
      this.levelGroup.add(ped);

      const badge = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 1.1, 0.25),
        new THREE.MeshBasicMaterial({ map: this.trackTex(texLabelBadge(String(spec.num), '#1e293b', '#facc15')) }),
      );
      badge.position.set(spec.x, 3.0, -1.6);
      this.levelGroup.add(badge);

      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.46, 18, 18),
        new THREE.MeshStandardMaterial({
          color: 0xef4444,
          emissive: 0xb91c1c,
          emissiveIntensity: 0.65,
          roughness: 0.25,
        }),
      );
      orb.position.set(spec.x, 1.65, -1.3);
      this.levelGroup.add(orb);

      const light = new THREE.PointLight(0xef4444, 2.1, 7);
      light.position.set(spec.x, 1.9, -0.5);
      this.levelGroup.add(light);

      return { num: spec.num, x: spec.x, activated: false, orb, light };
    });

    // Secret Exit Archway & Sliding Stone Door at x = 18.2
    const archMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.78 });
    const postL = new THREE.Mesh(new THREE.BoxGeometry(0.8, 5.2, 3.4), archMat);
    postL.position.set(17.9, 2.6, -1.5);
    const postR = new THREE.Mesh(new THREE.BoxGeometry(0.8, 5.2, 3.4), archMat);
    postR.position.set(17.9, 2.6, 1.8);
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.0, 4.4), archMat);
    lintel.position.set(17.9, 5.4, 0.15);
    const portalGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.0, 4.6),
      new THREE.MeshBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.35, side: THREE.DoubleSide }),
    );
    portalGlow.rotation.y = Math.PI / 2;
    portalGlow.position.set(18.6, 2.4, 0.15);
    this.levelGroup.add(postL, postR, lintel, portalGlow);

    const doorGrp = new THREE.Group();
    doorGrp.position.set(17.9, 2.4, 0.15);
    const doorSlab = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 4.8, 2.7),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.3 }),
    );
    doorGrp.add(doorSlab);
    this.levelGroup.add(doorGrp);
    this.puzzleDoorGroup = doorGrp;

    this.playerMesh = buildAmy();
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(-6, 3.0, 11.4);
    this.camera.lookAt(-5, 1.6, 0);
    sound.musicBoxMusic();
    this.emit();
  }

  public triggerHammerOrInteract() {
    if (
      this.screen === 'AMY_SOLO_PUZZLE' ||
      this.screen === 'AS_DUO_AMY_PUZZLE' ||
      this.screen === 'TRIO_PUZZLE_AMY'
    ) {
      this.hammerSwingTimer = 0.28;
      sound.hammerSwing();
      const nearSw = this.puzzleSwitches.find((sw) => !sw.activated && Math.abs(this.playerX - sw.x) < 1.65);
      if (!nearSw) return;

      if (nearSw.num === this.puzzleNextExpected) {
        nearSw.activated = true;
        const m = nearSw.orb.material as THREE.MeshStandardMaterial;
        m.color.setHex(0x22c55e);
        m.emissive.setHex(0x16a34a);
        nearSw.light.color.setHex(0x22c55e);
        sound.switchChime(nearSw.num);
        this.puzzleNextExpected = (nearSw.num + 1) as 1 | 2 | 3 | 4;

        if (this.puzzleNextExpected === 4) {
          this.puzzleDoorOpen = true;
          sound.doorRumble();
          this.puzzleMessage = 'SECRET EXIT OPENED! WALK RIGHT TO STEP OUTSIDE!';
        } else {
          this.puzzleMessage = `SWITCH ${nearSw.num} ACTIVATED! NEXT: SWITCH ${this.puzzleNextExpected}`;
        }
      } else {
        sound.wrongBuzz();
        this.puzzleNextExpected = 1;
        for (const sw of this.puzzleSwitches) {
          sw.activated = false;
          const m = sw.orb.material as THREE.MeshStandardMaterial;
          m.color.setHex(0xef4444);
          m.emissive.setHex(0xb91c1c);
          sw.light.color.setHex(0xef4444);
        }
        this.puzzleMessage = 'WRONG ORDER! MUST ACTIVATE 1 -> 2 -> 3!';
      }
      this.emit();
      return;
    }

    if (
      this.screen === 'CREAM_SOLO_PUZZLE' ||
      this.screen === 'AC_DUO_CREAM_PUZZLE' ||
      this.screen === 'CS_DUO_CREAM_PUZZLE' ||
      this.screen === 'TRIO_PUZZLE_CREAM'
    ) {
      this.hammerSwingTimer = 0.26;
      sound.creamStrike();
      const nearSw = this.puzzleSwitches.find((sw) => !sw.activated && Math.abs(this.playerX - sw.x) < 1.65);
      if (!nearSw) return;

      const order: [2, 3, 1] = [2, 3, 1];
      const expected = order[this.creamPuzzleStep];
      if (nearSw.num === expected) {
        nearSw.activated = true;
        const m = nearSw.orb.material as THREE.MeshStandardMaterial;
        m.color.setHex(0x22c55e);
        m.emissive.setHex(0x16a34a);
        nearSw.light.color.setHex(0x22c55e);
        sound.switchChime(this.creamPuzzleStep + 1);
        this.creamPuzzleStep++;

        if (this.creamPuzzleStep >= 3) {
          this.puzzleDoorOpen = true;
          sound.doorRumble();
          this.puzzleMessage = 'EXIT DOOR OPENED! WALK RIGHT TO ESCAPE!';
        } else {
          this.puzzleMessage = `ORB #${nearSw.num} ACTIVATED! NEXT: ORB #${order[this.creamPuzzleStep]}`;
        }
      } else {
        sound.wrongBuzz();
        this.creamPuzzleStep = 0;
        for (const sw of this.puzzleSwitches) {
          sw.activated = false;
          const m = sw.orb.material as THREE.MeshStandardMaterial;
          m.color.setHex(0xef4444);
          m.emissive.setHex(0xb91c1c);
          sw.light.color.setHex(0xef4444);
        }
        this.puzzleMessage = 'WRONG ORDER! MUST ACTIVATE 2 -> 3 -> 1!';
      }
      this.emit();
      return;
    }

    if (
      this.screen === 'AMY_SOLO_BOSS_1' ||
      this.screen === 'AMY_SOLO_BOSS_2' ||
      this.screen === 'AC_DUO_AMY_BOSS_1' ||
      this.screen === 'AC_DUO_AMY_BOSS_2' ||
      this.screen === 'AC_DUO_TEAM_BOSS_EXE' ||
      this.screen === 'AC_DUO_TEAM_BOSS_SALLY'
    ) {
      if (this.hammerSwingTimer <= 0.05) {
        this.hammerSwingTimer = 0.32;
        this.hammerHitDone = false;
        sound.hammerSwing();
        if (
          this.screen === 'AC_DUO_TEAM_BOSS_EXE' ||
          this.screen === 'AC_DUO_TEAM_BOSS_SALLY'
        ) {
          sound.creamStrike();
        }
      }
      return;
    }

    if (
      this.screen === 'CREAM_SOLO_BOSS_1' ||
      this.screen === 'CREAM_SOLO_BOSS_2' ||
      this.screen === 'AC_DUO_CREAM_BOSS_1' ||
      this.screen === 'CS_DUO_CREAM_BOSS_1'
    ) {
      if (this.hammerSwingTimer <= 0.05) {
        this.hammerSwingTimer = 0.3;
        this.hammerHitDone = false;
        sound.creamStrike();
      }
      return;
    }

    if (
      this.screen === 'SALLY_SOLO_PUZZLE' ||
      this.screen === 'CS_DUO_SALLY_PUZZLE' ||
      this.screen === 'AS_DUO_SALLY_PUZZLE' ||
      this.screen === 'TRIO_PUZZLE_SALLY'
    ) {
      this.hammerSwingTimer = 0.26;
      sound.swordSlash();
      const nearSw = this.puzzleSwitches.find((sw) => !sw.activated && Math.abs(this.playerX - sw.x) < 1.65);
      if (!nearSw) return;

      const order: [3, 1, 4, 2] = [3, 1, 4, 2];
      const expected = order[this.sallyPuzzleStep];
      if (nearSw.num === expected) {
        nearSw.activated = true;
        const m = nearSw.orb.material as THREE.MeshStandardMaterial;
        m.color.setHex(0x22c55e);
        m.emissive.setHex(0x16a34a);
        nearSw.light.color.setHex(0x22c55e);
        sound.switchChime(this.sallyPuzzleStep + 1);
        this.sallyPuzzleStep++;

        if (this.sallyPuzzleStep >= 4) {
          this.puzzleDoorOpen = true;
          sound.doorRumble();
          this.puzzleMessage = 'EXIT DOOR OPENED! WALK RIGHT TO STEP OUTSIDE!';
        } else {
          this.puzzleMessage = `ORB #${nearSw.num} ACTIVATED! NEXT: ORB #${order[this.sallyPuzzleStep]}`;
        }
      } else {
        sound.wrongBuzz();
        this.sallyPuzzleStep = 0;
        for (const sw of this.puzzleSwitches) {
          sw.activated = false;
          const m = sw.orb.material as THREE.MeshStandardMaterial;
          m.color.setHex(0xef4444);
          m.emissive.setHex(0xb91c1c);
          sw.light.color.setHex(0xef4444);
        }
        this.puzzleMessage = 'WRONG ORDER! MUST ACTIVATE 3 -> 1 -> 4 -> 2!';
      }
      this.emit();
      return;
    }

    if (
      this.screen === 'SALLY_SOLO_BOSS_1' ||
      this.screen === 'SALLY_SOLO_BOSS_2' ||
      this.screen === 'CS_DUO_SALLY_BOSS_1' ||
      this.screen === 'CS_DUO_SALLY_BOSS_2' ||
      this.screen === 'CS_DUO_TEAM_BOSS_EXE' ||
      this.screen === 'AS_DUO_SALLY_BOSS_EXE' ||
      this.screen === 'AS_DUO_TEAM_BOSS_CREAM'
    ) {
      if (this.hammerSwingTimer <= 0.05) {
        this.hammerSwingTimer = 0.28;
        this.hammerHitDone = false;
        sound.swordSlash();
        if (this.screen === 'CS_DUO_TEAM_BOSS_EXE') {
          sound.creamStrike();
        } else if (this.screen === 'AS_DUO_TEAM_BOSS_CREAM') {
          sound.hammerSwing();
        }
      }
      return;
    }

    if (
      this.screen === 'TRIO_BOSS_1_VOID' ||
      this.screen === 'TRIO_BOSS_2_NGH' ||
      this.screen === 'TRIO_BOSS_3_FINALE'
    ) {
      this.triggerTrioAttack();
    }
  }

  public setShield(pressed: boolean) {
    const canTrioShield =
      this.screen === 'TRIO_BOSS_1_VOID' ||
      (this.screen === 'TRIO_BOSS_3_FINALE' && this.trioActiveChar === 2);
    if (
      this.screen !== 'SALLY_SOLO_BOSS_1' &&
      this.screen !== 'SALLY_SOLO_BOSS_2' &&
      this.screen !== 'CS_DUO_SALLY_BOSS_1' &&
      this.screen !== 'CS_DUO_SALLY_BOSS_2' &&
      this.screen !== 'CS_DUO_TEAM_BOSS_EXE' &&
      this.screen !== 'AS_DUO_SALLY_BOSS_EXE' &&
      this.screen !== 'AS_DUO_TEAM_BOSS_CREAM' &&
      !canTrioShield
    ) {
      if (this.shieldActive) {
        this.shieldActive = false;
        this.emit();
      }
      return;
    }
    if (this.shieldActive !== pressed) {
      this.shieldActive = pressed;
      this.emit();
    }
  }

  private buildSnowForestEnvironment(floorCenterX: number, addFloorGroup: boolean) {
    const sky = this.trackTex(texSky('#020617', '#0f172a', '#1e293b'));
    this.scene.background = sky;
    this.scene.fog = new THREE.FogExp2(0x0b1528, 0.025);

    const amb = new THREE.AmbientLight(0xcbd5e1, 0.72);
    const moon = new THREE.DirectionalLight(0xe0f2fe, 1.45);
    moon.position.set(-8, 22, 14);
    this.levelGroup.add(amb, moon);

    const floorGrp = new THREE.Group();
    const snowTex = this.trackTex(texChecker('#e2e8f0', '#cbd5e1', 4));
    snowTex.repeat.set(18, 4);
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(56, 22),
      new THREE.MeshStandardMaterial({ map: snowTex, roughness: 0.82 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.x = floorCenterX;
    floorGrp.add(ground);

    const earth = new THREE.Mesh(
      new THREE.BoxGeometry(56, 2.2, 8),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9 }),
    );
    earth.position.set(floorCenterX, -1.11, 0);
    floorGrp.add(earth);
    this.levelGroup.add(floorGrp);
    if (addFloorGroup) this.forestFloorGroup = floorGrp;

    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3b1f0e, roughness: 0.9 });
    const pineMat = new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.78 });
    const snowCapMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.65 });
    for (let x = floorCenterX - 18; x <= floorCenterX + 18; x += 4.5) {
      const z = -4.2 - Math.abs(Math.sin(x * 1.4)) * 3.2;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 3.0, 8), trunkMat);
      trunk.position.set(x, 1.5, z);
      const cone1 = new THREE.Mesh(new THREE.ConeGeometry(1.55, 3.2, 10), pineMat);
      cone1.position.set(x, 3.8, z);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.5, 10), snowCapMat);
      cap.position.set(x, 5.2, z);
      this.levelGroup.add(trunk, cone1, cap);
    }

    const snowCount = 440;
    const pos = new Float32Array(snowCount * 3);
    for (let i = 0; i < snowCount; i++) {
      pos[i * 3] = floorCenterX + (Math.random() - 0.5) * 44;
      pos[i * 3 + 1] = Math.random() * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const snow = new THREE.Points(
      geo,
      new THREE.PointsMaterial({ color: 0xf8fafc, size: 0.14, transparent: true, opacity: 0.9 }),
    );
    this.levelGroup.add(snow);
    this.animatedProps.push({ type: 'snow', mesh: snow });
  }

  private startAmySoloExitCutscene() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.screen = 'AMY_SOLO_EXIT_CUTSCENE';
    this.soloExitTimer = 0;
    this.soloExitPhase = 'door';
    this.stagePrompt = 'AMY WALKED OUT THROUGH THE SECRET EXIT DOOR...';
    this.playerX = -2.2;
    this.playerY = 0;
    this.facing = 1;

    this.buildSnowForestEnvironment(6, false);

    // Stone puzzle exit doorway on left threshold (x = -0.5) opening into snow outside
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8 });
    const leftRoomFloor = new THREE.Mesh(
      new THREE.BoxGeometry(7, 0.25, 8),
      new THREE.MeshStandardMaterial({ color: 0x1e1b2e, roughness: 0.7 }),
    );
    leftRoomFloor.position.set(-4.0, 0.05, 0);
    const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.9, 5.4, 3.8), stoneMat);
    frameL.position.set(-0.5, 2.7, -2.2);
    const frameR = new THREE.Mesh(new THREE.BoxGeometry(0.9, 5.4, 3.8), stoneMat);
    frameR.position.set(-0.5, 2.7, 2.2);
    const topArch = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 5.4), stoneMat);
    topArch.position.set(-0.5, 5.5, 0);
    const openedDoor = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 4.4, 2.8),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 }),
    );
    openedDoor.position.set(-0.5, 6.2, 0);
    this.levelGroup.add(leftRoomFloor, frameL, frameR, topArch, openedDoor);

    this.playerMesh = buildAmy();
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(-1.5, 2.85, 10.6);
    this.camera.lookAt(0, 1.45, 0);
    sound.wind();
    this.emit();
  }

  private startAmySoloForestIntro() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.screen = 'AMY_SOLO_FOREST_INTRO';
    this.stagePrompt = '';
    this.forestIntroIndex = 0;
    this.forestApproachDone = false;
    this.playerX = -5.5;
    this.playerY = 0;
    this.facing = 1;
    this.bossX = 11.5;

    this.buildSnowForestEnvironment(0, true);

    this.playerMesh = buildAmy();
    this.playerMesh.position.set(this.playerX, 0, 0);
    const au = this.playerMesh.userData as CharacterUserData;
    if (au?.hammerGroup) au.hammerGroup.visible = true;
    this.levelGroup.add(this.playerMesh);

    this.sallyExeMesh = buildSallyExe();
    this.sallyExeMesh.position.set(this.bossX, 0, 0);
    this.sallyExeMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.sallyExeMesh);

    this.camera.position.set(0, 2.8, 12.2);
    this.camera.lookAt(0, 1.45, 0);
    sound.wind();
    this.emit();
  }

  public advanceForestIntro() {
    if (this.screen === 'AMY_SOLO_FOREST_INTRO') {
      sound.tone(560, 0.06, 'triangle', 0.1);
      if (this.forestIntroIndex + 1 < SALLY_BOSS_INTRO_BEATS.length) {
        this.forestIntroIndex++;
        this.emit();
      } else {
        this.startAmySoloBoss1(false);
      }
      return;
    }
    if (this.screen === 'AC_DUO_SALLY_INTRO') {
      sound.tone(560, 0.06, 'triangle', 0.1);
      if (this.forestIntroIndex + 1 < SALLY_BOSS_INTRO_BEATS.length) {
        this.forestIntroIndex++;
        this.emit();
      } else {
        this.startAcDuoAmyBoss1(false);
      }
      return;
    }
    if (this.screen === 'CREAM_SOLO_CHEESE_INTRO') {
      sound.cheeseChirp();
      if (this.forestIntroIndex + 1 < CREAM_CHEESE_BEATS.length) {
        this.forestIntroIndex++;
        this.emit();
      } else {
        this.startCreamSoloBoss1(false);
      }
      return;
    }
    if (this.screen === 'AC_DUO_CHEESE_INTRO') {
      sound.cheeseChirp();
      if (this.forestIntroIndex + 1 < CREAM_CHEESE_BEATS.length) {
        this.forestIntroIndex++;
        this.emit();
      } else {
        this.startAcDuoCreamBoss1(false);
      }
      return;
    }
    if (this.screen === 'CREAM_SOLO_VOID_INTRO') {
      sound.tone(420, 0.08, 'sawtooth', 0.09);
      if (this.forestIntroIndex + 1 < CREAM_VOID_BEATS.length) {
        this.forestIntroIndex++;
        this.emit();
      } else {
        this.startCreamSoloBoss2(false);
      }
      return;
    }
    if (this.screen === 'SALLY_SOLO_DUO_INTRO') {
      sound.tone(460, 0.07, 'triangle', 0.1);
      if (this.forestIntroIndex + 1 < SALLY_DUO_INTRO_BEATS.length) {
        this.forestIntroIndex++;
        this.emit();
      } else {
        this.startSallySoloBoss1(false);
      }
      return;
    }
    if (this.screen === 'SALLY_SOLO_EXE_INTRO' && this.sallyExeCutPhase === 'dialogue') {
      sound.tone(420, 0.08, 'sawtooth', 0.09);
      if (this.forestIntroIndex + 1 < SALLY_EXE_INTRO_BEATS.length) {
        this.forestIntroIndex++;
        this.emit();
      } else {
        this.startSallySoloBoss2(false);
      }
      return;
    }
    if (this.screen === 'AC_DUO_CREAM_VOID_ARRIVAL') {
      if (this.acDuoVoidPhase === 'pre_dialogue') {
        sound.tone(420, 0.08, 'sawtooth', 0.09);
        if (this.forestIntroIndex + 1 < AC_DUO_VOID_PRE_BEATS.length) {
          this.forestIntroIndex++;
          this.emit();
        } else {
          this.acDuoVoidPhase = 'warp_appear';
          this.acDuoVoidTimer = 0;
          if (this.warpRingGroup) {
            this.warpRingGroup.visible = true;
            this.warpRingGroup.scale.setScalar(0.05);
          }
          sound.teleport();
          this.stagePrompt = 'A GOLDEN WARP RING OPENED BEHIND CREAM!';
          this.emit();
        }
      } else if (this.acDuoVoidPhase === 'post_dialogue') {
        sound.tone(540, 0.07, 'triangle', 0.1);
        if (this.forestIntroIndex + 1 < AC_DUO_VOID_POST_BEATS.length) {
          this.forestIntroIndex++;
          this.emit();
        } else {
          this.startAcDuoTeamBossExe(false);
        }
      } else if (this.acDuoVoidPhase === 'amy_dead_dialogue') {
        sound.tone(420, 0.08, 'sawtooth', 0.09);
        if (this.forestIntroIndex + 1 < AC_DUO_VOID_AMY_DEAD_BEATS.length) {
          this.forestIntroIndex++;
          this.emit();
        } else {
          this.acDuoVoidPhase = 'cream_killed';
          this.acDuoVoidTimer = 0;
          sound.scream();
          sound.staticBurst();
          this.flash(0.95, 170);
          this.setStatic(0.92);
          this.stagePrompt = 'NO WARP RING CAME — SONIC.EXE STRUCK CREAM DOWN!';
          this.emit();
        }
      }
      return;
    }
    if (this.screen === 'AC_DUO_SALLY_ARRIVAL' && this.acDuoSallyArrPhase === 'dialogue') {
      sound.tone(480, 0.07, 'triangle', 0.1);
      if (this.forestIntroIndex + 1 < AC_DUO_SALLY_ARRIVAL_BEATS.length) {
        this.forestIntroIndex++;
        this.emit();
      } else {
        this.startAcDuoTeamBossSally(false);
      }
      return;
    }
    if (this.screen === 'CS_DUO_CHEESE_INTRO') {
      sound.cheeseChirp();
      if (this.forestIntroIndex + 1 < CREAM_CHEESE_BEATS.length) {
        this.forestIntroIndex++;
        this.emit();
      } else {
        this.startCsDuoCreamBoss1(false);
      }
      return;
    }
    if (this.screen === 'CS_DUO_SALLY_AMY_INTRO' && this.forestApproachDone) {
      sound.tone(460, 0.07, 'triangle', 0.1);
      const beats =
        this.csDuoFallenEarly === 'cream' ? SALLY_DUO_INTRO_BEATS : CS_DUO_SALLY_AMY_BEATS;
      if (this.forestIntroIndex + 1 < beats.length) {
        this.forestIntroIndex++;
        this.emit();
      } else {
        this.startCsDuoSallyBoss1(false);
      }
      return;
    }
    if (this.screen === 'CS_DUO_SALLY_EXE_INTRO' && this.sallyExeCutPhase === 'dialogue') {
      sound.tone(420, 0.08, 'sawtooth', 0.09);
      if (this.forestIntroIndex + 1 < CS_DUO_SALLY_EXE_BEATS.length) {
        this.forestIntroIndex++;
        this.emit();
      } else {
        this.startCsDuoSallyBoss2(false);
      }
      return;
    }
    if (this.screen === 'CS_DUO_VOID_REUNION') {
      if (this.csDuoVoidPhase === 'reunion_dialogue') {
        sound.tone(540, 0.07, 'triangle', 0.1);
        if (this.forestIntroIndex + 1 < CS_DUO_REUNION_BEATS.length) {
          this.forestIntroIndex++;
          this.emit();
        } else {
          this.csDuoVoidPhase = 'exe_appear';
          this.csDuoVoidTimer = 0;
          if (this.exeMesh) {
            this.exeMesh.visible = true;
            this.exeMesh.scale.setScalar(0.1);
          }
          sound.teleport();
          this.flash(0.65, 130);
          this.stagePrompt = 'SONIC.EXE APPEARED IN FRONT OF SALLY & CREAM!';
          this.emit();
        }
      } else if (this.csDuoVoidPhase === 'exe_dialogue') {
        sound.tone(420, 0.08, 'sawtooth', 0.09);
        if (this.forestIntroIndex + 1 < CS_DUO_EXE_VOID_BEATS.length) {
          this.forestIntroIndex++;
          this.emit();
        } else {
          this.startCsDuoTeamBossExe(false);
        }
      }
      return;
    }
    if (this.screen === 'AS_DUO_KIND_AND_FAIR_INTRO') {
      sound.tone(587.33, 0.07, 'triangle', 0.1);
      if (this.forestIntroIndex + 1 < AS_DUO_KIND_FAIR_BEATS.length) {
        this.forestIntroIndex++;
        this.emit();
      } else {
        this.startAsDuoKindAndFairRun(false);
      }
      return;
    }
    if (this.screen === 'AS_DUO_SALLY_FOG_INTRO' && this.asDuoSallyFogPhase === 'dialogue') {
      sound.tone(420, 0.08, 'sawtooth', 0.09);
      if (this.forestIntroIndex + 1 < AS_DUO_SALLY_EXE_BEATS.length) {
        this.forestIntroIndex++;
        this.emit();
      } else {
        this.startAsDuoSallyBossExe(false);
      }
      return;
    }
    if (this.screen === 'AS_DUO_SALLY_AMBUSH_FAIL' && this.asDuoSallyFailPhase === 'dialogue') {
      sound.tone(420, 0.08, 'sawtooth', 0.09);
      if (this.forestIntroIndex + 1 < AS_DUO_AMY_EARLY_FAIL_BEATS.length) {
        this.forestIntroIndex++;
        this.emit();
      } else {
        this.asDuoSallyFailPhase = 'spindash_prep';
        this.asDuoSallyFailTimer = 0;
        if (this.exeMesh) this.setSpinBallMode(this.exeMesh, true);
        if (this.creamExeMesh) this.setSpinBallMode(this.creamExeMesh, true);
        sound.spinDashRev();
        this.stagePrompt = 'SONIC.EXE & CREAM.EXE CURLED INTO SPINNING BALLS!!';
        this.emit();
      }
      return;
    }
    if (this.screen === 'AS_DUO_AMY_AMBUSH_FAIL' && this.asDuoAmyFailPhase === 'dialogue') {
      sound.tone(420, 0.08, 'sawtooth', 0.09);
      if (this.forestIntroIndex + 1 < AS_DUO_SALLY_EARLY_FAIL_BEATS.length) {
        this.forestIntroIndex++;
        this.emit();
      } else {
        this.asDuoAmyFailPhase = 'cream_drop_ball';
        this.asDuoAmyFailTimer = 0;
        this.bossY = 9.2;
        if (this.creamExeMesh) {
          this.creamExeMesh.visible = true;
          this.setSpinBallMode(this.creamExeMesh, true);
          this.creamExeMesh.position.set(this.playerX, this.bossY, 0);
        }
        sound.spinDashRev();
        this.stagePrompt = 'CREAM.EXE DROPPED FROM ABOVE AS A SPINNING BALL!!';
        this.emit();
      }
      return;
    }
    if (this.screen === 'AS_DUO_REUNION_CUTSCENE') {
      if (this.asDuoReunionPhase === 'reunion_dialogue') {
        sound.tone(540, 0.07, 'triangle', 0.1);
        if (this.forestIntroIndex + 1 < AS_DUO_REUNION_BEATS.length) {
          this.forestIntroIndex++;
          this.emit();
        } else {
          this.asDuoReunionPhase = 'cream_rush';
          this.asDuoReunionTimer = 0;
          this.bossX = 12.5;
          if (this.creamExeMesh) {
            this.creamExeMesh.visible = true;
            this.setSpinBallMode(this.creamExeMesh, true);
            this.creamExeMesh.position.set(this.bossX, 0, 0);
          }
          sound.spinDashRev();
          this.stagePrompt = 'CREAM.EXE CHARGED THROUGH THE FOG AS A SPINNING BALL!';
          this.emit();
        }
      } else if (this.asDuoReunionPhase === 'cream_mid_dialogue') {
        sound.tone(460, 0.07, 'triangle', 0.1);
        if (this.forestIntroIndex + 1 < AS_DUO_CREAM_MID_BEATS.length) {
          this.forestIntroIndex++;
          this.emit();
        } else {
          this.asDuoReunionPhase = 'sally_jump_over';
          this.asDuoReunionTimer = 0;
          sound.jump();
          this.stagePrompt = 'CREAM.EXE LUNGED AT SALLY — SALLY LEAPT OVER TO AMY!';
          this.emit();
        }
      } else if (this.asDuoReunionPhase === 'side_by_side_dialogue') {
        sound.tone(540, 0.07, 'triangle', 0.1);
        if (this.forestIntroIndex + 1 < AS_DUO_SIDE_BY_SIDE_BEATS.length) {
          this.forestIntroIndex++;
          this.emit();
        } else {
          this.startAsDuoTeamBossCream(false);
        }
      }
      return;
    }
    if (this.screen === 'NASTY_PARADISE_SALLY_CUTSCENE') {
      if (this.npSallyCutPhase === 'pre_dialogue') {
        sound.tone(540, 0.07, 'triangle', 0.1);
        if (this.forestIntroIndex + 1 < NASTY_PARADISE_CREAM_SALLY_BEATS.length) {
          this.forestIntroIndex++;
          this.emit();
        } else {
          this.npSallyCutPhase = 'rainbow_glitch';
          this.npSallyCutTimer = 0;
          this.npSallyGlitching = true;
          sound.glitchBurst();
          this.flash(0.5, 110);
          this.stagePrompt = 'SALLY GLITCHED OUT — TURNING RAINBOW!!';
          this.emit();
        }
      } else if (this.npSallyCutPhase === 'sally_what_the') {
        sound.tone(420, 0.08, 'sawtooth', 0.09);
        if (this.forestIntroIndex + 1 < NASTY_PARADISE_RAINBOW_SALLY_BEATS.length) {
          this.forestIntroIndex++;
          this.emit();
        } else {
          this.npSallyCutPhase = 'fade_black';
          this.npSallyCutTimer = 0;
          sound.stopAll();
          this.emit();
        }
      }
      return;
    }
    if (this.screen === 'CREAM_MEADOW_RETURN' && this.creamReturnPhase === 'dialogue') {
      sound.tone(540, 0.07, 'triangle', 0.1);
      if (this.forestIntroIndex + 1 < CREAM_MEADOW_RETURN_BEATS.length) {
        this.forestIntroIndex++;
        this.emit();
      } else {
        this.screen = 'PLAYING';
        this.eventTriggered = false;
        this.stagePrompt = 'HEAD RIGHT [▶] TOWARD THE MIRROR CONSERVATORY';
        this.emit();
      }
    }
  }

  public advanceNastyParadiseDialogue() {
    if (this.screen !== 'NASTY_PARADISE_PLAY' || !this.npDialogueActive) return;
    sound.tone(540, 0.06, 'triangle', 0.1);
    if (this.npDialogueIndex + 1 < NASTY_PARADISE_OPEN_LINES.length) {
      this.npDialogueIndex++;
      this.emit();
    } else {
      this.npDialogueActive = false;
      this.emit();
    }
  }

  public triggerNastyParadiseJump() {
    if (this.screen !== 'NASTY_PARADISE_PLAY' || !this.playerMesh) return;
    const groundY = this.playerX < 12 ? 3.4 : 0;
    if (this.playerY <= groundY + 0.08 && this.playerVy <= 0.1) {
      this.playerVy = 13.8;
      sound.jump();
    }
  }

  public startAmySoloBoss1(freshScene: boolean) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;

    if (freshScene || !this.playerMesh || !this.sallyExeMesh) {
      this.clearLevel();
      this.buildSnowForestEnvironment(0, true);

      this.playerX = -5.5;
      this.playerY = 0;
      this.playerVy = 0;
      this.facing = 1;
      this.playerMesh = buildAmy();
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.levelGroup.add(this.playerMesh);

      this.bossX = 5.2;
      this.sallyExeMesh = buildSallyExe();
      this.sallyExeMesh.position.set(this.bossX, 0, 0);
      this.sallyExeMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.sallyExeMesh);
    }

    const au = this.playerMesh.userData as CharacterUserData;
    if (au?.hammerGroup) au.hammerGroup.visible = true;

    // Hammer swing FX crescent + Sally crimson sword wave
    if (!this.hammerWaveMesh) {
      this.hammerWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.95, 0.14, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.85 }),
      );
      this.hammerWaveMesh.visible = false;
      this.levelGroup.add(this.hammerWaveMesh);
    }
    if (!this.sallyWaveMesh) {
      this.sallyWaveMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 1.35, 0.9),
        new THREE.MeshBasicMaterial({ color: 0xef4444 }),
      );
      this.sallyWaveMesh.visible = false;
      this.levelGroup.add(this.sallyWaveMesh);
    }

    this.screen = 'AMY_SOLO_BOSS_1';
    this.lastSoloBoss = 'boss1';
    this.amyHp = 5;
    this.amyMaxHp = 5;
    this.amyInvuln = 0;
    this.bossHp = 6;
    this.bossMaxHp = 6;
    this.bossY = 0;
    this.bossFacing = -1;
    this.bossState = 'guard';
    this.bossStateTimer = 1.15;
    this.sallyWaveActive = false;
    this.hammerSwingTimer = 0;
    this.hammerHitDone = false;
    this.bossStatusText = 'SHE GUARDS WITH HER SHIELD! HIT HER BACK OR AFTER HER LUNGE!';

    sound.sallyBossMusic();
    this.emit();
  }

  private damageAmy(from: 'boss1' | 'boss2') {
    this.amyHp = Math.max(0, this.amyHp - 1);
    this.amyInvuln = 1.25;
    sound.staticBurst();
    this.flash(0.75, 140);
    if (this.amyHp <= 0) {
      if (this.screen === 'AC_DUO_AMY_BOSS_1' || this.screen === 'AC_DUO_AMY_BOSS_2') {
        this.startAcDuoContinue(from === 'boss1' ? 'amy_sally' : 'amy_pit');
      } else {
        this.triggerAmySoloKO(from);
      }
      return;
    }
    this.emit();
  }

  private applySoloBossDamage(from: 'boss1' | 'boss2') {
    this.bossHp = Math.max(0, this.bossHp - 1);
    sound.kickImpact();
    this.flash(0.55, 110);

    if (from === 'boss1') {
      this.bossX = Math.max(-9.2, Math.min(9.2, this.bossX + this.facing * 2.2));
      if (this.bossHp <= 0) {
        if (this.screen === 'AC_DUO_AMY_BOSS_1') {
          if (this.acDuoFallenEarly === 'cream') {
            this.startAcDuoAmyAmbushFail();
          } else {
            this.startAcDuoPitCutscene();
          }
        } else {
          this.startAmySoloPitCutscene();
        }
        return;
      }
      this.bossState = 'guard';
      this.bossStateTimer = this.bossHp <= 3 ? 0.85 : 1.15;
      this.bossStatusText =
        this.bossHp <= 3 ? 'DIRECT HIT! SHE IS ENRAGED!' : 'DIRECT HIT! KEEP GOING!';
      this.emit();
    } else {
      if (this.bossHp <= 0) {
        this.pitHazards.forEach((hz) => this.levelGroup.remove(hz.mesh));
        this.pitHazards = [];
        if (this.pitTelegraphMesh) this.pitTelegraphMesh.visible = false;
        sound.stopAll();
        sound.pitExplosion();
        this.flash(0.9, 180);
        if (this.screen === 'AC_DUO_AMY_BOSS_2') {
          this.startAcDuoAmyWarpCatch();
        } else {
          this.whiteFlashOpacity = 0;
          this.whiteFlashFading = false;
          this.whiteFadeMode = 'in_to_ending';
          this.bossStatusText = 'SONIC.EXE VANQUISHED!';
          this.emit();
        }
        return;
      }
      this.pitRound = Math.min(5, this.pitRound + 1);
      this.pitDropsDone = 0;
      this.pitSubPhase = 'rise';
      this.bossStateTimer = 0.85;
      this.bossStatusText = `DIRECT HIT! ROUND ${this.pitRound}/5 INCOMING — MUCH FASTER!`;
      this.emit();
    }
  }

  private triggerAmySoloKO(from: 'boss1' | 'boss2') {
    this.lastSoloBoss = from;
    this.startSoloContinue('amy', from);
  }

  public retrySoloBoss() {
    if (this.lastSoloBoss === 'boss1') {
      this.startAmySoloBoss1(true);
    } else {
      this.startAmySoloBoss2(false);
    }
  }

  private startSoloContinue(victim: 'amy' | 'cream' | 'sally', stage: 'boss1' | 'boss2') {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.soloFailVictim = victim;
    this.soloFailStage = stage;
    this.soloContinueCountdown = 10;
    this.soloContinueAccum = 0;
    this.worstBlackOpacity = 0;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;

    this.scene.background = new THREE.Color(0x050107);
    this.scene.fog = new THREE.FogExp2(0x0b0109, 0.055);

    const amb = new THREE.AmbientLight(0xfda4af, 0.42);
    const spotColor = victim === 'amy' ? 0xfb7185 : victim === 'cream' ? 0xfbbf24 : 0x38bdf8;
    const spot = new THREE.PointLight(spotColor, 4.2, 16);
    spot.position.set(0, 4.8, 2.5);
    const rim = new THREE.DirectionalLight(0xef4444, 1.0);
    rim.position.set(-4, 5, -5);
    this.levelGroup.add(amb, spot, rim);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(22, 36),
      new THREE.MeshStandardMaterial({ color: 0x140b18, roughness: 0.85, metalness: 0.15 }),
    );
    floor.rotation.x = -Math.PI / 2;
    this.levelGroup.add(floor);

    // 3D character model collapsed / lying down under the Continue spotlight
    this.playerMesh = victim === 'amy' ? buildAmy() : victim === 'cream' ? buildCream() : buildSally();
    this.setSpinBallMode(this.playerMesh, false);
    this.playerMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
    this.playerMesh.position.set(0.55, 0.48, 0);
    if (victim === 'amy') {
      const au = this.playerMesh.userData as CharacterUserData;
      if (au?.hammerGroup) au.hammerGroup.visible = true;
    } else if (victim === 'sally') {
      const su = this.playerMesh.userData as CharacterUserData;
      if (su?.swordGroup) su.swordGroup.visible = true;
      if (su?.shieldGroup) su.shieldGroup.visible = true;
    }
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(0, 2.35, 6.9);
    this.camera.lookAt(0, 0.45, 0);

    this.screen = victim === 'amy' ? 'AMY_SOLO_KO' : victim === 'cream' ? 'CREAM_SOLO_KO' : 'SALLY_SOLO_KO';
    sound.continueMusic();
    this.emit();
  }

  public confirmSoloContinue() {
    if (
      this.screen !== 'AMY_SOLO_KO' &&
      this.screen !== 'CREAM_SOLO_KO' &&
      this.screen !== 'SALLY_SOLO_KO' &&
      this.screen !== 'AC_DUO_KO' &&
      this.screen !== 'CS_DUO_KO' &&
      this.screen !== 'AS_DUO_KO' &&
      this.screen !== 'TRIO_KO'
    ) {
      return;
    }
    sound.continueConfirm();
    this.flash(0.75, 160);
    if (this.screen === 'TRIO_KO' || this.soloFailVictim === 'trio') {
      this.retryTrioStage();
    } else if (this.screen === 'AS_DUO_KO' || this.soloFailVictim === 'amy_sally') {
      this.retryAsDuoStage();
    } else if (this.screen === 'CS_DUO_KO' || this.soloFailVictim === 'cream_sally') {
      this.retryCsDuoBoss();
    } else if (this.screen === 'AC_DUO_KO' || this.soloFailVictim === 'amy_cream') {
      this.retryAcDuoBoss();
    } else if (this.soloFailVictim === 'amy') {
      this.retrySoloBoss();
    } else if (this.soloFailVictim === 'cream') {
      this.retryCreamSoloBoss();
    } else {
      this.retrySallySoloBoss();
    }
  }

  public giveUpSoloContinue() {
    if (
      this.screen !== 'AMY_SOLO_KO' &&
      this.screen !== 'CREAM_SOLO_KO' &&
      this.screen !== 'SALLY_SOLO_KO' &&
      this.screen !== 'AC_DUO_KO' &&
      this.screen !== 'CS_DUO_KO' &&
      this.screen !== 'AS_DUO_KO' &&
      this.screen !== 'TRIO_KO'
    ) {
      return;
    }
    this.handleSoloOrDuoGiveUp();
  }

  private handleSoloOrDuoGiveUp() {
    if (this.screen === 'AC_DUO_KO') {
      if (this.acDuoLastBoss === 'cream_cheese') {
        // Cream died before meeting Amy -> Amy fights Sally.exe, then gets ambushed by Sonic.exe
        this.acDuoFallenEarly = 'cream';
        this.startAcDuoAmyTransition();
        return;
      }
      if (
        (this.acDuoLastBoss === 'amy_sally' || this.acDuoLastBoss === 'amy_pit') &&
        this.acDuoFallenEarly !== 'cream'
      ) {
        // Amy died before meeting Cream -> Cream dialogues Sonic.exe in the Red Void and is killed off
        this.acDuoFallenEarly = 'amy';
        this.startAcDuoCreamVoidArrival(true);
        return;
      }
    }
    if (this.screen === 'CS_DUO_KO') {
      if (this.csDuoLastBoss === 'cream_cheese') {
        // Cream died -> Sally stops in fog and meets Amy.exe & Cream.exe, then Sonic.exe finishes her off
        this.csDuoFallenEarly = 'cream';
        this.startCsDuoSallyTransition();
        return;
      }
      if (
        (this.csDuoLastBoss === 'sally_amy' || this.csDuoLastBoss === 'sally_exe') &&
        this.csDuoFallenEarly !== 'cream'
      ) {
        // Sally died -> Cream stands alone in Red Void, looks around, Cheese.exe launches very fast -> instant black
        this.csDuoFallenEarly = 'sally';
        this.startCsDuoCreamAmbushFail();
        return;
      }
    }
    if (this.screen === 'AS_DUO_KO') {
      if (this.asDuoLastStage === 'kind_fair' && this.asDuoFallenEarly !== 'sally') {
        // Amy died/gave up before meeting Sally -> Sally walks in fog, EXE appears on right, Cream.exe drops on left, both spin dash her -> instant black
        this.asDuoFallenEarly = 'amy';
        this.startAsDuoSallyAmbushFail();
        return;
      }
      if (this.asDuoLastStage === 'sally_exe' && this.asDuoFallenEarly !== 'amy') {
        // Sally died/gave up before Amy arrived -> Amy comes to forest, sees Sally body & floating Sonic.exe, dialogue -> Cream.exe drops from above onto Amy as a spinning ball -> instant black
        this.asDuoFallenEarly = 'sally';
        this.startAsDuoAmyAmbushFail();
        return;
      }
    }
    if (this.screen === 'TRIO_KO') {
      if (this.trioFailStage === 'corridor') {
        // Sally died in the black corridor -> Amy walks Red Void, meets Cream, no Warp Ring comes, Sally.EXE drops on Amy & EXE kills Cream -> FAILED DUO
        this.startTrioAmyVoidWalk(true);
        return;
      }
      if (this.trioFailStage === 'boss2') {
        // Boss 2 Night Green Hill give up -> Amy & Sally dead on grass, Cream shocked -> EXE kills Cream -> Boys drop behind EXE -> EXE kills Tails & Knuckles -> Robotnik chat -> EXE kills Robotnik -> FAILED TRIO
        this.startTrioBoss2FailCutscene();
        return;
      }
    }
    this.startSoloFailCutscene();
  }

  private finishAsDuoEarlyFail(fallen: 'amy' | 'sally') {
    this.clearTimers();
    sound.stopAll();
    this.setStatic(0);
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.asDuoFallenEarly = fallen;
    this.screen = 'SOLO_FAIL_CUTSCENE';
    this.soloFailVictim = 'amy_sally';
    this.soloFailFinished = true;
    this.soloFailLunging = false;
    this.worstBlackOpacity = 1;
    this.emit();
  }

  private finishDuoEarlyFail() {
    this.clearTimers();
    sound.stopAll();
    this.setStatic(0);
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.screen = 'SOLO_FAIL_CUTSCENE';
    this.soloFailVictim = 'amy_cream';
    this.soloFailFinished = true;
    this.soloFailLunging = false;
    this.worstBlackOpacity = 1;
    this.emit();
  }

  private finishCsDuoEarlyFail() {
    this.clearTimers();
    sound.stopAll();
    this.setStatic(0);
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.screen = 'SOLO_FAIL_CUTSCENE';
    this.soloFailVictim = 'cream_sally';
    this.soloFailFinished = true;
    this.soloFailLunging = false;
    this.worstBlackOpacity = 1;
    this.emit();
  }

  public startSoloFailCutscene() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.soloFailIndex = 0;
    this.soloFailFinished = false;
    this.soloFailLunging = false;
    this.soloFailTimer = 0;
    this.worstBlackOpacity = 0;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.screen = 'SOLO_FAIL_CUTSCENE';

    if (
      (this.soloFailVictim === 'sally' ||
        (this.soloFailVictim === 'cream_sally' && this.csDuoFallenEarly === 'cream')) &&
      this.soloFailStage === 'boss1'
    ) {
      this.scene.background = new THREE.Color(0x27303b);
      this.scene.fog = new THREE.FogExp2(0x334155, 0.085);
    } else {
      this.scene.background = new THREE.Color(0x080107);
      this.scene.fog = new THREE.FogExp2(0x16020d, 0.042);
    }

    const amb = new THREE.AmbientLight(0xfca5a5, 0.45);
    const keyLight = new THREE.DirectionalLight(0xef4444, 1.45);
    keyLight.position.set(4, 10, 8);
    this.levelGroup.add(amb, keyLight);

    const floorColor =
      this.soloFailVictim === 'amy' ||
      (this.soloFailVictim === 'amy_cream' && this.acDuoFallenEarly === 'cream')
        ? this.soloFailStage === 'boss1'
          ? 0x1e293b
          : 0x1c0711
        : this.soloFailVictim === 'cream'
          ? this.soloFailStage === 'boss1'
            ? 0x26091f
            : 0x180205
          : this.soloFailVictim === 'amy_cream'
            ? 0x180205
            : this.soloFailVictim === 'cream_sally'
              ? this.csDuoFallenEarly === 'cream'
                ? 0x050507
                : 0x180205
              : this.soloFailStage === 'boss1'
                ? 0x050507
                : 0x0f172a;
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(60, 22),
      new THREE.MeshStandardMaterial({ color: floorColor, roughness: 0.85 }),
    );
    floor.rotation.x = -Math.PI / 2;
    this.levelGroup.add(floor);

    if (
      (this.soloFailVictim === 'cream' && this.soloFailStage === 'boss2') ||
      (this.soloFailVictim === 'amy_cream' && this.acDuoFallenEarly !== 'cream') ||
      (this.soloFailVictim === 'cream_sally' && this.csDuoFallenEarly !== 'cream')
    ) {
      for (const px of [-7.5, -4.0, 4.0, 7.5]) {
        const pillar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.65, 0.85, 11, 10),
          new THREE.MeshStandardMaterial({ color: 0x1e0409, roughness: 0.7 }),
        );
        pillar.position.set(px, 5.5, -4.5);
        this.levelGroup.add(pillar);
      }
    } else if (
      (this.soloFailVictim === 'amy' && this.soloFailStage === 'boss1') ||
      (this.soloFailVictim === 'amy_cream' && this.acDuoFallenEarly === 'cream') ||
      ((this.soloFailVictim === 'sally' || this.soloFailVictim === 'cream_sally') &&
        this.soloFailStage === 'boss1')
    ) {
      const tMat = new THREE.MeshStandardMaterial({
        color:
          this.soloFailVictim === 'sally' || this.soloFailVictim === 'cream_sally'
            ? 0x030305
            : 0x27150a,
        roughness: 0.9,
      });
      for (const tx of [-7, -4.5, 4.5, 7.5]) {
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.36, 4.6, 8), tMat);
        trunk.position.set(tx, 2.3, -4.5);
        this.levelGroup.add(trunk);
      }
    }

    // Collapsed victim(s) lying on the left
    if (this.soloFailVictim === 'amy_cream') {
      this.playerMesh = buildAmy();
      this.setSpinBallMode(this.playerMesh, false);
      this.playerMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.playerMesh.position.set(-1.35, 0.48, this.acDuoFallenEarly === 'cream' ? 0 : -0.35);
      this.levelGroup.add(this.playerMesh);

      if (this.acDuoFallenEarly !== 'cream') {
        this.allyMesh = buildCream();
        this.setSpinBallMode(this.allyMesh, false);
        this.allyMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
        this.allyMesh.position.set(-1.9, 0.46, 0.55);
        this.levelGroup.add(this.allyMesh);
      }

      if (this.acDuoLastBoss === 'cream_cheese') {
        this.cheeseExeMesh = buildCheeseExe();
        this.cheeseExeMesh.position.set(1.3, 1.35, 0);
        this.cheeseExeMesh.rotation.y = Math.PI;
        this.levelGroup.add(this.cheeseExeMesh);
      } else if (this.acDuoLastBoss === 'amy_sally' || this.acDuoLastBoss === 'team_sally') {
        this.sallyExeMesh = buildSallyExe();
        this.sallyExeMesh.position.set(1.75, 0, 0);
        this.sallyExeMesh.rotation.y = Math.PI;
        this.levelGroup.add(this.sallyExeMesh);
      }
      this.exeMesh = buildExe();
      this.exeMesh.position.set(
        this.acDuoLastBoss === 'amy_pit' || this.acDuoLastBoss === 'team_exe' ? 1.75 : 4.0,
        0,
        this.acDuoLastBoss === 'amy_pit' || this.acDuoLastBoss === 'team_exe' ? 0 : -1.3,
      );
      this.exeMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.exeMesh);
    } else if (this.soloFailVictim === 'cream_sally') {
      this.playerMesh = buildSally();
      this.setSpinBallMode(this.playerMesh, false);
      this.playerMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.playerMesh.position.set(-1.35, 0.48, this.csDuoFallenEarly === 'cream' ? 0 : -0.35);
      if (this.csDuoFallenEarly === 'cream') {
        setPitchBlackSilhouette(this.playerMesh, true, false);
      }
      this.levelGroup.add(this.playerMesh);

      if (this.csDuoFallenEarly !== 'cream') {
        this.allyMesh = buildCream();
        this.setSpinBallMode(this.allyMesh, false);
        this.allyMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
        this.allyMesh.position.set(-1.9, 0.46, 0.55);
        this.levelGroup.add(this.allyMesh);
      }

      if (this.csDuoFallenEarly === 'cream') {
        this.amyExeMesh = buildAmyExe();
        this.amyExeMesh.position.set(1.75, 0, -0.3);
        this.amyExeMesh.rotation.y = Math.PI;
        setPitchBlackSilhouette(this.amyExeMesh, true, true);
        this.levelGroup.add(this.amyExeMesh);

        this.creamExeMesh = buildCreamExe();
        this.creamExeMesh.position.set(3.2, 0, 0.55);
        this.creamExeMesh.rotation.y = Math.PI;
        setPitchBlackSilhouette(this.creamExeMesh, true, true);
        this.levelGroup.add(this.creamExeMesh);
      } else {
        this.exeMesh = buildExe();
        this.exeMesh.position.set(1.75, 0, 0);
        this.exeMesh.rotation.y = Math.PI;
        this.levelGroup.add(this.exeMesh);
      }
    } else if (this.soloFailVictim === 'amy_sally') {
      this.playerMesh = buildSally();
      this.setSpinBallMode(this.playerMesh, false);
      this.playerMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.playerMesh.position.set(-1.35, 0.48, -0.35);
      this.levelGroup.add(this.playerMesh);

      this.allyMesh = buildAmy();
      this.setSpinBallMode(this.allyMesh, false);
      this.allyMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.allyMesh.position.set(-1.9, 0.48, 0.55);
      this.levelGroup.add(this.allyMesh);

      this.exeMesh = buildExe();
      this.exeMesh.position.set(1.75, 0, 0);
      this.exeMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.exeMesh);
    } else if (this.soloFailVictim === 'trio') {
      this.trioBoss1KillTimer = 0;
      this.trioBoss1KillFlags = [false, false, false];
      this.buildTrioFailScene();
    } else {
      this.playerMesh =
        this.soloFailVictim === 'amy'
          ? buildAmy()
          : this.soloFailVictim === 'cream'
            ? buildCream()
            : buildSally();
      this.setSpinBallMode(this.playerMesh, false);
      this.playerMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.playerMesh.position.set(-1.35, 0.48, 0);
      if (this.soloFailVictim === 'sally' && this.soloFailStage === 'boss1') {
        setPitchBlackSilhouette(this.playerMesh, true, false);
      }
      this.levelGroup.add(this.playerMesh);

      // Threatening killer(s) standing over her
      if (this.soloFailVictim === 'amy' && this.soloFailStage === 'boss1') {
        this.sallyExeMesh = buildSallyExe();
        this.sallyExeMesh.position.set(1.8, 0, 0);
        this.sallyExeMesh.rotation.y = Math.PI;
        this.levelGroup.add(this.sallyExeMesh);

        this.exeMesh = buildExe();
        this.exeMesh.position.set(4.1, 0, -1.5);
        this.exeMesh.rotation.y = Math.PI;
        poseExeArmsCrossed(this.exeMesh);
        this.levelGroup.add(this.exeMesh);
      } else if (this.soloFailVictim === 'cream' && this.soloFailStage === 'boss1') {
        this.cheeseExeMesh = buildCheeseExe();
        this.cheeseExeMesh.position.set(1.25, 1.35, 0);
        this.cheeseExeMesh.rotation.y = Math.PI;
        this.levelGroup.add(this.cheeseExeMesh);

        this.exeMesh = buildExe();
        this.exeMesh.position.set(4.1, 0, -1.3);
        this.exeMesh.rotation.y = Math.PI;
        poseExeArmsCrossed(this.exeMesh);
        this.levelGroup.add(this.exeMesh);
      } else if (this.soloFailVictim === 'sally' && this.soloFailStage === 'boss1') {
        this.amyExeMesh = buildAmyExe();
        this.amyExeMesh.position.set(1.75, 0, -0.3);
        this.amyExeMesh.rotation.y = Math.PI;
        setPitchBlackSilhouette(this.amyExeMesh, true, true);
        this.levelGroup.add(this.amyExeMesh);

        this.creamExeMesh = buildCreamExe();
        this.creamExeMesh.position.set(3.2, 0, 0.55);
        this.creamExeMesh.rotation.y = Math.PI;
        setPitchBlackSilhouette(this.creamExeMesh, true, true);
        this.levelGroup.add(this.creamExeMesh);
      } else {
        this.exeMesh = buildExe();
        this.exeMesh.position.set(1.75, 0, 0);
        this.exeMesh.rotation.y = Math.PI;
        this.levelGroup.add(this.exeMesh);
      }
    }

    this.camera.position.set(0, 2.4, 7.6);
    this.camera.lookAt(0, 0.9, 0);
    sound.voidSilenceHum();
    sound.scream();
    this.flash(0.7, 140);
    this.emit();
  }

  public advanceSoloFail() {
    if (this.screen !== 'SOLO_FAIL_CUTSCENE' || this.soloFailFinished || this.soloFailLunging) return;
    const beats = this.getCurrentSoloFailBeats();
    sound.tone(420, 0.06, 'triangle', 0.1);
    if (this.soloFailIndex + 1 < beats.length) {
      this.soloFailIndex++;
      this.emit();
      return;
    }

    // Final beat -> enemy lunges -> static & scream -> Failed Solo/Duo/Trio Screen
    const isBoss1TrioKill = this.soloFailVictim === 'trio' && this.trioFailStage === 'boss1';
    this.soloFailLunging = true;
    this.trioBoss1KillTimer = 0;
    this.trioBoss1KillFlags = [false, false, false];
    if (isBoss1TrioKill) {
      sound.spinDashRev();
    } else {
      sound.scream();
    }
    this.flash(0.95, 170);
    this.setStatic(isBoss1TrioKill ? 0.55 : 0.9);
    this.emit();

    this.later(() => {
      if (this.disposed || this.screen !== 'SOLO_FAIL_CUTSCENE') return;
      if (this.exeMesh) this.setSpinBallMode(this.exeMesh, false);
      this.setStatic(0);
      this.soloFailLunging = false;
      this.soloFailFinished = true;
      this.worstBlackOpacity = 0.85;
      sound.stopAll();
      this.emit();
    }, isBoss1TrioKill ? 1550 : 780);
  }

  public retryFailedSoloRoute() {
    if (this.soloFailVictim === 'trio' || this.trioCorridorDuoFailed) {
      this.trioCorridorDuoFailed = false;
      this.trioSallyDeadInCorridor = false;
      this.startTrioRoute();
    } else if (this.soloFailVictim === 'amy_sally') {
      this.startAmySallyDuoRoute();
    } else if (this.soloFailVictim === 'cream_sally') {
      this.startCreamSallyDuoRoute();
    } else if (this.soloFailVictim === 'amy_cream') {
      this.startAmyCreamDuoRoute();
    } else if (this.soloFailVictim === 'amy') {
      this.startAmySoloRoute();
    } else if (this.soloFailVictim === 'cream') {
      this.startCreamSoloRoute();
    } else {
      this.startSallySoloRoute();
    }
  }

  private buildFreefallPitWalls() {
    if (this.pitWallsGroup) return;
    this.scene.background = new THREE.Color(0x060109);
    this.scene.fog = new THREE.FogExp2(0x160319, 0.028);

    const wallGrp = new THREE.Group();
    const stoneTex = this.trackTex(texChecker('#1f1024', '#33122a', 4));
    const wallMat = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.78 });
    const veinMat = new THREE.MeshBasicMaterial({ color: 0x991b1b });

    this.pitWallSegments = [];
    for (let y = -22; y <= 22; y += 11) {
      const seg = new THREE.Group();
      seg.position.y = y;

      const leftWall = new THREE.Mesh(new THREE.BoxGeometry(3.2, 11.1, 10), wallMat);
      leftWall.position.set(-10.1, 0, 0);
      const rightWall = new THREE.Mesh(new THREE.BoxGeometry(3.2, 11.1, 10), wallMat);
      rightWall.position.set(10.1, 0, 0);

      const veinL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 8.5, 0.6), veinMat);
      veinL.position.set(-8.45, 0, 1.5);
      const veinR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 8.5, 0.6), veinMat);
      veinR.position.set(8.45, 0, 1.5);

      seg.add(leftWall, rightWall, veinL, veinR);
      wallGrp.add(seg);
      this.pitWallSegments.push(seg);
    }

    this.levelGroup.add(wallGrp);
    this.pitWallsGroup = wallGrp;

    // Speed streak particles rushing upward past walled shaft
    const pCount = 260;
    const pos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15.5;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 28;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const streaks = new THREE.Points(
      geo,
      new THREE.PointsMaterial({ color: 0xf43f5e, size: 0.14, transparent: true, opacity: 0.72 }),
    );
    this.levelGroup.add(streaks);
    this.animatedProps.push({ type: 'rain', mesh: streaks });
  }

  private spawnPitHazard(x: number, y: number, vx: number, vy: number) {
    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.45, 0),
      new THREE.MeshBasicMaterial({ color: 0xef4444 }),
    );
    orb.position.set(Math.max(-7.3, Math.min(7.3, x)), y, 0);
    this.levelGroup.add(orb);
    this.pitHazards.push({ mesh: orb, vx, vy });
  }

  private startAmySoloPitCutscene() {
    this.clearTimers();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;
    if (this.sallyWaveMesh) this.sallyWaveMesh.visible = false;

    this.screen = 'AMY_SOLO_PIT_CUTSCENE';
    this.pitCutPhase = 'lay';
    this.pitCutTimer = 0;
    this.stagePrompt = '';
    this.bossStatusText = '';
    this.emit();
  }

  public startAmySoloBoss2(fromPitCutscene = false) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;

    if (!fromPitCutscene || !this.playerMesh || !this.exeMesh || !this.pitWallsGroup) {
      this.clearLevel();
      const amb = new THREE.AmbientLight(0xfbcfe8, 0.75);
      const rim = new THREE.DirectionalLight(0xe11d48, 1.55);
      rim.position.set(0, 12, 10);
      this.levelGroup.add(amb, rim);
      this.buildFreefallPitWalls();

      this.playerMesh = buildAmy();
      this.playerX = 0;
      this.playerY = -2.4;
      this.playerMesh.position.set(0, -2.4, 0);
      this.levelGroup.add(this.playerMesh);

      this.exeMesh = buildExe();
      this.exeMesh.position.set(0, 4.9, 0);
      this.exeMesh.rotation.y = -Math.PI / 2;
      this.levelGroup.add(this.exeMesh);
    }

    const au = this.playerMesh.userData as CharacterUserData;
    if (au?.hammerGroup) au.hammerGroup.visible = true;

    if (!this.hammerWaveMesh) {
      this.hammerWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(1.05, 0.14, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.85 }),
      );
      this.hammerWaveMesh.visible = false;
      this.levelGroup.add(this.hammerWaveMesh);
    }

    if (!this.pitTelegraphMesh) {
      this.pitTelegraphMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(1.75, 13.5),
        new THREE.MeshBasicMaterial({
          color: 0xdc2626,
          transparent: true,
          opacity: 0.25,
          side: THREE.DoubleSide,
        }),
      );
      this.pitTelegraphMesh.visible = false;
      this.levelGroup.add(this.pitTelegraphMesh);
    }

    this.screen = 'AMY_SOLO_BOSS_2';
    this.lastSoloBoss = 'boss2';
    this.amyHp = 5;
    this.amyMaxHp = 5;
    this.amyInvuln = 0;
    this.bossHp = 5;
    this.bossMaxHp = 5;
    this.bossX = 0;
    this.bossY = 4.9;
    this.pitRound = 1;
    this.pitDropsDone = 0;
    this.pitSubPhase = 'hover';
    this.bossStateTimer = 1.05;
    this.pitHazardTimer = 0.4;
    this.hammerSwingTimer = 0;
    this.hammerHitDone = false;
    this.bossStatusText = 'ROUND 1/5 — DODGE HIS DROP THEN STRIKE WHEN HE STOPS!';

    sound.pitBossMusic();
    this.emit();
  }

  private startAmySoloEnding() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;

    this.screen = 'AMY_SOLO_ENDING';
    this.soloEndingTimer = 0;
    this.soloEndingButtonsVisible = false;
    this.whiteFlashOpacity = 1;
    this.whiteFlashFading = true;
    this.whiteFadeMode = 'none';

    // Quiet Void arena: pale dark infinity floor + Amy lying on the floor
    this.scene.background = new THREE.Color(0x09070f);
    this.scene.fog = new THREE.FogExp2(0x09070f, 0.055);

    const amb = new THREE.AmbientLight(0xe2e8f0, 0.62);
    const overhead = new THREE.DirectionalLight(0xfef2f2, 1.05);
    overhead.position.set(2, 10, 6);
    this.levelGroup.add(amb, overhead);

    const voidFloor = new THREE.Mesh(
      new THREE.CircleGeometry(28, 40),
      new THREE.MeshStandardMaterial({ color: 0x161221, roughness: 0.88 }),
    );
    voidFloor.rotation.x = -Math.PI / 2;
    this.levelGroup.add(voidFloor);

    this.playerMesh = buildAmy();
    this.playerMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
    this.playerMesh.position.set(0.3, 0.36, 0);
    const au = this.playerMesh.userData as CharacterUserData;
    if (au?.hammerGroup) au.hammerGroup.visible = true;
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(0, 2.5, 7.6);
    this.camera.lookAt(0, 0.35, 0);
    sound.voidSilenceHum();
    this.emit();

    this.later(() => {
      if (this.disposed || this.screen !== 'AMY_SOLO_ENDING') return;
      this.soloEndingButtonsVisible = true;
      this.emit();
    }, 1750);
  }

  // ================================================================
  // CREAM SOLO ROUTE: 2-3-1 PUZZLE -> CHEESE.EXE -> EXIT -> RED VOID VS SONIC.EXE -> WARP RING
  // ================================================================
  private sallyWaveOriginX = 0;

  public startCreamSoloRoute() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.currentVictim = 1;
    this.currentAct = 1;
    this.titleZone = '2-3-1 PUZZLE CHAMBER';
    this.titleAct = 'CREAM SOLO ROUTE';
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;
    this.screen = 'TITLE_CARD';
    sound.tone(659.25, 0.14, 'triangle', 0.12);
    this.emit();

    this.later(() => {
      if (this.disposed) return;
      this.buildCreamSoloPuzzle();
    }, 1250);
  }

  private buildCreamPuzzleChamberScene() {
    const sky = this.trackTex(texSky('#0a0418', '#220b3a', '#0c0314'));
    this.scene.background = sky;
    this.scene.fog = new THREE.FogExp2(0x160726, 0.024);

    const amb = new THREE.AmbientLight(0xe9d5ff, 0.68);
    const keyLight = new THREE.DirectionalLight(0xfef3c7, 1.35);
    keyLight.position.set(4, 14, 12);
    this.levelGroup.add(amb, keyLight);

    const stoneTex = this.trackTex(texChecker('#1f1238', '#341e5c', 4));
    stoneTex.repeat.set(16, 4);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(52, 18),
      new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.7 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(6, 0, 0);
    this.levelGroup.add(floor);

    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(48, 10, 1.2),
      new THREE.MeshStandardMaterial({ map: this.trackTex(texConcrete()), color: 0x3b235c, roughness: 0.85 }),
    );
    backWall.position.set(6, 5, -4.4);
    this.levelGroup.add(backWall);

    // Exit Archway at x = 18.2
    const archMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.78 });
    const postL = new THREE.Mesh(new THREE.BoxGeometry(0.8, 5.2, 3.4), archMat);
    postL.position.set(17.9, 2.6, -1.5);
    const postR = new THREE.Mesh(new THREE.BoxGeometry(0.8, 5.2, 3.4), archMat);
    postR.position.set(17.9, 2.6, 1.8);
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.0, 4.4), archMat);
    lintel.position.set(17.9, 5.4, 0.15);
    const portalGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.0, 4.6),
      new THREE.MeshBasicMaterial({ color: 0xf87171, transparent: true, opacity: 0.35, side: THREE.DoubleSide }),
    );
    portalGlow.rotation.y = Math.PI / 2;
    portalGlow.position.set(18.6, 2.4, 0.15);
    this.levelGroup.add(postL, postR, lintel, portalGlow);

    const doorGrp = new THREE.Group();
    doorGrp.position.set(17.9, 2.4, 0.15);
    const doorSlab = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 4.8, 2.7),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.3 }),
    );
    doorGrp.add(doorSlab);
    this.levelGroup.add(doorGrp);
    this.puzzleDoorGroup = doorGrp;
  }

  private buildCreamSoloPuzzle() {
    this.clearTimers();
    this.clearLevel();
    this.screen = 'CREAM_SOLO_PUZZLE';
    this.playerX = -7.5;
    this.playerY = 0;
    this.facing = 1;
    this.eventTriggered = false;
    this.creamPuzzleStep = 0;
    this.puzzleDoorOpen = false;
    this.puzzleDoorSlide = 0;
    this.puzzleNearNum = null;
    this.puzzleMessage = 'HIT THE NUMBERED ORBS IN ORDER: 2 -> 3 -> 1 USING [E] OR [X]!';
    this.hammerSwingTimer = 0;

    this.buildCreamPuzzleChamberScene();

    // Three pedestals numbered 1, 2, 3 across chamber -> must be hit in order 2 -> 3 -> 1!
    const switchSpecs: { num: 1 | 2 | 3; x: number }[] = [
      { num: 1, x: -3.0 },
      { num: 2, x: 3.5 },
      { num: 3, x: 10.0 },
    ];
    this.puzzleSwitches = switchSpecs.map((spec) => {
      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.85, 1.0, 12),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55 }),
      );
      ped.position.set(spec.x, 0.5, -1.3);
      this.levelGroup.add(ped);

      const badge = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 1.1, 0.25),
        new THREE.MeshBasicMaterial({ map: this.trackTex(texLabelBadge(String(spec.num), '#1e293b', '#facc15')) }),
      );
      badge.position.set(spec.x, 3.0, -1.6);
      this.levelGroup.add(badge);

      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.46, 18, 18),
        new THREE.MeshStandardMaterial({
          color: 0xef4444,
          emissive: 0xb91c1c,
          emissiveIntensity: 0.65,
          roughness: 0.25,
        }),
      );
      orb.position.set(spec.x, 1.65, -1.3);
      this.levelGroup.add(orb);

      const light = new THREE.PointLight(0xef4444, 2.1, 7);
      light.position.set(spec.x, 1.9, -0.5);
      this.levelGroup.add(light);

      return { num: spec.num, x: spec.x, activated: false, orb, light };
    });

    this.playerMesh = buildCream();
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(-6, 3.0, 11.4);
    this.camera.lookAt(-5, 1.6, 0);
    sound.musicBoxMusic();
    this.emit();
  }

  private startCreamCheeseIntro() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.screen = 'CREAM_SOLO_CHEESE_INTRO';
    this.forestIntroIndex = 0;

    this.buildCreamPuzzleChamberScene();
    if (this.puzzleDoorGroup) {
      this.puzzleDoorGroup.position.y = 7.2;
    }

    // Cream standing on the LEFT, Cheese.exe flying on the RIGHT
    this.playerX = -4.6;
    this.playerY = 0;
    this.facing = 1;
    this.playerMesh = buildCream();
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.playerMesh.rotation.y = 0;
    this.levelGroup.add(this.playerMesh);

    this.bossX = 4.6;
    this.bossY = 1.25;
    this.cheeseExeMesh = buildCheeseExe();
    this.cheeseExeMesh.position.set(this.bossX, this.bossY, 0);
    this.cheeseExeMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.cheeseExeMesh);

    this.camera.position.set(0, 2.9, 12.2);
    this.camera.lookAt(0, 1.45, 0);
    sound.cheeseChirp();
    this.flash(0.55, 130);
    this.emit();
  }

  public startCreamSoloBoss1(freshScene: boolean) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;

    if (freshScene || !this.playerMesh || !this.cheeseExeMesh) {
      this.clearLevel();
      this.buildCreamPuzzleChamberScene();
      if (this.puzzleDoorGroup) this.puzzleDoorGroup.position.y = 7.2;

      this.playerX = -5.5;
      this.playerY = 0;
      this.facing = 1;
      this.playerMesh = buildCream();
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.levelGroup.add(this.playerMesh);

      this.bossX = 5.2;
      this.bossY = 2.4;
      this.cheeseExeMesh = buildCheeseExe();
      this.cheeseExeMesh.position.set(this.bossX, this.bossY, 0);
      this.cheeseExeMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.cheeseExeMesh);
    }

    if (!this.hammerWaveMesh) {
      this.hammerWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.82, 0.12, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.9 }),
      );
      this.hammerWaveMesh.visible = false;
      this.levelGroup.add(this.hammerWaveMesh);
    }

    this.screen = 'CREAM_SOLO_BOSS_1';
    this.creamLastBoss = 'cheese';
    this.amyHp = 5;
    this.amyMaxHp = 5;
    this.amyInvuln = 0;
    this.bossHp = 3; // Cheese is small — HP = 3!
    this.bossMaxHp = 3;
    this.bossState = 'bounce';
    this.bossStateTimer = 4.0;
    this.cheeseVx = -7.6;
    this.cheeseVy = 6.5;
    this.hammerSwingTimer = 0;
    this.hammerHitDone = false;
    this.bossStatusText = 'CHEESE.EXE IS BOUNCING! DODGE UNTIL HE STOPS, THEN HIT [X]!';

    sound.sallyBossMusic();
    this.emit();
  }

  private damageCheeseExe() {
    this.bossHp = Math.max(0, this.bossHp - 1);
    sound.kickImpact();
    this.flash(0.55, 110);

    if (this.bossHp <= 0) {
      if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;
      if (this.screen === 'CS_DUO_CREAM_BOSS_1') {
        this.startCsDuoCreamRunExit();
      } else if (this.screen === 'AC_DUO_CREAM_BOSS_1') {
        this.startAcDuoCreamRunExit();
      } else {
        this.startCreamRunExit();
      }
      return;
    }

    this.bossState = 'bounce';
    this.bossStateTimer = 4.0;
    this.cheeseVx = (this.playerX >= this.bossX ? -1 : 1) * (8.2 + (3 - this.bossHp) * 0.9);
    this.cheeseVy = 7.4 + (3 - this.bossHp) * 0.7;
    this.bossStatusText = `DIRECT HIT! ${this.bossHp} HP LEFT ON CHEESE.EXE!`;
    this.emit();
  }

  private startCreamRunExit() {
    this.clearTimers();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    if (this.cheeseExeMesh) this.cheeseExeMesh.visible = false;
    if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;

    this.screen = 'CREAM_SOLO_RUN_EXIT';
    this.creamExitTimer = 0;
    this.stagePrompt = 'CREAM ESCAPED OUT OF THE PUZZLE ROOM...';
    this.bossStatusText = '';
    this.emit();
  }

  private buildRedVoidArena() {
    const sky = this.trackTex(texSky('#090002', '#380209', '#120003'));
    this.scene.background = sky;
    this.scene.fog = new THREE.FogExp2(0x1f0105, 0.025);

    const amb = new THREE.AmbientLight(0xfecaca, 0.65);
    const crimsonDir = new THREE.DirectionalLight(0xef4444, 1.55);
    crimsonDir.position.set(6, 16, 12);
    this.levelGroup.add(amb, crimsonDir);

    const voidTex = this.trackTex(texChecker('#1a0307', '#33060d', 4));
    voidTex.repeat.set(20, 4);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(68, 22),
      new THREE.MeshStandardMaterial({ map: voidTex, roughness: 0.62, metalness: 0.12 }),
    );
    floor.rotation.x = -Math.PI / 2;
    this.levelGroup.add(floor);

    // Tall obsidian pillars with crimson cracks in the Red Void background
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x180408, roughness: 0.72, metalness: 0.25 });
    const veinMat = new THREE.MeshBasicMaterial({ color: 0xdc2626 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0x2b070e, roughness: 0.65 });
    const pillarXs = [-14, -9.5, -5.0, 0.0, 5.0, 9.5, 14];
    pillarXs.forEach((px, idx) => {
      const pz = -4.6 - (idx % 2) * 2.4;
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.75, 14, 12), pillarMat);
      shaft.position.set(px, 7, pz);
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.9, 1.9), capMat);
      base.position.set(px, 0.45, pz);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.14, 13.5, 1.38), veinMat);
      stripe.position.set(px, 6.8, pz);
      this.levelGroup.add(shaft, base, stripe);
    });
  }

  private startCreamRedVoidIntro() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.screen = 'CREAM_SOLO_VOID_INTRO';
    this.stagePrompt = '';
    this.forestIntroIndex = 0;

    this.buildRedVoidArena();

    // Sonic.exe stands on the LEFT, Cream stands on the RIGHT
    this.bossX = -5.4;
    this.bossY = 0;
    this.exeMesh = buildExe();
    this.exeMesh.position.set(this.bossX, 0, 0);
    this.exeMesh.rotation.y = 0;
    this.levelGroup.add(this.exeMesh);

    this.playerX = 5.4;
    this.playerY = 0;
    this.facing = -1;
    this.playerMesh = buildCream();
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.playerMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(0, 2.9, 12.6);
    this.camera.lookAt(0, 1.45, 0);
    sound.worstEndingHum();
    this.emit();
  }

  public startCreamSoloBoss2(freshScene: boolean) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;

    if (freshScene || !this.playerMesh || !this.exeMesh) {
      this.clearLevel();
      this.buildRedVoidArena();

      this.bossX = -5.4;
      this.bossY = 0;
      this.exeMesh = buildExe();
      this.exeMesh.position.set(this.bossX, 0, 0);
      this.exeMesh.rotation.y = 0;
      this.levelGroup.add(this.exeMesh);

      this.playerX = 5.4;
      this.playerY = 0;
      this.facing = -1;
      this.playerMesh = buildCream();
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.playerMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.playerMesh);
    }

    this.setSpinBallMode(this.exeMesh, false);
    if (!this.hammerWaveMesh) {
      this.hammerWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.88, 0.13, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.9 }),
      );
      this.hammerWaveMesh.visible = false;
      this.levelGroup.add(this.hammerWaveMesh);
    }

    this.screen = 'CREAM_SOLO_BOSS_2';
    this.creamLastBoss = 'void';
    this.amyHp = 5;
    this.amyMaxHp = 5;
    this.amyInvuln = 0;
    this.bossHp = 5;
    this.bossMaxHp = 5;
    this.creamBoss2SubPhase = 'orbs';
    this.creamOrbVolleys = 0;
    this.bossStateTimer = 0.7;
    this.hammerSwingTimer = 0;
    this.hammerHitDone = false;
    this.bossStatusText = 'RED VOID SHOWDOWN! DODGE ORBS & SPIN DASH [◀ / ▶], STRIKE [X]!';

    sound.redVoidMusic();
    this.emit();
  }

  private spawnCreamVoidOrbVolley() {
    sound.orbCast();
    // Spawn 3 spaced crimson orbs with clear >=3.5 unit safe gaps on floor
    const targetXs = [-7.2, 0.0, 7.2].map((base) => base + (Math.random() - 0.5) * 1.8);
    // Keep at least one lane clear near the center/side offset
    const dropGap = Math.floor(Math.random() * 3);
    targetXs.forEach((tx, idx) => {
      if (idx === dropGap && this.bossHp >= 4) return;
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xef4444 }),
      );
      const startX = this.bossX;
      const startY = 1.6;
      orb.position.set(startX, startY, 0);
      const flightTime = 1.15;
      const vx = (tx - startX) / flightTime;
      const vy = (0 - startY + 0.5 * 14.5 * flightTime * flightTime) / flightTime;

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.28, 0.5, 16),
        new THREE.MeshBasicMaterial({ color: 0xdc2626, side: THREE.DoubleSide }),
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(startX, 0.04, 0);

      this.levelGroup.add(orb, ring);
      this.creamOrbMeshes.push({ mesh: orb, ring, vx, vy });
    });
  }

  private damageSonicExeInVoid() {
    this.bossHp = Math.max(0, this.bossHp - 1);
    sound.kickImpact();
    this.flash(0.55, 110);

    if (this.bossHp <= 0) {
      this.creamOrbMeshes.forEach((ob) => this.levelGroup.remove(ob.mesh, ob.ring));
      this.creamOrbMeshes = [];
      if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;
      this.startCreamWarpEnding();
      return;
    }

    this.creamBoss2SubPhase = 'orbs';
    this.creamOrbVolleys = 0;
    this.bossStateTimer = 0.75;
    this.bossStatusText = `DIRECT HIT! ${this.bossHp} HP LEFT ON SONIC.EXE!`;
    this.emit();
  }

  private damageCream(from: 'cheese' | 'void') {
    this.amyHp = Math.max(0, this.amyHp - 1);
    this.amyInvuln = 1.25;
    sound.staticBurst();
    this.flash(0.75, 140);
    if (this.amyHp <= 0) {
      if (this.screen === 'CS_DUO_CREAM_BOSS_1') {
        this.startCsDuoContinue('cream_cheese');
      } else if (this.screen === 'AC_DUO_CREAM_BOSS_1') {
        this.startAcDuoContinue('cream_cheese');
      } else {
        this.creamLastBoss = from;
        this.startSoloContinue('cream', from === 'cheese' ? 'boss1' : 'boss2');
      }
      return;
    }
    this.emit();
  }

  public retryCreamSoloBoss() {
    if (this.creamLastBoss === 'cheese') {
      this.startCreamSoloBoss1(true);
    } else {
      this.startCreamSoloBoss2(true);
    }
  }

  private startCreamWarpEnding() {
    this.clearTimers();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    if (this.exeMesh) this.exeMesh.visible = false;

    this.screen = 'CREAM_SOLO_WARP_ENDING';
    this.creamWarpPhase = 'run';
    this.creamWarpTimer = 0;
    this.stagePrompt = '';
    this.bossStatusText = '';

    // Spawn Giant Golden Warp Ring on the far right (x = 9.8, y = 2.7)
    const warp = new THREE.Group();
    warp.position.set(9.8, 2.7, 0);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xd97706,
      emissiveIntensity: 0.55,
      metalness: 0.88,
      roughness: 0.16,
    });
    const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.24, 18, 48), ringMat);
    const innerPortal = new THREE.Mesh(
      new THREE.CircleGeometry(1.82, 32),
      new THREE.MeshBasicMaterial({
        color: 0xfef08a,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide,
      }),
    );
    const warpLight = new THREE.PointLight(0xfacc15, 3.6, 15);
    warp.add(ringMesh, innerPortal, warpLight);
    this.levelGroup.add(warp);
    this.warpRingGroup = warp;

    sound.surviveChime();
    this.emit();
  }

  private startCreamSoloEnding() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;

    this.screen = 'CREAM_SOLO_ENDING';
    this.soloEndingTimer = 0;
    this.soloEndingButtonsVisible = false;
    this.worstBlackOpacity = 0;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';

    this.scene.background = new THREE.Color(0x050208);
    this.scene.fog = new THREE.FogExp2(0x050208, 0.05);

    const amb = new THREE.AmbientLight(0xfef3c7, 0.68);
    const overhead = new THREE.DirectionalLight(0xfdba74, 1.15);
    overhead.position.set(2, 10, 6);
    this.levelGroup.add(amb, overhead);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(28, 40),
      new THREE.MeshStandardMaterial({ color: 0x160f1c, roughness: 0.88 }),
    );
    floor.rotation.x = -Math.PI / 2;
    this.levelGroup.add(floor);

    this.playerMesh = buildCream();
    this.setSpinBallMode(this.playerMesh, false);
    this.playerMesh.position.set(0, 0, 0);
    this.playerMesh.rotation.y = -Math.PI / 2;
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(0, 2.5, 7.6);
    this.camera.lookAt(0, 1.1, 0);
    sound.voidSilenceHum();
    this.emit();

    this.later(() => {
      if (this.disposed || this.screen !== 'CREAM_SOLO_ENDING') return;
      this.soloEndingButtonsVisible = true;
      this.emit();
    }, 1450);
  }

  // ================================================================
  // SALLY SOLO ROUTE: 3-1-4-2 PUZZLE -> FOGGY FOREST (PITCH BLACK) -> AMY.EXE & CREAM.EXE -> SONIC.EXE -> JOG BLACK ENDING
  // ================================================================
  public startSallySoloRoute() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.currentVictim = 2;
    this.currentAct = 1;
    this.titleZone = '3-1-4-2 PUZZLE CHAMBER';
    this.titleAct = 'SALLY SOLO ROUTE';
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;
    this.screen = 'TITLE_CARD';
    sound.tone(523.25, 0.14, 'triangle', 0.12);
    this.emit();

    this.later(() => {
      if (this.disposed) return;
      this.buildSallySoloPuzzle();
    }, 1250);
  }

  private buildSallyPuzzleChamberScene() {
    const sky = this.trackTex(texSky('#040814', '#0f172a', '#060c1a'));
    this.scene.background = sky;
    this.scene.fog = new THREE.FogExp2(0x0b1224, 0.022);

    const amb = new THREE.AmbientLight(0xbae6fd, 0.68);
    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 1.35);
    keyLight.position.set(4, 14, 12);
    this.levelGroup.add(amb, keyLight);

    const stoneTex = this.trackTex(texChecker('#172554', '#1e293b', 4));
    stoneTex.repeat.set(16, 4);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(54, 18),
      new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.72 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(5, 0, 0);
    this.levelGroup.add(floor);

    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(50, 10, 1.2),
      new THREE.MeshStandardMaterial({ map: this.trackTex(texConcrete()), color: 0x1e293b, roughness: 0.85 }),
    );
    backWall.position.set(5, 5, -4.4);
    this.levelGroup.add(backWall);

    // Exit Archway at x = 18.2
    const archMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.78 });
    const postL = new THREE.Mesh(new THREE.BoxGeometry(0.8, 5.2, 3.4), archMat);
    postL.position.set(17.9, 2.6, -1.5);
    const postR = new THREE.Mesh(new THREE.BoxGeometry(0.8, 5.2, 3.4), archMat);
    postR.position.set(17.9, 2.6, 1.8);
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.0, 4.4), archMat);
    lintel.position.set(17.9, 5.4, 0.15);
    const portalGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.0, 4.6),
      new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.35, side: THREE.DoubleSide }),
    );
    portalGlow.rotation.y = Math.PI / 2;
    portalGlow.position.set(18.6, 2.4, 0.15);
    this.levelGroup.add(postL, postR, lintel, portalGlow);

    const doorGrp = new THREE.Group();
    doorGrp.position.set(17.9, 2.4, 0.15);
    const doorSlab = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 4.8, 2.7),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6, metalness: 0.35 }),
    );
    doorGrp.add(doorSlab);
    this.levelGroup.add(doorGrp);
    this.puzzleDoorGroup = doorGrp;
  }

  private buildSallySoloPuzzle() {
    this.clearTimers();
    this.clearLevel();
    this.screen = 'SALLY_SOLO_PUZZLE';
    this.playerX = -8.5;
    this.playerY = 0;
    this.facing = 1;
    this.eventTriggered = false;
    this.sallyPuzzleStep = 0;
    this.puzzleDoorOpen = false;
    this.puzzleDoorSlide = 0;
    this.puzzleNearNum = null;
    this.puzzleMessage = 'HIT THE 4 NUMBERED ORBS IN ORDER: 3 -> 1 -> 4 -> 2 USING [E] OR [X]!';
    this.hammerSwingTimer = 0;

    this.buildSallyPuzzleChamberScene();

    // 4 numbered pedestals placed across the chamber -> must be hit in order 3 -> 1 -> 4 -> 2!
    const switchSpecs: { num: 1 | 2 | 3 | 4; x: number }[] = [
      { num: 1, x: -4.5 },
      { num: 2, x: 0.5 },
      { num: 3, x: 5.5 },
      { num: 4, x: 10.5 },
    ];
    this.puzzleSwitches = switchSpecs.map((spec) => {
      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.85, 1.0, 12),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55 }),
      );
      ped.position.set(spec.x, 0.5, -1.3);
      this.levelGroup.add(ped);

      const badge = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 1.1, 0.25),
        new THREE.MeshBasicMaterial({ map: this.trackTex(texLabelBadge(String(spec.num), '#1e293b', '#38bdf8')) }),
      );
      badge.position.set(spec.x, 3.0, -1.6);
      this.levelGroup.add(badge);

      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.46, 18, 18),
        new THREE.MeshStandardMaterial({
          color: 0xef4444,
          emissive: 0xb91c1c,
          emissiveIntensity: 0.65,
          roughness: 0.25,
        }),
      );
      orb.position.set(spec.x, 1.65, -1.3);
      this.levelGroup.add(orb);

      const light = new THREE.PointLight(0xef4444, 2.1, 7);
      light.position.set(spec.x, 1.9, -0.5);
      this.levelGroup.add(light);

      return { num: spec.num, x: spec.x, activated: false, orb, light };
    });

    this.playerMesh = buildSally();
    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(-6.5, 3.0, 11.8);
    this.camera.lookAt(-5.5, 1.6, 0);
    sound.musicBoxMusic();
    this.emit();
  }

  private buildFoggyForestScene(centerX: number, heavyFog: boolean) {
    // Dense grey mist forest with NO SNOW — sky/background is super foggy, ground & trees pitch black
    const sky = this.trackTex(texSky('#475569', '#64748b', '#334155'));
    this.scene.background = sky;
    this.scene.fog = new THREE.FogExp2(heavyFog ? 0x64748b : 0x475569, heavyFog ? 0.088 : 0.045);

    const amb = new THREE.AmbientLight(0x94a3b8, heavyFog ? 0.45 : 0.72);
    const mistDir = new THREE.DirectionalLight(0xcbd5e1, heavyFog ? 0.65 : 1.15);
    mistDir.position.set(4, 16, 12);
    this.levelGroup.add(amb, mistDir);

    const groundMat = new THREE.MeshStandardMaterial({
      color: heavyFog ? 0x030305 : 0x0c111d,
      roughness: 0.94,
    });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(86, 26), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.x = centerX;
    this.levelGroup.add(ground);

    // Pitch-black forest trees silhouetted in thick fog (NO snow!)
    const treesGrp = new THREE.Group();
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x040406, roughness: 0.95 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x040406, roughness: 0.95 });
    for (let x = centerX - 28; x <= centerX + 34; x += 3.8) {
      const z = -3.4 - Math.abs(Math.sin(x * 1.1)) * 4.2;
      const h = 4.6 + Math.abs(Math.cos(x * 0.7)) * 2.4;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.36, h * 0.55, 8), trunkMat);
      trunk.position.set(x, h * 0.275, z);
      const c1 = new THREE.Mesh(new THREE.ConeGeometry(1.65, h * 0.52, 8), leafMat);
      c1.position.set(x, h * 0.58, z);
      const c2 = new THREE.Mesh(new THREE.ConeGeometry(1.2, h * 0.42, 8), leafMat);
      c2.position.set(x, h * 0.82, z);
      treesGrp.add(trunk, c1, c2);

      if (Math.abs(x - centerX) % 7 < 3.6) {
        const bgTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.32, 6.2, 8), trunkMat);
        bgTrunk.position.set(x + 1.8, 3.1, z - 4.2);
        const bgCrown = new THREE.Mesh(new THREE.ConeGeometry(1.8, 4.2, 8), leafMat);
        bgCrown.position.set(x + 1.8, 5.2, z - 4.2);
        treesGrp.add(bgTrunk, bgCrown);
      }
    }
    setPitchBlackSilhouette(treesGrp, true, false);
    this.levelGroup.add(treesGrp);
  }

  private startSallySoloExitCutscene() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.screen = 'SALLY_SOLO_EXIT_CUTSCENE';
    this.soloExitTimer = 0;
    this.soloExitPhase = 'door';
    this.stagePrompt = 'SALLY WALKED OUT OF THE PUZZLE ROOM INTO HEAVY FOG...';
    this.playerX = -2.2;
    this.playerY = 0;
    this.facing = 1;

    this.buildFoggyForestScene(8, true);

    // Stone puzzle exit doorway threshold opening out into pitch-black fog
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });
    const leftRoomFloor = new THREE.Mesh(
      new THREE.BoxGeometry(7, 0.25, 8),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.72 }),
    );
    leftRoomFloor.position.set(-4.0, 0.05, 0);
    const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.9, 5.4, 3.8), stoneMat);
    frameL.position.set(-0.5, 2.7, -2.2);
    const frameR = new THREE.Mesh(new THREE.BoxGeometry(0.9, 5.4, 3.8), stoneMat);
    frameR.position.set(-0.5, 2.7, 2.2);
    const topArch = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 5.4), stoneMat);
    topArch.position.set(-0.5, 5.5, 0);
    this.levelGroup.add(leftRoomFloor, frameL, frameR, topArch);

    this.playerMesh = buildSally();
    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(-1.5, 2.85, 10.6);
    this.camera.lookAt(0, 1.45, 0);
    sound.fogAmbienceMusic();
    this.emit();
  }

  private startSallyFogWalk() {
    this.clearTimers();
    this.clearLevel();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.screen = 'SALLY_SOLO_FOG_WALK';
    this.eventTriggered = false;
    this.playerX = 0;
    this.playerY = 0;
    this.facing = 1;
    this.stagePrompt = 'WALK RIGHT [▶] INTO THE FOG (CANNOT GO LEFT)';

    this.buildFoggyForestScene(12, true);

    this.playerMesh = buildSally();
    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;
    setPitchBlackSilhouette(this.playerMesh, true, false);
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(2.4, 2.85, 11.2);
    this.camera.lookAt(1.4, 1.45, 0);
    sound.fogAmbienceMusic();
    this.emit();
  }

  private startSallyDuoIntro() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.screen = 'SALLY_SOLO_DUO_INTRO';
    this.stagePrompt = '';
    this.forestIntroIndex = 0;
    this.forestApproachDone = false;

    this.buildFoggyForestScene(0, true);

    this.playerX = -5.2;
    this.playerY = 0;
    this.facing = 1;
    this.playerMesh = buildSally();
    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;
    setPitchBlackSilhouette(this.playerMesh, true, false);
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    this.bossX = 11.0;
    this.creamBossX = 12.8;
    this.creamBossY = 0;

    this.amyExeMesh = buildAmyExe();
    this.amyExeMesh.position.set(this.bossX, 0, -0.5);
    this.amyExeMesh.rotation.y = Math.PI;
    setPitchBlackSilhouette(this.amyExeMesh, true, true);
    this.levelGroup.add(this.amyExeMesh);

    this.creamExeMesh = buildCreamExe();
    this.creamExeMesh.position.set(this.creamBossX, 0, 0.7);
    this.creamExeMesh.rotation.y = Math.PI;
    setPitchBlackSilhouette(this.creamExeMesh, true, true);
    this.levelGroup.add(this.creamExeMesh);

    this.camera.position.set(0, 2.9, 12.6);
    this.camera.lookAt(0, 1.45, 0);
    sound.fogAmbienceMusic();
    this.emit();
  }

  public startSallySoloBoss1(freshScene: boolean) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;

    if (freshScene || !this.playerMesh || !this.amyExeMesh || !this.creamExeMesh) {
      this.clearLevel();
      this.buildFoggyForestScene(0, true);

      this.playerX = -5.4;
      this.playerY = 0;
      this.facing = 1;
      this.playerMesh = buildSally();
      setPitchBlackSilhouette(this.playerMesh, true, false);
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.levelGroup.add(this.playerMesh);

      this.bossX = 4.6;
      this.creamBossX = 6.4;
      this.creamBossY = 0;

      this.amyExeMesh = buildAmyExe();
      this.amyExeMesh.position.set(this.bossX, 0, -0.35);
      this.amyExeMesh.rotation.y = Math.PI;
      setPitchBlackSilhouette(this.amyExeMesh, true, true);
      this.levelGroup.add(this.amyExeMesh);

      this.creamExeMesh = buildCreamExe();
      this.creamExeMesh.position.set(this.creamBossX, 0, 0.35);
      this.creamExeMesh.rotation.y = Math.PI;
      setPitchBlackSilhouette(this.creamExeMesh, true, true);
      this.levelGroup.add(this.creamExeMesh);
    }

    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;

    if (!this.hammerWaveMesh) {
      this.hammerWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.98, 0.13, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.88 }),
      );
      this.hammerWaveMesh.visible = false;
      this.levelGroup.add(this.hammerWaveMesh);
    }

    this.screen = 'SALLY_SOLO_BOSS_1';
    this.sallyLastBoss = 'duo';
    this.amyHp = 5;
    this.amyMaxHp = 5;
    this.amyInvuln = 0;
    this.bossHp = 7;
    this.bossMaxHp = 7;
    this.sallyBoss1Phase = 'amy_prep';
    this.bossStateTimer = 0.9;
    this.hammerSwingTimer = 0;
    this.hammerHitDone = false;
    this.bossStatusText = 'BLOCK WITH SHIELD [S / ▼] TO PARRY, THEN SLASH WITH SWORD [X]!';

    sound.fogDuoBossMusic();
    this.emit();
  }

  private startSallyExeIntro() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.screen = 'SALLY_SOLO_EXE_INTRO';
    this.sallyExeCutPhase = 'run';
    this.sallyExeCutTimer = 0;
    this.forestIntroIndex = 0;
    this.stagePrompt = '';
    this.bossStatusText = '';

    // Mist thins slightly in clearing so Sonic.exe's teleport kick-shove is sharply visible!
    this.buildFoggyForestScene(0, false);

    this.playerX = -6.2;
    this.playerY = 0;
    this.facing = 1;
    this.playerMesh = buildSally();
    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    this.bossX = 2.45;
    this.exeMesh = buildExe();
    this.exeMesh.visible = false;
    this.exeMesh.position.set(this.bossX, 0, 0);
    this.exeMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.exeMesh);

    this.camera.position.set(-3.5, 2.9, 12.2);
    this.camera.lookAt(-2.5, 1.45, 0);
    sound.fogAmbienceMusic();
    this.emit();
  }

  public startSallySoloBoss2(freshScene: boolean) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;

    if (freshScene || !this.playerMesh || !this.exeMesh) {
      this.clearLevel();
      this.buildFoggyForestScene(0, false);

      this.playerX = -4.8;
      this.playerY = 0;
      this.facing = 1;
      this.playerMesh = buildSally();
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.levelGroup.add(this.playerMesh);

      this.bossX = 4.4;
      this.exeMesh = buildExe();
      this.exeMesh.position.set(this.bossX, 0, 0);
      this.exeMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.exeMesh);
    }

    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;

    if (!this.hammerWaveMesh) {
      this.hammerWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.98, 0.13, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.88 }),
      );
      this.hammerWaveMesh.visible = false;
      this.levelGroup.add(this.hammerWaveMesh);
    }
    if (!this.sallyWaveMesh) {
      this.sallyWaveMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 1.45, 0.9),
        new THREE.MeshBasicMaterial({ color: 0xef4444 }),
      );
      this.sallyWaveMesh.visible = false;
      this.levelGroup.add(this.sallyWaveMesh);
    }

    this.screen = 'SALLY_SOLO_BOSS_2';
    this.sallyLastBoss = 'exe';
    this.amyHp = 5;
    this.amyMaxHp = 5;
    this.amyInvuln = 0;
    this.bossHp = 6;
    this.bossMaxHp = 6;
    this.sallyBoss2Phase = 'tp_prep';
    this.bossStateTimer = 0.85;
    this.sallyWaveActive = false;
    this.hammerSwingTimer = 0;
    this.hammerHitDone = false;
    this.bossStatusText = 'FINAL DUEL! PARRY HIS LUNGE WITH SHIELD [S / ▼], THEN SLASH [X]!';

    sound.sallyBossMusic();
    this.emit();
  }

  private damageSally(from: 'duo' | 'exe') {
    this.amyHp = Math.max(0, this.amyHp - 1);
    this.amyInvuln = 1.25;
    sound.staticBurst();
    this.flash(0.75, 140);
    if (this.amyHp <= 0) {
      if (this.screen === 'AS_DUO_SALLY_BOSS_EXE') {
        this.startAsDuoContinue('sally_exe');
      } else if (this.screen === 'CS_DUO_SALLY_BOSS_1' || this.screen === 'CS_DUO_SALLY_BOSS_2') {
        this.startCsDuoContinue(from === 'duo' ? 'sally_amy' : 'sally_exe');
      } else {
        this.sallyLastBoss = from;
        this.startSoloContinue('sally', from === 'duo' ? 'boss1' : 'boss2');
      }
      return;
    }
    this.emit();
  }

  private applySallySoloBossDamage(from: 'duo' | 'exe') {
    this.bossHp = Math.max(0, this.bossHp - 1);
    sound.kickImpact();
    this.flash(0.55, 110);

    if (from === 'duo') {
      if (this.bossHp <= 0) {
        if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;
        if (this.screen === 'CS_DUO_SALLY_BOSS_1') {
          if (this.csDuoFallenEarly === 'cream') {
            this.startCsDuoSallyFinishFail();
          } else {
            this.startCsDuoSallyExeIntro();
          }
        } else {
          this.startSallyExeIntro();
        }
        return;
      }
      if (this.screen === 'CS_DUO_SALLY_BOSS_1' && this.csDuoFallenEarly !== 'cream') {
        this.sallyBoss1Phase = 'amy_prep';
        this.bossStateTimer = 0.72;
        this.bossStatusText = `DIRECT SLASH ON AMY.EXE! ${this.bossHp} HP REMAINING!`;
      } else {
        const amyAlive = this.bossHp > 4;
        this.sallyBoss1Phase = amyAlive ? 'amy_prep' : 'cream_prep';
        this.bossStateTimer = 0.75;
        this.bossStatusText =
          this.bossHp === 4
            ? 'AMY.EXE FELL BACK INTO THE MIST! FINISH CREAM.EXE!'
            : `DIRECT SLASH! ${this.bossHp} HP REMAINING!`;
      }
      this.emit();
    } else {
      if (this.bossHp <= 0) {
        this.sallyWaveActive = false;
        if (this.sallyWaveMesh) this.sallyWaveMesh.visible = false;
        if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;
        if (this.screen === 'AS_DUO_SALLY_BOSS_EXE') {
          this.startAsDuoReunionCutscene();
        } else if (this.screen === 'CS_DUO_SALLY_BOSS_2') {
          this.startCsDuoSallyExeVanish();
        } else {
          this.startSallyJogEnding();
        }
        return;
      }
      this.sallyBoss2Phase = 'tp_prep';
      this.bossStateTimer = Math.max(0.55, 0.85 - (6 - this.bossHp) * 0.05);
      this.bossStatusText = `DIRECT HIT! ${this.bossHp} HP LEFT ON SONIC.EXE!`;
      this.emit();
    }
  }

  public retrySallySoloBoss() {
    if (this.sallyLastBoss === 'duo') {
      this.startSallySoloBoss1(true);
    } else {
      this.startSallySoloBoss2(true);
    }
  }

  private startSallyJogEnding() {
    this.clearTimers();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.screen = 'SALLY_SOLO_JOG_ENDING';
    this.sallyJogTimer = 0;
    this.stagePrompt = '';
    this.bossStatusText = '';
    this.worstBlackOpacity = 0;

    // Sonic.exe collapses & lays flat on the ground as Sally jogs right -> fade to black!
    if (this.exeMesh) {
      this.exeMesh.visible = true;
      this.exeMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.exeMesh.position.set(-1.6, 0.36, -0.2);
    }
    this.playerX = 0.6;
    this.facing = 1;
    if (this.playerMesh) {
      this.playerMesh.visible = true;
      this.playerMesh.rotation.set(0, 0, 0);
      this.playerMesh.position.set(this.playerX, 0, 0);
    }

    sound.surviveChime();
    this.emit();
  }

  private startSallySoloEnding() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.screen = 'SALLY_SOLO_ENDING';
    this.soloEndingTimer = 0;
    this.soloEndingButtonsVisible = true;
    this.worstBlackOpacity = 0;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.scene.background = new THREE.Color(0x000000);
    sound.voidSilenceHum();
    this.emit();
  }

  // ================================================================
  // AMY & CREAM DUO (DEMO): CREAM (2-3-1 -> CHEESE.EXE) -> AMY (SALLY.EXE -> PIT SONIC.EXE -> WARP CATCH)
  // -> RED VOID WARP ARRIVAL -> DUO VS SONIC.EXE -> SALLY.EXE WALKS IN -> DUO VS SALLY.EXE -> WALK LEFT -> BLACK
  // ================================================================
  public startAmyCreamDuoRoute() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.acDuoFallenEarly = null;
    this.currentVictim = 1;
    this.currentAct = 1;
    this.titleZone = '2-3-1 PUZZLE CHAMBER';
    this.titleAct = 'AMY & CREAM DUO · PART 1 (CREAM)';
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;
    this.screen = 'TITLE_CARD';
    sound.tone(659.25, 0.14, 'triangle', 0.12);
    this.emit();

    this.later(() => {
      if (this.disposed) return;
      this.buildAcDuoCreamPuzzle();
    }, 1250);
  }

  private buildAcDuoCreamPuzzle() {
    this.clearTimers();
    this.clearLevel();
    this.screen = 'AC_DUO_CREAM_PUZZLE';
    this.playerX = -7.5;
    this.playerY = 0;
    this.facing = 1;
    this.eventTriggered = false;
    this.creamPuzzleStep = 0;
    this.puzzleDoorOpen = false;
    this.puzzleDoorSlide = 0;
    this.puzzleNearNum = null;
    this.puzzleMessage = 'CREAM FIRST: HIT ORBS IN ORDER 2 -> 3 -> 1 USING [E] OR [X]!';
    this.hammerSwingTimer = 0;

    this.buildCreamPuzzleChamberScene();

    const switchSpecs: { num: 1 | 2 | 3; x: number }[] = [
      { num: 1, x: -3.0 },
      { num: 2, x: 3.5 },
      { num: 3, x: 10.0 },
    ];
    this.puzzleSwitches = switchSpecs.map((spec) => {
      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.85, 1.0, 12),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55 }),
      );
      ped.position.set(spec.x, 0.5, -1.3);
      this.levelGroup.add(ped);

      const badge = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 1.1, 0.25),
        new THREE.MeshBasicMaterial({ map: this.trackTex(texLabelBadge(String(spec.num), '#1e293b', '#facc15')) }),
      );
      badge.position.set(spec.x, 3.0, -1.6);
      this.levelGroup.add(badge);

      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.46, 18, 18),
        new THREE.MeshStandardMaterial({
          color: 0xef4444,
          emissive: 0xb91c1c,
          emissiveIntensity: 0.65,
          roughness: 0.25,
        }),
      );
      orb.position.set(spec.x, 1.65, -1.3);
      this.levelGroup.add(orb);

      const light = new THREE.PointLight(0xef4444, 2.1, 7);
      light.position.set(spec.x, 1.9, -0.5);
      this.levelGroup.add(light);

      return { num: spec.num, x: spec.x, activated: false, orb, light };
    });

    this.playerMesh = buildCream();
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(-6, 3.0, 11.4);
    this.camera.lookAt(-5, 1.6, 0);
    sound.musicBoxMusic();
    this.emit();
  }

  private startAcDuoCheeseIntro() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.screen = 'AC_DUO_CHEESE_INTRO';
    this.forestIntroIndex = 0;

    this.buildCreamPuzzleChamberScene();
    if (this.puzzleDoorGroup) {
      this.puzzleDoorGroup.position.y = 7.2;
    }

    this.playerX = -4.6;
    this.playerY = 0;
    this.facing = 1;
    this.playerMesh = buildCream();
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.playerMesh.rotation.y = 0;
    this.levelGroup.add(this.playerMesh);

    this.bossX = 4.6;
    this.bossY = 1.25;
    this.cheeseExeMesh = buildCheeseExe();
    this.cheeseExeMesh.position.set(this.bossX, this.bossY, 0);
    this.cheeseExeMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.cheeseExeMesh);

    this.camera.position.set(0, 2.9, 12.2);
    this.camera.lookAt(0, 1.45, 0);
    sound.cheeseChirp();
    this.flash(0.55, 130);
    this.emit();
  }

  public startAcDuoCreamBoss1(freshScene: boolean) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;

    if (freshScene || !this.playerMesh || !this.cheeseExeMesh) {
      this.clearLevel();
      this.buildCreamPuzzleChamberScene();
      if (this.puzzleDoorGroup) this.puzzleDoorGroup.position.y = 7.2;

      this.playerX = -5.5;
      this.playerY = 0;
      this.facing = 1;
      this.playerMesh = buildCream();
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.levelGroup.add(this.playerMesh);

      this.bossX = 5.2;
      this.bossY = 2.4;
      this.cheeseExeMesh = buildCheeseExe();
      this.cheeseExeMesh.position.set(this.bossX, this.bossY, 0);
      this.cheeseExeMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.cheeseExeMesh);
    }

    if (!this.hammerWaveMesh) {
      this.hammerWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.82, 0.12, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.9 }),
      );
      this.hammerWaveMesh.visible = false;
      this.levelGroup.add(this.hammerWaveMesh);
    }

    this.screen = 'AC_DUO_CREAM_BOSS_1';
    this.acDuoLastBoss = 'cream_cheese';
    this.amyHp = 5;
    this.amyMaxHp = 5;
    this.amyInvuln = 0;
    this.bossHp = 3;
    this.bossMaxHp = 3;
    this.bossState = 'bounce';
    this.bossStateTimer = 4.0;
    this.cheeseVx = -7.6;
    this.cheeseVy = 6.5;
    this.hammerSwingTimer = 0;
    this.hammerHitDone = false;
    this.bossStatusText = 'CHEESE.EXE IS BOUNCING! DODGE UNTIL HE STOPS, THEN HIT [X]!';

    sound.sallyBossMusic();
    this.emit();
  }

  private startAcDuoCreamRunExit() {
    this.clearTimers();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    if (this.cheeseExeMesh) this.cheeseExeMesh.visible = false;
    if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;

    this.screen = 'AC_DUO_CREAM_RUN_EXIT';
    this.creamExitTimer = 0;
    this.stagePrompt = 'CREAM RAN OUT OF THE PUZZLE ROOM... MEANWHILE, AMY...';
    this.bossStatusText = '';
    this.emit();
  }

  private startAcDuoAmyTransition() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.currentVictim = 0;
    this.titleZone = 'MIDNIGHT SNOW FOREST';
    this.titleAct = 'AMY & CREAM DUO · PART 2 (AMY)';
    this.worstBlackOpacity = 0;
    this.screen = 'TITLE_CARD';
    sound.tone(587.33, 0.14, 'triangle', 0.12);
    this.emit();

    this.later(() => {
      if (this.disposed) return;
      this.startAcDuoSallyIntro();
    }, 1250);
  }

  public startAcDuoSallyIntro() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.screen = 'AC_DUO_SALLY_INTRO';
    this.stagePrompt = '';
    this.forestIntroIndex = 0;
    this.forestApproachDone = false;
    this.playerX = -5.5;
    this.playerY = 0;
    this.facing = 1;
    this.bossX = 11.5;

    this.buildSnowForestEnvironment(0, true);

    this.playerMesh = buildAmy();
    this.playerMesh.position.set(this.playerX, 0, 0);
    const au = this.playerMesh.userData as CharacterUserData;
    if (au?.hammerGroup) au.hammerGroup.visible = true;
    this.levelGroup.add(this.playerMesh);

    this.sallyExeMesh = buildSallyExe();
    this.sallyExeMesh.position.set(this.bossX, 0, 0);
    this.sallyExeMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.sallyExeMesh);

    this.camera.position.set(0, 2.8, 12.2);
    this.camera.lookAt(0, 1.45, 0);
    sound.wind();
    this.emit();
  }

  public startAcDuoAmyBoss1(freshScene: boolean) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;

    if (freshScene || !this.playerMesh || !this.sallyExeMesh) {
      this.clearLevel();
      this.buildSnowForestEnvironment(0, true);

      this.playerX = -5.5;
      this.playerY = 0;
      this.playerVy = 0;
      this.facing = 1;
      this.playerMesh = buildAmy();
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.levelGroup.add(this.playerMesh);

      this.bossX = 5.2;
      this.sallyExeMesh = buildSallyExe();
      this.sallyExeMesh.position.set(this.bossX, 0, 0);
      this.sallyExeMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.sallyExeMesh);
    }

    const au = this.playerMesh.userData as CharacterUserData;
    if (au?.hammerGroup) au.hammerGroup.visible = true;

    if (!this.hammerWaveMesh) {
      this.hammerWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.95, 0.14, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.85 }),
      );
      this.hammerWaveMesh.visible = false;
      this.levelGroup.add(this.hammerWaveMesh);
    }
    if (!this.sallyWaveMesh) {
      this.sallyWaveMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 1.35, 0.9),
        new THREE.MeshBasicMaterial({ color: 0xef4444 }),
      );
      this.sallyWaveMesh.visible = false;
      this.levelGroup.add(this.sallyWaveMesh);
    }

    this.screen = 'AC_DUO_AMY_BOSS_1';
    this.acDuoLastBoss = 'amy_sally';
    this.amyHp = 5;
    this.amyMaxHp = 5;
    this.amyInvuln = 0;
    this.bossHp = 6;
    this.bossMaxHp = 6;
    this.bossY = 0;
    this.bossFacing = -1;
    this.bossState = 'guard';
    this.bossStateTimer = 1.15;
    this.sallyWaveActive = false;
    this.hammerSwingTimer = 0;
    this.hammerHitDone = false;
    this.bossStatusText = 'SHE GUARDS WITH HER SHIELD! HIT HER BACK OR AFTER HER LUNGE!';

    sound.sallyBossMusic();
    this.emit();
  }

  private startAcDuoAmyAmbushFail() {
    this.clearTimers();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;
    if (this.sallyWaveMesh) this.sallyWaveMesh.visible = false;

    this.screen = 'AC_DUO_AMY_AMBUSH_FAIL';
    this.acDuoAmbushPhase = 'lay';
    this.acDuoAmbushTimer = 0;
    this.stagePrompt = '';
    this.bossStatusText = '';
    this.emit();
  }

  private startAcDuoPitCutscene() {
    this.clearTimers();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;
    if (this.sallyWaveMesh) this.sallyWaveMesh.visible = false;

    this.screen = 'AC_DUO_PIT_CUTSCENE';
    this.pitCutPhase = 'lay';
    this.pitCutTimer = 0;
    this.stagePrompt = '';
    this.bossStatusText = '';
    this.emit();
  }

  public startAcDuoAmyBoss2(fromPitCutscene = false) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;

    if (!fromPitCutscene || !this.playerMesh || !this.exeMesh || !this.pitWallsGroup) {
      this.clearLevel();
      const amb = new THREE.AmbientLight(0xfbcfe8, 0.75);
      const rim = new THREE.DirectionalLight(0xe11d48, 1.55);
      rim.position.set(0, 12, 10);
      this.levelGroup.add(amb, rim);
      this.buildFreefallPitWalls();

      this.playerMesh = buildAmy();
      this.playerX = 0;
      this.playerY = -2.4;
      this.playerMesh.position.set(0, -2.4, 0);
      this.levelGroup.add(this.playerMesh);

      this.exeMesh = buildExe();
      this.exeMesh.position.set(0, 4.9, 0);
      this.exeMesh.rotation.y = -Math.PI / 2;
      this.levelGroup.add(this.exeMesh);
    }

    const au = this.playerMesh.userData as CharacterUserData;
    if (au?.hammerGroup) au.hammerGroup.visible = true;

    if (!this.hammerWaveMesh) {
      this.hammerWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(1.05, 0.14, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.85 }),
      );
      this.hammerWaveMesh.visible = false;
      this.levelGroup.add(this.hammerWaveMesh);
    }

    if (!this.pitTelegraphMesh) {
      this.pitTelegraphMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(1.75, 13.5),
        new THREE.MeshBasicMaterial({
          color: 0xdc2626,
          transparent: true,
          opacity: 0.25,
          side: THREE.DoubleSide,
        }),
      );
      this.pitTelegraphMesh.visible = false;
      this.levelGroup.add(this.pitTelegraphMesh);
    }

    this.screen = 'AC_DUO_AMY_BOSS_2';
    this.acDuoLastBoss = 'amy_pit';
    this.amyHp = 5;
    this.amyMaxHp = 5;
    this.amyInvuln = 0;
    this.bossHp = 5;
    this.bossMaxHp = 5;
    this.bossX = 0;
    this.bossY = 4.9;
    this.pitRound = 1;
    this.pitDropsDone = 0;
    this.pitSubPhase = 'hover';
    this.bossStateTimer = 1.05;
    this.pitHazardTimer = 0.4;
    this.hammerSwingTimer = 0;
    this.hammerHitDone = false;
    this.bossStatusText = 'ROUND 1/5 — DODGE HIS DROP THEN STRIKE WHEN HE STOPS!';

    sound.pitBossMusic();
    this.emit();
  }

  private buildWarpRingMesh(radius = 2.05) {
    const warp = new THREE.Group();
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xd97706,
      emissiveIntensity: 0.55,
      metalness: 0.88,
      roughness: 0.16,
    });
    const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(radius, radius * 0.115, 18, 48), ringMat);
    const innerPortal = new THREE.Mesh(
      new THREE.CircleGeometry(radius * 0.88, 32),
      new THREE.MeshBasicMaterial({
        color: 0xfef08a,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide,
      }),
    );
    const warpLight = new THREE.PointLight(0xfacc15, 3.6, 15);
    warp.add(ringMesh, innerPortal, warpLight);
    return warp;
  }

  private startAcDuoAmyWarpCatch() {
    this.clearTimers();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;
    if (this.pitTelegraphMesh) this.pitTelegraphMesh.visible = false;

    this.screen = 'AC_DUO_AMY_WARP_CATCH';
    this.acDuoWarpCatchPhase = 'fall';
    this.acDuoWarpCatchTimer = 0;
    this.stagePrompt = 'AMY KEPT FALLING DEEPER INTO THE PIT...';
    this.bossStatusText = '';

    const warp = this.buildWarpRingMesh(1.9);
    warp.visible = false;
    warp.position.set(0, -11.5, 0);
    this.levelGroup.add(warp);
    this.warpRingGroup = warp;

    this.emit();
  }

  public startAcDuoCreamVoidArrival(amyDied = false) {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.screen = 'AC_DUO_CREAM_VOID_ARRIVAL';
    this.acDuoVoidPhase = amyDied ? 'amy_dead_dialogue' : 'pre_dialogue';
    this.acDuoVoidTimer = 0;
    this.forestIntroIndex = 0;
    this.stagePrompt = '';
    this.worstBlackOpacity = 1;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;

    this.buildRedVoidArena();

    // Sonic.exe on LEFT, Cream on RIGHT
    this.bossX = -5.6;
    this.bossY = 0;
    this.exeMesh = buildExe();
    this.exeMesh.position.set(this.bossX, 0, 0);
    this.exeMesh.rotation.y = 0;
    this.levelGroup.add(this.exeMesh);

    this.playerX = 5.4;
    this.playerY = 0;
    this.facing = -1;
    this.playerMesh = buildCream();
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.playerMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.playerMesh);

    // Pre-place Warp Ring + hidden Amy behind Cream
    const warp = this.buildWarpRingMesh(1.85);
    warp.position.set(7.8, 2.3, -0.3);
    warp.visible = false;
    this.levelGroup.add(warp);
    this.warpRingGroup = warp;

    this.allyMesh = buildAmy();
    this.allyMesh.visible = false;
    this.allyMesh.position.set(7.8, 2.3, -0.2);
    this.allyMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.allyMesh);

    this.camera.position.set(0, 2.9, 12.8);
    this.camera.lookAt(0, 1.45, 0);
    sound.worstEndingHum();
    this.emit();
  }

  public startAcDuoTeamBossExe(freshScene: boolean) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;

    if (freshScene || !this.exeMesh || !this.allyMesh) {
      this.clearLevel();
      this.buildRedVoidArena();

      this.bossX = -5.6;
      this.bossY = 0;
      this.exeMesh = buildExe();
      this.exeMesh.position.set(this.bossX, 0, 0);
      this.exeMesh.rotation.y = 0;
      this.levelGroup.add(this.exeMesh);

      // Lead controllable character = Amy at x = 3.8, Companion Cream = allyMesh at x = 5.4
      this.playerX = 3.8;
      this.playerY = 0;
      this.facing = -1;
      this.playerMesh = buildAmy();
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.playerMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.playerMesh);

      this.allyX = 5.4;
      this.allyMesh = buildCream();
      this.allyMesh.position.set(this.allyX, 0, 0.72);
      this.allyMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.allyMesh);
    } else {
      // Transitioning straight from Cream+Amy reunion: rebuild playerMesh=Amy & allyMesh=Cream seamlessly at exact positions
      if (this.playerMesh) this.levelGroup.remove(this.playerMesh);
      if (this.allyMesh) this.levelGroup.remove(this.allyMesh);
      if (this.warpRingGroup) this.warpRingGroup.visible = false;

      this.playerX = 3.8;
      this.playerY = 0;
      this.facing = -1;
      this.playerMesh = buildAmy();
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.playerMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.playerMesh);

      this.allyX = 5.4;
      this.allyMesh = buildCream();
      this.allyMesh.position.set(this.allyX, 0, 0.72);
      this.allyMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.allyMesh);
    }

    const au = this.playerMesh.userData as CharacterUserData;
    if (au?.hammerGroup) au.hammerGroup.visible = true;
    this.setSpinBallMode(this.exeMesh, false);

    if (!this.hammerWaveMesh) {
      this.hammerWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.96, 0.14, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.88 }),
      );
      this.hammerWaveMesh.visible = false;
      this.levelGroup.add(this.hammerWaveMesh);
    }
    if (!this.allyWaveMesh) {
      this.allyWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.84, 0.12, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.88 }),
      );
      this.allyWaveMesh.visible = false;
      this.levelGroup.add(this.allyWaveMesh);
    }

    this.screen = 'AC_DUO_TEAM_BOSS_EXE';
    this.acDuoLastBoss = 'team_exe';
    this.amyHp = 5;
    this.amyMaxHp = 5;
    this.amyInvuln = 0;
    this.bossHp = 6;
    this.bossMaxHp = 6;
    this.acDuoExeBossPhase = 'orbs';
    this.creamOrbVolleys = 0;
    this.bossStateTimer = 0.7;
    this.hammerSwingTimer = 0;
    this.hammerHitDone = false;
    this.bossStatusText = 'AMY & CREAM VS SONIC.EXE! DODGE ORBS & DASHES, STRIKE TOGETHER [X]!';

    sound.redVoidMusic();
    this.emit();
  }

  private startAcDuoSallyArrival() {
    this.clearTimers();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.creamOrbMeshes.forEach((ob) => this.levelGroup.remove(ob.mesh, ob.ring));
    this.creamOrbMeshes = [];
    if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;
    if (this.allyWaveMesh) this.allyWaveMesh.visible = false;

    this.screen = 'AC_DUO_SALLY_ARRIVAL';
    this.acDuoSallyArrPhase = 'walk';
    this.acDuoSallyArrTimer = 0;
    this.forestIntroIndex = 0;
    this.stagePrompt = 'FOOTSTEPS ECHO THROUGH THE RED VOID...';
    this.bossStatusText = '';

    // Put collapsed Sonic.exe in the background left
    if (this.exeMesh) {
      this.setSpinBallMode(this.exeMesh, false);
      this.exeMesh.visible = true;
      this.exeMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.exeMesh.position.set(-7.8, 0.36, -2.2);
    }

    // Position Amy & Cream on the right looking left
    this.playerX = 3.6;
    this.allyX = 5.2;
    this.facing = -1;
    if (this.playerMesh) {
      this.playerMesh.visible = true;
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.playerMesh.rotation.y = Math.PI;
    }
    if (this.allyMesh) {
      this.allyMesh.visible = true;
      this.allyMesh.position.set(this.allyX, 0, 0.72);
      this.allyMesh.rotation.y = Math.PI;
    }

    // Spawn Sally.exe walking in from far left
    this.bossX = -13.5;
    this.sallyExeMesh = buildSallyExe();
    this.sallyExeMesh.position.set(this.bossX, 0, 0);
    this.sallyExeMesh.rotation.y = 0;
    this.levelGroup.add(this.sallyExeMesh);

    sound.voidSilenceHum();
    this.emit();
  }

  public startAcDuoTeamBossSally(freshScene: boolean) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;

    if (freshScene || !this.playerMesh || !this.allyMesh || !this.sallyExeMesh) {
      this.clearLevel();
      this.buildRedVoidArena();

      this.exeMesh = buildExe();
      this.exeMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.exeMesh.position.set(-7.8, 0.36, -2.2);
      this.levelGroup.add(this.exeMesh);

      this.bossX = -3.8;
      this.sallyExeMesh = buildSallyExe();
      this.sallyExeMesh.position.set(this.bossX, 0, 0);
      this.sallyExeMesh.rotation.y = 0;
      this.levelGroup.add(this.sallyExeMesh);

      this.playerX = 3.6;
      this.playerY = 0;
      this.facing = -1;
      this.playerMesh = buildAmy();
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.playerMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.playerMesh);

      this.allyX = 5.2;
      this.allyMesh = buildCream();
      this.allyMesh.position.set(this.allyX, 0, 0.72);
      this.allyMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.allyMesh);
    }

    const au = this.playerMesh.userData as CharacterUserData;
    if (au?.hammerGroup) au.hammerGroup.visible = true;

    if (!this.hammerWaveMesh) {
      this.hammerWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.96, 0.14, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.88 }),
      );
      this.hammerWaveMesh.visible = false;
      this.levelGroup.add(this.hammerWaveMesh);
    }
    if (!this.allyWaveMesh) {
      this.allyWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.84, 0.12, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.88 }),
      );
      this.allyWaveMesh.visible = false;
      this.levelGroup.add(this.allyWaveMesh);
    }
    if (!this.sallyWaveMesh) {
      this.sallyWaveMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.48, 1.4, 0.9),
        new THREE.MeshBasicMaterial({ color: 0xef4444 }),
      );
      this.sallyWaveMesh.visible = false;
      this.levelGroup.add(this.sallyWaveMesh);
    }

    this.screen = 'AC_DUO_TEAM_BOSS_SALLY';
    this.acDuoLastBoss = 'team_sally';
    this.amyHp = 5;
    this.amyMaxHp = 5;
    this.amyInvuln = 0;
    this.bossHp = 7;
    this.bossMaxHp = 7;
    this.bossFacing = 1;
    this.bossState = 'guard';
    this.bossStateTimer = 1.05;
    this.sallyWaveActive = false;
    this.hammerSwingTimer = 0;
    this.hammerHitDone = false;
    this.bossStatusText = 'AMY & CREAM VS SALLY.EXE! HIT BEHIND OR AFTER HER LUNGE [X]!';

    sound.sallyBossMusic();
    this.emit();
  }

  private damageAcDuoBoss(from: 'team_exe' | 'team_sally') {
    this.bossHp = Math.max(0, this.bossHp - 1);
    sound.kickImpact();
    this.flash(0.55, 110);

    if (from === 'team_exe') {
      if (this.bossHp <= 0) {
        this.creamOrbMeshes.forEach((ob) => this.levelGroup.remove(ob.mesh, ob.ring));
        this.creamOrbMeshes = [];
        this.startAcDuoSallyArrival();
        return;
      }
      this.acDuoExeBossPhase = 'orbs';
      this.creamOrbVolleys = 0;
      this.bossStateTimer = 0.72;
      this.bossStatusText = `DUO STRIKE HIT! ${this.bossHp} HP LEFT ON SONIC.EXE!`;
      this.emit();
    } else {
      this.bossX = Math.max(-9.1, Math.min(9.1, this.bossX + this.facing * 2.1));
      if (this.bossHp <= 0) {
        this.sallyWaveActive = false;
        if (this.sallyWaveMesh) this.sallyWaveMesh.visible = false;
        if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;
        if (this.allyWaveMesh) this.allyWaveMesh.visible = false;
        this.startAcDuoVictoryWalk();
        return;
      }
      this.bossState = 'guard';
      this.bossStateTimer = this.bossHp <= 4 ? 0.85 : 1.15;
      this.bossStatusText =
        this.bossHp <= 4 ? 'DIRECT HIT! SALLY.EXE IS ENRAGED!' : `DIRECT HIT! ${this.bossHp} HP LEFT!`;
      this.emit();
    }
  }

  private damageAcDuo(from: 'team_exe' | 'team_sally') {
    this.amyHp = Math.max(0, this.amyHp - 1);
    this.amyInvuln = 1.25;
    sound.staticBurst();
    this.flash(0.75, 140);
    if (this.amyHp <= 0) {
      this.startAcDuoContinue(from);
      return;
    }
    this.emit();
  }

  private startAcDuoContinue(
    stage: 'cream_cheese' | 'amy_sally' | 'amy_pit' | 'team_exe' | 'team_sally',
  ) {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.acDuoLastBoss = stage;
    this.soloFailVictim = 'amy_cream';
    this.soloFailStage = stage === 'cream_cheese' || stage === 'amy_sally' ? 'boss1' : 'boss2';
    this.soloContinueCountdown = 10;
    this.soloContinueAccum = 0;
    this.worstBlackOpacity = 0;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;

    this.scene.background = new THREE.Color(0x050107);
    this.scene.fog = new THREE.FogExp2(0x0b0109, 0.055);

    const amb = new THREE.AmbientLight(0xfda4af, 0.44);
    const spotColor = stage === 'cream_cheese' ? 0xfbbf24 : 0xf472b6;
    const spot = new THREE.PointLight(spotColor, 4.2, 16);
    spot.position.set(0, 4.8, 2.5);
    const rim = new THREE.DirectionalLight(0xef4444, 1.0);
    rim.position.set(-4, 5, -5);
    this.levelGroup.add(amb, spot, rim);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(22, 36),
      new THREE.MeshStandardMaterial({ color: 0x140b18, roughness: 0.85, metalness: 0.15 }),
    );
    floor.rotation.x = -Math.PI / 2;
    this.levelGroup.add(floor);

    if (stage === 'cream_cheese') {
      this.playerMesh = buildCream();
      this.setSpinBallMode(this.playerMesh, false);
      this.playerMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.playerMesh.position.set(0.55, 0.48, 0);
      this.levelGroup.add(this.playerMesh);
    } else if (stage === 'amy_sally' || stage === 'amy_pit') {
      this.playerMesh = buildAmy();
      this.setSpinBallMode(this.playerMesh, false);
      this.playerMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.playerMesh.position.set(0.55, 0.48, 0);
      const au = this.playerMesh.userData as CharacterUserData;
      if (au?.hammerGroup) au.hammerGroup.visible = true;
      this.levelGroup.add(this.playerMesh);
    } else {
      // Both Amy & Cream collapsed under the Continue spotlight!
      this.playerMesh = buildAmy();
      this.setSpinBallMode(this.playerMesh, false);
      this.playerMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.playerMesh.position.set(0.7, 0.48, -0.45);
      const au = this.playerMesh.userData as CharacterUserData;
      if (au?.hammerGroup) au.hammerGroup.visible = true;
      this.levelGroup.add(this.playerMesh);

      this.allyMesh = buildCream();
      this.setSpinBallMode(this.allyMesh, false);
      this.allyMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.allyMesh.position.set(0.15, 0.46, 0.72);
      this.levelGroup.add(this.allyMesh);
    }

    this.camera.position.set(0, 2.35, 6.9);
    this.camera.lookAt(0, 0.45, 0);

    this.screen = 'AC_DUO_KO';
    sound.continueMusic();
    this.emit();
  }

  public retryAcDuoBoss() {
    if (this.acDuoLastBoss === 'cream_cheese') {
      this.startAcDuoCreamBoss1(true);
    } else if (this.acDuoLastBoss === 'amy_sally') {
      this.startAcDuoAmyBoss1(true);
    } else if (this.acDuoLastBoss === 'amy_pit') {
      this.startAcDuoAmyBoss2(false);
    } else if (this.acDuoLastBoss === 'team_exe') {
      this.startAcDuoTeamBossExe(true);
    } else {
      this.startAcDuoTeamBossSally(true);
    }
  }

  private startAcDuoVictoryWalk() {
    this.clearTimers();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.screen = 'AC_DUO_VICTORY_WALK';
    this.acDuoVictoryPhase = 'lay';
    this.acDuoVictoryTimer = 0;
    this.stagePrompt = 'SONIC.EXE AND SALLY.EXE COLLAPSED!';
    this.bossStatusText = '';
    this.worstBlackOpacity = 0;

    if (this.exeMesh) {
      this.setSpinBallMode(this.exeMesh, false);
      this.exeMesh.visible = true;
      this.exeMesh.scale.setScalar(1);
      this.exeMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.exeMesh.position.set(-2.4, 0.36, -0.5);
    }
    if (this.sallyExeMesh) {
      this.sallyExeMesh.visible = true;
      this.sallyExeMesh.scale.setScalar(1);
      this.sallyExeMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.sallyExeMesh.position.set(-0.6, 0.36, 0.35);
    }

    this.playerX = 3.2;
    this.allyX = 4.7;
    if (this.playerMesh) {
      this.playerMesh.visible = true;
      this.playerMesh.position.set(this.playerX, 0, -0.2);
      this.playerMesh.rotation.y = Math.PI;
    }
    if (this.allyMesh) {
      this.allyMesh.visible = true;
      this.allyMesh.position.set(this.allyX, 0, 0.55);
      this.allyMesh.rotation.y = Math.PI;
    }

    this.camera.position.set(0.5, 3.0, 12.8);
    this.camera.lookAt(0, 1.35, 0);
    sound.surviveChime();
    this.emit();
  }

  private startAcDuoEnding() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.screen = 'AC_DUO_ENDING';
    this.soloEndingTimer = 0;
    this.soloEndingButtonsVisible = true;
    this.worstBlackOpacity = 0;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.scene.background = new THREE.Color(0x000000);
    sound.voidSilenceHum();
    this.emit();
  }

  // ================================================================
  // CREAM & SALLY DUO (DEMO): CREAM (2-3-1 -> CHEESE.EXE -> EXIT) -> SALLY (3-1-4-2 -> FOG -> AMY.EXE -> SONIC.EXE -> VANISH)
  // -> RED VOID REUNION (CREAM ALONE -> SALLY APPEARS -> DIALOGUE -> EXE APPEARS -> TEAM EXE -> GIANT WARP RING -> BLACK ENDING)
  // ================================================================
  public startCreamSallyDuoRoute() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.csDuoFallenEarly = null;
    this.currentVictim = 1;
    this.currentAct = 1;
    this.titleZone = '2-3-1 PUZZLE CHAMBER';
    this.titleAct = 'CREAM & SALLY DUO · PART 1 (CREAM)';
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;
    this.screen = 'TITLE_CARD';
    sound.tone(659.25, 0.14, 'triangle', 0.12);
    this.emit();

    this.later(() => {
      if (this.disposed) return;
      this.buildCsDuoCreamPuzzle();
    }, 1250);
  }

  private buildCsDuoCreamPuzzle() {
    this.clearTimers();
    this.clearLevel();
    this.screen = 'CS_DUO_CREAM_PUZZLE';
    this.playerX = -7.5;
    this.playerY = 0;
    this.facing = 1;
    this.eventTriggered = false;
    this.creamPuzzleStep = 0;
    this.puzzleDoorOpen = false;
    this.puzzleDoorSlide = 0;
    this.puzzleNearNum = null;
    this.puzzleMessage = 'CREAM FIRST: HIT ORBS IN ORDER 2 -> 3 -> 1 USING [E] OR [X]!';
    this.hammerSwingTimer = 0;

    this.buildCreamPuzzleChamberScene();

    const switchSpecs: { num: 1 | 2 | 3; x: number }[] = [
      { num: 1, x: -3.0 },
      { num: 2, x: 3.5 },
      { num: 3, x: 10.0 },
    ];
    this.puzzleSwitches = switchSpecs.map((spec) => {
      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.85, 1.0, 12),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55 }),
      );
      ped.position.set(spec.x, 0.5, -1.3);
      this.levelGroup.add(ped);

      const badge = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 1.1, 0.25),
        new THREE.MeshBasicMaterial({ map: this.trackTex(texLabelBadge(String(spec.num), '#1e293b', '#facc15')) }),
      );
      badge.position.set(spec.x, 3.0, -1.6);
      this.levelGroup.add(badge);

      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.46, 18, 18),
        new THREE.MeshStandardMaterial({
          color: 0xef4444,
          emissive: 0xb91c1c,
          emissiveIntensity: 0.65,
          roughness: 0.25,
        }),
      );
      orb.position.set(spec.x, 1.65, -1.3);
      this.levelGroup.add(orb);

      const light = new THREE.PointLight(0xef4444, 2.1, 7);
      light.position.set(spec.x, 1.9, -0.5);
      this.levelGroup.add(light);

      return { num: spec.num, x: spec.x, activated: false, orb, light };
    });

    this.playerMesh = buildCream();
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(-6, 3.0, 11.4);
    this.camera.lookAt(-5, 1.6, 0);
    sound.musicBoxMusic();
    this.emit();
  }

  private startCsDuoCheeseIntro() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.screen = 'CS_DUO_CHEESE_INTRO';
    this.forestIntroIndex = 0;

    this.buildCreamPuzzleChamberScene();
    if (this.puzzleDoorGroup) {
      this.puzzleDoorGroup.position.y = 7.2;
    }

    this.playerX = -4.6;
    this.playerY = 0;
    this.facing = 1;
    this.playerMesh = buildCream();
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.playerMesh.rotation.y = 0;
    this.levelGroup.add(this.playerMesh);

    this.bossX = 4.6;
    this.bossY = 1.25;
    this.cheeseExeMesh = buildCheeseExe();
    this.cheeseExeMesh.position.set(this.bossX, this.bossY, 0);
    this.cheeseExeMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.cheeseExeMesh);

    this.camera.position.set(0, 2.9, 12.2);
    this.camera.lookAt(0, 1.45, 0);
    sound.cheeseChirp();
    this.flash(0.55, 130);
    this.emit();
  }

  public startCsDuoCreamBoss1(freshScene: boolean) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;

    if (freshScene || !this.playerMesh || !this.cheeseExeMesh) {
      this.clearLevel();
      this.buildCreamPuzzleChamberScene();
      if (this.puzzleDoorGroup) this.puzzleDoorGroup.position.y = 7.2;

      this.playerX = -5.5;
      this.playerY = 0;
      this.facing = 1;
      this.playerMesh = buildCream();
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.levelGroup.add(this.playerMesh);

      this.bossX = 5.2;
      this.bossY = 2.4;
      this.cheeseExeMesh = buildCheeseExe();
      this.cheeseExeMesh.position.set(this.bossX, this.bossY, 0);
      this.cheeseExeMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.cheeseExeMesh);
    }

    if (!this.hammerWaveMesh) {
      this.hammerWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.82, 0.12, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.9 }),
      );
      this.hammerWaveMesh.visible = false;
      this.levelGroup.add(this.hammerWaveMesh);
    }

    this.screen = 'CS_DUO_CREAM_BOSS_1';
    this.csDuoLastBoss = 'cream_cheese';
    this.amyHp = 5;
    this.amyMaxHp = 5;
    this.amyInvuln = 0;
    this.bossHp = 3;
    this.bossMaxHp = 3;
    this.bossState = 'bounce';
    this.bossStateTimer = 4.0;
    this.cheeseVx = -7.6;
    this.cheeseVy = 6.5;
    this.hammerSwingTimer = 0;
    this.hammerHitDone = false;
    this.bossStatusText = 'CHEESE.EXE IS BOUNCING! DODGE UNTIL HE STOPS, THEN HIT [X]!';

    sound.sallyBossMusic();
    this.emit();
  }

  private startCsDuoCreamRunExit() {
    this.clearTimers();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    if (this.cheeseExeMesh) this.cheeseExeMesh.visible = false;
    if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;

    this.screen = 'CS_DUO_CREAM_RUN_EXIT';
    this.creamExitTimer = 0;
    this.stagePrompt = 'CREAM ESCAPED THE PUZZLE ROOM... MEANWHILE, SALLY...';
    this.bossStatusText = '';
    this.emit();
  }

  public startCsDuoSallyTransition() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.currentVictim = 2;
    this.titleZone = '3-1-4-2 PUZZLE CHAMBER';
    this.titleAct = 'CREAM & SALLY DUO · PART 2 (SALLY)';
    this.worstBlackOpacity = 0;
    this.screen = 'TITLE_CARD';
    sound.tone(523.25, 0.14, 'triangle', 0.12);
    this.emit();

    this.later(() => {
      if (this.disposed) return;
      this.buildCsDuoSallyPuzzle();
    }, 1250);
  }

  private buildCsDuoSallyPuzzle() {
    this.clearTimers();
    this.clearLevel();
    this.screen = 'CS_DUO_SALLY_PUZZLE';
    this.playerX = -8.5;
    this.playerY = 0;
    this.facing = 1;
    this.eventTriggered = false;
    this.sallyPuzzleStep = 0;
    this.puzzleDoorOpen = false;
    this.puzzleDoorSlide = 0;
    this.puzzleNearNum = null;
    this.puzzleMessage = 'HIT THE 4 NUMBERED ORBS IN ORDER: 3 -> 1 -> 4 -> 2 USING [E] OR [X]!';
    this.hammerSwingTimer = 0;

    this.buildSallyPuzzleChamberScene();

    const switchSpecs: { num: 1 | 2 | 3 | 4; x: number }[] = [
      { num: 1, x: -4.5 },
      { num: 2, x: 0.5 },
      { num: 3, x: 5.5 },
      { num: 4, x: 10.5 },
    ];
    this.puzzleSwitches = switchSpecs.map((spec) => {
      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.85, 1.0, 12),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55 }),
      );
      ped.position.set(spec.x, 0.5, -1.3);
      this.levelGroup.add(ped);

      const badge = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 1.1, 0.25),
        new THREE.MeshBasicMaterial({ map: this.trackTex(texLabelBadge(String(spec.num), '#1e293b', '#38bdf8')) }),
      );
      badge.position.set(spec.x, 3.0, -1.6);
      this.levelGroup.add(badge);

      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.46, 18, 18),
        new THREE.MeshStandardMaterial({
          color: 0xef4444,
          emissive: 0xb91c1c,
          emissiveIntensity: 0.65,
          roughness: 0.25,
        }),
      );
      orb.position.set(spec.x, 1.65, -1.3);
      this.levelGroup.add(orb);

      const light = new THREE.PointLight(0xef4444, 2.1, 7);
      light.position.set(spec.x, 1.9, -0.5);
      this.levelGroup.add(light);

      return { num: spec.num, x: spec.x, activated: false, orb, light };
    });

    this.playerMesh = buildSally();
    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(-6.5, 3.0, 11.8);
    this.camera.lookAt(-5.5, 1.6, 0);
    sound.musicBoxMusic();
    this.emit();
  }

  private startCsDuoSallyExitCutscene() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.screen = 'CS_DUO_SALLY_EXIT_CUTSCENE';
    this.soloExitTimer = 0;
    this.soloExitPhase = 'door';
    this.stagePrompt = 'SALLY WALKED OUT OF THE PUZZLE ROOM INTO HEAVY FOG...';
    this.playerX = -2.2;
    this.playerY = 0;
    this.facing = 1;

    this.buildFoggyForestScene(8, true);

    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });
    const leftRoomFloor = new THREE.Mesh(
      new THREE.BoxGeometry(7, 0.25, 8),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.72 }),
    );
    leftRoomFloor.position.set(-4.0, 0.05, 0);
    const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.9, 5.4, 3.8), stoneMat);
    frameL.position.set(-0.5, 2.7, -2.2);
    const frameR = new THREE.Mesh(new THREE.BoxGeometry(0.9, 5.4, 3.8), stoneMat);
    frameR.position.set(-0.5, 2.7, 2.2);
    const topArch = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 5.4), stoneMat);
    topArch.position.set(-0.5, 5.5, 0);
    this.levelGroup.add(leftRoomFloor, frameL, frameR, topArch);

    this.playerMesh = buildSally();
    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(-1.5, 2.85, 10.6);
    this.camera.lookAt(0, 1.45, 0);
    sound.fogAmbienceMusic();
    this.emit();
  }

  private startCsDuoSallyFogWalk() {
    this.clearTimers();
    this.clearLevel();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.screen = 'CS_DUO_SALLY_FOG_WALK';
    this.eventTriggered = false;
    this.playerX = 0;
    this.playerY = 0;
    this.facing = 1;
    this.stagePrompt = 'WALK RIGHT [▶] INTO THE FOG (CANNOT GO LEFT)';

    this.buildFoggyForestScene(12, true);

    this.playerMesh = buildSally();
    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;
    setPitchBlackSilhouette(this.playerMesh, true, false);
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(2.4, 2.85, 11.2);
    this.camera.lookAt(1.4, 1.45, 0);
    sound.fogAmbienceMusic();
    this.emit();
  }

  private startCsDuoSallyAmyIntro() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.screen = 'CS_DUO_SALLY_AMY_INTRO';
    this.stagePrompt = '';
    this.forestIntroIndex = 0;
    this.forestApproachDone = false;

    this.buildFoggyForestScene(0, true);

    this.playerX = -5.2;
    this.playerY = 0;
    this.facing = 1;
    this.playerMesh = buildSally();
    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;
    setPitchBlackSilhouette(this.playerMesh, true, false);
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    const includeCreamExe = this.csDuoFallenEarly === 'cream';
    this.bossX = 11.0;
    this.amyExeMesh = buildAmyExe();
    this.amyExeMesh.position.set(this.bossX, 0, includeCreamExe ? -0.5 : 0);
    this.amyExeMesh.rotation.y = Math.PI;
    setPitchBlackSilhouette(this.amyExeMesh, true, true);
    this.levelGroup.add(this.amyExeMesh);

    if (includeCreamExe) {
      this.creamBossX = 12.8;
      this.creamBossY = 0;
      this.creamExeMesh = buildCreamExe();
      this.creamExeMesh.position.set(this.creamBossX, 0, 0.7);
      this.creamExeMesh.rotation.y = Math.PI;
      setPitchBlackSilhouette(this.creamExeMesh, true, true);
      this.levelGroup.add(this.creamExeMesh);
    }

    this.camera.position.set(0, 2.9, 12.6);
    this.camera.lookAt(0, 1.45, 0);
    sound.fogAmbienceMusic();
    this.emit();
  }

  public startCsDuoSallyBoss1(freshScene: boolean) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;

    const includeCreamExe = this.csDuoFallenEarly === 'cream';
    if (
      freshScene ||
      !this.playerMesh ||
      !this.amyExeMesh ||
      (includeCreamExe && !this.creamExeMesh)
    ) {
      this.clearLevel();
      this.buildFoggyForestScene(0, true);

      this.playerX = -5.4;
      this.playerY = 0;
      this.facing = 1;
      this.playerMesh = buildSally();
      setPitchBlackSilhouette(this.playerMesh, true, false);
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.levelGroup.add(this.playerMesh);

      this.bossX = 4.6;
      this.amyExeMesh = buildAmyExe();
      this.amyExeMesh.position.set(this.bossX, 0, includeCreamExe ? -0.35 : 0);
      this.amyExeMesh.rotation.y = Math.PI;
      setPitchBlackSilhouette(this.amyExeMesh, true, true);
      this.levelGroup.add(this.amyExeMesh);

      if (includeCreamExe) {
        this.creamBossX = 6.4;
        this.creamBossY = 0;
        this.creamExeMesh = buildCreamExe();
        this.creamExeMesh.position.set(this.creamBossX, 0, 0.35);
        this.creamExeMesh.rotation.y = Math.PI;
        setPitchBlackSilhouette(this.creamExeMesh, true, true);
        this.levelGroup.add(this.creamExeMesh);
      }
    }

    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;

    if (!this.hammerWaveMesh) {
      this.hammerWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.98, 0.13, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.88 }),
      );
      this.hammerWaveMesh.visible = false;
      this.levelGroup.add(this.hammerWaveMesh);
    }

    this.screen = 'CS_DUO_SALLY_BOSS_1';
    this.csDuoLastBoss = 'sally_amy';
    this.amyHp = 5;
    this.amyMaxHp = 5;
    this.amyInvuln = 0;
    this.bossHp = includeCreamExe ? 7 : 5;
    this.bossMaxHp = includeCreamExe ? 7 : 5;
    this.sallyBoss1Phase = 'amy_prep';
    this.bossStateTimer = 0.9;
    this.hammerSwingTimer = 0;
    this.hammerHitDone = false;
    this.bossStatusText = 'BLOCK WITH SHIELD [S / ▼] TO PARRY, THEN SLASH WITH SWORD [X]!';

    sound.fogDuoBossMusic();
    this.emit();
  }

  private startCsDuoSallyExeIntro() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.screen = 'CS_DUO_SALLY_EXE_INTRO';
    this.sallyExeCutPhase = 'run';
    this.sallyExeCutTimer = 0;
    this.forestIntroIndex = 0;
    this.stagePrompt = '';
    this.bossStatusText = '';

    this.buildFoggyForestScene(0, false);

    this.playerX = -6.2;
    this.playerY = 0;
    this.facing = 1;
    this.playerMesh = buildSally();
    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    this.bossX = 2.45;
    this.exeMesh = buildExe();
    this.exeMesh.visible = false;
    this.exeMesh.position.set(this.bossX, 0, 0);
    this.exeMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.exeMesh);

    this.camera.position.set(-3.5, 2.9, 12.2);
    this.camera.lookAt(-2.5, 1.45, 0);
    sound.fogAmbienceMusic();
    this.emit();
  }

  public startCsDuoSallyBoss2(freshScene: boolean) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;

    if (freshScene || !this.playerMesh || !this.exeMesh) {
      this.clearLevel();
      this.buildFoggyForestScene(0, false);

      this.playerX = -4.8;
      this.playerY = 0;
      this.facing = 1;
      this.playerMesh = buildSally();
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.levelGroup.add(this.playerMesh);

      this.bossX = 4.4;
      this.exeMesh = buildExe();
      this.exeMesh.position.set(this.bossX, 0, 0);
      this.exeMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.exeMesh);
    }

    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;

    if (!this.hammerWaveMesh) {
      this.hammerWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.98, 0.13, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.88 }),
      );
      this.hammerWaveMesh.visible = false;
      this.levelGroup.add(this.hammerWaveMesh);
    }
    if (!this.sallyWaveMesh) {
      this.sallyWaveMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 1.45, 0.9),
        new THREE.MeshBasicMaterial({ color: 0xef4444 }),
      );
      this.sallyWaveMesh.visible = false;
      this.levelGroup.add(this.sallyWaveMesh);
    }

    this.screen = 'CS_DUO_SALLY_BOSS_2';
    this.csDuoLastBoss = 'sally_exe';
    this.amyHp = 5;
    this.amyMaxHp = 5;
    this.amyInvuln = 0;
    this.bossHp = 6;
    this.bossMaxHp = 6;
    this.sallyBoss2Phase = 'tp_prep';
    this.bossStateTimer = 0.85;
    this.sallyWaveActive = false;
    this.hammerSwingTimer = 0;
    this.hammerHitDone = false;
    this.bossStatusText = 'PARRY HIS LUNGE WITH SHIELD [S / ▼], THEN SLASH [X]!';

    sound.sallyBossMusic();
    this.emit();
  }

  private startCsDuoSallyExeVanish() {
    this.clearTimers();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.screen = 'CS_DUO_SALLY_EXE_VANISH';
    this.csDuoVanishPhase = 'lay';
    this.csDuoVanishTimer = 0;
    this.worstBlackOpacity = 0;
    this.stagePrompt = 'SONIC.EXE COLLAPSED TO THE GROUND...';
    this.bossStatusText = '';

    if (this.exeMesh) {
      this.exeMesh.visible = true;
      this.exeMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.exeMesh.position.set(3.2, 0.36, 0);
    }
    if (this.playerMesh) {
      this.playerMesh.visible = true;
      this.playerMesh.scale.setScalar(1);
      this.playerMesh.rotation.set(0, 0, 0);
      this.playerMesh.position.set(-2.4, 0, 0);
    }

    sound.surviveChime();
    this.emit();
  }

  private startCsDuoSallyFinishFail() {
    this.clearTimers();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;

    this.screen = 'CS_DUO_SALLY_FINISH_FAIL';
    this.csDuoFinishPhase = 'appear';
    this.csDuoFinishTimer = 0;
    this.worstBlackOpacity = 0;
    this.stagePrompt = 'SONIC.EXE APPEARED RIGHT IN FRONT OF SALLY... NO MERCY!';
    this.bossStatusText = '';

    // Sonic.exe spawns straight in front of Sally without kicking her back!
    const frontX = Math.max(-8.8, Math.min(8.8, this.playerX + 2.2));
    this.exeMesh = buildExe();
    this.exeMesh.position.set(frontX, 0, 0);
    this.exeMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.exeMesh);
    if (this.playerMesh) {
      this.playerMesh.rotation.y = 0;
    }

    sound.teleport();
    sound.voidSilenceHum();
    this.flash(0.55, 110);
    this.emit();
  }

  private startCsDuoCreamAmbushFail() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.screen = 'CS_DUO_CREAM_AMBUSH_FAIL';
    this.csDuoAmbushPhase = 'look';
    this.csDuoAmbushTimer = 0;
    this.worstBlackOpacity = 1;
    this.stagePrompt = 'CREAM STOOD ALONE IN THE RED VOID...';

    this.buildRedVoidArena();

    this.playerX = 1.2;
    this.playerY = 0;
    this.playerMesh = buildCream();
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.playerMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.playerMesh);

    this.cheeseExeMesh = buildCheeseExe();
    this.cheeseExeMesh.visible = false;
    this.cheeseExeMesh.position.set(-12.5, 1.42, 0);
    this.levelGroup.add(this.cheeseExeMesh);

    this.camera.position.set(0, 2.8, 12.2);
    this.camera.lookAt(0.4, 1.4, 0);
    sound.voidSilenceHum();
    this.emit();
  }

  public startCsDuoVoidReunion(freshFromBlack = false) {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.screen = 'CS_DUO_VOID_REUNION';
    this.csDuoVoidPhase = 'fade_in';
    this.csDuoVoidTimer = 0;
    this.forestIntroIndex = 0;
    this.worstBlackOpacity = freshFromBlack ? 0 : 1;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.stagePrompt = 'CREAM WAITED ALONE IN THE RED VOID...';

    this.buildRedVoidArena();

    // Cream stands on the right, NO Sonic.exe yet
    this.playerX = 5.2;
    this.playerY = 0;
    this.playerMesh = buildCream();
    this.playerMesh.position.set(this.playerX, 0, 0.5);
    this.playerMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.playerMesh);

    // Hidden Sally in front of Cream (EXE brought her there)
    this.allyX = 2.2;
    this.allyMesh = buildSally();
    const su = this.allyMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;
    this.allyMesh.visible = false;
    this.allyMesh.position.set(this.allyX, 0, -0.2);
    this.allyMesh.rotation.y = 0;
    this.levelGroup.add(this.allyMesh);

    // Hidden Sonic.exe on left
    this.bossX = -5.6;
    this.bossY = 0;
    this.exeMesh = buildExe();
    this.exeMesh.visible = false;
    this.exeMesh.position.set(this.bossX, 0, 0);
    this.exeMesh.rotation.y = 0;
    this.levelGroup.add(this.exeMesh);

    this.camera.position.set(0, 2.95, 12.8);
    this.camera.lookAt(0, 1.45, 0);
    sound.voidSilenceHum();
    this.emit();
  }

  public startCsDuoTeamBossExe(freshScene: boolean) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;

    if (freshScene || !this.exeMesh) {
      this.clearLevel();
      this.buildRedVoidArena();

      this.bossX = -5.6;
      this.bossY = 0;
      this.exeMesh = buildExe();
      this.exeMesh.position.set(this.bossX, 0, 0);
      this.exeMesh.rotation.y = 0;
      this.levelGroup.add(this.exeMesh);
    } else {
      if (this.playerMesh) this.levelGroup.remove(this.playerMesh);
      if (this.allyMesh) this.levelGroup.remove(this.allyMesh);
    }

    // Playable lead = Sally (Sword & Shield), Companion = Cream
    this.playerX = 3.4;
    this.playerY = 0;
    this.facing = -1;
    this.playerMesh = buildSally();
    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.playerMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.playerMesh);

    this.allyX = 5.2;
    this.allyMesh = buildCream();
    this.allyMesh.position.set(this.allyX, 0, 0.72);
    this.allyMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.allyMesh);

    this.setSpinBallMode(this.exeMesh, false);

    if (!this.hammerWaveMesh) {
      this.hammerWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.98, 0.13, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.88 }),
      );
      this.hammerWaveMesh.visible = false;
      this.levelGroup.add(this.hammerWaveMesh);
    }
    if (!this.allyWaveMesh) {
      this.allyWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.84, 0.12, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.88 }),
      );
      this.allyWaveMesh.visible = false;
      this.levelGroup.add(this.allyWaveMesh);
    }

    this.screen = 'CS_DUO_TEAM_BOSS_EXE';
    this.csDuoLastBoss = 'team_exe';
    this.amyHp = 5;
    this.amyMaxHp = 5;
    this.amyInvuln = 0;
    this.bossHp = 6;
    this.bossMaxHp = 6;
    this.csDuoExeBossPhase = 'orbs';
    this.creamOrbVolleys = 0;
    this.bossStateTimer = 0.7;
    this.hammerSwingTimer = 0;
    this.hammerHitDone = false;
    this.bossStatusText = 'SALLY & CREAM VS SONIC.EXE! SHIELD [S / ▼] & DUO STRIKE [X]!';

    sound.redVoidMusic();
    this.emit();
  }

  private damageCsDuoBoss() {
    this.bossHp = Math.max(0, this.bossHp - 1);
    sound.kickImpact();
    this.flash(0.55, 110);

    if (this.bossHp <= 0) {
      this.creamOrbMeshes.forEach((ob) => this.levelGroup.remove(ob.mesh, ob.ring));
      this.creamOrbMeshes = [];
      if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;
      if (this.allyWaveMesh) this.allyWaveMesh.visible = false;
      this.startCsDuoWarpEnding();
      return;
    }

    this.csDuoExeBossPhase = 'orbs';
    this.creamOrbVolleys = 0;
    this.bossStateTimer = 0.72;
    this.bossStatusText = `DUO STRIKE HIT! ${this.bossHp} HP LEFT ON SONIC.EXE!`;
    this.emit();
  }

  private damageCsDuo() {
    this.amyHp = Math.max(0, this.amyHp - 1);
    this.amyInvuln = 1.25;
    sound.staticBurst();
    this.flash(0.75, 140);
    if (this.amyHp <= 0) {
      this.startCsDuoContinue('team_exe');
      return;
    }
    this.emit();
  }

  private startCsDuoContinue(stage: 'cream_cheese' | 'sally_amy' | 'sally_exe' | 'team_exe') {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.csDuoLastBoss = stage;
    this.soloFailVictim = 'cream_sally';
    this.soloFailStage = stage === 'cream_cheese' || stage === 'sally_amy' ? 'boss1' : 'boss2';
    this.soloContinueCountdown = 10;
    this.soloContinueAccum = 0;
    this.worstBlackOpacity = 0;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;

    this.scene.background = new THREE.Color(0x050107);
    this.scene.fog = new THREE.FogExp2(0x0b0109, 0.055);

    const amb = new THREE.AmbientLight(0xbae6fd, 0.44);
    const spotColor = stage === 'cream_cheese' ? 0xfbbf24 : 0x38bdf8;
    const spot = new THREE.PointLight(spotColor, 4.2, 16);
    spot.position.set(0, 4.8, 2.5);
    const rim = new THREE.DirectionalLight(0xef4444, 1.0);
    rim.position.set(-4, 5, -5);
    this.levelGroup.add(amb, spot, rim);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(22, 36),
      new THREE.MeshStandardMaterial({ color: 0x140b18, roughness: 0.85, metalness: 0.15 }),
    );
    floor.rotation.x = -Math.PI / 2;
    this.levelGroup.add(floor);

    if (stage === 'cream_cheese') {
      this.playerMesh = buildCream();
      this.setSpinBallMode(this.playerMesh, false);
      this.playerMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.playerMesh.position.set(0.55, 0.48, 0);
      this.levelGroup.add(this.playerMesh);
    } else if (stage === 'sally_amy' || stage === 'sally_exe') {
      this.playerMesh = buildSally();
      this.setSpinBallMode(this.playerMesh, false);
      this.playerMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.playerMesh.position.set(0.55, 0.48, 0);
      const su = this.playerMesh.userData as CharacterUserData;
      if (su?.swordGroup) su.swordGroup.visible = true;
      if (su?.shieldGroup) su.shieldGroup.visible = true;
      this.levelGroup.add(this.playerMesh);
    } else {
      // Both Sally & Cream collapsed under the Continue spotlight
      this.playerMesh = buildSally();
      this.setSpinBallMode(this.playerMesh, false);
      this.playerMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.playerMesh.position.set(0.7, 0.48, -0.45);
      const su = this.playerMesh.userData as CharacterUserData;
      if (su?.swordGroup) su.swordGroup.visible = true;
      if (su?.shieldGroup) su.shieldGroup.visible = true;
      this.levelGroup.add(this.playerMesh);

      this.allyMesh = buildCream();
      this.setSpinBallMode(this.allyMesh, false);
      this.allyMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.allyMesh.position.set(0.15, 0.46, 0.72);
      this.levelGroup.add(this.allyMesh);
    }

    this.camera.position.set(0, 2.35, 6.9);
    this.camera.lookAt(0, 0.45, 0);

    this.screen = 'CS_DUO_KO';
    sound.continueMusic();
    this.emit();
  }

  public retryCsDuoBoss() {
    if (this.csDuoLastBoss === 'cream_cheese') {
      this.startCsDuoCreamBoss1(true);
    } else if (this.csDuoLastBoss === 'sally_amy') {
      this.startCsDuoSallyBoss1(true);
    } else if (this.csDuoLastBoss === 'sally_exe') {
      this.startCsDuoSallyBoss2(true);
    } else {
      this.startCsDuoTeamBossExe(true);
    }
  }

  private startCsDuoWarpEnding() {
    this.clearTimers();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.screen = 'CS_DUO_WARP_ENDING';
    this.csDuoWarpPhase = 'exe_lay';
    this.csDuoWarpTimer = 0;
    this.worstBlackOpacity = 0;
    this.stagePrompt = 'SONIC.EXE COLLAPSED TO THE GROUND...';
    this.bossStatusText = '';

    if (this.exeMesh) {
      this.setSpinBallMode(this.exeMesh, false);
      this.exeMesh.visible = true;
      this.exeMesh.scale.setScalar(1);
      this.exeMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.exeMesh.position.set(-4.2, 0.36, -0.35);
    }

    this.playerX = -0.8;
    this.allyX = -2.15;
    if (this.playerMesh) {
      this.playerMesh.visible = true;
      this.playerMesh.position.set(this.playerX, 0, -0.2);
      this.playerMesh.rotation.y = 0;
    }
    if (this.allyMesh) {
      this.allyMesh.visible = true;
      this.allyMesh.position.set(this.allyX, 0, 0.55);
      this.allyMesh.rotation.y = 0;
    }

    const warp = this.buildWarpRingMesh(2.2);
    warp.position.set(9.4, 2.75, 0);
    warp.visible = false;
    this.levelGroup.add(warp);
    this.warpRingGroup = warp;

    this.camera.position.set(0, 2.95, 13.0);
    this.camera.lookAt(0, 1.4, 0);
    sound.surviveChime();
    this.emit();
  }

  private startCsDuoEnding() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.screen = 'CS_DUO_ENDING';
    this.soloEndingTimer = 0;
    this.soloEndingButtonsVisible = true;
    this.worstBlackOpacity = 0;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.scene.background = new THREE.Color(0x000000);
    sound.voidSilenceHum();
    this.emit();
  }

  // ================================================================
  // AMY & SALLY DUO (DEMO): SALLY 3-1-4-2 -> AMY 1-2-3 -> KIND & FAIR (RAINBOW + SPEED SHOES + [Z] JUMP SPIKES -> WARP RING)
  // -> SALLY FOG VS SONIC.EXE -> WARP REUNION -> CREAM.EXE RUSH -> AMY & SALLY VS CREAM.EXE -> WARP ENDING -> BLACK
  // ================================================================
  public startAmySallyDuoRoute() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.asDuoFallenEarly = null;
    this.currentVictim = 2;
    this.currentAct = 1;
    this.titleZone = '3-1-4-2 PUZZLE CHAMBER';
    this.titleAct = 'AMY & SALLY DUO · PART 1 (SALLY)';
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;
    this.screen = 'TITLE_CARD';
    sound.tone(523.25, 0.14, 'triangle', 0.12);
    this.emit();

    this.later(() => {
      if (this.disposed) return;
      this.buildAsDuoSallyPuzzle();
    }, 1250);
  }

  private buildAsDuoSallyPuzzle() {
    this.clearTimers();
    this.clearLevel();
    this.screen = 'AS_DUO_SALLY_PUZZLE';
    this.playerX = -8.5;
    this.playerY = 0;
    this.facing = 1;
    this.eventTriggered = false;
    this.sallyPuzzleStep = 0;
    this.puzzleDoorOpen = false;
    this.puzzleDoorSlide = 0;
    this.puzzleNearNum = null;
    this.puzzleMessage = 'SALLY FIRST: HIT 4 ORBS IN ORDER 3 -> 1 -> 4 -> 2 USING [E] OR [X]!';
    this.hammerSwingTimer = 0;

    this.buildSallyPuzzleChamberScene();

    const switchSpecs: { num: 1 | 2 | 3 | 4; x: number }[] = [
      { num: 1, x: -4.5 },
      { num: 2, x: 0.5 },
      { num: 3, x: 5.5 },
      { num: 4, x: 10.5 },
    ];
    this.puzzleSwitches = switchSpecs.map((spec) => {
      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.85, 1.0, 12),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55 }),
      );
      ped.position.set(spec.x, 0.5, -1.3);
      this.levelGroup.add(ped);

      const badge = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 1.1, 0.25),
        new THREE.MeshBasicMaterial({ map: this.trackTex(texLabelBadge(String(spec.num), '#1e293b', '#38bdf8')) }),
      );
      badge.position.set(spec.x, 3.0, -1.6);
      this.levelGroup.add(badge);

      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.46, 18, 18),
        new THREE.MeshStandardMaterial({
          color: 0xef4444,
          emissive: 0xb91c1c,
          emissiveIntensity: 0.65,
          roughness: 0.25,
        }),
      );
      orb.position.set(spec.x, 1.65, -1.3);
      this.levelGroup.add(orb);

      const light = new THREE.PointLight(0xef4444, 2.1, 7);
      light.position.set(spec.x, 1.9, -0.5);
      this.levelGroup.add(light);

      return { num: spec.num, x: spec.x, activated: false, orb, light };
    });

    this.playerMesh = buildSally();
    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(-6.5, 3.0, 11.8);
    this.camera.lookAt(-5.5, 1.6, 0);
    sound.musicBoxMusic();
    this.emit();
  }

  private startAsDuoAmyPuzzleTransition() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.currentVictim = 0;
    this.titleZone = '1-2-3 PUZZLE CHAMBER';
    this.titleAct = 'AMY & SALLY DUO · PART 2 (AMY)';
    this.worstBlackOpacity = 0;
    this.screen = 'TITLE_CARD';
    sound.tone(587.33, 0.14, 'triangle', 0.12);
    this.emit();

    this.later(() => {
      if (this.disposed) return;
      this.buildAsDuoAmyPuzzle();
    }, 1250);
  }

  private buildAsDuoAmyPuzzle() {
    this.clearTimers();
    this.clearLevel();
    this.screen = 'AS_DUO_AMY_PUZZLE';
    this.playerX = -7.5;
    this.playerY = 0;
    this.facing = 1;
    this.eventTriggered = false;
    this.puzzleNextExpected = 1;
    this.puzzleDoorOpen = false;
    this.puzzleDoorSlide = 0;
    this.puzzleNearNum = null;
    this.puzzleMessage = 'HIT THE NUMBERED ORBS IN ORDER: 1 -> 2 -> 3 USING [E] OR [X]!';
    this.hammerSwingTimer = 0;

    const sky = this.trackTex(texSky('#090514', '#1e1035', '#0b0414'));
    this.scene.background = sky;
    this.scene.fog = new THREE.FogExp2(0x130924, 0.024);

    const amb = new THREE.AmbientLight(0xd8b4fe, 0.65);
    const keyLight = new THREE.DirectionalLight(0xfbcfe8, 1.35);
    keyLight.position.set(4, 14, 12);
    this.levelGroup.add(amb, keyLight);

    const stoneTex = this.trackTex(texChecker('#1e1b2e', '#312e4a', 4));
    stoneTex.repeat.set(16, 4);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(52, 18),
      new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.72 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(6, 0, 0);
    this.levelGroup.add(floor);

    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(48, 10, 1.2),
      new THREE.MeshStandardMaterial({ map: this.trackTex(texConcrete()), color: 0x3b3556, roughness: 0.85 }),
    );
    backWall.position.set(6, 5, -4.4);
    this.levelGroup.add(backWall);

    const switchSpecs: { num: 1 | 2 | 3; x: number }[] = [
      { num: 1, x: -3.0 },
      { num: 2, x: 3.5 },
      { num: 3, x: 10.0 },
    ];
    this.puzzleSwitches = switchSpecs.map((spec) => {
      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.85, 1.0, 12),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55 }),
      );
      ped.position.set(spec.x, 0.5, -1.3);
      this.levelGroup.add(ped);

      const badge = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 1.1, 0.25),
        new THREE.MeshBasicMaterial({ map: this.trackTex(texLabelBadge(String(spec.num), '#1e293b', '#facc15')) }),
      );
      badge.position.set(spec.x, 3.0, -1.6);
      this.levelGroup.add(badge);

      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.46, 18, 18),
        new THREE.MeshStandardMaterial({
          color: 0xef4444,
          emissive: 0xb91c1c,
          emissiveIntensity: 0.65,
          roughness: 0.25,
        }),
      );
      orb.position.set(spec.x, 1.65, -1.3);
      this.levelGroup.add(orb);

      const light = new THREE.PointLight(0xef4444, 2.1, 7);
      light.position.set(spec.x, 1.9, -0.5);
      this.levelGroup.add(light);

      return { num: spec.num, x: spec.x, activated: false, orb, light };
    });

    const archMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.78 });
    const postL = new THREE.Mesh(new THREE.BoxGeometry(0.8, 5.2, 3.4), archMat);
    postL.position.set(17.9, 2.6, -1.5);
    const postR = new THREE.Mesh(new THREE.BoxGeometry(0.8, 5.2, 3.4), archMat);
    postR.position.set(17.9, 2.6, 1.8);
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.0, 4.4), archMat);
    lintel.position.set(17.9, 5.4, 0.15);
    const portalGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.0, 4.6),
      new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.45, side: THREE.DoubleSide }),
    );
    portalGlow.rotation.y = Math.PI / 2;
    portalGlow.position.set(18.6, 2.4, 0.15);
    this.levelGroup.add(postL, postR, lintel, portalGlow);

    const doorGrp = new THREE.Group();
    doorGrp.position.set(17.9, 2.4, 0.15);
    const doorSlab = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 4.8, 2.7),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.3 }),
    );
    doorGrp.add(doorSlab);
    this.levelGroup.add(doorGrp);
    this.puzzleDoorGroup = doorGrp;

    this.playerMesh = buildAmy();
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(-6, 3.0, 11.4);
    this.camera.lookAt(-5, 1.6, 0);
    sound.musicBoxMusic();
    this.emit();
  }

  private buildKindAndFairScene() {
    // Midnight background with grand stairs, carnivals, and glowing rainbow ground
    const sky = this.trackTex(texSky('#020312', '#0a0d2a', '#1e1b4b'));
    this.scene.background = sky;
    this.scene.fog = new THREE.FogExp2(0x090b24, 0.011);

    const amb = new THREE.AmbientLight(0xc7d2fe, 0.68);
    const moon = new THREE.DirectionalLight(0xe0e7ff, 1.25);
    moon.position.set(-10, 22, 16);
    this.levelGroup.add(amb, moon);

    // Midnight Stars
    const starCount = 320;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = -25 + Math.random() * 140;
      starPos[i * 3 + 1] = 6 + Math.random() * 24;
      starPos[i * 3 + 2] = -12 - Math.random() * 25;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xfef9c3, size: 0.18, transparent: true, opacity: 0.92 }),
    );
    this.levelGroup.add(stars);

    // Rainbow ground track from x = -12 to x = 96
    const rbTex = this.trackTex(texRainbowTrack());
    rbTex.repeat.set(16, 1.4);
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(116, 12),
      new THREE.MeshStandardMaterial({ map: rbTex, roughness: 0.42, emissive: 0x1e1b4b, emissiveIntensity: 0.16 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(40, 0, 0);
    this.levelGroup.add(ground);

    const railMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    const backRail = new THREE.Mesh(new THREE.BoxGeometry(116, 0.25, 0.25), railMat);
    backRail.position.set(40, 0.12, -4.6);
    const frontRail = new THREE.Mesh(new THREE.BoxGeometry(116, 0.25, 0.25), railMat);
    frontRail.position.set(40, 0.12, 4.6);
    this.levelGroup.add(backRail, frontRail);

    // Midnight Stairs rising in tiers in the carnival background
    const stairMat = new THREE.MeshStandardMaterial({ color: 0x1e1b3a, roughness: 0.72 });
    const stepTrimMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    for (const sx of [6, 28, 50, 72]) {
      for (let step = 0; step < 6; step++) {
        const tread = new THREE.Mesh(new THREE.BoxGeometry(10, 0.45, 2.2), stairMat);
        tread.position.set(sx, 0.22 + step * 0.65, -7.2 - step * 1.1);
        const neon = new THREE.Mesh(new THREE.BoxGeometry(10, 0.08, 0.15), stepTrimMat);
        neon.position.set(sx, 0.46 + step * 0.65, -6.1 - step * 1.1);
        this.levelGroup.add(tread, neon);
      }
    }

    // Carnival Circus Tents & Glowing Rotating Ferris Wheels in the Midnight Sky
    const tentColors = [0xe11d48, 0x9333ea, 0x0284c7, 0xd97706];
    const creamMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.6 });
    [14, 38, 64, 84].forEach((cx, idx) => {
      const tentBase = new THREE.Mesh(
        new THREE.CylinderGeometry(2.6, 2.9, 2.4, 12),
        creamMat,
      );
      tentBase.position.set(cx, 1.2, -13.5);
      const tentTop = new THREE.Mesh(
        new THREE.ConeGeometry(3.1, 2.8, 12),
        new THREE.MeshStandardMaterial({
          color: tentColors[idx % tentColors.length],
          emissive: tentColors[idx % tentColors.length],
          emissiveIntensity: 0.28,
          roughness: 0.5,
        }),
      );
      tentTop.position.set(cx, 3.7, -13.5);
      const flag = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.9, 6), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
      flag.position.set(cx, 5.4, -13.5);
      this.levelGroup.add(tentBase, tentTop, flag);
    });

    // Two rotating illuminated Ferris Wheels in the background
    for (const fx of [20, 56]) {
      const supportL = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.28, 12, 8),
        new THREE.MeshStandardMaterial({ color: 0x334155 }),
      );
      supportL.position.set(fx - 2.2, 5.5, -17.5);
      supportL.rotation.z = -0.22;
      const supportR = supportL.clone();
      supportR.position.set(fx + 2.2, 5.5, -17.5);
      supportR.rotation.z = 0.22;
      this.levelGroup.add(supportL, supportR);

      const wheel = new THREE.Group();
      wheel.position.set(fx, 10.2, -17.5);
      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(6.2, 0.22, 10, 32),
        new THREE.MeshBasicMaterial({ color: 0xfacc15 }),
      );
      wheel.add(rim);
      const spokeMat = new THREE.MeshBasicMaterial({ color: 0xf472b6 });
      const cabColors = [0xef4444, 0x38bdf8, 0x22c55e, 0xeab308, 0xec4899, 0xa855f7];
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.12, 12.2, 0.12), spokeMat);
        spoke.rotation.z = ang;
        wheel.add(spoke);

        const cab = new THREE.Mesh(
          new THREE.BoxGeometry(0.85, 0.85, 0.85),
          new THREE.MeshBasicMaterial({ color: cabColors[i % cabColors.length] }),
        );
        cab.position.set(Math.cos(ang) * 6.2, Math.sin(ang) * 6.2, 0);
        wheel.add(cab);
      }
      this.levelGroup.add(wheel);
      this.animatedProps.push({ type: 'ferrisWheel', grp: wheel, speed: fx === 20 ? 0.45 : -0.4 });
    }

    // Illuminated Carnival Light Arches along the Rainbow Road
    for (let ax = 0; ax <= 84; ax += 12) {
      const arch = new THREE.Mesh(
        new THREE.TorusGeometry(5.1, 0.12, 8, 24, Math.PI),
        new THREE.MeshBasicMaterial({ color: ax % 24 === 0 ? 0xf472b6 : 0x38bdf8 }),
      );
      arch.rotation.y = Math.PI / 2;
      arch.position.set(ax, 0.2, 0);
      this.levelGroup.add(arch);
    }

    // Metal Speed-Shoe Monitor Boxes on the Rainbow Track!
    const boxTex = this.trackTex(texSpeedShoeMonitor());
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.72, roughness: 0.3 });
    const screenMat = new THREE.MeshBasicMaterial({ map: boxTex });
    this.asDuoKfBoxes = [4.5, 19.0, 34.0, 46.0].map((bx) => {
      const grp = new THREE.Group();
      grp.position.set(bx, 0, 0);

      const base = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.26, 1.15), frameMat);
      base.position.y = 0.13;
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.05, 1.05), frameMat);
      body.position.y = 0.76;
      const faceFront = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.92), screenMat);
      faceFront.position.set(0, 0.76, 0.54);
      const faceSide = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.92), screenMat);
      faceSide.rotation.y = -Math.PI / 2;
      faceSide.position.set(-0.54, 0.76, 0);

      const glow = new THREE.PointLight(0xef4444, 1.6, 5);
      glow.position.set(0, 1.4, 0.8);
      grp.add(base, body, faceFront, faceSide, glow);
      this.levelGroup.add(grp);
      return { x: bx, mesh: grp, broken: false };
    });

    // Short Wall with Metallic Red-Tipped Spikes at x = 76
    const wallMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 1.35, 3.8),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.65, metalness: 0.25 }),
    );
    wallMesh.position.set(76, 0.675, 0);
    this.levelGroup.add(wallMesh);

    const spikeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 });
    const tipMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    for (let sz = -1.4; sz <= 1.4; sz += 0.7) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.85, 8), spikeMat);
      spike.position.set(76, 1.78, sz);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.3, 8), tipMat);
      tip.position.set(76, 2.08, sz);
      this.levelGroup.add(spike, tip);
    }

    // Golden Warp Ring waiting right beyond the spiked wall (x = 85)!
    const warp = this.buildWarpRingMesh(2.05);
    warp.position.set(85, 2.55, 0);
    this.levelGroup.add(warp);
    this.warpRingGroup = warp;
    this.animatedProps.push({ type: 'warpRing', grp: warp });
  }

  public startAsDuoKindAndFairIntro() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.currentVictim = 0;
    this.currentAct = 1;
    this.worstBlackOpacity = 0;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;

    this.screen = 'AS_DUO_KIND_AND_FAIR_INTRO';
    this.forestIntroIndex = 0;
    this.stagePrompt = '';
    this.asDuoKfRolling = false;
    this.asDuoKfSpeed = 0;
    this.asDuoKfJumpPrompt = false;
    this.asDuoKfJumped = false;
    this.asDuoKfPierced = false;

    this.buildKindAndFairScene();

    this.playerX = -3.8;
    this.playerY = 0;
    this.facing = 1;
    this.playerMesh = buildAmy();
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(-2.3, 3.0, 12.2);
    this.camera.lookAt(-2.6, 1.8, 0);
    sound.kindAndFairMusic();
    this.emit();
  }

  public startAsDuoKindAndFairRun(freshScene = false) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.worstBlackOpacity = 0;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;

    if (freshScene || !this.playerMesh) {
      this.clearLevel();
      this.buildKindAndFairScene();
      this.playerMesh = buildAmy();
      this.levelGroup.add(this.playerMesh);
      sound.kindAndFairMusic();
    }

    this.screen = 'AS_DUO_KIND_AND_FAIR_RUN';
    this.asDuoLastStage = 'kind_fair';
    this.playerX = -3.8;
    this.playerY = 0;
    this.playerVy = 0;
    this.facing = 1;
    this.asDuoKfRolling = false;
    this.asDuoKfSpeed = 0;
    this.asDuoKfJumpPrompt = false;
    this.asDuoKfJumped = false;
    this.asDuoKfPierced = false;
    this.asDuoKfTimer = 0;
    this.stagePrompt = 'WALK RIGHT TO HIT THE RED SPEED-SHOE BOX! (INVISIBLE BARRIER ON LEFT)';

    this.setSpinBallMode(this.playerMesh, false);
    this.playerMesh.visible = true;
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.playerMesh.rotation.set(0, 0, 0);
    if (this.warpRingGroup) {
      this.warpRingGroup.visible = true;
      this.warpRingGroup.scale.setScalar(1);
    }
    this.emit();
  }

  public triggerKindAndFairJump() {
    if (
      this.screen !== 'AS_DUO_KIND_AND_FAIR_RUN' ||
      !this.asDuoKfJumpPrompt ||
      this.asDuoKfJumped ||
      this.asDuoKfPierced
    ) {
      return;
    }
    this.asDuoKfJumped = true;
    this.asDuoKfJumpPrompt = false;
    this.playerVy = 15.6;
    this.asDuoKfTimer = 0;
    sound.jump();
    this.stagePrompt = 'INTO THE WARP RING!!';
    this.emit();
  }

  public startAsDuoSallyFogIntro() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.asDuoKfJumpPrompt = false;
    this.asDuoKfRolling = false;
    this.currentVictim = 2;
    this.currentAct = 2;

    this.screen = 'AS_DUO_SALLY_FOG_INTRO';
    this.asDuoSallyFogPhase = 'walk';
    this.asDuoSallyFogTimer = 0;
    this.forestIntroIndex = 0;
    this.stagePrompt = 'SALLY WALKED THROUGH THE PITCH-BLACK FOGGY FOREST...';

    this.buildFoggyForestScene(0, true);

    this.playerX = -7.2;
    this.playerY = 0;
    this.facing = 1;
    this.playerMesh = buildSally();
    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;
    setPitchBlackSilhouette(this.playerMesh, true, false);
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    this.bossX = 2.6;
    this.exeMesh = buildExe();
    this.exeMesh.visible = false;
    setPitchBlackSilhouette(this.exeMesh, true, true);
    this.exeMesh.position.set(this.bossX, 0, 0);
    this.exeMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.exeMesh);

    this.camera.position.set(0, 2.9, 12.6);
    this.camera.lookAt(0, 1.45, 0);
    sound.fogAmbienceMusic();
    this.emit();
  }

  public startAsDuoSallyBossExe(freshScene: boolean) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;

    if (freshScene || !this.playerMesh || !this.exeMesh) {
      this.clearLevel();
      this.buildFoggyForestScene(0, true);

      this.playerX = -4.2;
      this.playerY = 0;
      this.facing = 1;
      this.playerMesh = buildSally();
      setPitchBlackSilhouette(this.playerMesh, true, false);
      this.playerMesh.position.set(this.playerX, 0, 0);
      this.levelGroup.add(this.playerMesh);

      this.bossX = 3.8;
      this.exeMesh = buildExe();
      setPitchBlackSilhouette(this.exeMesh, true, true);
      this.exeMesh.position.set(this.bossX, 0, 0);
      this.exeMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.exeMesh);
    }

    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;

    if (!this.hammerWaveMesh) {
      this.hammerWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.98, 0.13, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.88 }),
      );
      this.hammerWaveMesh.visible = false;
      this.levelGroup.add(this.hammerWaveMesh);
    }
    if (!this.sallyWaveMesh) {
      this.sallyWaveMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 1.45, 0.9),
        new THREE.MeshBasicMaterial({ color: 0xef4444 }),
      );
      this.sallyWaveMesh.visible = false;
      this.levelGroup.add(this.sallyWaveMesh);
    }

    this.screen = 'AS_DUO_SALLY_BOSS_EXE';
    this.asDuoLastStage = 'sally_exe';
    this.amyHp = 5;
    this.amyMaxHp = 5;
    this.amyInvuln = 0;
    this.bossHp = 6;
    this.bossMaxHp = 6;
    this.sallyBoss2Phase = 'tp_prep';
    this.bossStateTimer = 0.85;
    this.sallyWaveActive = false;
    this.hammerSwingTimer = 0;
    this.hammerHitDone = false;
    this.bossStatusText = 'PARRY HIS LUNGE WITH SHIELD [S / ▼], THEN SLASH [X]!';

    sound.sallyBossMusic();
    this.emit();
  }

  private startAsDuoReunionCutscene() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.screen = 'AS_DUO_REUNION_CUTSCENE';
    this.asDuoReunionPhase = 'warp_open';
    this.asDuoReunionTimer = 0;
    this.forestIntroIndex = 0;
    this.stagePrompt = 'A GOLDEN WARP RING OPENED IN FRONT OF SALLY!';
    this.bossStatusText = '';

    this.buildFoggyForestScene(0, true);

    // Defeated Sonic.exe remains laying on the ground in the pitch-black fog
    this.exeMesh = buildExe();
    setPitchBlackSilhouette(this.exeMesh, true, true);
    this.exeMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
    this.exeMesh.position.set(-7.2, 0.36, -1.2);
    this.levelGroup.add(this.exeMesh);

    // Sally standing on the left (pitch black in fog)
    this.playerX = -4.2;
    this.playerY = 0;
    this.facing = 1;
    this.playerMesh = buildSally();
    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;
    setPitchBlackSilhouette(this.playerMesh, true, false);
    this.playerMesh.position.set(this.playerX, 0, -0.15);
    this.playerMesh.rotation.y = 0;
    this.levelGroup.add(this.playerMesh);

    // Amy hidden inside Warp Ring initially
    this.allyX = -1.1;
    this.allyMesh = buildAmy();
    const au = this.allyMesh.userData as CharacterUserData;
    if (au?.hammerGroup) au.hammerGroup.visible = true;
    setPitchBlackSilhouette(this.allyMesh, true, false);
    this.allyMesh.visible = false;
    this.allyMesh.position.set(this.allyX, 2.1, 0);
    this.levelGroup.add(this.allyMesh);

    // Cream.exe waiting off-screen right
    this.bossX = 12.5;
    this.creamExeMesh = buildCreamExe();
    setPitchBlackSilhouette(this.creamExeMesh, true, true);
    this.creamExeMesh.visible = false;
    this.creamExeMesh.position.set(this.bossX, 0, 0);
    this.creamExeMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.creamExeMesh);

    // Warp Ring a few feet in front of Sally
    const warp = this.buildWarpRingMesh(1.9);
    warp.position.set(-1.1, 2.1, 0);
    warp.visible = true;
    warp.scale.setScalar(0.05);
    this.levelGroup.add(warp);
    this.warpRingGroup = warp;

    this.camera.position.set(0, 2.95, 13.0);
    this.camera.lookAt(0, 1.45, 0);
    sound.fogAmbienceMusic();
    sound.teleport();
    this.emit();
  }

  public startAsDuoTeamBossCream(freshScene: boolean) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;
    this.creamOrbMeshes = [];

    if (freshScene || !this.playerMesh || !this.allyMesh || !this.creamExeMesh || !this.exeMesh) {
      this.clearLevel();
      this.buildFoggyForestScene(0, true);

      // Sonic.exe remains lying on the ground behind them in the fog
      this.exeMesh = buildExe();
      setPitchBlackSilhouette(this.exeMesh, true, true);
      this.exeMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.exeMesh.position.set(-7.6, 0.36, -1.7);
      this.levelGroup.add(this.exeMesh);

      this.playerX = 2.4;
      this.playerMesh = buildSally();
      setPitchBlackSilhouette(this.playerMesh, true, false);
      this.playerMesh.position.set(this.playerX, 0, -0.15);
      this.playerMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.playerMesh);

      this.allyX = 4.2;
      this.allyMesh = buildAmy();
      setPitchBlackSilhouette(this.allyMesh, true, false);
      this.allyMesh.position.set(this.allyX, 0, 0.72);
      this.allyMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.allyMesh);

      this.bossX = -3.8;
      this.creamExeMesh = buildCreamExe();
      setPitchBlackSilhouette(this.creamExeMesh, true, true);
      this.creamExeMesh.position.set(this.bossX, 0, 0);
      this.creamExeMesh.rotation.y = 0;
      this.levelGroup.add(this.creamExeMesh);
    }

    this.facing = -1;
    this.bossX = -3.8;
    this.bossY = 0;
    this.setSpinBallMode(this.creamExeMesh, false);
    this.creamExeMesh.visible = true;
    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;
    const au = this.allyMesh.userData as CharacterUserData;
    if (au?.hammerGroup) au.hammerGroup.visible = true;

    if (!this.hammerWaveMesh) {
      this.hammerWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.98, 0.13, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.88 }),
      );
      this.hammerWaveMesh.visible = false;
      this.levelGroup.add(this.hammerWaveMesh);
    }
    if (!this.allyWaveMesh) {
      this.allyWaveMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.92, 0.13, 10, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.88 }),
      );
      this.allyWaveMesh.visible = false;
      this.levelGroup.add(this.allyWaveMesh);
    }

    this.screen = 'AS_DUO_TEAM_BOSS_CREAM';
    this.asDuoLastStage = 'team_cream';
    this.amyHp = 5;
    this.amyMaxHp = 5;
    this.amyInvuln = 0;
    this.bossHp = 6;
    this.bossMaxHp = 6;
    this.asDuoCreamBossPhase = 'spin_prep';
    this.bossStateTimer = 0.68;
    this.hammerSwingTimer = 0;
    this.hammerHitDone = false;
    this.bossStatusText = 'AMY & SALLY VS CREAM.EXE! SHIELD [S / ▼] & DUO STRIKE [X]!';

    sound.fogDuoBossMusic();
    sound.spinDashRev();
    this.emit();
  }

  private damageAsDuoCreamBoss() {
    this.bossHp = Math.max(0, this.bossHp - 1);
    sound.kickImpact();
    this.flash(0.55, 110);

    if (this.bossHp <= 0) {
      this.creamOrbMeshes.forEach((ob) => this.levelGroup.remove(ob.mesh, ob.ring));
      this.creamOrbMeshes = [];
      if (this.hammerWaveMesh) this.hammerWaveMesh.visible = false;
      if (this.allyWaveMesh) this.allyWaveMesh.visible = false;
      this.startAsDuoWarpEnding();
      return;
    }

    this.asDuoCreamBossPhase = 'spin_prep';
    this.bossStateTimer = 0.66;
    sound.spinDashRev();
    this.bossStatusText = `DUO STRIKE HIT! ${this.bossHp} HP LEFT ON CREAM.EXE!`;
    this.emit();
  }

  private damageAsDuo(stage: 'sally_exe' | 'team_cream') {
    this.amyHp = Math.max(0, this.amyHp - 1);
    this.amyInvuln = 1.25;
    sound.staticBurst();
    this.flash(0.75, 140);
    if (this.amyHp <= 0) {
      this.startAsDuoContinue(stage);
      return;
    }
    this.emit();
  }

  private startAsDuoContinue(stage: 'kind_fair' | 'sally_exe' | 'team_cream') {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.asDuoKfJumpPrompt = false;
    this.asDuoKfRolling = false;

    this.asDuoLastStage = stage;
    this.soloFailVictim = 'amy_sally';
    this.soloFailStage = stage === 'kind_fair' ? 'boss1' : 'boss2';
    this.soloContinueCountdown = 10;
    this.soloContinueAccum = 0;
    this.worstBlackOpacity = 0;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;

    this.scene.background = new THREE.Color(0x050107);
    this.scene.fog = new THREE.FogExp2(0x0b0109, 0.055);

    const amb = new THREE.AmbientLight(0xfbcfe8, 0.44);
    const spotColor = stage === 'kind_fair' ? 0xf472b6 : 0x38bdf8;
    const spot = new THREE.PointLight(spotColor, 4.2, 16);
    spot.position.set(0, 4.8, 2.5);
    const rim = new THREE.DirectionalLight(0xef4444, 1.0);
    rim.position.set(-4, 5, -5);
    this.levelGroup.add(amb, spot, rim);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(22, 36),
      new THREE.MeshStandardMaterial({ color: 0x140b18, roughness: 0.85, metalness: 0.15 }),
    );
    floor.rotation.x = -Math.PI / 2;
    this.levelGroup.add(floor);

    if (stage === 'kind_fair') {
      this.playerMesh = buildAmy();
      this.setSpinBallMode(this.playerMesh, false);
      this.playerMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.playerMesh.position.set(0.55, 0.48, 0);
      this.levelGroup.add(this.playerMesh);
    } else if (stage === 'sally_exe') {
      this.playerMesh = buildSally();
      this.setSpinBallMode(this.playerMesh, false);
      this.playerMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.playerMesh.position.set(0.55, 0.48, 0);
      const su = this.playerMesh.userData as CharacterUserData;
      if (su?.swordGroup) su.swordGroup.visible = true;
      if (su?.shieldGroup) su.shieldGroup.visible = true;
      this.levelGroup.add(this.playerMesh);
    } else {
      this.playerMesh = buildSally();
      this.setSpinBallMode(this.playerMesh, false);
      this.playerMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.playerMesh.position.set(0.7, 0.48, -0.45);
      const su = this.playerMesh.userData as CharacterUserData;
      if (su?.swordGroup) su.swordGroup.visible = true;
      if (su?.shieldGroup) su.shieldGroup.visible = true;
      this.levelGroup.add(this.playerMesh);

      this.allyMesh = buildAmy();
      this.setSpinBallMode(this.allyMesh, false);
      this.allyMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.allyMesh.position.set(0.15, 0.48, 0.72);
      this.levelGroup.add(this.allyMesh);
    }

    this.camera.position.set(0, 2.35, 6.9);
    this.camera.lookAt(0, 0.45, 0);

    this.screen = 'AS_DUO_KO';
    sound.continueMusic();
    this.emit();
  }

  public retryAsDuoStage() {
    if (this.asDuoLastStage === 'kind_fair') {
      this.startAsDuoKindAndFairRun(true);
    } else if (this.asDuoLastStage === 'sally_exe') {
      this.startAsDuoSallyBossExe(true);
    } else {
      this.startAsDuoTeamBossCream(true);
    }
  }

  private startAsDuoWarpEnding() {
    this.clearTimers();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.screen = 'AS_DUO_WARP_ENDING';
    this.asDuoWarpPhase = 'cream_lay';
    this.asDuoWarpTimer = 0;
    this.worstBlackOpacity = 0;
    // Strictly NO words!
    this.stagePrompt = '';
    this.bossStatusText = '';

    // Both Cream.exe and Sonic.exe lie defeated on the pitch-black fog floor
    if (this.creamExeMesh) {
      this.setSpinBallMode(this.creamExeMesh, false);
      this.creamExeMesh.visible = true;
      this.creamExeMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.creamExeMesh.position.set(-4.0, 0.36, 0.4);
    }
    if (this.exeMesh) {
      this.exeMesh.visible = true;
      this.exeMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      this.exeMesh.position.set(-7.6, 0.36, -1.7);
    }

    this.playerX = -0.8;
    this.allyX = -2.1;
    if (this.playerMesh) {
      this.playerMesh.visible = true;
      this.playerMesh.position.set(this.playerX, 0, -0.2);
      this.playerMesh.rotation.y = 0;
    }
    if (this.allyMesh) {
      this.allyMesh.visible = true;
      this.allyMesh.position.set(this.allyX, 0, 0.55);
      this.allyMesh.rotation.y = 0;
    }

    const warp = this.buildWarpRingMesh(2.05);
    warp.position.set(7.8, 2.35, 0);
    warp.visible = false;
    this.levelGroup.add(warp);
    this.warpRingGroup = warp;

    this.camera.position.set(0, 2.95, 13.0);
    this.camera.lookAt(0, 1.4, 0);
    sound.surviveChime();
    this.emit();
  }

  private startAsDuoSallyAmbushFail() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.asDuoKfJumpPrompt = false;
    this.asDuoKfRolling = false;
    this.worstBlackOpacity = 0;

    this.screen = 'AS_DUO_SALLY_AMBUSH_FAIL';
    this.asDuoSallyFailPhase = 'walk';
    this.asDuoSallyFailTimer = 0;
    this.forestIntroIndex = 0;
    this.stagePrompt = 'SALLY WALKED THROUGH THE PITCH-BLACK FOG ALONE...';

    this.buildFoggyForestScene(0, true);

    this.playerX = -7.2;
    this.playerY = 0;
    this.facing = 1;
    this.playerMesh = buildSally();
    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;
    setPitchBlackSilhouette(this.playerMesh, true, false);
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    // Sonic.exe will appear on the right (no kicking!)
    this.bossX = 4.8;
    this.exeMesh = buildExe();
    setPitchBlackSilhouette(this.exeMesh, true, true);
    this.exeMesh.visible = false;
    this.exeMesh.position.set(this.bossX, 0, 0);
    this.exeMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.exeMesh);

    // Cream.exe will drop down from above on the left
    this.allyX = -5.4;
    this.bossY = 8.6;
    this.creamExeMesh = buildCreamExe();
    setPitchBlackSilhouette(this.creamExeMesh, true, true);
    this.creamExeMesh.visible = false;
    this.creamExeMesh.position.set(this.allyX, this.bossY, 0);
    this.creamExeMesh.rotation.y = 0;
    this.levelGroup.add(this.creamExeMesh);

    this.camera.position.set(0, 2.9, 13.0);
    this.camera.lookAt(0, 1.4, 0);
    sound.fogAmbienceMusic();
    this.emit();
  }

  private startAsDuoAmyAmbushFail() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.asDuoKfJumpPrompt = false;
    this.asDuoKfRolling = false;
    this.worstBlackOpacity = 0;

    this.screen = 'AS_DUO_AMY_AMBUSH_FAIL';
    this.asDuoAmyFailPhase = 'walk_in';
    this.asDuoAmyFailTimer = 0;
    this.forestIntroIndex = 0;
    this.stagePrompt = 'AMY CAME TO THE FOGGY FOREST — AND SAW SALLY’S BODY...';

    this.buildFoggyForestScene(0, true);

    // Amy arrives in the foggy forest from the left
    this.playerX = -7.2;
    this.playerY = 0;
    this.facing = 1;
    this.playerMesh = buildAmy();
    const au = this.playerMesh.userData as CharacterUserData;
    if (au?.hammerGroup) au.hammerGroup.visible = true;
    setPitchBlackSilhouette(this.playerMesh, true, false);
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    // Sally's body already lying on the ground
    this.allyMesh = buildSally();
    this.setSpinBallMode(this.allyMesh, false);
    setPitchBlackSilhouette(this.allyMesh, true, false);
    this.allyMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
    this.allyMesh.position.set(1.8, 0.44, -0.35);
    this.levelGroup.add(this.allyMesh);

    // Sonic.exe already floating in the air above Sally
    this.exeMesh = buildExe();
    setPitchBlackSilhouette(this.exeMesh, true, true);
    poseExeArmsCrossed(this.exeMesh);
    this.exeMesh.position.set(4.1, 2.7, 0);
    this.exeMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.exeMesh);

    // Cream.exe waiting high above to drop on Amy as a spinning ball
    this.bossY = 9.2;
    this.creamExeMesh = buildCreamExe();
    setPitchBlackSilhouette(this.creamExeMesh, true, true);
    this.creamExeMesh.visible = false;
    this.creamExeMesh.position.set(-2.5, this.bossY, 0);
    this.levelGroup.add(this.creamExeMesh);

    this.camera.position.set(0.3, 2.95, 13.0);
    this.camera.lookAt(0.3, 1.5, 0);
    sound.fogAmbienceMusic();
    this.emit();
  }

  private startAsDuoEnding() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.screen = 'AS_DUO_ENDING';
    this.soloEndingTimer = 0;
    this.soloEndingButtonsVisible = true;
    this.worstBlackOpacity = 0;
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.scene.background = new THREE.Color(0x000000);
    sound.voidSilenceHum();
    this.emit();
  }

  // ---- CREAM ACT 1 EASTER EGG: NASTY PARADISE SCENE & FLOW ----
  private buildNastyParadiseScene() {
    const sky = this.trackTex(texSky('#1d4ed8', '#60a5fa', '#e0f2fe'));
    this.scene.background = sky;
    this.scene.fog = new THREE.FogExp2(0xbfdbfe, 0.011);

    const amb = new THREE.AmbientLight(0xe0f2fe, 0.92);
    const dir = new THREE.DirectionalLight(0xffffff, 1.35);
    dir.position.set(16, 28, 18);
    this.levelGroup.add(amb, dir);

    const iceTex = this.trackTex(texIceChecker());
    iceTex.repeat.set(34, 4);
    const iceWallMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0369a1,
      emissiveIntensity: 0.2,
      roughness: 0.16,
      transparent: true,
      opacity: 0.84,
    });
    const snowMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.8 });
    const iceBlockMat = new THREE.MeshStandardMaterial({ map: iceTex, roughness: 0.35 });

    // Background snowy-top ice mountains (-16..102)
    for (let x = -14; x <= 102; x += 11) {
      const h = 11 + ((Math.abs(x * 7) % 5) * 1.8);
      const base = new THREE.Mesh(
        new THREE.ConeGeometry(7.2, h, 6),
        new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.72 }),
      );
      base.position.set(x, h * 0.5 - 1.5, -20 - (Math.abs(x) % 3) * 3.5);
      const cap = new THREE.Mesh(
        new THREE.ConeGeometry(3.2, h * 0.42, 6),
        snowMat,
      );
      cap.position.set(x, h * 0.78 - 1.5, base.position.z);
      this.levelGroup.add(base, cap);
    }

    // High ground (-12..12, top at y = 3.4)
    const highBody = new THREE.Mesh(new THREE.BoxGeometry(24, 5.4, 8.6), iceBlockMat);
    highBody.position.set(0, 0.7, 0);
    const highSnow = new THREE.Mesh(new THREE.BoxGeometry(24, 0.28, 8.8), snowMat);
    highSnow.position.set(0, 3.26, 0);
    this.levelGroup.add(highBody, highSnow);

    // Lower ground (12..94, top at y = 0)
    const lowBody = new THREE.Mesh(new THREE.BoxGeometry(82, 3.0, 8.6), iceBlockMat);
    lowBody.position.set(53, -1.5, 0);
    const lowSnow = new THREE.Mesh(new THREE.BoxGeometry(82, 0.24, 8.8), snowMat);
    lowSnow.position.set(53, -0.1, 0);
    this.levelGroup.add(lowBody, lowSnow);

    // Overhanging ice roofs + hanging icicles across the path
    for (let x = -4; x <= 84; x += 16) {
      const roofY = x < 14 ? 9.2 : 7.6;
      const roof = new THREE.Mesh(new THREE.BoxGeometry(10.5, 1.3, 6.2), iceWallMat);
      roof.position.set(x, roofY, -0.6);
      this.levelGroup.add(roof);
      for (let ic = -3.8; ic <= 3.8; ic += 1.9) {
        const icicle = new THREE.Mesh(
          new THREE.ConeGeometry(0.28, 1.25 + (Math.abs(ic) % 1.2) * 0.4, 5),
          iceWallMat,
        );
        icicle.rotation.x = Math.PI;
        icicle.position.set(x + ic, roofY - 1.15, 0.4);
        this.levelGroup.add(icicle);
      }
    }

    // Ice Spikes on lower ground (x = 17.5 and x = 22.8)
    for (const sx of [17.5, 22.8]) {
      for (const offset of [-0.45, 0, 0.45]) {
        const spike = new THREE.Mesh(
          new THREE.ConeGeometry(0.24, offset === 0 ? 1.2 : 0.95, 5),
          new THREE.MeshStandardMaterial({
            color: 0xe0f2fe,
            emissive: 0x38bdf8,
            emissiveIntensity: 0.3,
            roughness: 0.14,
          }),
        );
        spike.position.set(sx + offset, (offset === 0 ? 1.2 : 0.95) * 0.5, 0);
        this.levelGroup.add(spike);
      }
    }

    // 3-Stomp Snowball blocking the lower ground at x = 28.8 (R = 0.86 -> max R = 1.04)
    this.npSnowballX = 28.8;
    this.npSnowballR = 0.86;
    this.npSnowballHits = 0;
    this.npSnowballRolling = false;
    this.npSnowballBounceCooldown = 0;
    this.npSpikeCooldown = 0;

    const snowballGrp = new THREE.Group();
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.86, 20, 16),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.72 }),
    );
    snowballGrp.add(core);
    // Blue-ice patches on snowball so rotation is crisp and readable
    const patchMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.55 });
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const patch = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), patchMat);
      patch.position.set(Math.cos(ang) * 0.76, Math.sin(ang) * 0.76, i % 2 === 0 ? 0.25 : -0.25);
      snowballGrp.add(patch);
    }
    snowballGrp.position.set(this.npSnowballX, this.npSnowballR, 0);
    this.levelGroup.add(snowballGrp);
    this.npSnowballMesh = snowballGrp;

    // 3 Destructible Ice Walls ahead of the snowball (x = 37.5, 44.5, 51.5)
    this.npIceWalls = [];
    this.npIceShards = [];
    for (const wx of [37.5, 44.5, 51.5]) {
      const wallGrp = new THREE.Group();
      const slab = new THREE.Mesh(new THREE.BoxGeometry(1.3, 4.6, 5.2), iceWallMat);
      slab.position.y = 2.3;
      const cap = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.3, 5.3), snowMat);
      cap.position.y = 4.6;
      wallGrp.add(slab, cap);
      wallGrp.position.set(wx, 0, 0);
      this.levelGroup.add(wallGrp);
      this.npIceWalls.push({ x: wx, mesh: wallGrp, broken: false });
    }

    // Drifting snow particles
    const snowCount = 260;
    const snowPos = new Float32Array(snowCount * 3);
    for (let i = 0; i < snowCount; i++) {
      snowPos[i * 3] = Math.random() * 100 - 10;
      snowPos[i * 3 + 1] = Math.random() * 14;
      snowPos[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
    const snowPts = new THREE.Points(
      snowGeo,
      new THREE.PointsMaterial({ color: 0xffffff, size: 0.16, transparent: true, opacity: 0.85 }),
    );
    this.levelGroup.add(snowPts);
    this.animatedProps.push({ type: 'snow', mesh: snowPts });
  }

  private startNastyParadiseIntro() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.creamLeftWarpPhase = 'none';
    this.eventTriggered = false;

    this.screen = 'NASTY_PARADISE_INTRO';
    this.npIntroPhase = 'fade_in';
    this.npIntroTimer = 0;
    this.npDialogueActive = false;
    this.npDialogueIndex = 0;
    this.worstBlackOpacity = 1;
    this.stagePrompt = '';

    this.buildNastyParadiseScene();

    const ring = this.buildWarpRingMesh(1.95);
    ring.visible = false;
    ring.position.set(-1.5, 5.75, 0);
    this.levelGroup.add(ring);
    this.warpRingGroup = ring;
    this.animatedProps.push({ type: 'warpRing', grp: ring });

    this.playerX = -1.5;
    this.playerY = 5.75;
    this.playerVy = 0;
    this.facing = 1;
    this.playerMesh = buildCream();
    this.playerMesh.visible = false;
    this.playerMesh.position.set(this.playerX, this.playerY, 0);
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(this.playerX + 1.4, 5.9, 12.2);
    this.camera.lookAt(this.playerX + 1.4, 4.4, 0);
    sound.nastyParadiseMusic();
    this.emit();
  }

  private startNastyParadisePlay() {
    this.screen = 'NASTY_PARADISE_PLAY';
    this.npDialogueActive = true;
    this.npDialogueIndex = 0;
    this.playerVy = 0;
    this.stagePrompt = 'DROP TO LOWER GROUND · STOMP SNOWBALL 3X · JUMP OVER SPIKES WITH [Z]!';
    this.emit();
  }

  private startNastyParadiseSallyCutscene() {
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.npDialogueActive = false;
    this.screen = 'NASTY_PARADISE_SALLY_CUTSCENE';
    this.npSallyCutPhase = 'pan_to_ring';
    this.npSallyCutTimer = 0;
    this.npSallyGlitching = false;
    this.stagePrompt = '';

    if (this.playerMesh) {
      this.setSpinBallMode(this.playerMesh, false);
      this.playerY = 0;
      this.playerVy = 0;
      this.facing = 1;
      this.playerMesh.rotation.y = 0;
      this.playerMesh.position.set(this.playerX, 0, 0);
    }

    // Spawn Warp Ring on the right ahead at x = 75.5
    if (this.warpRingGroup) {
      this.warpRingGroup.visible = false;
      this.warpRingGroup.position.set(75.5, 2.25, 0);
      this.warpRingGroup.scale.setScalar(0.05);
    } else {
      const ring = this.buildWarpRingMesh(2.0);
      ring.visible = false;
      ring.position.set(75.5, 2.25, 0);
      ring.scale.setScalar(0.05);
      this.levelGroup.add(ring);
      this.warpRingGroup = ring;
      this.animatedProps.push({ type: 'warpRing', grp: ring });
    }

    // Spawn Fake Sally (normal looking at first, facing RIGHT, cloned materials for full-body rainbow glitch)
    const fakeSally = buildSally();
    const clonedMats: THREE.MeshStandardMaterial[] = [];
    fakeSally.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (m.isMesh && m.material) {
        if (Array.isArray(m.material)) {
          const arr = m.material.map((mat) => {
            const c = mat.clone();
            if (c instanceof THREE.MeshStandardMaterial) clonedMats.push(c);
            return c;
          });
          m.material = arr;
        } else {
          const c = m.material.clone();
          if (c instanceof THREE.MeshStandardMaterial) clonedMats.push(c);
          m.material = c;
        }
      }
    });
    this.npSallyMaterials = clonedMats;
    fakeSally.visible = false;
    fakeSally.rotation.y = 0; // Facing right!
    fakeSally.position.set(75.5, 2.25, 0);
    this.levelGroup.add(fakeSally);
    this.npFakeSallyMesh = fakeSally;

    sound.teleport();
    this.emit();
  }

  private startCreamMeadowReturn() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.creamNastyParadiseDone = true;
    this.creamLeftWarpPhase = 'none';
    this.eventTriggered = false;

    this.screen = 'CREAM_MEADOW_RETURN';
    this.creamReturnPhase = 'fade_in';
    this.creamReturnTimer = 0;
    this.currentVictim = 1;
    this.currentAct = 1;
    this.worstBlackOpacity = 1;
    this.stagePrompt = '';

    this.buildCreamAct1();

    const ring = this.buildWarpRingMesh(1.95);
    ring.visible = true;
    ring.position.set(-2.2, 2.35, 0);
    this.levelGroup.add(ring);
    this.warpRingGroup = ring;
    this.animatedProps.push({ type: 'warpRing', grp: ring });

    this.playerX = -2.2;
    this.playerY = 2.35;
    this.facing = 1;
    this.playerMesh = buildCream();
    this.playerMesh.visible = false;
    this.playerMesh.position.set(this.playerX, this.playerY, 0);
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(this.playerX + 1.5, 2.9, 11.4);
    this.camera.lookAt(this.playerX + 1.5, 1.35, 0);
    this.emit();
  }

  // ================================================================
  // REVISED GIRLS TRIO ROUTE (CANON BEST ENDING)
  // ================================================================
  private getCurrentTrioDialogueBeat(): { beat: TrioDialogueBeat; total: number } | null {
    if (this.screen === 'TRIO_SALLY_WARP_INTRO' && this.trioSallyWarpPhase === 'dialogue') {
      const b = TRIO_SALLY_WARP_BEATS;
      return { beat: b[Math.min(this.trioDialogueIndex, b.length - 1)], total: b.length };
    }
    if (this.screen === 'TRIO_AMY_VOID_WALK' && this.trioVoidWalkPhase === 'dialogue') {
      const b = TRIO_AMY_VOID_INTRO_BEATS;
      return { beat: b[Math.min(this.trioDialogueIndex, b.length - 1)], total: b.length };
    }
    if (this.screen === 'TRIO_VOID_REUNION') {
      if (this.trioVoidReunionPhase === 'cream_meet') {
        const b = TRIO_VOID_CREAM_MEET_BEATS;
        return { beat: b[Math.min(this.trioDialogueIndex, b.length - 1)], total: b.length };
      }
      if (this.trioVoidReunionPhase === 'corridor_fail_no_ring') {
        const b = TRIO_CORRIDOR_FAIL_NO_RING_BEATS;
        return { beat: b[Math.min(this.trioDialogueIndex, b.length - 1)], total: b.length };
      }
      if (this.trioVoidReunionPhase === 'corridor_fail_exe_dialogue') {
        const b = TRIO_CORRIDOR_FAIL_EXE_BEATS;
        return { beat: b[Math.min(this.trioDialogueIndex, b.length - 1)], total: b.length };
      }
      if (this.trioVoidReunionPhase === 'corridor_fail_sally_dialogue') {
        const b = TRIO_CORRIDOR_FAIL_SALLY_EXE_BEATS;
        return { beat: b[Math.min(this.trioDialogueIndex, b.length - 1)], total: b.length };
      }
      if (this.trioVoidReunionPhase === 'sally_dialogue') {
        const b = TRIO_VOID_SALLY_WARP_BEATS;
        return { beat: b[Math.min(this.trioDialogueIndex, b.length - 1)], total: b.length };
      }
      if (this.trioVoidReunionPhase === 'exe_dialogue') {
        const b = TRIO_VOID_EXE_APPEAR_BEATS;
        return { beat: b[Math.min(this.trioDialogueIndex, b.length - 1)], total: b.length };
      }
    }
    if (this.screen === 'TRIO_BOSS2_FAIL_CUTSCENE') {
      if (this.trioBoss2FailPhase === 'boys_dialogue') {
        const b = TRIO_BOSS2_FAIL_BOYS_BEATS;
        return { beat: b[Math.min(this.trioDialogueIndex, b.length - 1)], total: b.length };
      }
      if (this.trioBoss2FailPhase === 'robotnik_chat') {
        const b = TRIO_BOSS2_FAIL_EGGMAN_BEATS;
        return { beat: b[Math.min(this.trioDialogueIndex, b.length - 1)], total: b.length };
      }
    }
    if (this.screen === 'TRIO_NGH_INTRO') {
      if (this.trioNghPhase === 'arrival_dialogue') {
        const b = TRIO_NGH_ARRIVAL_BEATS;
        return { beat: b[Math.min(this.trioDialogueIndex, b.length - 1)], total: b.length };
      }
      if (this.trioNghPhase === 'exe_dialogue') {
        const b = TRIO_NGH_EXE_BEATS;
        return { beat: b[Math.min(this.trioDialogueIndex, b.length - 1)], total: b.length };
      }
    }
    if (this.screen === 'TRIO_BOYS_RESCUE') {
      if (this.trioBoysRescuePhase === 'post_dialogue') {
        const b = TRIO_POST_BOSS2_BUBBLE_BEATS;
        return { beat: b[Math.min(this.trioDialogueIndex, b.length - 1)], total: b.length };
      }
      if (this.trioBoysRescuePhase === 'in_bubbles') {
        const b = TRIO_IN_BUBBLES_BEATS;
        return { beat: b[Math.min(this.trioDialogueIndex, b.length - 1)], total: b.length };
      }
      if (this.trioBoysRescuePhase === 'boys_dialogue') {
        const b = TRIO_BOYS_ARRIVE_BEATS;
        return { beat: b[Math.min(this.trioDialogueIndex, b.length - 1)], total: b.length };
      }
      if (this.trioBoysRescuePhase === 'pop_dialogue') {
        const b = TRIO_BUBBLES_POP_BEATS;
        return { beat: b[Math.min(this.trioDialogueIndex, b.length - 1)], total: b.length };
      }
    }
    if (this.screen === 'TRIO_BEST_ENDING_WALK' && this.trioEndingWalkPhase === 'dialogue') {
      const b = TRIO_BEST_ENDING_BEATS;
      return { beat: b[Math.min(this.trioDialogueIndex, b.length - 1)], total: b.length };
    }
    return null;
  }

  public advanceTrioDialogue() {
    const active = this.getCurrentTrioDialogueBeat();
    if (!active) return;
    sound.tone(540, 0.06, 'triangle', 0.11);
    if (this.trioDialogueIndex + 1 < active.total) {
      this.trioDialogueIndex++;
      this.emit();
      return;
    }

    this.trioDialogueIndex = 0;
    if (this.screen === 'TRIO_SALLY_WARP_INTRO') {
      this.trioSallyWarpPhase = 'leap';
      this.trioSallyWarpTimer = 0;
      if (this.playerMesh) this.setSpinBallMode(this.playerMesh, false);
      sound.jump();
      this.emit();
      return;
    }
    if (this.screen === 'TRIO_AMY_VOID_WALK') {
      this.trioVoidWalkPhase = 'play';
      this.trioActionHint = 'RUN RIGHT & JUMP OVER RED VOID SPIKES [Z]!';
      sound.redVoidMusic();
      this.emit();
      return;
    }
    if (this.screen === 'TRIO_VOID_REUNION') {
      if (this.trioVoidReunionPhase === 'cream_meet') {
        if (this.trioSallyDeadInCorridor) {
          // Sally died in the black corridor — NO Warp Ring comes! Amy turns left looking for Sally.
          this.trioVoidReunionPhase = 'corridor_fail_no_ring';
          this.trioVoidReunionTimer = 0;
          const amy = this.trioGirlMeshes[0];
          if (amy) amy.rotation.y = Math.PI;
          sound.staticBurst();
          this.emit();
          return;
        }
        this.trioVoidReunionPhase = 'warp_appear';
        this.trioVoidReunionTimer = 0;
        if (this.warpRingGroup) {
          this.warpRingGroup.visible = true;
          this.warpRingGroup.scale.setScalar(0.05);
        }
        sound.teleport();
        this.emit();
        return;
      }
      if (this.trioVoidReunionPhase === 'corridor_fail_no_ring') {
        this.trioVoidReunionPhase = 'corridor_fail_exe_appear';
        this.trioVoidReunionTimer = 0;
        if (this.exeMesh) {
          this.exeMesh.visible = true;
          this.exeMesh.position.set(-7.0, 0, 0);
          this.exeMesh.rotation.y = 0;
        }
        this.flash(0.75, 160);
        sound.teleport();
        this.emit();
        return;
      }
      if (this.trioVoidReunionPhase === 'corridor_fail_exe_dialogue') {
        this.trioVoidReunionPhase = 'corridor_fail_sally_drop';
        this.trioVoidReunionTimer = 0;
        if (this.sallyExeMesh) {
          this.sallyExeMesh.visible = true;
          this.sallyExeMesh.position.set(-1.6, 11.5, 0);
          this.sallyExeMesh.rotation.set(0, 0, 0);
        }
        sound.orbCast();
        this.emit();
        return;
      }
      if (this.trioVoidReunionPhase === 'corridor_fail_sally_dialogue') {
        this.trioVoidReunionPhase = 'corridor_fail_exe_teleport_cream';
        this.trioVoidReunionTimer = 0;
        this.emit();
        return;
      }
      if (this.trioVoidReunionPhase === 'sally_dialogue') {
        this.trioVoidReunionPhase = 'exe_appear';
        this.trioVoidReunionTimer = 0;
        if (this.exeMesh) {
          this.exeMesh.visible = true;
          this.exeMesh.position.set(-7.8, 0, 0);
          this.exeMesh.rotation.y = 0;
        }
        // Sally turns left to face Sonic.EXE!
        const sally = this.trioGirlMeshes[2];
        if (sally) sally.rotation.y = Math.PI;
        this.flash(0.75, 160);
        sound.staticBurst();
        this.emit();
        return;
      }
      if (this.trioVoidReunionPhase === 'exe_dialogue') {
        this.startTrioBoss1Void(false);
        return;
      }
    }
    if (this.screen === 'TRIO_BOSS2_FAIL_CUTSCENE') {
      if (this.trioBoss2FailPhase === 'boys_dialogue') {
        this.trioBoss2FailPhase = 'exe_kill_tails_knux';
        this.trioBoss2FailTimer = 0;
        this.trioBoss2KillBoysFlags = [false, false];
        if (this.exeMesh) this.setSpinBallMode(this.exeMesh, true);
        sound.spinDashRev();
        this.emit();
        return;
      }
      if (this.trioBoss2FailPhase === 'robotnik_chat') {
        this.trioBoss2FailPhase = 'exe_kill_robotnik';
        this.trioBoss2FailTimer = 0;
        sound.orbCast();
        this.emit();
        return;
      }
    }
    if (this.screen === 'TRIO_NGH_INTRO') {
      if (this.trioNghPhase === 'arrival_dialogue') {
        this.trioNghPhase = 'exe_appear';
        this.trioNghTimer = 0;
        if (this.exeMesh) {
          this.exeMesh.visible = true;
          this.exeMesh.position.set(6.4, 0, 0);
          this.exeMesh.rotation.y = Math.PI;
        }
        this.flash(0.7, 150);
        sound.teleport();
        this.emit();
        return;
      }
      if (this.trioNghPhase === 'exe_dialogue') {
        this.startTrioBoss2Ngh(false);
        return;
      }
    }
    if (this.screen === 'TRIO_BOYS_RESCUE') {
      if (this.trioBoysRescuePhase === 'post_dialogue') {
        this.trioBoysRescuePhase = 'raise_hand';
        this.trioBoysRescueTimer = 0;
        if (this.trioBubbleOrbGlow) this.trioBubbleOrbGlow.visible = true;
        sound.orbCast();
        this.emit();
        return;
      }
      if (this.trioBoysRescuePhase === 'in_bubbles') {
        this.trioBoysRescuePhase = 'exe_crush_windup';
        this.trioBoysRescueTimer = 0;
        if (this.trioBubbleOrbGlow) this.trioBubbleOrbGlow.visible = false;
        sound.glitchBurst();
        this.emit();
        return;
      }
      if (this.trioBoysRescuePhase === 'boys_dialogue') {
        this.trioBoysRescuePhase = 'pop_bubbles';
        this.trioBoysRescueTimer = 0;
        sound.crystalShatter();
        this.flash(0.65, 140);
        this.emit();
        return;
      }
      if (this.trioBoysRescuePhase === 'pop_dialogue') {
        this.startTrioBoss3Finale(false);
        return;
      }
    }
    if (this.screen === 'TRIO_BEST_ENDING_WALK') {
      this.trioEndingWalkPhase = 'walk_away';
      this.trioEndingWalkTimer = 0;
      sound.surviveChime();
      this.emit();
    }
  }

  public switchTrioChar(idx?: 0 | 1 | 2) {
    if (this.screen !== 'TRIO_BOSS_3_FINALE') return;
    const nextChar: 0 | 1 | 2 =
      idx !== undefined ? idx : (((this.trioActiveChar + 1) % 3) as 0 | 1 | 2);
    if (nextChar === this.trioActiveChar) return;

    // Save current active heroine state
    const curState = this.trioGirlPos[this.trioActiveChar];
    curState.x = this.playerX;
    curState.y = this.playerY;
    curState.vy = this.playerVy;
    curState.facing = this.facing;

    this.trioActiveChar = nextChar;
    const nextState = this.trioGirlPos[nextChar];
    this.playerX = nextState.x;
    this.playerY = nextState.y;
    this.playerVy = nextState.vy;
    this.facing = nextState.facing;
    this.playerMesh = this.trioGirlMeshes[nextChar];
    if (nextChar !== 2) this.shieldActive = false;

    const names = ['AMY ROSE', 'CREAM (EAR FLIGHT [Z]!)', 'PRINCESS SALLY (SHIELD [S])'];
    this.trioActionHint = `ACTIVE: ${names[nextChar]} · [SPACE] SWITCH · [Z] JUMP · [X] ATTACK`;
    sound.tone(720, 0.08, 'triangle', 0.14);
    this.emit();
  }

  public startTrioRoute() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.trioSallyDeadInCorridor = false;
    this.trioCorridorDuoFailed = false;
    this.trioActiveChar = 0;
    this.trioHp = 6;
    this.trioMaxHp = 6;
    this.currentVictim = 0;
    this.currentAct = 1;
    this.titleZone = '1-2-3 PUZZLE CHAMBER';
    this.titleAct = 'GIRLS TRIO ROUTE · PART 1';
    this.whiteFlashOpacity = 0;
    this.whiteFlashFading = false;
    this.whiteFadeMode = 'none';
    this.worstBlackOpacity = 0;
    this.screen = 'TITLE_CARD';
    sound.tone(587.33, 0.14, 'triangle', 0.12);
    this.emit();

    this.later(() => {
      if (this.disposed) return;
      this.startTrioAmyPuzzle();
    }, 1200);
  }

  private startTrioAmyPuzzle() {
    this.buildAmySoloPuzzle();
    this.screen = 'TRIO_PUZZLE_AMY';
    this.playerVy = 0;
    this.trioActionHint = 'TRIO PART 1: AMY PUZZLE (1 -> 2 -> 3) · [Z] JUMP';
    this.puzzleMessage = 'HIT ORBS 1 -> 2 -> 3 USING [E / X], THEN WALK TO THE EXIT!';
    this.emit();
  }

  private startTrioCreamPuzzle() {
    this.buildCreamSoloPuzzle();
    this.screen = 'TRIO_PUZZLE_CREAM';
    this.playerVy = 0;
    this.trioActionHint = 'TRIO PART 2: CREAM PUZZLE (2 -> 3 -> 1) · [Z] JUMP';
    this.puzzleMessage = 'HIT ORBS 2 -> 3 -> 1 USING [E / X], THEN WALK TO THE EXIT!';
    this.emit();
  }

  private startTrioSallyPuzzle() {
    this.buildSallySoloPuzzle();
    this.screen = 'TRIO_PUZZLE_SALLY';
    this.playerVy = 0;
    this.trioActionHint = 'TRIO PART 3: SALLY PUZZLE (3 -> 1 -> 4 -> 2) · [Z] JUMP';
    this.puzzleMessage = 'HIT ORBS 3 -> 1 -> 4 -> 2 USING [E / X], THEN STEP OUTSIDE!';
    this.emit();
  }

  private startTrioSallyWarpIntro() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.screen = 'TRIO_SALLY_WARP_INTRO';
    this.trioSallyWarpPhase = 'walk_in';
    this.trioSallyWarpTimer = 0;
    this.trioDialogueIndex = 0;
    this.worstBlackOpacity = 0;
    this.trioActionHint = '';

    this.buildFoggyForestScene(1, true);

    this.playerX = -4.8;
    this.playerY = 0;
    this.facing = 1;
    this.playerMesh = buildSally();
    const su = this.playerMesh.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;
    setPitchBlackSilhouette(this.playerMesh, true, false);
    this.playerMesh.position.set(this.playerX, 0, 0);
    this.levelGroup.add(this.playerMesh);

    const warp = this.buildWarpRingMesh(2.0);
    warp.position.set(4.5, 2.1, 0);
    this.levelGroup.add(warp);
    this.warpRingGroup = warp;
    this.animatedProps.push({ type: 'warpRing', grp: warp });

    this.camera.position.set(0.2, 2.8, 12.2);
    this.camera.lookAt(0.2, 1.45, 0);
    sound.fogAmbienceMusic();
    this.emit();
  }

  public startTrioSallyCorridor() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;

    this.screen = 'TRIO_SALLY_CORRIDOR';
    this.trioFailStage = 'corridor';
    this.trioActiveChar = 2;
    this.trioHp = 3;
    this.trioMaxHp = 3;
    this.trioInvuln = 0;
    this.playerX = 0;
    this.playerY = 0;
    this.playerVy = 0;
    this.facing = 1;
    this.trioRoofY = 6.2;
    this.trioCorridorPhase = 'fade_in';
    this.trioCorridorTimer = 0;
    this.worstBlackOpacity = 1;
    this.trioActionHint = 'RUN FORWARD FAST & JUMP SPIKES [Z]! DON’T LET THE ROOF CRUSH YOU!';

    // Red background & red atmospheric fog; everything solid is pitch-black!
    this.scene.background = new THREE.Color(0x9b0a18);
    this.scene.fog = new THREE.FogExp2(0x7c0612, 0.02);

    const amb = new THREE.AmbientLight(0xff4d6d, 0.75);
    const dir = new THREE.DirectionalLight(0xff1e38, 1.2);
    dir.position.set(10, 14, 16);
    this.levelGroup.add(amb, dir);

    const blackMat = new THREE.MeshBasicMaterial({ color: 0x030304 });
    const floor = new THREE.Mesh(new THREE.BoxGeometry(132, 3.0, 14), blackMat);
    floor.position.set(54, -1.5, 0);
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(132, 16, 1.5), blackMat);
    backWall.position.set(54, 6, -4.6);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(132, 4.0, 11), blackMat);
    roof.position.set(54, this.trioRoofY + 2.0, 0);
    this.levelGroup.add(floor, backWall, roof);
    this.trioRoofMesh = roof;

    // Long corridor pitch-black spikes
    this.trioCorridorSpikes = [10, 18, 26, 33, 41, 49, 56, 64, 72, 79, 86, 93];
    for (const sx of this.trioCorridorSpikes) {
      for (const ox of [-0.26, 0.26]) {
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.95, 5), blackMat);
        spike.position.set(sx + ox, 0.47, 0);
        this.levelGroup.add(spike);
      }
    }

    // Pitch-black Sally silhouette
    this.playerMesh = buildSally();
    setPitchBlackSilhouette(this.playerMesh, true, false);
    this.playerMesh.position.set(0, 0, 0);
    this.levelGroup.add(this.playerMesh);

    // Pitch-black Warp Ring at the far end (x = 102, y = 2.2)
    const warp = new THREE.Group();
    const ringTorus = new THREE.Mesh(
      new THREE.TorusGeometry(1.9, 0.24, 16, 44),
      new THREE.MeshBasicMaterial({ color: 0x020203 }),
    );
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(1.92, 0.05, 8, 44),
      new THREE.MeshBasicMaterial({ color: 0xef4444 }),
    );
    const portal = new THREE.Mesh(
      new THREE.CircleGeometry(1.66, 28),
      new THREE.MeshBasicMaterial({ color: 0x050102, transparent: true, opacity: 0.85, side: THREE.DoubleSide }),
    );
    warp.add(ringTorus, rim, portal);
    warp.position.set(102, 2.2, 0);
    this.levelGroup.add(warp);
    this.warpRingGroup = warp;
    this.animatedProps.push({ type: 'warpRing', grp: warp });

    this.camera.position.set(3.2, 3.0, 12.6);
    this.camera.lookAt(3.2, 1.8, 0);
    sound.mirrorChaseMusic();
    this.emit();
  }

  public startTrioAmyVoidWalk(sallyDeadInCorridor = false) {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.trioSallyDeadInCorridor = sallyDeadInCorridor;
    this.trioCorridorDuoFailed = false;

    this.screen = 'TRIO_AMY_VOID_WALK';
    this.trioFailStage = 'void_walk';
    this.trioActiveChar = 0;
    this.trioHp = 4;
    this.trioMaxHp = 4;
    this.trioInvuln = 0;
    this.playerX = 0;
    this.playerY = 0;
    this.playerVy = 0;
    this.facing = 1;
    this.trioVoidWalkPhase = 'fade_in';
    this.trioVoidWalkTimer = 0;
    this.trioDialogueIndex = 0;
    this.worstBlackOpacity = 1;
    this.trioActionHint = '';

    // Long Red Void Hell Corridor
    this.scene.background = new THREE.Color(0x180205);
    this.scene.fog = new THREE.FogExp2(0x3b040a, 0.022);
    const amb = new THREE.AmbientLight(0xfca5a5, 0.55);
    const dir = new THREE.DirectionalLight(0xef4444, 1.45);
    dir.position.set(12, 18, 12);
    this.levelGroup.add(amb, dir);

    const floorTex = this.trackTex(texChecker('#1c0408', '#33060d', 5));
    floorTex.repeat.set(32, 4);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(128, 22),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.72 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(46, 0, 0);
    this.levelGroup.add(floor);

    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x2a050a, roughness: 0.65 });
    const veinMat = new THREE.MeshBasicMaterial({ color: 0xdc2626 });
    for (let px = -6; px <= 98; px += 8) {
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.88, 15, 10), pillarMat);
      shaft.position.set(px, 7.5, -4.4);
      const vein = new THREE.Mesh(new THREE.BoxGeometry(0.16, 14, 1.45), veinMat);
      vein.position.set(px, 7.2, -4.4);
      this.levelGroup.add(shaft, vein);
    }

    // Void spikes along the long path (x = 12..82)
    this.trioCorridorSpikes = [12, 21, 30, 39, 48, 57, 66, 75, 83];
    const voidSpikeMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, emissive: 0x7f1d1d, emissiveIntensity: 0.45 });
    for (const sx of this.trioCorridorSpikes) {
      for (const ox of [-0.25, 0.25]) {
        const sp = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.92, 6), voidSpikeMat);
        sp.position.set(sx + ox, 0.46, 0);
        this.levelGroup.add(sp);
      }
    }

    this.playerMesh = buildAmy();
    const au = this.playerMesh.userData as CharacterUserData;
    if (au?.hammerGroup) au.hammerGroup.visible = true;
    this.playerMesh.position.set(0, 0, 0);
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(2.2, 3.0, 12.2);
    this.camera.lookAt(2.2, 1.5, 0);
    sound.worstEndingHum();
    this.emit();
  }

  private startTrioVoidReunion() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;

    this.screen = 'TRIO_VOID_REUNION';
    this.trioVoidReunionPhase = 'cream_meet';
    this.trioVoidReunionTimer = 0;
    this.trioDialogueIndex = 0;
    this.trioActionHint = '';

    this.buildRedVoidArena();

    // Amy stands at x = -1.6 facing Cream at x = 4.4
    const amy = buildAmy();
    const au = amy.userData as CharacterUserData;
    if (au?.hammerGroup) au.hammerGroup.visible = true;
    amy.position.set(-1.6, 0, 0);
    amy.rotation.y = 0;
    this.levelGroup.add(amy);

    const cream = buildCream();
    cream.position.set(4.4, 0, 0);
    cream.rotation.y = Math.PI;
    this.levelGroup.add(cream);

    if (this.trioSallyDeadInCorridor) {
      // Sally died in corridor: NO Warp Ring comes! Sally.EXE will drop from above onto Amy's head!
      const sallyExe = buildSallyExe();
      sallyExe.visible = false;
      sallyExe.position.set(-1.6, 11.5, 0);
      this.levelGroup.add(sallyExe);
      this.sallyExeMesh = sallyExe;
      this.trioGirlMeshes = [amy, cream, null];
    } else {
      // Hidden Sally + Warp Ring behind Amy on left (x = -5.4)
      const warp = this.buildWarpRingMesh(1.9);
      warp.visible = false;
      warp.position.set(-5.4, 2.15, 0);
      this.levelGroup.add(warp);
      this.warpRingGroup = warp;
      this.animatedProps.push({ type: 'warpRing', grp: warp });

      const sally = buildSally();
      const su = sally.userData as CharacterUserData;
      if (su?.swordGroup) su.swordGroup.visible = true;
      if (su?.shieldGroup) su.shieldGroup.visible = true;
      sally.visible = false;
      sally.position.set(-5.4, 2.15, 0);
      this.levelGroup.add(sally);
      this.trioGirlMeshes = [amy, cream, sally];
      this.playerMesh = sally;
    }

    this.exeMesh = buildExe();
    this.exeMesh.visible = false;
    this.exeMesh.position.set(-7.8, 0, 0);
    this.levelGroup.add(this.exeMesh);

    this.camera.position.set(0.2, 2.9, 13.2);
    this.camera.lookAt(0.2, 1.45, 0);
    sound.worstEndingHum();
    this.emit();
  }

  private startTrioBoss1Void(freshScene: boolean) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.worstBlackOpacity = 0;

    if (freshScene || !this.trioGirlMeshes[0] || !this.trioGirlMeshes[1] || !this.trioGirlMeshes[2] || !this.exeMesh) {
      this.clearLevel();
      this.buildRedVoidArena();

      const amy = buildAmy();
      const au = amy.userData as CharacterUserData;
      if (au?.hammerGroup) au.hammerGroup.visible = true;
      amy.position.set(-1.5, 0, -0.5);

      const cream = buildCream();
      cream.position.set(5.2, 0, 0.55);
      cream.rotation.y = Math.PI;

      const sally = buildSally();
      const su = sally.userData as CharacterUserData;
      if (su?.swordGroup) su.swordGroup.visible = true;
      if (su?.shieldGroup) su.shieldGroup.visible = true;
      sally.position.set(-3.6, 0, 0);
      sally.rotation.y = Math.PI;

      this.levelGroup.add(amy, cream, sally);
      this.trioGirlMeshes = [amy, cream, sally];

      this.exeMesh = buildExe();
      this.exeMesh.position.set(-7.5, 0, 0);
      this.levelGroup.add(this.exeMesh);
    }

    this.screen = 'TRIO_BOSS_1_VOID';
    this.trioFailStage = 'boss1';
    this.trioActiveChar = 2; // Play as Sally!
    this.playerMesh = this.trioGirlMeshes[2];
    this.playerX = this.playerMesh!.position.x;
    this.playerY = 0;
    this.playerVy = 0;
    this.facing = -1;
    this.trioGirlPos = [
      { x: 1.5, y: 0, vy: 0, facing: -1, attackTimer: 0, aiTimer: 0.6 },
      { x: 5.5, y: 0.4, vy: 0, facing: -1, attackTimer: 0, aiTimer: 1.1 },
      { x: this.playerX, y: 0, vy: 0, facing: -1, attackTimer: 0, aiTimer: 0 },
    ];
    this.trioGirlMeshes[0]!.position.set(1.5, 0, -0.45);
    this.trioGirlMeshes[1]!.position.set(5.5, 0.4, 0.55);

    this.trioHp = 6;
    this.trioMaxHp = 6;
    this.trioInvuln = 0;
    this.bossHp = 12;
    this.bossMaxHp = 12;
    this.bossX = -7.2;
    this.bossY = 0;
    this.bossFacing = 1;
    this.trioBossPhase = 'orbs';
    this.bossStateTimer = 0.85;
    this.trioBoss1EndPhase = 'none';
    this.trioBoss1EndTimer = 0;
    this.bossStatusText = 'PLAY AS SALLY! [◀ / ▶] MOVE · [Z] JUMP · [X] SWORD · [S] SHIELD!';
    this.trioActionHint = 'AMY & CREAM HELP ON THEIR OWN — HARD BOSS!';

    // Red Warp Ring pre-built hidden
    const redWarp = this.buildRedWarpRingMesh(2.2);
    redWarp.visible = false;
    redWarp.position.set(0, 2.4, 0);
    this.levelGroup.add(redWarp);
    this.trioExeWarpRing = redWarp;

    sound.redVoidMusic();
    this.emit();
  }

  private buildRedWarpRingMesh(radius = 2.1): THREE.Group {
    const warp = new THREE.Group();
    const ringMesh = new THREE.Mesh(
      new THREE.TorusGeometry(radius, radius * 0.12, 18, 48),
      new THREE.MeshStandardMaterial({
        color: 0xef4444,
        emissive: 0xb91c1c,
        emissiveIntensity: 0.72,
        metalness: 0.82,
        roughness: 0.2,
      }),
    );
    const portal = new THREE.Mesh(
      new THREE.CircleGeometry(radius * 0.86, 32),
      new THREE.MeshBasicMaterial({
        color: 0xfca5a5,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide,
      }),
    );
    const pt = new THREE.PointLight(0xef4444, 3.8, 16);
    warp.add(ringMesh, portal, pt);
    return warp;
  }

  private buildNightGreenHillScene() {
    this.scene.background = new THREE.Color(0x020b2e);
    this.scene.fog = new THREE.FogExp2(0x051547, 0.008);

    const amb = new THREE.AmbientLight(0x93c5fd, 0.92);
    const moon = new THREE.DirectionalLight(0xe0f2fe, 1.3);
    moon.position.set(-10, 22, 16);
    this.levelGroup.add(amb, moon);

    // User's Night Green Hill background texture (starry sky, brown hills, waterfall, blue ocean)
    const bgTex = this.trackTex(new THREE.TextureLoader().load('/assets/aistudio/image_56e32e5c.png'));
    bgTex.colorSpace = THREE.SRGBColorSpace;
    const bgMat = new THREE.MeshBasicMaterial({ map: bgTex });
    const bgPlane = new THREE.Mesh(new THREE.PlaneGeometry(116, 46), bgMat);
    bgPlane.position.set(0, 14.5, -24);
    this.levelGroup.add(bgPlane);

    // Shimmering deep blue ocean water strip behind the blue-grass island shore
    const waterTex = this.trackTex(texChecker('#0c4a6e', '#0369a1', 5));
    waterTex.repeat.set(24, 4);
    const ocean = new THREE.Mesh(
      new THREE.PlaneGeometry(120, 18),
      new THREE.MeshStandardMaterial({
        map: waterTex,
        emissive: 0x082f49,
        emissiveIntensity: 0.45,
        roughness: 0.25,
        metalness: 0.3,
      }),
    );
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.set(0, -0.45, -12.5);
    this.levelGroup.add(ocean);

    // Soft BLUE GRASS shore platform + Green Hill soil wall underneath
    const blueGrassTex = this.trackTex(texChecker('#1d4ed8', '#2563eb', 5));
    blueGrassTex.repeat.set(22, 3);
    const grassFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(66, 12),
      new THREE.MeshStandardMaterial({ map: blueGrassTex, roughness: 0.78 }),
    );
    grassFloor.rotation.x = -Math.PI / 2;
    grassFloor.position.set(0, 0, 0);
    this.levelGroup.add(grassFloor);

    const cliffTex = this.trackTex(texChecker('#78350f', '#92400e', 4));
    cliffTex.repeat.set(22, 2);
    const cliff = new THREE.Mesh(
      new THREE.BoxGeometry(66, 3.2, 7.2),
      new THREE.MeshStandardMaterial({ map: cliffTex, roughness: 0.85 }),
    );
    cliff.position.set(0, -1.62, 0);
    this.levelGroup.add(cliff);

    // PALM TREES ONLY (NO forest/pine trees!)
    for (const [px, pz, sc] of [
      [-14, -4.1, 1.1],
      [-8.5, -4.8, 0.95],
      [-2.8, -4.4, 1.18],
      [3.6, -4.6, 1.0],
      [9.4, -4.2, 1.12],
      [15.2, -4.7, 0.96],
    ] as [number, number, number][]) {
      const palm = buildPalmTree(sc);
      palm.position.set(px, 0, pz);
      this.levelGroup.add(palm);
    }
  }

  public startTrioNghIntro() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;

    this.screen = 'TRIO_NGH_INTRO';
    this.trioNghPhase = 'fade_in';
    this.trioNghTimer = 0;
    this.trioDialogueIndex = 0;
    this.worstBlackOpacity = 1;
    this.trioActionHint = '';

    this.buildNightGreenHillScene();

    const redWarp = this.buildRedWarpRingMesh(2.0);
    redWarp.position.set(-7.2, 2.35, 0);
    this.levelGroup.add(redWarp);
    this.trioExeWarpRing = redWarp;

    const amy = buildAmy();
    const au = amy.userData as CharacterUserData;
    if (au?.hammerGroup) au.hammerGroup.visible = true;
    amy.visible = false;
    amy.position.set(-7.2, 2.35, 0);

    const cream = buildCream();
    cream.visible = false;
    cream.position.set(-7.2, 2.35, 0.55);

    const sally = buildSally();
    const su = sally.userData as CharacterUserData;
    if (su?.swordGroup) su.swordGroup.visible = true;
    if (su?.shieldGroup) su.shieldGroup.visible = true;
    sally.visible = false;
    sally.position.set(-7.2, 2.35, -0.5);

    this.levelGroup.add(amy, cream, sally);
    this.trioGirlMeshes = [amy, cream, sally];
    this.playerMesh = amy;

    this.exeMesh = buildExe();
    this.exeMesh.visible = false;
    this.exeMesh.position.set(6.4, 0, 0);
    this.exeMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.exeMesh);

    this.camera.position.set(0, 3.3, 14.2);
    this.camera.lookAt(0, 1.65, 0);
    sound.greenMusic();
    this.emit();
  }

  private startTrioBoss2Ngh(freshScene: boolean) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.worstBlackOpacity = 0;

    if (freshScene || !this.trioGirlMeshes[0] || !this.trioGirlMeshes[1] || !this.trioGirlMeshes[2] || !this.exeMesh) {
      this.clearLevel();
      this.buildNightGreenHillScene();

      const amy = buildAmy();
      const au = amy.userData as CharacterUserData;
      if (au?.hammerGroup) au.hammerGroup.visible = true;
      amy.position.set(-3.6, 0, 0);

      const cream = buildCream();
      cream.position.set(-8.8, 0, 0.45);

      const sally = buildSally();
      const su = sally.userData as CharacterUserData;
      if (su?.swordGroup) su.swordGroup.visible = true;
      if (su?.shieldGroup) su.shieldGroup.visible = true;
      sally.position.set(-5.6, 0, -0.45);

      this.levelGroup.add(amy, cream, sally);
      this.trioGirlMeshes = [amy, cream, sally];

      this.exeMesh = buildExe();
      this.exeMesh.position.set(6.4, 0, 0);
      this.exeMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.exeMesh);
    }

    this.screen = 'TRIO_BOSS_2_NGH';
    this.trioFailStage = 'boss2';
    this.trioActiveChar = 0; // Play as Amy!
    this.playerMesh = this.trioGirlMeshes[0];
    this.playerX = -3.4;
    this.playerY = 0;
    this.playerVy = 0;
    this.facing = 1;
    this.trioGirlMeshes[0]!.position.set(this.playerX, 0, 0);
    // Cream stands safely watching on the left
    this.trioGirlMeshes[1]!.position.set(-8.8, 0, 0.5);
    this.trioGirlMeshes[1]!.rotation.y = 0;
    this.trioGirlPos[2] = { x: -5.4, y: 0, vy: 0, facing: 1, attackTimer: 0, aiTimer: 0.7 };
    this.trioGirlMeshes[2]!.position.set(-5.4, 0, -0.5);

    this.trioHp = 6;
    this.trioMaxHp = 6;
    this.trioInvuln = 0;
    this.bossHp = 14;
    this.bossMaxHp = 14;
    this.bossX = 6.2;
    this.bossY = 0;
    this.bossFacing = -1;
    this.trioBossPhase = 'orbs';
    this.bossStateTimer = 0.75;
    this.bossStatusText = 'PLAY AS AMY! [Z] JUMP · [X] PIKO PIKO HAMMER! SALLY HELPS, CREAM WATCHES!';
    this.trioActionHint = 'HARDER BOSS — SALLY ASSISTS AUTOMATICALLY!';

    sound.trioBossTheme();
    this.emit();
  }

  private startTrioBoysRescue() {
    this.clearTimers();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.trioHeroShots.forEach((s) => (s.mesh.visible = false));
    this.trioHeroShots = [];
    this.creamOrbMeshes.forEach((o) => {
      o.mesh.visible = false;
      o.ring.visible = false;
    });
    this.creamOrbMeshes = [];

    this.screen = 'TRIO_BOYS_RESCUE';
    this.trioBoysRescuePhase = 'post_dialogue';
    this.trioBoysRescueTimer = 0;
    this.trioDialogueIndex = 0;
    this.trioActionHint = '';
    this.bossStatusText = '';

    // EXE stands upright on the right facing left toward all 3 girls!
    if (this.exeMesh) {
      this.setSpinBallMode(this.exeMesh, false);
      this.exeMesh.visible = true;
      this.exeMesh.scale.setScalar(1);
      this.exeMesh.rotation.set(0, Math.PI, 0);
      this.exeMesh.position.set(5.8, 0, 0);
      const eu = this.exeMesh.userData as CharacterUserData;
      if (eu) {
        if (eu.legL) eu.legL.rotation.set(0, 0, 0);
        if (eu.legR) eu.legR.rotation.set(0, 0, 0);
        if (eu.armL) eu.armL.rotation.set(0, 0, 0);
        if (eu.armR) {
          eu.armR.rotation.set(0, 0, 0);
          const orbGlow = new THREE.Mesh(
            new THREE.SphereGeometry(0.28, 14, 14),
            new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.85 }),
          );
          orbGlow.position.set(0.12, -0.72, -0.1);
          orbGlow.visible = false;
          eu.armR.add(orbGlow);
          this.trioBubbleOrbGlow = orbGlow;
        }
        if (eu.headGroup) eu.headGroup.rotation.set(0, 0, 0);
      }
    }

    // Position all 3 girls cleanly standing on the left blue grass facing Sonic.EXE on the right
    const xPos = [-2.2, -5.8, -4.0];
    const zPos = [0, 0.4, -0.4];
    this.trioBubbleMeshes = [];
    for (let i = 0; i < 3; i++) {
      const m = this.trioGirlMeshes[i];
      if (m) {
        this.setSpinBallMode(m, false);
        m.visible = true;
        m.position.set(xPos[i], 0, zPos[i]);
        m.rotation.set(0, 0, 0);
        const u = m.userData as CharacterUserData;
        if (u) {
          if (u.headGroup) u.headGroup.rotation.set(0, 0, 0);
          if (u.armL) u.armL.rotation.set(0, 0, 0);
          if (u.armR) u.armR.rotation.set(0, 0, 0);
          if (u.legL) u.legL.rotation.set(0, 0, 0);
          if (u.legR) u.legR.rotation.set(0, 0, 0);
        }
      }
      const b = buildRedBubbleMesh(1.3);
      b.visible = false;
      b.position.set(xPos[i], 0.95, zPos[i]);
      this.levelGroup.add(b);
      this.trioBubbleMeshes.push(b);
    }

    // Build hidden Boys (Tails, Knuckles, Eggman) ready to drop-dash onto EXE!
    this.boyMeshes.forEach((b) => this.levelGroup.remove(b));
    const tails = buildTails();
    const knux = buildKnuckles();
    const egg = buildEggman();
    tails.visible = false;
    knux.visible = false;
    egg.visible = false;
    this.levelGroup.add(tails, knux, egg);
    this.boyMeshes = [tails, knux, egg];

    this.camera.position.set(0, 3.2, 14.4);
    this.camera.lookAt(0, 1.75, 0);
    sound.worstEndingHum();
    this.emit();
  }

  public startTrioBoss3Finale(freshScene: boolean) {
    this.clearTimers();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.worstBlackOpacity = 0;

    if (
      freshScene ||
      !this.trioGirlMeshes[0] ||
      !this.trioGirlMeshes[1] ||
      !this.trioGirlMeshes[2] ||
      this.boyMeshes.length < 3 ||
      !this.exeMesh
    ) {
      this.clearLevel();
      this.buildNightGreenHillScene();

      const amy = buildAmy();
      const au = amy.userData as CharacterUserData;
      if (au?.hammerGroup) au.hammerGroup.visible = true;
      amy.position.set(-2.5, 0, 0);

      const cream = buildCream();
      cream.position.set(-4.2, 0, 0.5);

      const sally = buildSally();
      const su = sally.userData as CharacterUserData;
      if (su?.swordGroup) su.swordGroup.visible = true;
      if (su?.shieldGroup) su.shieldGroup.visible = true;
      sally.position.set(-5.8, 0, -0.5);

      const tails = buildTails();
      tails.position.set(-7.4, 0.5, 0.35);
      const knux = buildKnuckles();
      knux.position.set(-8.6, 0, -0.45);
      const egg = buildEggman();
      egg.position.set(-9.8, 0, 0.25);

      this.levelGroup.add(amy, cream, sally, tails, knux, egg);
      this.trioGirlMeshes = [amy, cream, sally];
      this.boyMeshes = [tails, knux, egg];

      this.exeMesh = buildExe();
      this.exeMesh.position.set(6.5, 0, 0);
      this.exeMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.exeMesh);
    }

    this.screen = 'TRIO_BOSS_3_FINALE';
    this.trioFailStage = 'boss3';
    this.trioActiveChar = 0; // Start on Amy, press [SPACE] to switch Amy/Cream/Sally!
    this.playerMesh = this.trioGirlMeshes[0];
    this.playerX = -2.4;
    this.playerY = 0;
    this.playerVy = 0;
    this.facing = 1;
    this.trioGirlPos = [
      { x: -2.4, y: 0, vy: 0, facing: 1, attackTimer: 0, aiTimer: 0 },
      { x: -4.2, y: 0.4, vy: 0, facing: 1, attackTimer: 0, aiTimer: 0.7 },
      { x: -5.8, y: 0, vy: 0, facing: 1, attackTimer: 0, aiTimer: 0.5 },
    ];
    this.trioGirlMeshes.forEach((m, i) => {
      if (m) {
        m.position.set(this.trioGirlPos[i].x, this.trioGirlPos[i].y, i === 0 ? 0 : i === 1 ? 0.5 : -0.5);
        m.rotation.set(0, 0, 0);
      }
    });
    this.boyMeshes.forEach((m) => {
      m.visible = true;
      m.rotation.set(0, 0, 0);
      this.setSpinBallMode(m, false);
    });

    this.trioHp = 7;
    this.trioMaxHp = 7;
    this.trioInvuln = 0;
    this.bossHp = 18;
    this.bossMaxHp = 18;
    this.bossX = 6.5;
    this.bossY = 0;
    this.bossFacing = -1;
    this.trioBossPhase = 'orbs';
    this.bossStateTimer = 0.65;
    this.trioBoysHelperTimer = 1.4;
    this.bossStatusText = 'ALL 6 HEROES VS SONIC.EXE! [SPACE] SWITCH GIRL · [Z] JUMP · [X] ATTACK!';
    this.trioActionHint = 'HARDEST BOSS — CREAM FLAPS EARS ON JUMP [Z]!';

    sound.trioBossTheme();
    this.emit();
  }

  private startTrioBestEndingWalk() {
    this.clearTimers();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.trioHeroShots.forEach((s) => (s.mesh.visible = false));
    this.trioHeroShots = [];
    this.creamOrbMeshes.forEach((o) => {
      o.mesh.visible = false;
      o.ring.visible = false;
    });
    this.creamOrbMeshes = [];

    this.screen = 'TRIO_BEST_ENDING_WALK';
    this.trioEndingWalkPhase = 'exe_vanish';
    this.trioEndingWalkTimer = 0;
    this.trioDialogueIndex = 0;
    this.trioActionHint = '';
    this.bossStatusText = '';

    // Line up all 6 heroes across Night Green Hill facing Sonic.EXE on the right
    const gx = [-1.5, -3.1, -4.7];
    this.trioGirlMeshes.forEach((m, i) => {
      if (m) {
        m.position.set(gx[i], 0, i === 0 ? 0 : i === 1 ? 0.55 : -0.55);
        m.rotation.set(0, 0, 0);
      }
    });
    const bx = [-6.3, -7.9, -9.5];
    this.boyMeshes.forEach((m, i) => {
      m.position.set(bx[i], 0, i === 0 ? 0.35 : i === 1 ? -0.45 : 0.15);
      m.rotation.set(0, 0, 0);
    });
    if (this.exeMesh) {
      this.exeMesh.position.set(5.8, 0, 0);
      this.exeMesh.rotation.set(0, Math.PI, 0);
    }

    sound.scream();
    this.flash(0.85, 160);
    this.setStatic(0.65);
    this.emit();
  }

  private startTrioEnding() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;
    this.screen = 'TRIO_ENDING';
    this.worstBlackOpacity = 0;
    this.soloEndingButtonsVisible = true;
    this.scene.background = new THREE.Color(0x01071a);
    sound.introBoysMusic();
    this.emit();
  }

  private triggerTrioKO(stage: TrioFailStage) {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.trioFailStage = stage;
    this.soloFailVictim = 'trio';
    this.soloContinueCountdown = 10;
    this.soloContinueAccum = 0;
    this.worstBlackOpacity = 0;
    this.trioBoss1EndPhase = 'none';
    this.trioBossPhase = 'orbs';
    this.playerY = 0;
    this.playerVy = 0;

    this.scene.background = new THREE.Color(0x050107);
    this.scene.fog = new THREE.FogExp2(0x0b0109, 0.055);
    const amb = new THREE.AmbientLight(0xfda4af, 0.5);
    const spot = new THREE.PointLight(0x38bdf8, 4.2, 16);
    spot.position.set(0, 4.8, 2.5);
    this.levelGroup.add(amb, spot);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(22, 36),
      new THREE.MeshStandardMaterial({ color: 0x140b18, roughness: 0.85 }),
    );
    floor.rotation.x = -Math.PI / 2;
    this.levelGroup.add(floor);

    this.playerMesh = stage === 'corridor' || stage === 'boss1' ? buildSally() : buildAmy();
    if (stage === 'corridor') setPitchBlackSilhouette(this.playerMesh, true, false);
    this.playerMesh.rotation.set(0, -Math.PI / 2, Math.PI / 2);
    this.playerMesh.position.set(0.4, 0.48, 0);
    this.levelGroup.add(this.playerMesh);

    this.camera.position.set(0, 2.35, 6.9);
    this.camera.lookAt(0, 0.45, 0);
    this.screen = 'TRIO_KO';
    sound.continueMusic();
    this.emit();
  }

  private retryTrioStage() {
    if (this.trioFailStage === 'corridor') {
      this.startTrioSallyCorridor();
    } else if (this.trioFailStage === 'void_walk') {
      this.startTrioAmyVoidWalk();
    } else if (this.trioFailStage === 'boss1') {
      this.startTrioBoss1Void(true);
    } else if (this.trioFailStage === 'boss2') {
      this.startTrioBoss2Ngh(true);
    } else {
      this.startTrioBoss3Finale(true);
    }
  }

  private buildTrioFailScene() {
    if (this.trioFailStage === 'boss1') {
      // Red Void background pillars + ALL THREE girls standing cornered on the left!
      for (const px of [-7.5, -4.0, 4.0, 7.5]) {
        const pillar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.65, 0.85, 11, 10),
          new THREE.MeshStandardMaterial({ color: 0x1e0409, roughness: 0.7 }),
        );
        pillar.position.set(px, 5.5, -4.5);
        const vein = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 11, 1.4),
          new THREE.MeshBasicMaterial({ color: 0xdc2626 }),
        );
        vein.position.set(px, 5.5, -4.5);
        this.levelGroup.add(pillar, vein);
      }
      const amy = buildAmy();
      const au = amy.userData as CharacterUserData;
      if (au?.hammerGroup) au.hammerGroup.visible = true;
      amy.position.set(-1.1, 0, -0.45);
      amy.rotation.y = 0;

      const cream = buildCream();
      cream.position.set(-2.7, 0, 0.55);
      cream.rotation.y = 0;

      const sally = buildSally();
      const su = sally.userData as CharacterUserData;
      if (su?.swordGroup) su.swordGroup.visible = true;
      if (su?.shieldGroup) su.shieldGroup.visible = true;
      sally.position.set(-4.3, 0, 0);
      sally.rotation.y = 0;

      this.levelGroup.add(amy, cream, sally);
      this.trioGirlMeshes = [amy, cream, sally];
      this.playerMesh = sally;

      this.exeMesh = buildExe();
      this.exeMesh.position.set(2.4, 0, 0);
      this.exeMesh.rotation.y = Math.PI;
      this.levelGroup.add(this.exeMesh);
      return;
    }

    if (this.trioFailStage === 'corridor') {
      this.scene.background = new THREE.Color(0x6b040f);
      const sally = buildSally();
      setPitchBlackSilhouette(sally, true, false);
      sally.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      sally.position.set(-1.3, 0.44, 0);
      this.playerMesh = sally;
      this.levelGroup.add(sally);
    } else {
      const hero =
        this.trioFailStage === 'void_walk' || this.trioFailStage === 'boss2'
          ? buildAmy()
          : buildSally();
      hero.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      hero.position.set(-1.35, 0.48, 0);
      this.playerMesh = hero;
      this.levelGroup.add(hero);
    }
    this.exeMesh = buildExe();
    this.exeMesh.position.set(1.85, 0, 0);
    this.exeMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.exeMesh);
  }

  private startTrioBoss2FailCutscene() {
    this.clearTimers();
    this.clearLevel();
    sound.stopAll();
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.shieldActive = false;

    this.screen = 'TRIO_BOSS2_FAIL_CUTSCENE';
    this.trioFailStage = 'boss2';
    this.soloFailVictim = 'trio';
    this.trioBoss2FailPhase = 'cream_shocked_wait';
    this.trioBoss2FailTimer = 0;
    this.trioBoss2KillBoysFlags = [false, false];
    this.trioDialogueIndex = 0;
    this.worstBlackOpacity = 0;
    this.trioActionHint = '';

    this.buildNightGreenHillScene();

    // Amy & Sally already lie dead on Night Green Hill grass; Cream stands shocked on the far left
    const amy = buildAmy();
    this.setSpinBallMode(amy, false);
    amy.rotation.set(0, -Math.PI / 2, Math.PI / 2);
    amy.position.set(-2.2, 0.48, -0.35);

    const cream = buildCream();
    this.setSpinBallMode(cream, false);
    cream.position.set(-6.1, 0, 0);
    cream.rotation.y = 0;

    const sally = buildSally();
    sally.rotation.set(0, -Math.PI / 2, Math.PI / 2);
    sally.position.set(-3.9, 0.48, 0.4);

    this.levelGroup.add(amy, cream, sally);
    this.trioGirlMeshes = [amy, cream, sally];

    this.exeMesh = buildExe();
    this.setSpinBallMode(this.exeMesh, false);
    this.exeMesh.position.set(2.1, 0, 0);
    this.exeMesh.rotation.y = Math.PI;
    this.levelGroup.add(this.exeMesh);

    // Pre-build Tails, Knuckles, Dr. Robotnik hidden above right BEHIND Sonic.EXE (won't hit him!)
    const tails = buildTails();
    const knux = buildKnuckles();
    const egg = buildEggman();
    [tails, knux, egg].forEach((b, idx) => {
      this.setSpinBallMode(b, false);
      b.visible = false;
      b.position.set(4.6 + idx * 1.75, 11.5, idx === 0 ? 0.35 : idx === 1 ? -0.45 : 0.15);
      b.rotation.y = Math.PI;
      this.levelGroup.add(b);
    });
    this.boyMeshes = [tails, knux, egg];

    this.camera.position.set(-0.2, 3.1, 14.6);
    this.camera.lookAt(-0.2, 1.55, 0);
    sound.voidSilenceHum();
    this.emit();
  }

  private triggerTrioAttack() {
    if (this.hammerSwingTimer > 0.05) return;
    const isSally = this.trioActiveChar === 2;
    const isCream = this.trioActiveChar === 1;
    this.hammerSwingTimer = 0.28;
    this.hammerHitDone = false;
    if (isSally) sound.swordSlash();
    else if (isCream) sound.creamStrike();
    else sound.hammerSwing();

    // Launch projectile wave from active heroine
    const color = isSally ? 0x38bdf8 : isCream ? 0xfbbf24 : 0xf472b6;
    const shot = new THREE.Mesh(
      isCream ? new THREE.OctahedronGeometry(0.32, 0) : new THREE.TorusGeometry(0.55, 0.11, 8, 18, Math.PI),
      new THREE.MeshBasicMaterial({ color }),
    );
    shot.position.set(this.playerX + this.facing * 0.85, this.playerY + 1.05, 0);
    this.levelGroup.add(shot);
    this.trioHeroShots.push({ mesh: shot, vx: this.facing * (isCream ? 16 : 13.5), vy: 0, life: 0.72 });
  }

  private damageTrioParty(): boolean {
    if (this.trioInvuln > 0) return false;
    if (this.shieldActive && (this.screen === 'TRIO_BOSS_1_VOID' || (this.screen === 'TRIO_BOSS_3_FINALE' && this.trioActiveChar === 2))) {
      sound.shieldBlock();
      this.flash(0.25, 80);
      this.trioInvuln = 0.45;
      return false;
    }
    this.trioHp = Math.max(0, this.trioHp - 1);
    this.trioInvuln = 1.15;
    sound.staticBurst();
    this.flash(0.7, 130);
    if (this.trioHp <= 0) {
      this.triggerTrioKO(this.trioFailStage);
      return true;
    }
    this.emit();
    return false;
  }

  private damageTrioBoss(amt = 1) {
    if (this.bossHp <= 0) return;
    this.bossHp = Math.max(0, this.bossHp - amt);
    sound.kickImpact();
    this.flash(0.45, 95);
    if (this.bossHp <= 0) {
      if (this.screen === 'TRIO_BOSS_1_VOID') {
        this.trioBoss1EndPhase = 'ring_appear';
        this.trioBoss1EndTimer = 0;
        this.keys.left = false;
        this.keys.right = false;
        this.keys.jump = false;
        this.shieldActive = false;
        this.trioHeroShots.forEach((s) => (s.mesh.visible = false));
        this.trioHeroShots = [];
        this.creamOrbMeshes.forEach((o) => {
          o.mesh.visible = false;
          o.ring.visible = false;
        });
        this.creamOrbMeshes = [];
        if (this.trioExeWarpRing) {
          this.trioExeWarpRing.visible = true;
          this.trioExeWarpRing.scale.setScalar(0.05);
        }
        sound.teleport();
        this.bossStatusText = 'RED WARP RING OPENED — SONIC.EXE IS VANISHING!!';
        this.emit();
      } else if (this.screen === 'TRIO_BOSS_2_NGH') {
        this.startTrioBoysRescue();
      } else if (this.screen === 'TRIO_BOSS_3_FINALE') {
        this.startTrioBestEndingWalk();
      }
      return;
    }
    this.emit();
  }

  private stepTrioSimulation(dt: number, elapsedMs: number): boolean {
    if (this.trioInvuln > 0) this.trioInvuln = Math.max(0, this.trioInvuln - dt);

    // 1. TRIO PUZZLES (Amy 1-2-3 -> Cream 2-3-1 -> Sally 3-1-4-2, with [Z] Jump enabled!)
    if (
      (this.screen === 'TRIO_PUZZLE_AMY' ||
        this.screen === 'TRIO_PUZZLE_CREAM' ||
        this.screen === 'TRIO_PUZZLE_SALLY') &&
      this.playerMesh
    ) {
      let move = 0;
      if (this.keys.left) move -= 1;
      if (this.keys.right) move += 1;
      const moving = move !== 0;
      if (moving) {
        this.facing = move;
        this.playerX += move * 7.8 * dt;
        const maxWalkX = this.puzzleDoorOpen ? 19.2 : 16.5;
        this.playerX = Math.max(-9.8, Math.min(maxWalkX, this.playerX));
        this.playerMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
      }
      if (this.keys.jump && this.playerY <= 0.02 && this.playerVy <= 0.1) {
        this.playerVy = 12.6;
        sound.jump();
      }
      this.playerVy -= 30 * dt;
      this.playerY += this.playerVy * dt;
      if (this.playerY <= 0) {
        this.playerY = 0;
        this.playerVy = 0;
      }
      this.playerMesh.position.set(this.playerX, this.playerY, 0);
      const airborne = this.playerY > 0.08;
      const girlIdx: 0 | 1 | 2 =
        this.screen === 'TRIO_PUZZLE_AMY' ? 0 : this.screen === 'TRIO_PUZZLE_CREAM' ? 1 : 2;
      if (!airborne) {
        this.animateLimbs(this.playerMesh, moving, dt, false, 1);
      }
      this.applyGirlJumpPose(this.playerMesh, girlIdx, airborne, dt);
      if (this.screen === 'TRIO_PUZZLE_CREAM' && !airborne) {
        animateCreamFlightEars(this.playerMesh, false, elapsedMs * 0.001, dt);
      }

      if (this.hammerSwingTimer > 0) {
        this.hammerSwingTimer = Math.max(0, this.hammerSwingTimer - dt);
        const u = this.playerMesh.userData as CharacterUserData;
        if (u?.armR) u.armR.rotation.z = -1.5 + (1 - this.hammerSwingTimer / 0.28) * 2.4;
      }
      if (this.puzzleDoorOpen && this.puzzleDoorGroup) {
        this.puzzleDoorSlide = Math.min(4.8, this.puzzleDoorSlide + dt * 3.4);
        this.puzzleDoorGroup.position.y = 2.4 + this.puzzleDoorSlide;
      }

      let near: number | null = null;
      for (const sw of this.puzzleSwitches) {
        sw.orb.position.y = 1.65 + Math.sin(elapsedMs * 0.005 + sw.num) * 0.08;
        if (!sw.activated && Math.abs(this.playerX - sw.x) < 1.65) near = sw.num;
      }
      if (near !== this.puzzleNearNum) {
        this.puzzleNearNum = near;
        this.emit();
      }

      this.camera.position.x += (this.playerX + 1.5 - this.camera.position.x) * Math.min(1, dt * 6);
      this.camera.position.y = 3.0;
      this.camera.position.z = 11.6;
      this.camera.lookAt(this.camera.position.x, 1.6, 0);

      if (this.puzzleDoorOpen && this.playerX >= 17.6 && !this.eventTriggered) {
        this.eventTriggered = true;
        if (this.screen === 'TRIO_PUZZLE_AMY') this.startTrioCreamPuzzle();
        else if (this.screen === 'TRIO_PUZZLE_CREAM') this.startTrioSallyPuzzle();
        else this.startTrioSallyWarpIntro();
      }
      return true;
    }

    // 2. SALLY FOG EXIT -> WARP RING INTRO
    if (this.screen === 'TRIO_SALLY_WARP_INTRO' && this.playerMesh) {
      this.trioSallyWarpTimer += dt;
      this.updateAnimatedProps(dt, elapsedMs);

      if (this.trioSallyWarpPhase === 'walk_in') {
        this.playerX = Math.min(-0.6, this.playerX + 4.4 * dt);
        this.playerMesh.position.set(this.playerX, 0, 0);
        this.animateLimbs(this.playerMesh, this.playerX < -0.6, dt, false, 1);
        if (this.playerX >= -0.6) {
          this.trioSallyWarpPhase = 'dialogue';
          this.trioDialogueIndex = 0;
          this.emit();
        }
      } else if (this.trioSallyWarpPhase === 'dialogue') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
      } else if (this.trioSallyWarpPhase === 'leap') {
        const t = Math.min(1, this.trioSallyWarpTimer / 0.78);
        this.playerX = THREE.MathUtils.lerp(-0.6, 4.5, t);
        this.playerY = Math.sin(t * Math.PI) * 2.5 + t * 2.1;
        this.playerMesh.position.set(this.playerX, this.playerY, 0);
        this.applyGirlJumpPose(this.playerMesh, 2, true, dt);
        if (t >= 1) {
          this.playerMesh.visible = false;
          if (this.warpRingGroup) this.warpRingGroup.visible = false;
          sound.teleport();
          this.trioSallyWarpPhase = 'fade_black';
          this.trioSallyWarpTimer = 0;
        }
      } else {
        this.worstBlackOpacity = Math.min(1, this.trioSallyWarpTimer / 0.65);
        this.emit();
        if (this.trioSallyWarpTimer >= 0.72) {
          this.startTrioSallyCorridor();
        }
      }
      this.camera.position.set(0.4, 2.8, 12.2);
      this.camera.lookAt(0.4, 1.45, 0);
      return true;
    }

    // 3. PITCH-BLACK SALLY IN CLOSING RED-BLACK CORRIDOR (LONG LEVEL + LOWERING ROOF + 3 SPIKE HITS + PITCH-BLACK WARP RING)
    if (this.screen === 'TRIO_SALLY_CORRIDOR' && this.playerMesh) {
      this.trioCorridorTimer += dt;
      this.updateAnimatedProps(dt, elapsedMs);

      if (this.trioCorridorPhase === 'fade_in') {
        this.worstBlackOpacity = Math.max(0, 1 - this.trioCorridorTimer / 0.6);
        if (this.trioCorridorTimer >= 0.65) {
          this.worstBlackOpacity = 0;
          this.trioCorridorPhase = 'play';
        }
        this.emit();
      } else if (this.trioCorridorPhase === 'play') {
        // Closing roof steadily lowers! Standing still or taking too long crushes Sally!
        this.trioRoofY = Math.max(1.2, this.trioRoofY - dt * 0.145);
        if (this.trioRoofMesh) this.trioRoofMesh.position.y = this.trioRoofY + 2.0;

        let move = 0;
        if (this.keys.left) move -= 1;
        if (this.keys.right) move += 1;
        const moving = move !== 0;
        if (moving) {
          this.facing = move;
          this.playerX += move * 9.4 * dt;
          this.playerX = Math.max(-2, Math.min(104, this.playerX));
          this.playerMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
        }
        if (this.keys.jump && this.playerY <= 0.02 && this.playerVy <= 0.1) {
          this.playerVy = 13.8;
          sound.jump();
        }
        this.playerVy -= 32 * dt;
        this.playerY += this.playerVy * dt;
        if (this.playerY <= 0) {
          this.playerY = 0;
          this.playerVy = 0;
        }

        // Clamp against descending roof
        if (this.playerY > Math.max(0, this.trioRoofY - 1.5)) {
          this.playerY = Math.max(0, this.trioRoofY - 1.5);
          this.playerVy = Math.min(0, this.playerVy);
        }

        this.playerMesh.position.set(this.playerX, this.playerY, 0);
        this.playerMesh.visible = this.trioInvuln <= 0 || Math.floor(elapsedMs / 80) % 2 === 0;
        const airborne = this.playerY > 0.08;
        if (!airborne) {
          this.animateLimbs(this.playerMesh, moving, dt, false, 1.25);
        }
        this.applyGirlJumpPose(this.playerMesh, 2, airborne, dt);

        // Roof crush check
        if (this.trioRoofY <= 1.25) {
          sound.pitExplosion();
          this.flash(0.95, 200);
          this.triggerTrioKO('corridor');
          return true;
        }

        // Floor spikes (3 hits -> KO)
        if (this.trioInvuln <= 0) {
          for (const sx of this.trioCorridorSpikes) {
            if (Math.abs(this.playerX - sx) < 0.72 && this.playerY < 0.85) {
              this.trioHp = Math.max(0, this.trioHp - 1);
              this.trioInvuln = 1.05;
              this.playerVy = 7.5;
              sound.staticBurst();
              this.flash(0.65, 130);
              if (this.trioHp <= 0) {
                this.triggerTrioKO('corridor');
                return true;
              }
              break;
            }
          }
        }

        // End pitch-black Warp Ring at x = 102, y = 2.2 (must jump [Z] into it!)
        if (this.playerX >= 99.6 && this.playerY >= 0.6) {
          this.trioCorridorPhase = 'warp_in';
          this.trioCorridorTimer = 0;
          sound.teleport();
          this.emit();
        } else if (Math.floor(this.trioCorridorTimer * 4) !== Math.floor((this.trioCorridorTimer - dt) * 4)) {
          this.emit();
        }
      } else if (this.trioCorridorPhase === 'warp_in') {
        const t = Math.min(1, this.trioCorridorTimer / 0.45);
        this.playerX = THREE.MathUtils.lerp(this.playerX, 102, t);
        this.playerY = THREE.MathUtils.lerp(this.playerY, 2.2, t);
        this.playerMesh.position.set(this.playerX, this.playerY, 0);
        this.applyGirlJumpPose(this.playerMesh, 2, true, dt);
        if (t >= 1) {
          this.playerMesh.visible = false;
          if (this.warpRingGroup) this.warpRingGroup.visible = false;
          this.trioCorridorPhase = 'fade_black';
          this.trioCorridorTimer = 0;
        }
      } else {
        this.worstBlackOpacity = Math.min(1, this.trioCorridorTimer / 0.7);
        this.emit();
        if (this.trioCorridorTimer >= 0.75) {
          this.startTrioAmyVoidWalk(false);
        }
      }

      this.camera.position.set(this.playerX + 2.8, 3.0, 12.6);
      this.camera.lookAt(this.playerX + 2.8, 1.8, 0);
      return true;
    }

    // 4. AMY'S LONG RED VOID LEVEL
    if (this.screen === 'TRIO_AMY_VOID_WALK' && this.playerMesh) {
      this.trioVoidWalkTimer += dt;
      if (this.trioVoidWalkPhase === 'fade_in') {
        this.worstBlackOpacity = Math.max(0, 1 - this.trioVoidWalkTimer / 0.65);
        if (this.trioVoidWalkTimer >= 0.7) {
          this.worstBlackOpacity = 0;
          this.trioVoidWalkPhase = 'dialogue';
          this.trioDialogueIndex = 0;
        }
        this.emit();
      } else if (this.trioVoidWalkPhase === 'dialogue') {
        this.animateLimbs(this.playerMesh, false, dt, false, 1);
      } else {
        let move = 0;
        if (this.keys.left) move -= 1;
        if (this.keys.right) move += 1;
        const moving = move !== 0;
        if (moving) {
          this.facing = move;
          this.playerX += move * 8.8 * dt;
          this.playerX = Math.max(-2, Math.min(90, this.playerX));
          this.playerMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
        }
        if (this.keys.jump && this.playerY <= 0.02 && this.playerVy <= 0.1) {
          this.playerVy = 13.2;
          sound.jump();
        }
        this.playerVy -= 31 * dt;
        this.playerY += this.playerVy * dt;
        if (this.playerY <= 0) {
          this.playerY = 0;
          this.playerVy = 0;
        }
        this.playerMesh.position.set(this.playerX, this.playerY, 0);
        this.playerMesh.visible = this.trioInvuln <= 0 || Math.floor(elapsedMs / 80) % 2 === 0;
        const airborne = this.playerY > 0.08;
        if (!airborne) {
          this.animateLimbs(this.playerMesh, moving, dt, false, 1.15);
        }
        this.applyGirlJumpPose(this.playerMesh, 0, airborne, dt);

        if (this.trioInvuln <= 0) {
          for (const sx of this.trioCorridorSpikes) {
            if (Math.abs(this.playerX - sx) < 0.72 && this.playerY < 0.85) {
              this.damageTrioParty();
              if (this.screen !== 'TRIO_AMY_VOID_WALK') return true;
              this.playerVy = 7.0;
              break;
            }
          }
        }
        if (this.playerX >= 87.5) {
          this.startTrioVoidReunion();
          return true;
        }
      }
      this.camera.position.set(this.playerX + 2.4, 3.0, 12.2);
      this.camera.lookAt(this.playerX + 2.4, 1.5, 0);
      return true;
    }

    // 5. RED VOID REUNION CUTSCENE (NORMAL TRIO OR CORRIDOR FAIL BRANCH!)
    if (this.screen === 'TRIO_VOID_REUNION') {
      this.trioVoidReunionTimer += dt;
      this.updateAnimatedProps(dt, elapsedMs);
      const [amy, cream, sally] = this.trioGirlMeshes;
      if (amy && amy.rotation.z === 0) this.animateLimbs(amy, false, dt, false, 1);
      if (cream && cream.rotation.z === 0) this.animateLimbs(cream, false, dt, false, 1);

      if (this.trioVoidReunionPhase === 'warp_appear') {
        const t = Math.min(1, this.trioVoidReunionTimer / 0.5);
        if (this.warpRingGroup) this.warpRingGroup.scale.setScalar(0.05 + 0.95 * t);
        if (t >= 1) {
          this.trioVoidReunionPhase = 'sally_jump_out';
          this.trioVoidReunionTimer = 0;
          if (sally) {
            sally.visible = true;
            sally.position.set(-5.4, 2.15, 0);
            sally.rotation.y = 0;
          }
          // Amy turns LEFT to look at Sally!
          if (amy) amy.rotation.y = Math.PI;
          sound.jump();
        }
      } else if (this.trioVoidReunionPhase === 'sally_jump_out') {
        const t = Math.min(1, this.trioVoidReunionTimer / 0.65);
        if (sally) {
          sally.position.set(THREE.MathUtils.lerp(-5.4, -3.7, t), THREE.MathUtils.lerp(2.15, 0, t) + Math.sin(t * Math.PI) * 1.4, 0);
          this.applyGirlJumpPose(sally, 2, t < 1, dt);
        }
        if (t >= 1) {
          if (this.warpRingGroup) this.warpRingGroup.visible = false;
          if (sally) {
            const su = sally.userData as CharacterUserData;
            if (su) {
              if (su.headGroup) su.headGroup.rotation.set(0, 0, 0);
              if (su.armL) su.armL.rotation.set(0, 0, 0);
              if (su.armR) su.armR.rotation.set(0, 0, 0);
              if (su.legL) su.legL.rotation.set(0, 0, 0);
              if (su.legR) su.legR.rotation.set(0, 0, 0);
            }
          }
          this.trioVoidReunionPhase = 'sally_dialogue';
          this.trioDialogueIndex = 0;
          this.emit();
        }
      } else if (this.trioVoidReunionPhase === 'exe_appear') {
        if (sally) this.animateLimbs(sally, false, dt, false, 1);
        if (this.trioVoidReunionTimer >= 0.45) {
          this.trioVoidReunionPhase = 'exe_dialogue';
          this.trioDialogueIndex = 0;
          this.emit();
        }
      } else if (this.trioVoidReunionPhase === 'corridor_fail_exe_appear') {
        if (this.exeMesh) {
          this.exeMesh.position.x = THREE.MathUtils.lerp(-7.0, -5.2, Math.min(1, this.trioVoidReunionTimer / 0.45));
        }
        if (this.trioVoidReunionTimer >= 0.55) {
          this.trioVoidReunionPhase = 'corridor_fail_exe_dialogue';
          this.trioDialogueIndex = 0;
          this.emit();
        }
      } else if (this.trioVoidReunionPhase === 'corridor_fail_sally_drop') {
        const t = Math.min(1, this.trioVoidReunionTimer / 0.36);
        if (this.sallyExeMesh) {
          this.sallyExeMesh.position.set(-1.6, THREE.MathUtils.lerp(11.5, 1.15, t * t), 0);
          const su = this.sallyExeMesh.userData as CharacterUserData;
          if (su?.legR) su.legR.rotation.z = -0.75;
        }
        if (t >= 1) {
          sound.kickImpact();
          sound.hammerSwing();
          this.flash(0.95, 170);
          if (this.sallyExeMesh) {
            this.sallyExeMesh.position.set(-2.5, 0, 0);
            this.sallyExeMesh.rotation.y = 0;
            const su = this.sallyExeMesh.userData as CharacterUserData;
            if (su?.legR) su.legR.rotation.z = 0;
          }
          if (amy) {
            const au = amy.userData as CharacterUserData;
            if (au?.hammerGroup) au.hammerGroup.visible = false;
            amy.rotation.set(0, -Math.PI / 2, Math.PI / 2);
            amy.position.set(-1.5, 0.48, 0);
          }
          // Spawn scattered Piko Piko Hammer flying off Amy across the Red Void floor
          if (!this.trioScatteredHammer) {
            const hammer = this.buildPikoHammerProp();
            hammer.position.set(-1.2, 1.5, 0.1);
            this.levelGroup.add(hammer);
            this.trioScatteredHammer = hammer;
            this.trioHammerScatterTimer = 0;
          }
          // Cream recoils back in shock
          if (cream) {
            cream.position.x = 5.0;
            const cu = cream.userData as CharacterUserData;
            if (cu?.armL) cu.armL.rotation.z = 1.65;
            if (cu?.armR) cu.armR.rotation.z = 1.65;
          }
          this.trioVoidReunionPhase = 'corridor_fail_sally_drop_land';
          this.trioVoidReunionTimer = 0;
        }
      } else if (this.trioVoidReunionPhase === 'corridor_fail_sally_drop_land') {
        if (this.trioScatteredHammer) {
          this.trioHammerScatterTimer += dt;
          const ht = Math.min(1, this.trioHammerScatterTimer / 0.55);
          this.trioScatteredHammer.position.x = THREE.MathUtils.lerp(-1.2, 1.35, ht);
          this.trioScatteredHammer.position.y =
            THREE.MathUtils.lerp(1.5, 0.34, ht * ht) + Math.abs(Math.sin(ht * Math.PI * 2)) * 0.75 * (1 - ht);
          this.trioScatteredHammer.position.z = THREE.MathUtils.lerp(0.1, 0.65, ht);
          this.trioScatteredHammer.rotation.z -= dt * 11 * (1 - ht * 0.85);
          this.trioScatteredHammer.rotation.y += dt * 4 * (1 - ht * 0.85);
        }
        if (this.trioVoidReunionTimer >= 0.65) {
          this.trioVoidReunionPhase = 'corridor_fail_sally_dialogue';
          this.trioDialogueIndex = 0;
          this.emit();
        }
      } else if (this.trioVoidReunionPhase === 'corridor_fail_exe_teleport_cream') {
        if (this.trioVoidReunionTimer >= 0.25 && this.trioVoidReunionTimer - dt < 0.25) {
          // Sonic.EXE teleports right in front of Cream!
          sound.teleport();
          this.flash(0.75, 130);
          this.setStatic(0.45);
          if (this.exeMesh) {
            this.exeMesh.position.set(3.45, 0, 0);
            this.exeMesh.rotation.y = 0;
          }
        }
        if (this.trioVoidReunionTimer >= 0.65 && this.trioVoidReunionTimer - dt < 0.65) {
          sound.scream();
          sound.kickImpact();
          this.flash(0.95, 180);
          if (this.exeMesh) this.exeMesh.position.x = 4.35;
          if (cream) {
            cream.rotation.set(0, -Math.PI / 2, Math.PI / 2);
            cream.position.set(5.2, 0.46, 0);
          }
        }
        if (this.trioVoidReunionTimer >= 1.15) {
          this.trioVoidReunionPhase = 'corridor_fail_fade_black';
          this.trioVoidReunionTimer = 0;
          this.setStatic(0);
          sound.stopAll();
        }
      } else if (this.trioVoidReunionPhase === 'corridor_fail_fade_black') {
        this.worstBlackOpacity = Math.min(1, this.trioVoidReunionTimer / 0.65);
        this.emit();
        if (this.trioVoidReunionTimer >= 0.72) {
          this.trioCorridorDuoFailed = true;
          this.screen = 'SOLO_FAIL_CUTSCENE';
          this.soloFailVictim = 'amy_cream';
          this.soloFailFinished = true;
          this.soloFailLunging = false;
          this.worstBlackOpacity = 1;
          this.emit();
        }
      } else {
        if (sally && sally.visible) this.animateLimbs(sally, false, dt, false, 1);
      }

      const camTargetX =
        this.trioVoidReunionPhase === 'corridor_fail_exe_teleport_cream' ||
        this.trioVoidReunionPhase === 'corridor_fail_fade_black'
          ? 2.2
          : -0.4;
      this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, camTargetX, dt * 4.5);
      this.camera.position.y = 2.9;
      this.camera.position.z = 13.6;
      this.camera.lookAt(this.camera.position.x, 1.45, 0);
      return true;
    }

    // 6. BOSS 1: RED VOID — THREE GIRLS VS SONIC.EXE (PLAY AS SALLY, AMY & CREAM HELP INDEPENDENTLY)
    if (this.screen === 'TRIO_BOSS_1_VOID' && this.playerMesh && this.exeMesh) {
      if (this.trioBoss1EndPhase !== 'none') {
        this.trioBoss1EndTimer += dt;
        if (this.trioExeWarpRing) this.trioExeWarpRing.rotation.y += dt * 3.0;
        if (this.trioBoss1EndPhase === 'ring_appear') {
          const s = Math.min(1, this.trioBoss1EndTimer / 0.55);
          if (this.trioExeWarpRing) this.trioExeWarpRing.scale.setScalar(0.05 + 0.95 * s);
          if (this.exeMesh) this.exeMesh.visible = Math.floor(elapsedMs / 70) % 2 === 0;
          if (this.trioBoss1EndTimer >= 0.65) {
            this.trioBoss1EndPhase = 'suck_in';
            this.trioBoss1EndTimer = 0;
            if (this.exeMesh) this.exeMesh.visible = false;
            this.setStatic(0.4);
          }
        } else if (this.trioBoss1EndPhase === 'suck_in') {
          const t = Math.min(1, this.trioBoss1EndTimer / 0.9);
          this.setStatic(Math.max(0, 0.4 * (1 - t)));
          this.trioGirlMeshes.forEach((g) => {
            if (!g) return;
            g.position.x = THREE.MathUtils.lerp(g.position.x, 0, dt * 4.5);
            g.position.y = THREE.MathUtils.lerp(g.position.y, 2.4, dt * 4.5);
            g.scale.setScalar(Math.max(0.08, 1 - t * 0.85));
          });
          if (t >= 1) {
            this.trioGirlMeshes.forEach((g) => {
              if (g) {
                g.visible = false;
                g.scale.setScalar(1);
              }
            });
            this.trioBoss1EndPhase = 'ring_vanish';
            this.trioBoss1EndTimer = 0;
            sound.teleport();
          }
        } else if (this.trioBoss1EndPhase === 'ring_vanish') {
          const s = Math.max(0.02, 1 - this.trioBoss1EndTimer / 0.42);
          if (this.trioExeWarpRing) this.trioExeWarpRing.scale.setScalar(s);
          if (this.trioBoss1EndTimer >= 0.45) {
            if (this.trioExeWarpRing) this.trioExeWarpRing.visible = false;
            this.trioBoss1EndPhase = 'fade_black';
            this.trioBoss1EndTimer = 0;
          }
        } else {
          this.worstBlackOpacity = Math.min(1, this.trioBoss1EndTimer / 0.65);
          this.emit();
          if (this.trioBoss1EndTimer >= 0.7) {
            this.startTrioNghIntro();
          }
        }
        this.camera.position.set(0, 2.9, 13.4);
        this.camera.lookAt(0, 1.5, 0);
        return true;
      }

      this.stepTrioActiveControls(dt, elapsedMs, 9.2);
      if (this.screen !== 'TRIO_BOSS_1_VOID' || this.bossHp <= 0 || this.trioBoss1EndPhase !== 'none') return true;
      this.stepTrioHeroProjectiles(dt);
      if (this.screen !== 'TRIO_BOSS_1_VOID' || this.bossHp <= 0 || this.trioBoss1EndPhase !== 'none') return true;
      // Independent AI helpers: Amy (0) and Cream (1) act completely on their own!
      this.stepTrioAutonomousGirl(0, dt, elapsedMs, true);
      this.stepTrioAutonomousGirl(1, dt, elapsedMs, true);
      this.stepTrioExeBossAI(dt, elapsedMs, 'boss1');
      if (this.screen !== 'TRIO_BOSS_1_VOID' || !this.exeMesh) return true;
      this.camera.position.set(this.playerX * 0.25, 3.0, 13.8);
      this.camera.lookAt(this.playerX * 0.2, 1.5, 0);
      return true;
    }

    // 7. NIGHT GREEN HILL ARRIVAL CUTSCENE (RED WARP RING SPITS GIRLS ONTO BLUE GRASS -> DIALOGUE -> EXE)
    if (this.screen === 'TRIO_NGH_INTRO') {
      this.trioNghTimer += dt;
      if (this.trioExeWarpRing) this.trioExeWarpRing.rotation.y += dt * 2.8;
      const [amy, cream, sally] = this.trioGirlMeshes;

      if (this.trioNghPhase === 'fade_in') {
        this.worstBlackOpacity = Math.max(0, 1 - this.trioNghTimer / 0.65);
        this.emit();
        if (this.trioNghTimer >= 0.7) {
          this.worstBlackOpacity = 0;
          this.trioNghPhase = 'spit_out';
          this.trioNghTimer = 0;
          [amy, cream, sally].forEach((g) => {
            if (g) g.visible = true;
          });
          sound.jump();
        }
      } else if (this.trioNghPhase === 'spit_out') {
        const t = Math.min(1, this.trioNghTimer / 0.85);
        const targets = [-4.2, -6.2, -2.5];
        [amy, cream, sally].forEach((g, idx) => {
          if (!g) return;
          g.position.x = THREE.MathUtils.lerp(-7.2, targets[idx], t);
          g.position.y = THREE.MathUtils.lerp(2.35, 0, t) + Math.sin(t * Math.PI) * 1.5;
          g.rotation.y = 0;
          this.applyGirlJumpPose(g, idx as 0 | 1 | 2, t < 1, dt);
        });
        if (this.trioExeWarpRing) this.trioExeWarpRing.scale.setScalar(Math.max(0.02, 1 - t));
        if (t >= 1) {
          if (this.trioExeWarpRing) this.trioExeWarpRing.visible = false;
          [amy, cream, sally].forEach((g, idx) => {
            if (g) {
              this.applyGirlJumpPose(g, idx as 0 | 1 | 2, false, dt);
              const u = g.userData as CharacterUserData;
              if (u) {
                if (u.headGroup) u.headGroup.rotation.set(0, 0, 0);
                if (u.armL) u.armL.rotation.set(0, 0, 0);
                if (u.armR) u.armR.rotation.set(0, 0, 0);
                if (u.legL) u.legL.rotation.set(0, 0, 0);
                if (u.legR) u.legR.rotation.set(0, 0, 0);
              }
            }
          });
          this.trioNghPhase = 'arrival_dialogue';
          this.trioDialogueIndex = 0;
          this.emit();
        }
      } else if (this.trioNghPhase === 'exe_appear') {
        if (this.trioNghTimer >= 0.55) {
          this.trioNghPhase = 'exe_dialogue';
          this.trioDialogueIndex = 0;
          this.emit();
        }
      } else {
        [amy, cream, sally].forEach((g) => g && this.animateLimbs(g, false, dt, false, 1));
      }
      this.camera.position.set(0, 3.3, 14.2);
      this.camera.lookAt(0, 1.65, 0);
      return true;
    }

    // 8. BOSS 2: NIGHT GREEN HILL — AMY VS SONIC.EXE (SALLY HELPS, CREAM WATCHES SAFELY)
    if (this.screen === 'TRIO_BOSS_2_NGH' && this.playerMesh && this.exeMesh) {
      this.stepTrioActiveControls(dt, elapsedMs, 9.6);
      if (this.screen !== 'TRIO_BOSS_2_NGH' || this.bossHp <= 0) return true;
      this.stepTrioHeroProjectiles(dt);
      if (this.screen !== 'TRIO_BOSS_2_NGH' || this.bossHp <= 0) return true;
      // Cream watches peacefully on left
      if (this.trioGirlMeshes[1]) this.animateLimbs(this.trioGirlMeshes[1], false, dt, false, 1);
      // Sally helps independently
      this.stepTrioAutonomousGirl(2, dt, elapsedMs, true);
      this.stepTrioExeBossAI(dt, elapsedMs, 'boss2');
      if (this.screen !== 'TRIO_BOSS_2_NGH' || !this.exeMesh) return true;
      this.camera.position.set(this.playerX * 0.25, 3.2, 14.4);
      this.camera.lookAt(this.playerX * 0.2, 1.6, 0);
      return true;
    }

    // 9. BOYS RESCUE CUTSCENE (EXE STANDS ON RIGHT, RAISES ARM HIGH TO TRAP GIRLS IN RED BUBBLES -> TAILS DROP-DASH ON EXE HEAD -> POP)
    if (this.screen === 'TRIO_BOYS_RESCUE' && this.exeMesh) {
      this.trioBoysRescueTimer += dt;
      const [tails, knux, egg] = this.boyMeshes;
      const eu = this.exeMesh.userData as CharacterUserData;

      if (this.trioBoysRescuePhase === 'post_dialogue') {
        this.setSpinBallMode(this.exeMesh, false);
        this.exeMesh.position.set(5.8, 0, 0);
        this.exeMesh.rotation.set(0, Math.PI, 0);
        this.animateLimbs(this.exeMesh, false, dt, false, 1);
        this.trioGirlMeshes.forEach((g) => g && this.animateLimbs(g, false, dt, false, 1));
      } else if (this.trioBoysRescuePhase === 'raise_hand') {
        this.setSpinBallMode(this.exeMesh, false);
        this.exeMesh.position.set(5.8, 0, 0);
        this.exeMesh.rotation.set(0, Math.PI, 0);
        const armRaise = Math.min(2.85, this.trioBoysRescueTimer * 6.2);
        if (eu?.armR) eu.armR.rotation.set(0, 0, armRaise);
        if (eu?.armL) eu.armL.rotation.set(0, 0, 0.35);
        if (eu?.headGroup) eu.headGroup.rotation.z = 0.14;
        if (this.trioBubbleOrbGlow) {
          this.trioBubbleOrbGlow.visible = true;
          this.trioBubbleOrbGlow.scale.setScalar(0.85 + Math.sin(elapsedMs * 0.02) * 0.25);
        }
        const bubbleGrow = Math.min(1, Math.max(0.08, (this.trioBoysRescueTimer - 0.12) / 0.55));
        this.trioBubbleMeshes.forEach((b) => {
          b.visible = true;
          b.scale.setScalar(bubbleGrow);
          b.rotation.y += dt * 1.4;
        });
        if (this.trioBoysRescueTimer >= 1.15) {
          this.trioBoysRescuePhase = 'in_bubbles';
          this.trioDialogueIndex = 0;
          this.emit();
        }
      } else if (this.trioBoysRescuePhase === 'in_bubbles') {
        this.setSpinBallMode(this.exeMesh, false);
        if (eu?.armR) eu.armR.rotation.set(0, 0, 2.85);
        this.trioGirlMeshes.forEach((g, idx) => {
          const b = this.trioBubbleMeshes[idx];
          const floatY = 3.2 + Math.sin(elapsedMs * 0.003 + idx) * 0.22;
          if (g) g.position.y = THREE.MathUtils.lerp(g.position.y, floatY - 0.65, dt * 4);
          if (b) {
            b.position.y = THREE.MathUtils.lerp(b.position.y, floatY, dt * 4);
            b.rotation.y += dt * 1.4;
          }
        });
      } else if (this.trioBoysRescuePhase === 'exe_crush_windup') {
        this.exeMesh.position.y = THREE.MathUtils.lerp(this.exeMesh.position.y, 2.2, dt * 4);
        this.exeMesh.position.x = THREE.MathUtils.lerp(this.exeMesh.position.x, 3.2, dt * 3);
        if (this.trioBoysRescueTimer >= 0.75) {
          this.trioBoysRescuePhase = 'tails_dropdash';
          this.trioBoysRescueTimer = 0;
          if (tails) {
            tails.visible = true;
            tails.position.set(1.2, 11.5, 0);
            this.setSpinBallMode(tails, true);
          }
          sound.spinDashRev();
        }
      } else if (this.trioBoysRescuePhase === 'tails_dropdash') {
        // Tails shoots down onto top of Sonic.EXE's head!
        const hitX = 3.2;
        const hitY = 3.1;
        if (tails) {
          const t = Math.min(1, this.trioBoysRescueTimer / 0.42);
          tails.position.x = THREE.MathUtils.lerp(1.0, hitX, t);
          tails.position.y = THREE.MathUtils.lerp(11.5, hitY, t * t);
          const tu = tails.userData as CharacterUserData;
          if (tu?.spinBall) tu.spinBall.rotation.z -= dt * 34;
          if (t >= 1) {
            sound.kickImpact();
            sound.pitExplosion();
            this.flash(0.95, 160);
            this.trioBoysRescuePhase = 'boys_land';
            this.trioBoysRescueTimer = 0;
            this.setSpinBallMode(tails, false);
            if (knux) {
              knux.visible = true;
              knux.position.set(-6.0, 9.5, -0.45);
            }
            if (egg) {
              egg.visible = true;
              egg.position.set(-7.8, 10.5, 0.25);
            }
          }
        }
      } else if (this.trioBoysRescuePhase === 'boys_land') {
        const t = Math.min(1, this.trioBoysRescueTimer / 0.65);
        // Tails bounces off EXE's head cleanly onto left grass, EXE tumbles back right
        if (tails) {
          tails.position.x = THREE.MathUtils.lerp(3.2, -3.9, t);
          tails.position.y = THREE.MathUtils.lerp(3.1, 0, t * t) + Math.sin(t * Math.PI) * 2.1;
        }
        if (knux) knux.position.y = THREE.MathUtils.lerp(9.5, 0, t * t);
        if (egg) egg.position.y = THREE.MathUtils.lerp(10.5, 0, t * t);
        this.exeMesh.position.x = THREE.MathUtils.lerp(3.2, 6.2, t);
        this.exeMesh.position.y = THREE.MathUtils.lerp(2.2, 0, t);
        if (t >= 1) {
          this.trioBoysRescuePhase = 'boys_dialogue';
          this.trioDialogueIndex = 0;
          this.emit();
        }
      } else if (this.trioBoysRescuePhase === 'pop_bubbles') {
        const t = Math.min(1, this.trioBoysRescueTimer / 0.55);
        this.trioBubbleMeshes.forEach((b) => (b.visible = false));
        this.trioGirlMeshes.forEach((g) => {
          if (g) g.position.y = THREE.MathUtils.lerp(2.5, 0, t * t);
        });
        if (t >= 1) {
          this.trioBoysRescuePhase = 'pop_dialogue';
          this.trioDialogueIndex = 0;
          this.emit();
        }
      }

      this.camera.position.set(0, 3.2, 14.4);
      this.camera.lookAt(0, 1.75, 0);
      return true;
    }

    // 10. BOSS 3 FINALE: ALL 6 HEROES VS SONIC.EXE ([SPACE] SWITCH AMY/CREAM/SALLY, CREAM FLAPS EARS ON [Z])
    if (this.screen === 'TRIO_BOSS_3_FINALE' && this.playerMesh && this.exeMesh) {
      this.stepTrioActiveControls(dt, elapsedMs, 10.5);
      if (this.screen !== 'TRIO_BOSS_3_FINALE' || this.bossHp <= 0) return true;
      this.stepTrioHeroProjectiles(dt);
      if (this.screen !== 'TRIO_BOSS_3_FINALE' || this.bossHp <= 0) return true;
      // Both inactive girls help autonomously!
      ([0, 1, 2] as const).forEach((i) => {
        if (i !== this.trioActiveChar) this.stepTrioAutonomousGirl(i, dt, elapsedMs, true);
      });
      // Boys (Tails, Knuckles, Eggman) assist autonomously!
      this.stepTrioBoysAssist(dt, elapsedMs);
      this.stepTrioExeBossAI(dt, elapsedMs, 'boss3');
      if (this.screen !== 'TRIO_BOSS_3_FINALE' || !this.exeMesh) return true;
      this.camera.position.set(this.playerX * 0.2, 3.3, 14.8);
      this.camera.lookAt(this.playerX * 0.18, 1.65, 0);
      return true;
    }

    // 10B. BOSS 2 FAIL CUTSCENE (AMY & SALLY DEAD -> CREAM KILLED NO DIALOGUE -> BOYS DROP BEHIND EXE -> EXE KILLS BOYS & ROBOTNIK -> FAILED TRIO)
    if (this.screen === 'TRIO_BOSS2_FAIL_CUTSCENE' && this.exeMesh) {
      this.trioBoss2FailTimer += dt;
      const [, cream] = this.trioGirlMeshes;
      const [tails, knux, egg] = this.boyMeshes;
      const eu = this.exeMesh.userData as CharacterUserData;

      if (this.trioBoss2FailPhase === 'cream_shocked_wait') {
        if (cream) {
          cream.position.x = -6.1 + Math.sin(elapsedMs * 0.045) * 0.04;
          const cu = cream.userData as CharacterUserData;
          if (cu?.armL) cu.armL.rotation.z = 1.5;
          if (cu?.armR) cu.armR.rotation.z = 1.5;
        }
        if (this.trioBoss2FailTimer >= 0.95) {
          this.trioBoss2FailPhase = 'exe_kill_cream';
          this.trioBoss2FailTimer = 0;
          this.setSpinBallMode(this.exeMesh, true);
          sound.orbCast();
        }
      } else if (this.trioBoss2FailPhase === 'exe_kill_cream') {
        if (this.trioBoss2FailTimer < 0.48) {
          const t = this.trioBoss2FailTimer / 0.48;
          this.exeMesh.position.x = THREE.MathUtils.lerp(2.1, -5.1, t);
          if (eu?.spinBall) eu.spinBall.rotation.z += dt * 32;
        } else {
          if (this.trioBoss2FailTimer - dt < 0.48) {
            sound.scream();
            sound.kickImpact();
            this.flash(0.95, 170);
            this.setSpinBallMode(this.exeMesh, false);
            if (cream) {
              cream.rotation.set(0, -Math.PI / 2, Math.PI / 2);
              cream.position.set(-6.2, 0.46, 0);
            }
          }
          this.exeMesh.position.x = THREE.MathUtils.lerp(this.exeMesh.position.x, 1.4, dt * 6);
          if (this.trioBoss2FailTimer >= 1.15) {
            this.trioBoss2FailPhase = 'boys_drop_behind';
            this.trioBoss2FailTimer = 0;
            [tails, knux, egg].forEach((b) => b && (b.visible = true));
          }
        }
      } else if (this.trioBoss2FailPhase === 'boys_drop_behind') {
        const t = Math.min(1, this.trioBoss2FailTimer / 0.72);
        [tails, knux, egg].forEach((b) => {
          if (b) b.position.y = THREE.MathUtils.lerp(11.5, 0, t * t);
        });
        if (t >= 1) {
          sound.step(true);
          this.trioBoss2FailPhase = 'exe_turn_around';
          this.trioBoss2FailTimer = 0;
        }
      } else if (this.trioBoss2FailPhase === 'exe_turn_around') {
        const t = Math.min(1, this.trioBoss2FailTimer / 0.52);
        this.exeMesh.rotation.y = THREE.MathUtils.lerp(Math.PI, 0, t);
        if (t >= 1) {
          this.trioBoss2FailPhase = 'boys_dialogue';
          this.trioDialogueIndex = 0;
          this.emit();
        }
      } else if (this.trioBoss2FailPhase === 'exe_kill_tails_knux') {
        this.setSpinBallMode(this.exeMesh, true);
        if (eu?.spinBall) eu.spinBall.rotation.z -= dt * 36;
        if (this.trioBoss2FailTimer >= 0.28) {
          const dtDash = Math.min(1, (this.trioBoss2FailTimer - 0.28) / 0.58);
          this.exeMesh.position.x = THREE.MathUtils.lerp(1.4, 6.8, dtDash);
          if (!this.trioBoss2KillBoysFlags[0] && this.exeMesh.position.x >= 4.2) {
            this.trioBoss2KillBoysFlags[0] = true;
            if (tails) {
              tails.rotation.set(0, -Math.PI / 2, Math.PI / 2);
              tails.position.set(4.5, 0.48, 0.35);
            }
            sound.kickImpact();
            this.flash(0.75, 110);
          }
          if (!this.trioBoss2KillBoysFlags[1] && this.exeMesh.position.x >= 5.9) {
            this.trioBoss2KillBoysFlags[1] = true;
            if (knux) {
              knux.rotation.set(0, -Math.PI / 2, Math.PI / 2);
              knux.position.set(6.2, 0.48, -0.45);
            }
            sound.kickImpact();
            this.flash(0.75, 110);
            if (egg) egg.position.x = 8.4;
          }
          if (dtDash >= 1) {
            this.setSpinBallMode(this.exeMesh, false);
            this.exeMesh.position.set(5.4, 0, 0);
            this.exeMesh.rotation.y = 0;
            this.trioBoss2FailPhase = 'robotnik_chat';
            this.trioDialogueIndex = 0;
            this.emit();
          }
        }
      } else if (this.trioBoss2FailPhase === 'exe_kill_robotnik') {
        if (this.trioBoss2FailTimer < 0.42) {
          const t = this.trioBoss2FailTimer / 0.42;
          this.exeMesh.position.x = THREE.MathUtils.lerp(5.4, 7.6, t);
        } else {
          if (this.trioBoss2FailTimer - dt < 0.42) {
            sound.scream();
            sound.kickImpact();
            this.flash(0.95, 180);
            if (egg) {
              egg.rotation.set(0, -Math.PI / 2, Math.PI / 2);
              egg.position.set(8.5, 0.85, 0.15);
            }
          }
          if (this.trioBoss2FailTimer >= 1.0) {
            this.trioBoss2FailPhase = 'fade_black';
            this.trioBoss2FailTimer = 0;
            sound.stopAll();
          }
        }
      } else if (this.trioBoss2FailPhase === 'fade_black') {
        this.worstBlackOpacity = Math.min(1, this.trioBoss2FailTimer / 0.65);
        this.emit();
        if (this.trioBoss2FailTimer >= 0.72) {
          this.screen = 'SOLO_FAIL_CUTSCENE';
          this.soloFailVictim = 'trio';
          this.trioFailStage = 'boss2';
          this.soloFailFinished = true;
          this.soloFailLunging = false;
          this.worstBlackOpacity = 1;
          this.emit();
        }
      }

      const camX =
        this.trioBoss2FailPhase === 'exe_kill_tails_knux' ||
        this.trioBoss2FailPhase === 'robotnik_chat' ||
        this.trioBoss2FailPhase === 'exe_kill_robotnik' ||
        this.trioBoss2FailPhase === 'fade_black'
          ? 3.8
          : this.trioBoss2FailPhase === 'boys_drop_behind' ||
              this.trioBoss2FailPhase === 'exe_turn_around' ||
              this.trioBoss2FailPhase === 'boys_dialogue'
            ? 1.5
            : -0.6;
      this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, camX, dt * 3.5);
      this.camera.position.y = 3.1;
      this.camera.position.z = 14.6;
      this.camera.lookAt(this.camera.position.x, 1.55, 0);
      return true;
    }

    // 11. BEST ENDING WALK OFF TOGETHER
    if (this.screen === 'TRIO_BEST_ENDING_WALK') {
      this.trioEndingWalkTimer += dt;
      if (this.trioEndingWalkPhase === 'exe_vanish') {
        if (this.exeMesh) {
          this.exeMesh.visible = Math.floor(elapsedMs / 65) % 2 === 0;
          this.exeMesh.scale.setScalar(Math.max(0.05, 1 - this.trioEndingWalkTimer / 0.85));
        }
        this.setStatic(Math.max(0, 0.65 * (1 - this.trioEndingWalkTimer / 0.85)));
        if (this.trioEndingWalkTimer >= 0.9) {
          if (this.exeMesh) {
            this.exeMesh.visible = false;
            this.exeMesh.scale.setScalar(1);
          }
          this.setStatic(0);
          this.trioEndingWalkPhase = 'dialogue';
          this.trioDialogueIndex = 0;
          sound.introBoysMusic();
          this.emit();
        }
      } else if (this.trioEndingWalkPhase === 'walk_away') {
        [...this.trioGirlMeshes, ...this.boyMeshes].forEach((m, idx) => {
          if (!m) return;
          m.position.x += 5.2 * dt;
          m.rotation.y = 0;
          this.animateLimbs(m, true, dt, idx === 5, 1.05);
        });
        if (this.trioEndingWalkTimer >= 2.2) {
          this.trioEndingWalkPhase = 'fade_black';
          this.trioEndingWalkTimer = 0;
        }
      } else if (this.trioEndingWalkPhase === 'fade_black') {
        this.worstBlackOpacity = Math.min(1, this.trioEndingWalkTimer / 0.75);
        this.emit();
        if (this.trioEndingWalkTimer >= 0.8) {
          this.startTrioEnding();
        }
      }
      this.camera.position.set(0, 3.2, 14.4);
      this.camera.lookAt(0, 1.65, 0);
      return true;
    }

    return false;
  }

  private stepTrioActiveControls(dt: number, elapsedMs: number, arenaBound: number) {
    if (!this.playerMesh) return;
    let move = 0;
    if (this.keys.left) move -= 1;
    if (this.keys.right) move += 1;
    const moving = move !== 0;
    if (moving) {
      this.facing = move;
      this.playerX += move * 8.9 * dt;
      this.playerX = Math.max(-arenaBound, Math.min(arenaBound, this.playerX));
      this.playerMesh.rotation.y = this.facing === 1 ? 0 : Math.PI;
    }

    const isCream = this.trioActiveChar === 1;
    if (this.keys.jump) {
      if (this.playerY <= 0.02 && this.playerVy <= 0.1) {
        this.playerVy = isCream ? 13.6 : 12.8;
        sound.jump();
      } else if (isCream && this.playerVy < 1.5 && this.playerY < 5.2) {
        // Cream hovers/flaps gently upward while holding [Z]!
        this.playerVy += 18.0 * dt;
      }
    }
    const grav = isCream && this.keys.jump ? 16.5 : 30.0;
    this.playerVy -= grav * dt;
    this.playerY += this.playerVy * dt;
    if (this.playerY <= 0) {
      this.playerY = 0;
      this.playerVy = 0;
    }

    this.playerMesh.position.set(this.playerX, this.playerY, 0);
    this.playerMesh.visible = this.trioInvuln <= 0 || Math.floor(elapsedMs / 80) % 2 === 0;
    const airborne = this.playerY > 0.08;
    const isCreamHovering =
      isCream &&
      airborne &&
      this.screen === 'TRIO_BOSS_3_FINALE' &&
      this.keys.jump &&
      this.playerVy < 1.5;

    if (!airborne || isCreamHovering) {
      this.animateLimbs(this.playerMesh, moving && !airborne, dt, false, 1.2);
    }
    // If Amy swings her hammer mid-air, show body for the swing, otherwise apply exact Amy/Cream/Sally jump pose
    const swingingMidAir = this.hammerSwingTimer > 0 && this.trioActiveChar === 0;
    this.applyGirlJumpPose(
      this.playerMesh,
      this.trioActiveChar,
      airborne && !swingingMidAir,
      dt,
      isCreamHovering,
    );
    if (isCream && (!airborne || isCreamHovering)) {
      animateCreamFlightEars(this.playerMesh, isCreamHovering, elapsedMs * 0.001, dt);
    }

    if (this.hammerSwingTimer > 0) {
      this.hammerSwingTimer = Math.max(0, this.hammerSwingTimer - dt);
      const u = this.playerMesh.userData as CharacterUserData;
      if (u?.armR) u.armR.rotation.z = -1.6 + (1 - this.hammerSwingTimer / 0.28) * 2.5;
      if (!this.hammerHitDone && Math.abs(this.playerX - this.bossX) < 2.2 && Math.abs(this.playerY - this.bossY) < 2.4) {
        this.hammerHitDone = true;
        this.damageTrioBoss(1);
      }
    }
    this.trioGirlPos[this.trioActiveChar].x = this.playerX;
    this.trioGirlPos[this.trioActiveChar].y = this.playerY;
  }

  private stepTrioHeroProjectiles(dt: number) {
    for (let i = this.trioHeroShots.length - 1; i >= 0; i--) {
      const s = this.trioHeroShots[i];
      s.life -= dt;
      s.mesh.position.x += s.vx * dt;
      s.mesh.position.y += s.vy * dt;
      s.mesh.rotation.z += dt * 10;
      if (Math.hypot(s.mesh.position.x - this.bossX, s.mesh.position.y - (this.bossY + 1.0)) < 1.35) {
        s.mesh.visible = false;
        this.trioHeroShots.splice(i, 1);
        this.damageTrioBoss(1);
        continue;
      }
      if (s.life <= 0) {
        s.mesh.visible = false;
        this.trioHeroShots.splice(i, 1);
      }
    }
  }

  private stepTrioAutonomousGirl(idx: 0 | 1 | 2, dt: number, elapsedMs: number, canDamage: boolean) {
    const mesh = this.trioGirlMeshes[idx];
    const st = this.trioGirlPos[idx];
    if (!mesh || !mesh.visible) return;

    // Independent AI behavior — moves on her own schedule, NOT trailing player
    st.aiTimer -= dt;
    const distToBoss = this.bossX - st.x;
    const desiredDist = idx === 1 ? 5.2 : 1.75; // Cream flies & shoots mid-range; Amy/Sally dash into melee
    if (Math.abs(distToBoss) > desiredDist) {
      st.x += Math.sign(distToBoss) * (idx === 1 ? 5.0 : 6.4) * dt;
      st.facing = Math.sign(distToBoss) || 1;
    } else {
      st.facing = Math.sign(distToBoss) || 1;
    }
    if (idx === 1) {
      st.y = 1.65 + Math.sin(elapsedMs * 0.005) * 0.45;
      animateCreamFlightEars(mesh, true, elapsedMs * 0.001, dt);
    } else {
      st.y = 0;
    }

    mesh.position.set(st.x, st.y, idx === 0 ? 0.3 : idx === 1 ? 0.55 : -0.45);
    mesh.rotation.y = st.facing >= 0 ? 0 : Math.PI;
    this.animateLimbs(mesh, Math.abs(distToBoss) > desiredDist && idx !== 1, dt, false, 1.1);

    if (canDamage && st.aiTimer <= 0) {
      st.aiTimer = idx === 1 ? 2.4 : 2.1;
      const color = idx === 0 ? 0xf472b6 : idx === 1 ? 0xfbbf24 : 0x38bdf8;
      const shot = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.26, 0),
        new THREE.MeshBasicMaterial({ color }),
      );
      shot.position.set(st.x + st.facing * 0.7, st.y + 1.0, 0);
      this.levelGroup.add(shot);
      this.trioHeroShots.push({ mesh: shot, vx: st.facing * 13.0, vy: idx === 1 ? -1.2 : 0, life: 0.75 });
    }
  }

  private stepTrioBoysAssist(dt: number, elapsedMs: number) {
    const [tails, knux, egg] = this.boyMeshes;
    this.trioBoysHelperTimer -= dt;
    if (tails) {
      tails.position.x = -5.5 + Math.sin(elapsedMs * 0.0022) * 3.8;
      tails.position.y = 1.8 + Math.cos(elapsedMs * 0.004) * 0.65;
      tails.rotation.y = this.bossX >= tails.position.x ? 0 : Math.PI;
      this.animateLimbs(tails, false, dt, false, 1.3);
    }
    if (knux) {
      knux.position.x = THREE.MathUtils.lerp(knux.position.x, Math.max(-9.5, Math.min(9.5, this.bossX - 4.2)), dt * 1.4);
      knux.rotation.y = this.bossX >= knux.position.x ? 0 : Math.PI;
      this.animateLimbs(knux, true, dt, false, 1.0);
    }
    if (egg) {
      egg.position.x = -7.5 + Math.cos(elapsedMs * 0.0014) * 2.2;
      egg.rotation.y = this.bossX >= egg.position.x ? 0 : Math.PI;
      this.animateLimbs(egg, false, dt, true, 0.9);
    }

    if (this.trioBoysHelperTimer <= 0) {
      this.trioBoysHelperTimer = 2.6;
      const helper = this.boyMeshes[Math.floor(Math.random() * 3)];
      if (helper) {
        const dir = this.bossX >= helper.position.x ? 1 : -1;
        const orb = new THREE.Mesh(
          new THREE.SphereGeometry(0.28, 10, 10),
          new THREE.MeshBasicMaterial({ color: 0xfacc15 }),
        );
        orb.position.set(helper.position.x + dir * 0.8, helper.position.y + 1.05, 0);
        this.levelGroup.add(orb);
        this.trioHeroShots.push({ mesh: orb, vx: dir * 14.5, vy: (this.bossY - helper.position.y) * 1.2, life: 0.9 });
      }
    }
  }

  private stepTrioExeBossAI(dt: number, elapsedMs: number, difficulty: 'boss1' | 'boss2' | 'boss3') {
    if (!this.exeMesh) return;
    this.bossStateTimer -= dt;
    const speedScale = difficulty === 'boss1' ? 1.0 : difficulty === 'boss2' ? 1.22 : 1.4;
    const arenaBound = difficulty === 'boss3' ? 10.2 : 9.0;

    // Move crimson boss orbs & hurt player if hit
    for (let i = this.creamOrbMeshes.length - 1; i >= 0; i--) {
      const o = this.creamOrbMeshes[i];
      o.mesh.position.x += o.vx * dt;
      o.mesh.position.y += o.vy * dt;
      o.ring.position.copy(o.mesh.position);
      o.ring.rotation.y += dt * 8;
        if (Math.hypot(o.mesh.position.x - this.playerX, o.mesh.position.y - (this.playerY + 0.9)) < 0.88) {
          o.mesh.visible = false;
          o.ring.visible = false;
          this.creamOrbMeshes.splice(i, 1);
          if (this.damageTrioParty()) return;
          continue;
        }
      if (Math.abs(o.mesh.position.x) > 15 || o.mesh.position.y < -1) {
        o.mesh.visible = false;
        o.ring.visible = false;
        this.creamOrbMeshes.splice(i, 1);
      }
    }

    if (this.trioBossPhase === 'orbs') {
      this.setSpinBallMode(this.exeMesh, false);
      this.bossY = 0.25 + Math.sin(elapsedMs * 0.005) * 0.2;
      this.bossFacing = this.playerX >= this.bossX ? 1 : -1;
      if (this.bossStateTimer <= 0) {
        sound.orbCast();
        const count = difficulty === 'boss3' ? 4 : difficulty === 'boss2' ? 3 : 2;
        for (let k = 0; k < count; k++) {
          const orb = new THREE.Mesh(
            new THREE.SphereGeometry(0.32, 12, 12),
            new THREE.MeshBasicMaterial({ color: 0xef4444 }),
          );
          const ring = new THREE.Mesh(
            new THREE.TorusGeometry(0.45, 0.06, 8, 16),
            new THREE.MeshBasicMaterial({ color: 0xfca5a5 }),
          );
          orb.position.set(this.bossX + this.bossFacing * 0.7, 1.15 + k * 0.55, 0);
          ring.position.copy(orb.position);
          this.levelGroup.add(orb, ring);
          const vx = this.bossFacing * (9.5 + k * 1.4) * speedScale;
          const vy = (k - 0.5) * 1.1;
          this.creamOrbMeshes.push({ mesh: orb, ring, vx, vy });
        }
        this.trioBossPhase = 'spindash_prep';
        this.bossStateTimer = Math.max(0.42, 0.72 / speedScale);
        this.bossStatusText = 'SONIC.EXE CHARGING SPIN DASH! JUMP WITH [Z]!';
        this.emit();
      }
    } else if (this.trioBossPhase === 'spindash_prep') {
      this.setSpinBallMode(this.exeMesh, true);
      this.bossFacing = this.playerX >= this.bossX ? 1 : -1;
      if (this.bossStateTimer <= 0) {
        sound.spinDashRev();
        this.trioBossPhase = 'spindash';
        this.bossStateTimer = 1.05;
        this.bossStatusText = 'DODGE SPIN DASH — JUMP [Z] OR SHIELD [S]!';
        this.emit();
      }
    } else if (this.trioBossPhase === 'spindash') {
      this.bossX += this.bossFacing * 15.5 * speedScale * dt;
      this.bossX = Math.max(-arenaBound, Math.min(arenaBound, this.bossX));
      const eu = this.exeMesh.userData as CharacterUserData;
      if (eu?.spinBall) eu.spinBall.rotation.z -= this.bossFacing * dt * 28;
      if (Math.abs(this.bossX - this.playerX) < 1.05 && this.playerY < 1.15) {
        if (this.damageTrioParty()) return;
      }
      if (this.bossStateTimer <= 0 || Math.abs(this.bossX) >= arenaBound - 0.05) {
        this.setSpinBallMode(this.exeMesh, false);
        this.trioBossPhase = difficulty === 'boss1' ? 'recover' : 'slam_prep';
        this.bossStateTimer = difficulty === 'boss1' ? 1.25 : 0.65;
        this.bossStatusText =
          difficulty === 'boss1' ? 'EXE RECOVERING! ATTACK WITH [X]!' : 'WATCH OUT — AERIAL VOID SLAM INCOMING!';
        this.emit();
      }
    } else if (this.trioBossPhase === 'slam_prep') {
      this.bossY = THREE.MathUtils.lerp(this.bossY, 5.2, dt * 6);
      this.bossX = THREE.MathUtils.lerp(this.bossX, this.playerX, dt * 4.5);
      if (this.bossStateTimer <= 0) {
        this.trioBossPhase = 'slam';
        this.bossStateTimer = 0.52;
      }
    } else if (this.trioBossPhase === 'slam') {
      this.bossY = Math.max(0, this.bossY - 19 * dt);
      if (this.bossY <= 0.05 && Math.abs(this.bossX - this.playerX) < 1.65 && this.playerY < 1.1) {
        if (this.damageTrioParty()) return;
      }
      if (this.bossY <= 0.02 || this.bossStateTimer <= 0) {
        this.bossY = 0;
        sound.pitExplosion();
        this.flash(0.35, 90);
        this.trioBossPhase = 'recover';
        this.bossStateTimer = 1.2;
        this.bossStatusText = 'STRIKE NOW WITH [X]!';
        this.emit();
      }
    } else {
      // Recover window
      this.bossY = 0;
      if (this.bossStateTimer <= 0) {
        this.trioBossPhase = 'orbs';
        this.bossStateTimer = 0.72 / speedScale;
      }
    }

    if (!this.exeMesh) return;
    this.exeMesh.position.set(this.bossX, this.bossY, 0);
    this.exeMesh.rotation.y = this.bossFacing >= 0 ? 0 : Math.PI;
  }

  private afterDraw(cb: () => void) {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    if (!gl || typeof gl.fenceSync !== 'function') {
      this.frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (this.disposed) return;
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        this.frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        this.frameId = window.setTimeout(cb, 80);
      }
    };
    this.frameId = window.setTimeout(poll, 5);
  }

  private startLoop() {
    const tick = () => {
      if (this.disposed) return;
      const dt = Math.min(0.05, this.clock.getDelta());
      const elapsedMs = this.clock.elapsedTime * 1000;

      try {
        this.stepSimulation(dt, elapsedMs);
        this.renderer.render(this.scene, this.camera);
      } catch (err) {
        console.error('Simulation tick error:', err);
      }

      if (this.isSoftwareGl) {
        this.afterDraw(tick);
      } else {
        this.frameId = requestAnimationFrame(tick);
      }
    };

    if (this.isSoftwareGl) {
      this.frameId = window.setTimeout(tick, 16);
    } else {
      this.frameId = requestAnimationFrame(tick);
    }
  }

  public dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    clearTimeout(this.frameId);
    this.clearTimers();
    sound.stopAll();

    window.removeEventListener('resize', this.handleResize);
    this.renderer.domElement.removeEventListener('webglcontextlost', this.handleContextLost);
    this.renderer.domElement.removeEventListener('webglcontextrestored', this.handleContextRestored);

    this.scene.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      if (m.material) {
        if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
        else m.material.dispose();
      }
    });
    this.disposableTextures.forEach((t) => t.dispose());
    this.envTex?.dispose();
    this.renderer.dispose();

    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
