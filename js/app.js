import { currentSiegeMap, mapForSiege, previewSiegeMap, selectSiegeMap, SIEGE_MAP_IDS, TOPIC_MAPS } from './siege-map-selection.js';
import { getMissionForDifficulty, SLICE_MISSION_ID } from './missions-data.js?v=20261114v1';
import { balanceMission, startingSiegeCoins } from './battle-balance.js?v=20261114v1';
import { initForge } from './forge.js';
import { renderShopBar, updateShopBar } from './shop.js?v=20261116b1';
import { renderArmory } from './armory.js?v=20261130turret1';
import { normalizeTurretLevels, normalizeCores, setTurretLevels, nextUpgrade, anyUpgradeReady, turretLevel, crystalsSpentOnLevels } from './turret-upgrades.js?v=20261130turret1';
import { createTDEngine } from './td-engine.js?v=20261130dev1';
import { TURRETS, TURRET_ORDER, STARTER_TURRETS } from './turrets-data.js?v=20261118b1';
import { createAudio } from './audio.js?v=20261118w8';
import { createMusic, STREAK_MUSIC_FROM } from './music.js?v=20261113a3';
import { topicXpMultiplier } from './hot-topic.js?v=20261112a1';
import { normalizeSiegeRecord, recordSiege, siegeRankLevel, renderRankResult } from './siege-ranks.js?v=20261112a2';
import { normalizeStreak, recordStreakAnswer, streakStatus, localDayKey } from './streak.js?v=20261113a1';
import { GEAR, normalizeGear, gearStatus, gearEffects } from './gear.js?v=20261113a3';
import { SIEGE_DURATION_SEC, openingHorde } from './waves-data.js?v=20261118w8';
import { siegePressure } from './siege-pressure.js?v=20261118w3';
import { normalizeDaily, recordChallengeEvent, rollLuckyDrop, DAILY_CHEST_XP, DAILY_CHEST_CRYSTALS } from './daily-challenges.js?v=20261118d1';
import { normalizeRecords, checkTrophies, trophyTitle } from './trophies.js?v=20261114h1';
import { makeChallengeCode, readChallengeCode } from './challenge-code.js?v=20261122live1';
import { STORY_BEATS } from './story.js?v=20261113a1';
import { renderStreakPill, renderDailyPill, showStreakPanel, showDailyPanel, showPop, showTrophyPop, showStory, showProfile, renderResultsExtras, ICONS } from './engagement-ui.js?v=20261119c2';
import { DEV } from './dev.js?v=20261115y1';
import { HEDGE } from './maze-field.js?v=20261122live1';
import { showCoachTips, closeCoach, isCoachOpen, tipTargetsPresent, TOUR_TIPS } from './coach-tips.js?v=20261118e2';
import { keepFullscreen } from './fullscreen.js?v=20261116h';
import { bindTipPills } from './tip-pills.js?v=20261117f1';
import { normalizeMetaSave, shouldSpawnGranddaddy, onGranddaddySpawned } from './meta.js?v=20261112a1';
import { GRANNY_CACHE, cacheFillPercent } from './granny-cache.js';
import { ECONOMY, bankBonusForgeXp } from './economy.js';
import { computeStars, badgeSrc } from './stars.js';
import { computeBragHeadline, computeNextGoal, renderNextGoal } from './progression.js?v=20261112a1';
import { preloadField, preloadDeployAssets, getFieldImage } from './preload.js?v=20261114t1';
import { animateResultsStats, animateProgressFill, animateTallyPair } from './tally.js';
import { renderHome, renderMissionControl, renderInvasionBriefing, renderSiegeStats, stopMissionDossier, renderTopbarBadges, vaultTierFor, showVaultUpgrade, rerollMissionArt, countShieldsEarned, isSpecialMission, SPECIAL_MISSION_XP_MULTIPLIER, showMapPieceFound } from './home.js?v=20261130turret1';
import { normalizeEnemyDefeats, recordEnemyDefeat, enemyDefeatCount } from './enemy-tally.js?v=20261112n';
import { renderPowerCore, pickForgeSquad, pickForgeTitle } from './power-core.js?v=20261117d1';
import { initHowToPlay } from './how-to-play.js?v=20261119c2';
import { showToast, initPopups, openModal, closeModal } from './popups.js';
import { initTimesTables } from './times-tables.js?v=20261119c1';
import { initMeasurementLength } from './measurement-length.js?v=20261119c1';
import { initFractions } from './fractions.js?v=20261119c1';
import { initAnglesShapes } from './angles-shapes.js?v=20261119c1';
import { initPlaceValue } from './place-value.js?v=20261119c1';
import { initMathsQuest, MATHS_QUEST } from './maths-quest.js?v=20261118a1';
import { initExpandedMath } from './expanded-maths.js?v=20261119c1';
import { initBattlePrep } from './battle-prep.js?v=20261119r1';
import { normalizeDifficultyLevel, scaleTrainingXp, xpMultiplierLabel } from './difficulty.js?v=20261114k1';
import {
  normalizeLevelMastery,
  defaultLevelMastery,
  recordTrainingProgress,
  recommendModuleLevel,
  recommendGlobalLevel,
} from './level-mastery.js?v=20261116xp34';
import {
  defaultMapProgress, normalizeMapProgress, allMapPiecesEarned, mapPiecesEarned,
  TRAINING_MODULE_IDS, fillMapSeason, homelandMaxLevel,
} from './map-progress.js?v=20261117f1';
import { getTopic } from './topics-data.js?v=20261118f2';
import { normalizeTopicProgress, recordTopicAnswer, recordTopicSession, getTopicRecord, topicRankProgress } from './topic-progression.js?v=20261114k1';
import {
  defaultTrainingGate,
  normalizeTrainingGate,
  isGateOpen,
  gateProgress,
  recordTrainingQuestions,
  bonusSiegeSeconds,
  GATE,
  recordTimesTable,
  recordTopicUnit,
  resetTrainingGate,
  isUnitDone,
  isTopicDone,
  chargeFor,
  answersForCharge,
  answersProgress,
  recordMissionMix,
} from './training-gate.js?v=20261115p1';
import { setGateRemainingProvider, gateNote as siegeGateNote } from './gate-status.js?v=20261119c2';
import { normalizeRareSave, rollRareShip, rareShipById, recordRareSighted, recordRareCaught, rareCrystalReward } from './rare-ships.js?v=20261114t1';
import {
  normalizeRareCrystalRound,
  drawRareCrystal,
  normalizeCrystalChips,
  addCrystalChip,
  spendCrystalChips,
} from './rare-crystals.js?v=20261118r3';
import { REGIONS as HOMELAND_REGIONS, loadProgress as loadHomelandProgress, regionCrystals } from './homeland/regions.js?v=30';

const SAVE_KEY = 'grannyboom.siege.v1';
/** Dev mode plays on a fresh copy of the real save each load, so testing never changes real progress. */
const DEV_SAVE_KEY = `${SAVE_KEY}.dev`;

/** @typedef {{ version: number, playerName: string, xp: number, enemyDefeated: Record<string,number>, unlockedTurrets: string[], unlockedMissions: string[], completedMissions: string[], bestKills: Record<string, number>, bestScore: Record<string, number>, bestBankedCoins: Record<string, number>, bestStars: Record<string, number>, siegesCompleted: number, granddaddySiegeTarget: number|null, granddaddySeen: boolean, grannyUnlocked: boolean, trainingGate: import('./training-gate.js?v=20261114n1').TrainingGate, topicProgress: import('./topic-progression.js?v=20261114k1').TopicProgressSave, levelMastery: import('./level-mastery.js?v=20261114k1').LevelMasterySave, mapProgress: import('./map-progress.js').MapProgressSave, turretLevels: Record<string, number>, upgradeCores: number, crystalsCollected: number, siegeRecord: import('./siege-ranks.js').SiegeRecord, streak: import('./streak.js').StreakSave, daily: import('./daily-challenges.js').DailySave|null, records: import('./trophies.js').RecordsSave, trophies: Record<string, string>, title: string|null, storySeen: number, activeChallenge: { score: number, from: string, yardSeed?: number|null, mapId?: string|null }|null, pendingSiegeTopic: string|null, lastChallengeCode: string|null, gear: import('./gear.js').GearId[], stretchCoins: number, rares: import('./rare-ships.js').RareSave, homelandClaimed: string[], levelScale?: number, pausedSets?: Record<string, any>, settings: { sound: boolean, music: boolean, difficultyLevel: import('./difficulty.js?v=20261114k1').DifficultyLevel } }} SaveData */

/** @type {SaveData} */
const defaultSave = {
  version: 1,
  playerName: '',
  xp: 0,
  enemyDefeated: {},
  unlockedTurrets: [...STARTER_TURRETS],
  unlockedMissions: [SLICE_MISSION_ID],
  completedMissions: [],
  bestKills: {},
  bestScore: {},
  bestBankedCoins: {},
  bestStars: {},
  totalScore: 0,
  siegesCompleted: 0,
  granddaddySiegeTarget: null,
  granddaddySeen: false,
  grannyUnlocked: true,
  trainingGate: defaultTrainingGate(),
  pendingSiegeTopic: null,
  levelMastery: defaultLevelMastery(),
  topicProgress: {},
  mapProgress: defaultMapProgress(),
  turretLevels: {},
  upgradeCores: 0,
  crystalsCollected: 0,
  tips: { off: false, seen: [] },
  siegeRecord: normalizeSiegeRecord(null),
  streak: normalizeStreak(null),
  daily: null,
  records: normalizeRecords(null),
  trophies: {},
  title: null,
  storySeen: 0,
  activeChallenge: null,
  lastChallengeCode: null,
  gear: [],
  stretchCoins: 0,
  rares: normalizeRareSave(null),
  rareCrystalRound: normalizeRareCrystalRound(null),
  crystalChips: [],
  homelandClaimed: [],
  settings: { sound: true, music: true, difficultyLevel: 2 },
};

/** @type {SaveData} */
let save = loadSave();
if (DEV.enabled) { save.unlockedTurrets = [...TURRET_ORDER]; save.xp = Math.max(save.xp, 9999); save.grannyUnlocked = true; }
setGateRemainingProvider(() => answersForCharge(GATE.questionsRequired - gateProgress(save.trainingGate).done, getDifficultyLevel()));
setTurretLevels(save.turretLevels);

/** @type {{ waveBudget: number, runForgeXpEarned: number, startCoins: number, selectedTurret: string|null, cacheProgress: number, bossCrystalPaid: boolean, rare: { name: string, outcome: 'escaped'|'destroyed' }|null }} */
let run = {
  waveBudget: 0,
  runForgeXpEarned: 0,
  startCoins: 0,
  selectedTurret: null,
  cacheProgress: 0,
  bossCrystalPaid: false,
  rare: null,
};

let battlePrepCoinBonus = 0;
let deploymentTurretsPlaced = 0;
let bonusChoiceFocus = null;
let bonusBankProtected = 0;
/** Yard seed from the siege just finished — used when replaying the same backyard. */
let lastSiegeYardSeed = null;
let lastSiegeMap = null;
/** When set, the next siege rebuilds this seeded yard (mission replay). */
let replayYardSeed = null;
let replaySiegeMap = null;

/** Tracks nuke-cache edge so the ready siren only fires once per fill. */
let nukeCacheWasReady = false;

/** @type {ReturnType<typeof createTDEngine>|null} */
let tdEngine = null;

/** @type {ReturnType<typeof createAudio>} */
const audio = createAudio({ getEnabled: () => save.settings.sound });

document.addEventListener('pointerover', (e) => {
  if (e.pointerType !== 'mouse') return;
  const card = /** @type {HTMLElement|null} */ (e.target instanceof Element ? e.target.closest('.gb-topic-campaign-card') : null);
  if (!card || card.matches(':disabled, .gb-story-locked') || document.body.classList.contains('coach-active')) return;
  if (e.relatedTarget instanceof Node && card.contains(e.relatedTarget)) return;
  audio.playCardHover();
});
/** Buttons that already make their own sound on press. */
const OWN_SOUND_BUTTONS = '.times-answer-btn, .gb-topic-campaign-card, #btn-hold-line, #mission-start-mixed, .armory-upgrade-btn';
document.addEventListener('click', (e) => {
  const btn = e.target instanceof Element ? e.target.closest('button, [role="button"]') : null;
  if (!btn || btn.matches(':disabled, [aria-disabled="true"]') || btn.matches(OWN_SOUND_BUTTONS)) return;
  audio.playButtonPress();
}, true);
const music = createMusic({ getEnabled: () => save.settings.sound && save.settings.music });
/** Right answers in a row; five or more brings in the hot-streak music. */
let answerStreak = 0;

/** @type {HTMLElement|null} */
let shopBarEl = null;

/** @type {Parameters<typeof renderShopBar>[1]} */
let shopState = {
  budget: 0,
  persistentXp: 0,
  unlocked: new Set(),
  selectedId: null,
  onSelect: () => {},
  onUnlock: () => false,
  showToast: () => {},
};

const screens = {
  welcome: document.getElementById('screen-welcome'),
  home: document.getElementById('screen-home'),
  timesTables: document.getElementById('screen-times-tables'),
  measurement: document.getElementById('screen-measurement'),
  fractions: document.getElementById('screen-fractions'),
  placeValue: document.getElementById('screen-place-value'),
  angles: document.getElementById('screen-angles'),
  mathsQuest: document.getElementById('screen-maths-quest'),
  expanded: document.getElementById('screen-expanded'),
  battlePrep: document.getElementById('screen-battle-prep'),
  forge: document.getElementById('screen-forge'),
  armory: document.getElementById('screen-armory'),
  siege: document.getElementById('screen-siege'),
  results: document.getElementById('screen-results'),
};

const missionShell = document.getElementById('mission-shell');

/* Keep all sticky panels in the correct position on desktop and mobile.
   The topbar's height changes when achievement badges wrap. */
const topbarForOffset = document.querySelector('.topbar');
const siegeHeaderPeekBtn = document.getElementById('siege-header-peek');
let siegeHeaderHideTimer = 0;

function siegeHeaderIsOpen() {
  return document.body.classList.contains('siege-header-open');
}

/** @param {boolean} open @param {{ briefMs?: number, silent?: boolean }} [opts] */
function setSiegeHeaderOpen(open, opts = {}) {
  const inSiege = document.body.classList.contains('siege-mode');
  if (!inSiege) {
    document.body.classList.remove('siege-header-open');
    clearTimeout(siegeHeaderHideTimer);
    syncStickyHeaderOffset();
    return;
  }
  document.body.classList.toggle('siege-header-open', open);
  if (siegeHeaderPeekBtn) {
    siegeHeaderPeekBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    siegeHeaderPeekBtn.setAttribute('aria-label', open ? 'Hide menu' : 'Show menu');
    siegeHeaderPeekBtn.innerHTML = open
      ? '<span aria-hidden="true">▾</span> Hide'
      : '<span aria-hidden="true">▾</span> Menu';
  }
  // Wait a frame so transform/layout settle before measuring header height.
  requestAnimationFrame(() => {
    syncStickyHeaderOffset();
    if (!opts.silent) tdEngine?.relayout?.();
  });
  clearTimeout(siegeHeaderHideTimer);
  if (open) {
    const ms = opts.briefMs != null ? opts.briefMs : 5000;
    if (ms > 0) {
      siegeHeaderHideTimer = window.setTimeout(() => setSiegeHeaderOpen(false), ms);
    }
  }
}

function syncStickyHeaderOffset() {
  if (!topbarForOffset) return;
  const height = Math.ceil(topbarForOffset.getBoundingClientRect().height);
  if (height > 0) {
    document.documentElement.style.setProperty('--gb-sticky-header-height', `${height}px`);
  }
}
syncStickyHeaderOffset();
if (topbarForOffset && typeof ResizeObserver !== 'undefined') {
  const headerObserver = new ResizeObserver(syncStickyHeaderOffset);
  headerObserver.observe(topbarForOffset);
} else {
  window.addEventListener('resize', syncStickyHeaderOffset);
}

siegeHeaderPeekBtn?.addEventListener('click', () => {
  setSiegeHeaderOpen(!siegeHeaderIsOpen());
});
document.getElementById('siege-canvas')?.addEventListener(
  'pointerdown',
  () => {
    if (siegeHeaderIsOpen()) setSiegeHeaderOpen(false);
  },
  { passive: true },
);
let lastTrainingAnswerCorrect = null;
/** The turrets shown in the forge; reshuffled each time the player returns to Maths HQ. @type {{ main: string, left: string, right: string }|null} */
let forgeSquad = null;
/** The forge's title for this visit to Maths HQ. */
let forgeTitle = '';
const LEARNING_SCREENS = new Set([
  'home', 'timesTables', 'measurement', 'fractions', 'placeValue', 'angles',
  'mathsQuest', 'expanded', 'battlePrep', 'forge',
]);


/** @type {keyof typeof screens} */
let armoryReturnScreen = 'home';
/** @type {string|null} Recently earned unlock, pending a nonblocking notification. */
let pendingArmoryUnlock = null;

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return { ...defaultSave, unlockedTurrets: [...STARTER_TURRETS], levelScale: 6 };
    const parsed = JSON.parse(raw);
    const data = { ...defaultSave, ...parsed };
    // Saves from the four-level days: old Levels 1–4 (Years 3–6) are now Levels 2–5.
    if (parsed.levelScale !== 6) {
      const oldLevel = Number(parsed.settings?.difficultyLevel);
      if ([1, 2, 3, 4].includes(oldLevel)) data.settings = { ...data.settings, difficultyLevel: oldLevel + 1 };
      if (parsed.levelMastery && typeof parsed.levelMastery === 'object') {
        data.levelMastery = Object.fromEntries(Object.entries(parsed.levelMastery).map(([id, levels]) => [
          id,
          Array.isArray(levels) ? levels.map((l) => Number(l) + 1) : levels,
        ]));
      }
      data.levelScale = 6;
    }
    if (!data.unlockedTurrets?.length) {
      data.unlockedTurrets = [...STARTER_TURRETS];
    } else {
      for (const id of STARTER_TURRETS) {
        if (!data.unlockedTurrets.includes(id)) data.unlockedTurrets.push(id);
      }
    }
    if (!data.bestStars) data.bestStars = {};
    if (!data.bestScore || typeof data.bestScore !== 'object') data.bestScore = {};
    if (!data.bestBankedCoins) data.bestBankedCoins = {};
    // Lifetime arcade score. Older saves only kept per-mission bests — use that sum as a floor.
    {
      const savedTotal = Math.max(0, Math.floor(Number(data.totalScore) || 0));
      const bestFloor = Object.values(data.bestScore).reduce(
        (sum, n) => sum + Math.max(0, Math.floor(Number(n) || 0)),
        0,
      );
      data.totalScore = Math.max(savedTotal, bestFloor);
    }
    data.settings = {
      sound: data.settings?.sound !== false,
      music: data.settings?.music !== false,
      difficultyLevel: normalizeDifficultyLevel(data.settings?.difficultyLevel),
    };
    data.enemyDefeated = normalizeEnemyDefeats(data.enemyDefeated);
    data.trainingGate = normalizeTrainingGate(data.trainingGate);
    data.levelMastery = normalizeLevelMastery(data.levelMastery);
    data.mapProgress = normalizeMapProgress(data.mapProgress);
    data.turretLevels = normalizeTurretLevels(data.turretLevels);
    data.upgradeCores = normalizeCores(data.upgradeCores);
    // All-time crystals: what the player holds plus what they have already spent on upgrades.
    data.crystalsCollected = Math.max(
      normalizeCores(data.crystalsCollected),
      data.upgradeCores + crystalsSpentOnLevels(data.turretLevels),
    );
    data.pausedSets = data.pausedSets && typeof data.pausedSets === 'object' && !Array.isArray(data.pausedSets) ? data.pausedSets : {};
    data.tips = {
      off: Boolean(data.tips?.off),
      seen: Array.isArray(data.tips?.seen) ? data.tips.seen.filter((id) => typeof id === 'string') : [],
    };
    data.siegeRecord = normalizeSiegeRecord(data.siegeRecord, data.siegesCompleted);
    data.streak = normalizeStreak(data.streak);
    data.records = normalizeRecords(data.records);
    // Older saves already know some personal bests.
    data.records.bestKills.v = Math.max(data.records.bestKills.v, Math.floor(Number(data.bestKills?.[SLICE_MISSION_ID]) || 0));
    data.records.siegesWon = Math.max(data.records.siegesWon, data.siegeRecord.won);
    data.trophies = data.trophies && typeof data.trophies === 'object' ? data.trophies : {};
    data.title = typeof data.title === 'string' && data.trophies[data.title] ? data.title : null;
    // Existing players see the story for the rank they already hold, once.
    data.storySeen = Number.isFinite(data.storySeen) ? data.storySeen : Math.max(0, siegeRankLevel(data.siegeRecord) - 1);
    if (data.activeChallenge && Number.isFinite(data.activeChallenge.score)) {
      const ys = data.activeChallenge.yardSeed;
      data.activeChallenge = {
        score: data.activeChallenge.score,
        from: typeof data.activeChallenge.from === 'string' ? data.activeChallenge.from : '',
        yardSeed: Number.isFinite(ys) ? ys : null,
        mapId: SIEGE_MAP_IDS.includes(data.activeChallenge.mapId) ? data.activeChallenge.mapId : null,
      };
    } else {
      data.activeChallenge = null;
    }
    data.lastChallengeCode = typeof data.lastChallengeCode === 'string' ? data.lastChallengeCode : null;
    data.gear = normalizeGear(data.gear);
    data.stretchCoins = Math.max(0, Math.floor(Number(data.stretchCoins) || 0));
    data.rares = normalizeRareSave(data.rares);
    data.rareCrystalRound = normalizeRareCrystalRound(data.rareCrystalRound);
    data.crystalChips = normalizeCrystalChips(data.crystalChips, data.upgradeCores);
    data.homelandClaimed = Array.isArray(data.homelandClaimed) ? data.homelandClaimed.filter((k) => typeof k === 'string') : [];
    // Preserve old players' real mastered levels and map passes as a one-time rank baseline.
    data.topicProgress = normalizeTopicProgress(data.topicProgress, data.levelMastery, data.mapProgress);
    if (DEV.enabled && DEV.unlockAll) {
      data.unlockedTurrets = Object.keys(TURRETS);
      data.xp = Math.max(data.xp, 9999);
    }
    if (DEV.enabled) {
      data.grannyUnlocked = true;
      // Localhost / QA: play maths Level 1 with the full turret roster.
      data.settings = { ...data.settings, difficultyLevel: 1 };
    }
    normalizeMetaSave(data);
    return data;
  } catch {
    return { ...defaultSave, unlockedTurrets: [...STARTER_TURRETS], levelScale: 6 };
  }
}

function persistSave() {
  try {
    localStorage.setItem(DEV.enabled ? DEV_SAVE_KEY : SAVE_KEY, JSON.stringify(save));
  } catch {
    // Private mode / blocked storage (seen on locked-down Opera) — keep playing in-memory.
  }
}

function isUnlocked(id) {
  return save.unlockedTurrets.includes(id);
}

/** The sound button steps through: everything on, music off (effects still on), everything off. */
function toggleSound() {
  const { sound, music: musicOn } = save.settings;
  if (sound && musicOn) save.settings.music = false;
  else if (sound) save.settings.sound = false;
  else save.settings = { ...save.settings, sound: true, music: true };
  persistSave();
  refreshSoundButton();
  if (!save.settings.sound) audio.stopScuttling();
  if (!save.settings.sound || !save.settings.music) music.mute();
  else if (document.body.classList.contains('siege-mode')) music.startBattle();
  const btn = document.getElementById('btn-sound');
  btn?.blur();
  const state = !save.settings.sound ? 'off' : save.settings.music ? 'all' : 'effects';
  showToast(
    state === 'all' ? 'Music, blasters and booms are all on.' : state === 'effects' ? 'Music is off. Sound effects are still on. Tap again to mute everything.' : 'All game sounds are off.',
    { variant: 'info', title: state === 'all' ? 'Sound on' : state === 'effects' ? 'Music off' : 'Sound muted', icon: state === 'off' ? '🔇' : state === 'effects' ? '🔈' : '🔊' },
  );
}

function showScreen(id) {
  document.querySelector('.charged-banner')?.remove();
  const inLearning = LEARNING_SCREENS.has(id);
  // A hot streak carries from one question screen to the next and into the battle it earns.
  if (id === 'siege') {
    endAnswerStreak();
    music.startBattle();
  } else if (id === 'home' || id === 'results' || id === 'armory' || id === 'welcome') {
    endAnswerStreak();
    music.stop();
  }
  const previousScreen = Object.entries(screens)
    .find(([, element]) => element?.classList.contains('active'))?.[0];
  if (!inLearning) stopMissionDossier();
  if (missionShell) missionShell.hidden = !inLearning;
  document.body.classList.toggle('mission-mode', inLearning);
  document.body.classList.toggle('siege-mode', id === 'siege');
  // Maths HQ keeps the radar, welcome and blueprint. The "INVASION IN" strip
  // under the quiz is for mission screens only.
  document.body.classList.toggle('hq-home', id === 'home');
  if (id !== 'siege') {
    document.body.classList.remove('siege-header-open');
    clearTimeout(siegeHeaderHideTimer);
  }
  Object.entries(screens).forEach(([key, el]) => {
    el?.classList.toggle('active', key === id);
  });
  // Each lesson opens at the top of the independent centre scroller.
  // Re-rendering the current screen (e.g. changing difficulty) keeps its place.
  if (inLearning && previousScreen !== id) {
    const workspace = document.getElementById('mission-workspace');
    if (workspace) workspace.scrollTop = 0;
  }
  syncInvasionStrip(id, inLearning);
  syncMissionControlAction(id);
  refreshTopbar();
  syncStickyHeaderOffset();
  if (id === 'siege') {
    // Field-first: start tucked; Menu tab peeks the chrome when needed.
    setSiegeHeaderOpen(false, { silent: true });
    requestAnimationFrame(() => tdEngine?.relayout?.());
  }
}

/** @param {string} id @param {boolean} inLearning */
function syncInvasionStrip(id, inLearning) {
  const invasion = document.getElementById('mission-invasion');
  if (!invasion) return;
  if (id === 'home' || !inLearning) {
    invasion.hidden = true;
    invasion.innerHTML = '';
    return;
  }
  renderInvasionBriefing(invasion, makeDashboardState());
}

function syncMissionControlAction(id) {
  const action = document.getElementById('btn-hold-line');
  // Hide the red radar Defend during drills — unless the gate is already open,
  // so charged kids always have one clear launch button (not orange duplicates).
  if (action) action.hidden = id !== 'home' && !isGateOpen(save.trainingGate);
  const homeButton = document.getElementById('mission-back-to-hq');
  if (homeButton) homeButton.hidden = id === 'home';
}

function refreshSoundButton() {
  const btn = document.getElementById('btn-sound');
  if (btn) {
    btn.classList.toggle('is-muted', !save.settings.sound);
    btn.classList.toggle('music-off', save.settings.sound && !save.settings.music);
    btn.setAttribute('aria-label', !save.settings.sound ? 'Unmute sound' : save.settings.music ? 'Turn music off' : 'Mute all sound');
    btn.setAttribute('data-tip-title', 'Sound');
    btn.setAttribute(
      'data-tip',
      !save.settings.sound ? 'Tap to unmute' : save.settings.music ? 'Music on — tap to quiet' : 'SFX only — tap to mute'
    );
  }
}

/** Hide the ON FIRE badge 2s after the last bump (streak music can keep going). */
let onFireFadeTimer = 0;

/** Right answers in a row drive the hot-streak music and the ON FIRE badge; a wrong answer resets it. @param {boolean} right */
function trackAnswerStreak(right) {
  answerStreak = right ? answerStreak + 1 : 0;
  music.setStreak(answerStreak);
  let badge = document.getElementById('onfire-badge');
  if (!badge) {
    badge = document.createElement('div');
    badge.id = 'onfire-badge';
    badge.className = 'onfire-badge';
    badge.setAttribute('aria-live', 'polite');
    document.body.append(badge);
  }
  window.clearTimeout(onFireFadeTimer);
  badge.hidden = answerStreak < STREAK_MUSIC_FROM;
  if (!badge.hidden) {
    badge.classList.remove('is-fade');
    badge.textContent = `🔥 ON FIRE ×${answerStreak}`;
    badge.classList.remove('is-bump');
    void badge.offsetWidth;
    badge.classList.add('is-bump');
    onFireFadeTimer = window.setTimeout(() => {
      badge.classList.add('is-fade');
    }, 2000);
  }
}

function endAnswerStreak() {
  answerStreak = 0;
  window.clearTimeout(onFireFadeTimer);
  const badge = document.getElementById('onfire-badge');
  if (badge) {
    badge.classList.remove('is-fade', 'is-bump');
    badge.hidden = true;
  }
}

function refreshTopbar() {
  const scoreDisplay = document.getElementById('topbar-score');
  if (scoreDisplay) scoreDisplay.textContent = Math.max(0, Math.floor(Number(save.totalScore) || 0)).toLocaleString();
  const coresDisplay = document.getElementById('topbar-cores');
  if (coresDisplay) coresDisplay.textContent = String(save.upgradeCores);
  document.getElementById('topbar-cores-pill')?.classList.toggle('core-pill--ready', anyUpgradeReady(save.upgradeCores, getUnlockedSet()));
  const missionXp = document.getElementById('mission-control-xp');
  if (missionXp && !missionXp.classList.contains('tallying')) missionXp.textContent = save.xp.toLocaleString();
  refreshSoundButton();
  renderTopbarBadges(document.getElementById('topbar-badges'), save.siegeRecord, { title: trophyTitle(save.title), onOpen: () => openProfile() });
  refreshEngagementPills();
}

function renderArmoryScreen() {
  const host = document.getElementById('armory-host');
  if (!host) return;
  renderArmory(host, {
    xp: save.xp,
    cores: save.upgradeCores,
    unlocked: getUnlockedSet(),
    onUnlock(id) {
      const ok = tryUnlockTurret(id);
      if (ok) renderArmoryScreen();
      return ok;
    },
    onUpgrade(id) {
      const ok = tryUpgradeTurret(id);
      if (ok) renderArmoryScreen();
      return ok;
    },
    onBack: closeArmory,
    showToast,
    tab: armoryTab,
    gear: save.gear,
    onTab(tab) {
      armoryTab = tab === 'gear' ? 'gear' : 'turrets';
      renderArmoryScreen();
    },
    onBuyGear(id) {
      const def = GEAR.find((g) => g.id === id);
      const st = gearStatus(id, save.gear, save.upgradeCores);
      if (!def || st.state !== 'ready') return;
      save.upgradeCores -= st.cost;
      save.crystalChips = spendCrystalChips(save.crystalChips ?? [], st.cost);
      save.gear = [...save.gear, id];
      persistSave();
      audio.playTurretUpgrade();
      refreshTopbar();
      refreshMissionControl();
      showPop(`<img class="gear-pop-art" src="assets/gear/${id}.png" alt="" />`, 'GEAR UNLOCKED!', def.name);
      renderArmoryScreen();
    },
  });
}

/** Which Armory tab is showing. @type {'turrets'|'gear'} */
let armoryTab = 'turrets';

function openArmory() {
  // The tour card sits on top of whatever is open. On an iPad it covers the
  // turret grid, so those buttons never receive the tap.
  closeCoach();
  dismissWeaponAnnouncement();
  const active = Object.entries(screens).find(([, el]) => el?.classList.contains('active'));
  const key = active?.[0] ?? 'home';
  armoryReturnScreen = key === 'welcome' || key === 'armory' ? 'home' : key;
  renderArmoryScreen();
  showScreen('armory');
}

function closeArmory() {
  if (armoryReturnScreen === 'home') {
    showHome();
  } else {
    showScreen(armoryReturnScreen);
    if (armoryReturnScreen === 'siege') refreshShopBarFromSave();
  }
}

function renderHowToScreen() {
  const host = document.getElementById('howto-host');
  if (!host) return;
  initHowToPlay(host, { onBack: closeHowTo, onReplayTips: replayTips });
}

function openHowTo() {
  renderHowToScreen();
  openModal('howto-modal');
}

function closeHowTo() {
  closeModal('howto-modal');
}

function getUnlockedSet() {
  return new Set(save.unlockedTurrets);
}

function tryUnlockTurret(id) {
  const t = TURRETS[id];
  if (!t) return false;
  if (isUnlocked(id)) return true;
  if (save.xp < t.unlockXp) {
    showToast(`Need ${t.unlockXp.toLocaleString()} ${ECONOMY.forgeXpLabel} to unlock ${t.name}.`);
    return false;
  }
  save.unlockedTurrets.push(id);
  persistSave();
  refreshShopBarFromSave();
  refreshTopbar();
  return true;
}

/**
 * One alien crystal, with a big reward moment: the crystal bursts onto the screen, then flies into
 * the header counter. Tapping it opens the Armory to spend it.
 * @param {string} reason
 * @param {{ x?: number, y?: number }|null} [from]
 * @param {number} [amount]
 * @param {{ tierId?: string, title?: string }} [opts]
 */
function awardUpgradeCore(reason, from, amount = 1, opts = {}) {
  const tierBefore = vaultTierFor(save.crystalsCollected).id;
  const value = Math.max(1, Math.floor(Number(amount) || 1));
  save.upgradeCores += value;
  save.crystalsCollected += value;
  save.crystalChips = addCrystalChip(save.crystalChips ?? [], value, opts.tierId);
  persistSave();
  refreshTopbar();
  refreshMissionControl();
  const look = { amount: value, tierId: opts.tierId, title: opts.title };
  // Rares always use the full modal so ×3 / ×5 / ×10 is the headline kids see.
  if (opts.tierId || value > 1) showCoreReward(reason, look);
  else if (from?.x != null && from?.y != null) showCrystalDrop(from.x, from.y, look);
  else showCoreReward(reason, look);
  if (vaultTierFor(save.crystalsCollected).id !== tierBefore) {
    const collected = save.crystalsCollected;
    window.setTimeout(() => {
      showVaultUpgrade(collected);
      audio.playTurretUpgrade();
    }, 3400);
  }
}

/** Passed maths set: pull one rare from this 10-set bag (ten ×3, five ×5, two ×10). */
function awardRareCrystalFromSet(reason) {
  const draw = drawRareCrystal(save.rareCrystalRound);
  save.rareCrystalRound = draw.round;
  awardUpgradeCore(`${draw.tier.label.toUpperCase()} CRYSTAL · ${reason}`, null, draw.value, {
    tierId: draw.tier.id,
    title: draw.tier.title,
  });
}

/** Decides, as a battle starts, whether a rare mothership leads the opening assault. */
function rollRareShipForBattle() {
  if (DEV.rare) return rareShipById(DEV.rare) ?? null;
  const roll = rollRareShip(save.rares, { vaultTier: vaultTierFor(save.crystalsCollected).id });
  save.rares = roll.save;
  persistSave();
  return roll.shipId ? rareShipById(roll.shipId) ?? null : null;
}

/** @param {import('./rare-ships.js').RareShip} ship */
function showRareAlert(ship) {
  const legendary = ship.tier === 'legendary';
  const wrap = document.querySelector('.siege-canvas-wrap');
  document.querySelector('.rare-alert')?.remove();
  const el = document.createElement('div');
  el.className = `rare-alert${legendary ? ' is-legendary' : ''}`;
  el.setAttribute('role', 'alert');
  el.innerHTML = `
    <strong class="rare-alert-title">${legendary ? '⚠ ROYAL CRAFT INBOUND ⚠' : '⚠ RARE SIGNAL DETECTED ⚠'}</strong>
    <img class="rare-alert-art" src="${ship.src}" alt="" />
    <span class="rare-alert-name">${ship.name}</span>
    <span class="rare-alert-sub">${legendary ? "The Supreme Leader's cousin! Shoot him down!" : 'Shoot it down before it escapes!'}</span>`;
  (wrap ?? document.body).append(el);
  audio.playGranddaddyWarning();
  if (legendary && wrap) {
    wrap.classList.remove('is-quake');
    void wrap.offsetWidth;
    wrap.classList.add('is-quake');
  }
  window.setTimeout(() => el.classList.add('is-leaving'), 3600);
  window.setTimeout(() => el.remove(), 4200);
}

/** @param {import('./rare-ships.js').RareShip} ship @param {boolean} firstCatch */
function showRareDestroyed(ship, firstCatch) {
  document.querySelector('.rare-up')?.remove();
  const el = document.createElement('div');
  el.className = `rank-up rare-up${ship.tier === 'legendary' ? ' is-legendary' : ''}`;
  el.setAttribute('role', 'status');
  el.innerHTML = `
    <span class="core-reward-rays" aria-hidden="true"></span>
    <img class="rare-up-art" src="${ship.src}" alt="" />
    <strong class="rank-up-title">${ship.tier === 'legendary' ? 'ZORG DEFEATED!' : 'RARE DESTROYED!'}</strong>
    <span class="rank-up-name">${ship.name} · +${rareCrystalReward(ship)} CRYSTALS</span>
    ${firstCatch ? '<span class="rare-up-new">NEW BLUEPRINT UNLOCKED</span>' : ''}`;
  document.body.append(el);
  audio.playTurretUpgrade();
  window.setTimeout(() => el.classList.add('is-leaving'), 3800);
  window.setTimeout(() => el.remove(), 4400);
}

/* ---------- Streaks, daily challenges, lucky drops, trophies, records, friend challenges, story ---------- */

/** Bonus crystals drop in mid-screen without blocking, so a drill is never interrupted. */
function screenCentre() {
  return { x: window.innerWidth / 2, y: window.innerHeight * 0.42 };
}

/** Today's challenges and lucky-drop tally, reset at local midnight. */
function dailyState() {
  save.daily = normalizeDaily(save.daily, localDayKey());
  return save.daily;
}

function refreshEngagementPills() {
  renderStreakPill(document.getElementById('topbar-streak'), streakStatus(save.streak));
  renderDailyPill(document.getElementById('topbar-daily'), dailyState());
}

/** @param {import('./daily-challenges.js').ChallengeEvent} event @param {{ amount?: number, topic?: string, level?: number }} [info] */
function challengeEvent(event, info) {
  const r = recordChallengeEvent(dailyState(), event, info);
  save.daily = r.daily;
  if (!r.completed.length && !r.chestOpened) return;
  persistSave();
  r.completed.forEach((c, i) => {
    window.setTimeout(() => showPop(`<img class="gear-pop-art" src="${ICONS.target}" alt="" />`, 'CHALLENGE DONE!', `${c.text} · +${c.xp} XP`), i * 700);
    creditForgeXp(c.xp);
  });
  if (r.chestOpened) {
    creditForgeXp(DAILY_CHEST_XP);
    window.setTimeout(
      () => awardUpgradeCore('GRANNY’S CHEST OPENED', screenCentre(), DAILY_CHEST_CRYSTALS),
      1200,
    );
  }
  refreshEngagementPills();
}

/** Every right maths answer: records, streak, daily challenges and a chance of a lucky drop. */
function creditEngagementAnswer(topicId, level) {
  save.records.rightAnswers += 1;
  const s = recordStreakAnswer(save.streak);
  save.streak = s.streak;
  if (s.extended) {
    showPop(`<img class="gear-pop-art" src="${ICONS.flame}" alt="" />`, `${s.streak.count} DAY STREAK!`, s.shieldUsed ? 'Your streak shield saved it!' : 'Come back tomorrow to keep it going.');
  }
  if (s.shieldEarned) window.setTimeout(() => showPop('🛡️', 'STREAK SHIELD EARNED', 'It saves your streak if you miss a day.'), 900);
  if (s.milestoneCrystals) {
    window.setTimeout(() => awardUpgradeCore(`${s.streak.count}-DAY STREAK`, screenCentre(), s.milestoneCrystals), 1500);
  }
  challengeEvent('right', { topic: topicId, level });
  const lucky = rollLuckyDrop(dailyState());
  if (lucky?.kind === 'xp') {
    creditForgeXp(lucky.amount);
    showPop('🍀', 'LUCKY DROP!', `+${lucky.amount} bonus Forge XP`);
  } else if (lucky?.kind === 'crystal') {
    save.daily = { ...dailyState(), luckyCrystals: dailyState().luckyCrystals + 1 };
    awardUpgradeCore('LUCKY DROP!', screenCentre());
  }
  persistSave();
  refreshEngagementPills();
  checkNewTrophies();
}

function trophyContext() {
  return {
    records: save.records,
    rankLevel: siegeRankLevel(save.siegeRecord),
    streakBest: save.streak.best,
    crystals: save.crystalsCollected,
    maxTurretLevel: Math.max(1, ...TURRET_ORDER.map((id) => turretLevel(id))),
    ownsAllTurrets: TURRET_ORDER.every((id) => save.unlockedTurrets.includes(id)),
    mapComplete: allMapPiecesEarned(save.mapProgress),
    topicRank: (id) => topicRankProgress(getTopicRecord(save.topicProgress, id).xp).rank,
    granddaddyDefeated: enemyDefeatCount(save.enemyDefeated, 'granddaddy') > 0,
    planetFreed: save.homelandClaimed.includes(HOMELAND_REGIONS[HOMELAND_REGIONS.length - 1].key),
  };
}

/**
 * Regions beaten on Doompickle pay their crystals into the vault once each, the next time Maths HQ
 * opens. Alien Homeland keeps its own save, so the main save is only ever written from here.
 */
function claimHomelandRewards() {
  if (!allMapPiecesEarned(save.mapProgress)) return;
  const cleared = loadHomelandProgress().cleared;
  const fresh = HOMELAND_REGIONS
    .map((region, index) => ({ region, index }))
    .filter(({ region }) => cleared.includes(region.key) && !save.homelandClaimed.includes(region.key));
  if (!fresh.length) return;
  save.homelandClaimed.push(...fresh.map(({ region }) => region.key));
  const amount = fresh.reduce((sum, { index }) => sum + regionCrystals(index), 0);
  const what = fresh.length === 1 ? `${fresh[0].region.title.toUpperCase()} FREED` : `${fresh.length} DOOMPICKLE REGIONS FREED`;
  awardUpgradeCore(`${what} · +${amount} CRYSTALS`, null, amount);
  checkNewTrophies();
}

/** @param {{ quiet?: boolean }} [opts] Quiet on load, so old feats are recorded without a burst of pop-ups. */
function checkNewTrophies(opts = {}) {
  const r = checkTrophies(save.trophies, trophyContext(), localDayKey());
  if (!r.fresh.length) return;
  save.trophies = r.earned;
  persistSave();
  if (!opts.quiet) r.fresh.forEach((t, i) => window.setTimeout(() => showTrophyPop(t), 600 + i * 1100));
}

/** @param {'ranks'|'trophies'|'records'|'challenge'} [tab] */
function openProfile(tab) {
  checkNewTrophies({ quiet: true });
  showProfile({
    level: siegeRankLevel(save.siegeRecord),
    record: save.siegeRecord,
    title: save.title,
    earned: save.trophies,
    records: save.records,
    streakBest: save.streak.best,
    crystals: save.crystalsCollected,
    totalScore: save.totalScore,
    playerName: save.playerName,
    siegesPlayed: save.siegesCompleted,
    shields: countShieldsEarned(save.levelMastery),
    lastCode: save.lastChallengeCode,
    activeChallenge: save.activeChallenge,
    tab,
    onSetTitle(id) {
      save.title = id;
      persistSave();
      refreshTopbar();
    },
    onAcceptChallenge(code, from) {
      const payload = readChallengeCode(code);
      if (payload == null) return 'That code doesn’t look right. Check the letters and try again.';
      save.activeChallenge = {
        score: payload.score,
        yardSeed: payload.yardSeed,
        mapId: payload.mapId ?? null,
        from: from.slice(0, 16),
      };
      persistSave();
      const yardNote = payload.yardSeed != null || payload.mapId ? ' Same backyard!' : '';
      showToast(
        `Challenge accepted! Beat ${from || 'your friend'}’s score of ${payload.score.toLocaleString()} in your next siege.${yardNote}`,
        { variant: 'success' },
      );
      return save.activeChallenge;
    },
  });
}

/** After a siege: records, daily challenge progress, friend challenge result and a code to share. */
function recordSiegeEngagement(stats, prevBestKills) {
  const today = localDayKey();
  const newRecord = prevBestKills > 0 && stats.kills > prevBestKills;
  if (stats.kills > save.records.bestKills.v) save.records.bestKills = { v: stats.kills, d: today };
  if (stats.won) {
    save.records.siegesWon += 1;
    if (stats.leaks === 0) save.records.zeroLeakWins += 1;
    challengeEvent('siege-won');
    if (stats.leaks <= 3) challengeEvent('siege-won-3');
  }
  challengeEvent('siege-kills', { amount: stats.kills });
  const siegeScore = Math.max(0, Math.floor(Number(stats.score) || 0));
  let challenge = null;
  if (save.activeChallenge) {
    const won = siegeScore > save.activeChallenge.score;
    challenge = { ...save.activeChallenge, won, yourScore: siegeScore };
    if (won) {
      save.records.challengesWon += 1;
      save.activeChallenge = null;
    }
  }
  const yardSeed = tdEngine?.getYardLayout?.()?.seed;
  lastSiegeYardSeed = Number.isFinite(yardSeed) ? yardSeed : null;
  lastSiegeMap = currentSiegeMap;
  replayYardSeed = null;
  replaySiegeMap = null;
  const code = makeChallengeCode(siegeScore, yardSeed ?? null, lastSiegeMap);
  save.lastChallengeCode = code;
  persistSave();
  checkNewTrophies();
  return { newRecord, kills: stats.kills, score: siegeScore, prevBest: prevBestKills, code, challenge };
}

/** Granny's Log for a newly earned rank, after the rank-up celebration has played. */
function showPendingStory() {
  const level = siegeRankLevel(save.siegeRecord);
  const beat = STORY_BEATS[level];
  if (!beat || level <= save.storySeen) return;
  save.storySeen = level;
  persistSave();
  window.setTimeout(() => showStory(beat), 3200);
}

/**
 * In battle: the crystal bursts out of the defeated boss where it died, hangs there glowing,
 * then arcs up into the header counter. Never blocks the fight.
 * @param {number} x @param {number} y
 * @param {{ amount?: number, tierId?: string, title?: string }} [look]
 */
function showCrystalDrop(x, y, look = {}) {
  const amount = Math.max(1, Math.floor(Number(look.amount) || 1));
  const tierId = look.tierId || '';
  const title = look.title || (amount > 1 ? `×${amount} ALIEN CRYSTAL!` : 'ALIEN CRYSTAL!');
  const el = document.createElement('div');
  el.className = `crystal-drop${tierId ? ` crystal-drop--${tierId}` : ''}`;
  el.setAttribute('aria-hidden', 'true');
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.innerHTML = `
    <span class="crystal-drop-flash"></span>
    <span class="core-reward-rays crystal-drop-rays"></span>
    <span class="crystal-drop-gem">
      <span class="core-gem core-gem--big${tierId ? ` core-gem--${tierId}` : ''}"></span>
      ${amount > 1 ? `<span class="core-gem-value">×${amount}</span>` : ''}
    </span>
    <strong class="crystal-drop-title">${title}</strong>
    ${amount > 1 ? `<span class="crystal-drop-worth">WORTH ${amount}</span>` : ''}`;
  document.body.append(el);
  audio.playCoreEarned();
  window.setTimeout(() => {
    // Peek the header so the crystal can fly into a visible counter.
    if (document.body.classList.contains('siege-mode')) {
      setSiegeHeaderOpen(true, { briefMs: 2600, silent: true });
    }
    const pill = document.getElementById('topbar-cores-pill');
    const gem = el.querySelector('.crystal-drop-gem');
    if (pill && gem) {
      const to = pill.getBoundingClientRect();
      const fromBox = gem.getBoundingClientRect();
      gem.style.setProperty('--fly-x', `${to.left + to.width / 2 - (fromBox.left + fromBox.width / 2)}px`);
      gem.style.setProperty('--fly-y', `${to.top + to.height / 2 - (fromBox.top + fromBox.height / 2)}px`);
    }
    el.classList.add('is-leaving');
    window.setTimeout(() => {
      el.remove();
      audio.playCoreCollect();
      pill?.classList.remove('core-pill--bump');
      void pill?.offsetWidth;
      pill?.classList.add('core-pill--bump');
    }, 750);
  }, 1500);
}

let coreRewardTimer = 0;

/** @param {string} reason @param {{ amount?: number, tierId?: string, title?: string }} [look] */
function showCoreReward(reason, look = {}) {
  document.querySelector('.core-reward')?.remove();
  clearTimeout(coreRewardTimer);
  const amount = Math.max(1, Math.floor(Number(look.amount) || 1));
  const tierId = look.tierId || '';
  const rare = Boolean(tierId) || amount > 1;
  const title = look.title || (rare ? `×${amount}` : 'ALIEN CRYSTAL!');
  const el = document.createElement('div');
  el.className = `core-reward core-reward--alert${tierId ? ` core-reward--${tierId}` : ''}${rare ? ' core-reward--rare' : ''}`;
  el.setAttribute('role', 'status');
  el.setAttribute(
    'aria-label',
    rare ? `Alien crystal worth ${amount} collected.` : 'Alien crystal collected.',
  );
  el.innerHTML = `
    <span class="core-reward-inner">
      <span class="core-reward-rays" aria-hidden="true"></span>
      <span class="core-gem core-gem--big${tierId ? ` core-gem--${tierId}` : ''}" aria-hidden="true"></span>
      <strong class="core-reward-title">${title}</strong>
      <span class="core-reward-reason">${reason}</span>
    </span>`;
  document.body.append(el);
  audio.playCoreEarned();
  // Hold 25% shorter than the old 2600ms alert, then fly into the header.
  coreRewardTimer = window.setTimeout(() => {
    if (document.body.classList.contains('siege-mode')) {
      setSiegeHeaderOpen(true, { briefMs: 2400, silent: true });
    }
    const pill = document.getElementById('topbar-cores-pill');
    const gem = el.querySelector('.core-gem--big');
    if (pill && gem) {
      const to = pill.getBoundingClientRect();
      const from = gem.getBoundingClientRect();
      const inner = el.querySelector('.core-reward-inner');
      inner?.style.setProperty('--fly-x', `${to.left + to.width / 2 - (from.left + from.width / 2)}px`);
      inner?.style.setProperty('--fly-y', `${to.top + to.height / 2 - (from.top + from.height / 2)}px`);
    }
    el.classList.add('is-leaving');
    window.setTimeout(() => {
      el.remove();
      audio.playCoreCollect();
      pill?.classList.remove('core-pill--bump');
      void pill?.offsetWidth;
      pill?.classList.add('core-pill--bump');
    }, 650);
  }, 1950);
}

/** Claim a turret's next level once the player's Forge XP has passed its threshold. */
function tryUpgradeTurret(id) {
  const next = nextUpgrade(id, save.upgradeCores, isUnlocked(id));
  if (!next?.ready) return false;
  save.upgradeCores -= next.cost;
  save.crystalChips = spendCrystalChips(save.crystalChips ?? [], next.cost);
  save.turretLevels = { ...save.turretLevels, [id]: next.level };
  audio.playTurretUpgrade();
  setTurretLevels(save.turretLevels);
  forgeSquad = null;
  refreshMissionControl();
  persistSave();
  refreshShopBarFromSave();
  refreshTopbar();
  return true;
}

function selectTurret(id) {
  if (id !== 'hedge' && !isUnlocked(id)) return;
  run.selectedTurret = id;
  shopState.selectedId = id;
  tdEngine?.setSelectedType(id);
  if (shopBarEl) updateShopBar(shopBarEl, shopState);
}

function refreshShop() {
  shopState.budget = run.waveBudget;
  shopState.persistentXp = save.xp;
  shopState.unlocked = getUnlockedSet();
  if (shopBarEl) updateShopBar(shopBarEl, shopState);
}

function refreshShopBarFromSave() {
  if (!shopBarEl) return;
  shopState.persistentXp = save.xp;
  shopState.unlocked = getUnlockedSet();
  renderShopBar(shopBarEl, shopState);
}

function setShopActive(active) {
  if (!shopBarEl) return;
  shopBarEl.style.opacity = active ? '' : '0.45';
  shopBarEl.style.pointerEvents = active ? '' : 'none';
}

function addCacheProgress(amount) {
  if (!save.grannyUnlocked || amount <= 0) return;
  run.cacheProgress += amount;
  updateNukeCachePanel();
}

function updateNukeCachePanel() {
  const panel = document.getElementById('nuke-cache-panel');
  if (!panel) return;
  const unlocked = save.grannyUnlocked;
  panel.hidden = !unlocked;
  if (!unlocked) return;

  const { cost } = GRANNY_CACHE;
  const shown = Math.min(run.cacheProgress, cost);
  const pct = cacheFillPercent(run.cacheProgress, cost);

  const visual = document.getElementById('nuke-cache-visual');
  if (visual) {
    visual.style.setProperty('--fill', `${pct}%`);
    visual.classList.toggle('nuke-cache-full', run.cacheProgress >= cost);
  }

  const progressEl = document.getElementById('nuke-cache-progress');
  if (progressEl) progressEl.textContent = `${shown} / ${cost}`;

  const statusEl = document.getElementById('nuke-cache-status');
  const salvoActive = tdEngine?.isCupcakeActive?.() ?? false;
  const cacheReady = run.cacheProgress >= cost;
  if (cacheReady && !nukeCacheWasReady && !salvoActive) {
    audio.playNukeReady();
  }
  nukeCacheWasReady = cacheReady;

  if (statusEl) {
    if (salvoActive) statusEl.textContent = 'Cupcakes inbound…';
    else if (cacheReady) statusEl.textContent = 'Ready — Fire nukes!';
    else statusEl.textContent = 'Blast aliens to fill';
    statusEl.classList.toggle('is-ready', cacheReady && !salvoActive);
  }

  panel.classList.toggle('nuke-cache-ready', cacheReady);

  updateFireNukesButton();
}

function updateFireNukesButton() {
  const btn = document.getElementById('btn-fire-nukes');
  if (!btn) return;
  const unlocked = save.grannyUnlocked;
  btn.hidden = !unlocked;
  if (!unlocked) return;

  const { cost } = GRANNY_CACHE;
  const inWave = tdEngine?.getPhase?.() === 'wave';
  const cacheReady = run.cacheProgress >= cost;
  const salvoActive = tdEngine?.isCupcakeActive?.() ?? false;
  const canFire = tdEngine?.canFireNukes?.() ?? false;
  const showArmed = inWave && cacheReady && !salvoActive;
  const canClick = showArmed && canFire;

  btn.disabled = !canClick;
  btn.classList.toggle('is-armed', showArmed);
  btn.classList.toggle('is-inbound', salvoActive);
  const label = btn.querySelector('.btn-fire-nukes-label');
  if (label) label.textContent = salvoActive ? '…' : 'NUKE';
  btn.setAttribute('aria-label', salvoActive ? 'Nukes inbound' : 'Fire nukes');
}

/**
 * Small, non-blocking unlock notice. It never interrupts the maths question.
 * Students may visit the Armory now or carry on working.
 */
function dismissWeaponAnnouncement() {
  const host = document.getElementById('weapon-unlock-notice');
  if (host) {
    host.hidden = true;
    host.innerHTML = '';
  }
}

function showPendingWeaponAnnouncement() {
  if (!pendingArmoryUnlock) return;
  const active = Object.entries(screens).find(([,el]) => el?.classList.contains('active'))?.[0];
  if (active === 'siege' || active === 'forge' || active === 'welcome') return;
  const host = document.getElementById('weapon-unlock-notice');
  const id = pendingArmoryUnlock;
  const turret = TURRETS[id];
  if (!host || !turret || isUnlocked(id)) {
    pendingArmoryUnlock = null;
    return;
  }
  pendingArmoryUnlock = null;
  host.innerHTML = `
    <img src="${turret.sprite}" alt="" width="95" height="95" class="unlock-notice-art" />
    <div class="unlock-notice-copy">
      <strong>OI! NEW WEAPON AVAILABLE!</strong>
      <span>${turret.name} can now be unlocked permanently.</span>
      <div class="unlock-notice-actions">
        <button type="button" id="unlock-notice-open">VISIT ARMORY</button>
        <button type="button" id="unlock-notice-later">Later</button>
      </div>
    </div>
  `;
  host.hidden = false;
  host.querySelector('#unlock-notice-open')?.addEventListener('click', openArmory);
  host.querySelector('#unlock-notice-later')?.addEventListener('click', dismissWeaponAnnouncement);
}

/** Check for XP milestones without treating Forge XP as spendable currency. */
function checkNewWeaponMilestone(previousXp) {
  const id = TURRET_ORDER.find((id) =>
    !isUnlocked(id) && previousXp < TURRETS[id].unlockXp && save.xp >= TURRETS[id].unlockXp
  );
  if (!id) return;
  pendingArmoryUnlock = id;
  showPendingWeaponAnnouncement();
}

/** All Forge XP awards pass through here, including siege rewards. */
function creditForgeXp(amount) {
  if (!(amount > 0)) return 0;
  const previousXp = save.xp;
  save.xp += amount;
  persistSave();
  refreshTopbar();
  checkNewWeaponMilestone(previousXp);
  return amount;
}

function awardForgeXp(amount, reason) {
  if (amount <= 0) return;
  creditForgeXp(amount);
  if (reason) {
    showToast(`+${amount} ${ECONOMY.forgeXpLabel} · ${reason}`, { variant: 'success' });
  }
}

/** @param {number} baseAmount @param {import('./difficulty.js?v=20261114k1').DifficultyLevel} level */
function awardScaledTrainingXp(baseAmount, level) {
  const amount = scaleTrainingXp(baseAmount, level);
  if (amount <= 0) return 0;
  return creditForgeXp(amount);
}

/**
 * Maths topic ranks track correct answers separately from the 10-question siege gate.
 * Their progress continues even when a siege is already ready to play.
 * @param {string} topicId
 * @param {1|2|3|4} level
 * @param {boolean} right
 */
function creditTopicAnswer(topicId, level, right) {
  if (right && Object.hasOwn(TOPIC_MAPS, topicId)) save.pendingSiegeTopic = topicId;
  const result = recordTopicAnswer(save.topicProgress, topicId, level, right, topicXpMultiplier(topicId));
  save.topicProgress = result.progress;
  persistSave();
  announceTopicRankReward(topicId, result);
}

function creditTopicSession(topicId, accuracy) {
  const result = recordTopicSession(save.topicProgress, topicId, accuracy, topicXpMultiplier(topicId));
  save.topicProgress = result.progress;
  persistSave();
  announceTopicRankReward(topicId, result);
}

function announceTopicRankReward(topicId, result) {
  if (!result.rankUp) return;
  const title = getTopic(topicId)?.title || 'Maths';
  awardUpgradeCore(`${title.toUpperCase()} RANK ${result.newRank}`);
  if (result.bonusForgeXp) {
    creditForgeXp(result.bonusForgeXp);
    showToast(`${title.toUpperCase()} · RANK ${result.newRank}! +${result.bonusForgeXp} FORGE XP!`, { variant: 'success', duration: 4500 });
  } else {
    showToast(`${title.toUpperCase()} · RANK ${result.newRank}!`, { variant: 'success', duration: 2800 });
  }
}

/** Right answers charge the forge; progress is saved immediately, even if students leave mid-session.
 * @param {boolean} right
 * @param {number} [level] Answers at Levels 1–2 charge more, so the bar fills in 20 answers rather than 30.
 * @param {number} [answers] How many answers this counts as (a Place Value puzzle counts as three).
 */
function creditTrainingAnswer(right, level, answers = 1) {
  // Only right answers charge Granny's defences.
  if (!right) {
    lastTrainingAnswerCorrect = false;
    return;
  }
  const previouslyReady = isGateOpen(save.trainingGate);
  const previousBonus = bonusSiegeSeconds(save.trainingGate);
  const before = save.trainingGate.questionsDone || 0;
  // Until the siege is earned, charge depends on level; extra answers after that count one each.
  const charge = previouslyReady
    ? answers
    : Math.min(chargeFor(level ?? getDifficultyLevel()) * answers, GATE.questionsRequired - before);
  const result = recordTrainingQuestions(save.trainingGate, charge, 1);
  if (!result.added) return;
  save.trainingGate = result.gate;
  lastTrainingAnswerCorrect = right;
  if (previouslyReady) save.stretchCoins += STRETCH_COINS_PER_ANSWER;
  persistSave();
  refreshMissionControl();
  if (!previouslyReady && isGateOpen(save.trainingGate)) {
    awardUpgradeCore('MISSION COMPLETE');
    showChargedBanner();
    soundBattleSiren();
  } else if (!previouslyReady) {
    const after = save.trainingGate.questionsDone || 0;
    const crossed = GATE.checkpoints.filter((c) => before < c && after >= c).pop();
    if (crossed) announceHordeCheckpoint(crossed);
  }
  const extraTime = bonusSiegeSeconds(save.trainingGate);
  if (extraTime > previousBonus) {
    showToast(`BONUS ASSAULT EARNED! +${extraTime} seconds after your normal siege.`, {
      variant: 'success',
      duration: 4200,
    });
  } else if (!previouslyReady && isGateOpen(save.trainingGate)) {
    showToast('Defences fully charged! Hit Defend Granny on the radar whenever you’re ready!', {
      variant: 'success',
      duration: 4200,
    });
  }
}

/**
 * @param {string} moduleId
 * @param {import('./difficulty.js?v=20261114k1').DifficultyLevel} level
 * @param {number} accuracy 0–1
 */
function completeTrainingSession(moduleId, level, accuracy) {
  const result = recordTrainingProgress(
    save.levelMastery,
    save.mapProgress,
    moduleId,
    level,
    accuracy
  );
  save.levelMastery = result.mastery;
  save.mapProgress = result.mapProgress;
  creditTopicSession(moduleId, accuracy);

  // Topic drills (including Place Value) credit answers live via onAnswer.
  if (accuracy >= GATE.passAccuracy) {
    noteMissionMix('topic');
    // One rare crystal per passed set, drawn from the 10-set bag (×3 / ×5 / ×10).
    window.setTimeout(() => awardRareCrystalFromSet('SET CLEARED'), result.shieldEarned ? 1600 : 400);
  }
  persistSave();
  refreshMissionControl();

  if (result.shieldEarned) {
    if (result.firstClearBonus > 0) {
      creditForgeXp(result.firstClearBonus);
      showToast(
        `Perfect! Level ${level} shield earned · +${result.firstClearBonus} ${ECONOMY.forgeXpLabel}`,
        { variant: 'success', duration: 4000 }
      );
    } else {
      showToast(`Perfect! Level ${level} shield earned!`, { variant: 'success', duration: 4000 });
    }
  }

  if (result.mapPieceEarned || result.mapSeasonJustCompleted) {
    window.setTimeout(() => {
      showMapPieceFound(moduleId, result.mapPasses ?? mapPiecesEarned(save.mapProgress), {
        season: result.mapSeason,
        seasonJustCompleted: result.mapSeasonJustCompleted,
        maxLevel: homelandMaxLevel(save.mapProgress),
      });
      audio.playTurretUpgrade();
    }, result.shieldEarned ? 1400 : 300);
  }

  if (result.nudge) {
    const delay = result.shieldEarned || result.mapPieceEarned ? 900 : 700;
    window.setTimeout(() => showToast(result.nudge, { variant: 'shop', duration: 4500 }), delay);
  }
  return result;
}

/** @param {string} moduleId */
function createTrainingHandlers(moduleId) {
  const level = getDifficultyLevel();
  return {
    difficultyLevel: level,
    onAwardXp(baseAmount) {
      return awardScaledTrainingXp(baseAmount, level);
    },
    onAnswer(right) {
      if (right) audio.playCorrect();
      else audio.playWrong();
      trackAnswerStreak(right);
      // Charge the invasion bar first so a later topic/engagement hiccup can't skip it.
      creditTrainingAnswer(right, level);
      if (right) creditEngagementAnswer(moduleId, level);
      creditTopicAnswer(moduleId, level, right);
    },
    onSessionComplete(accuracy) {
      return completeTrainingSession(moduleId, level, accuracy);
    },
    onHome: showHome,
    siegeReady: () => DEV.skipForge || isGateOpen(save.trainingGate),
    /** Same live remaining as the invasion strip — never import gate-status from drills. */
    gateNote: siegeGateNote,
    onAction: goToTheAction,
    showToast,
    resume: pausedSetFor(moduleId, level),
    onProgress(state) {
      rememberPausedSet(moduleId, level, state);
    },
  };
}

/** A set left part-way through, if it was at the level now chosen. @param {string} moduleId @param {number} level */
function pausedSetFor(moduleId, level) {
  const p = save.pausedSets?.[moduleId];
  return p && p.level === level ? p : null;
}

/** @param {string} moduleId @param {number} level @param {object|null} state */
function rememberPausedSet(moduleId, level, state) {
  const sets = { ...(save.pausedSets ?? {}) };
  if (state) sets[moduleId] = { ...state, level };
  else delete sets[moduleId];
  save.pausedSets = sets;
  persistSave();
}

/** Gate cycle the siren last sounded for, so it plays once per charge. @type {number|null} */
let sirenCycle = null;

/** The Defend Granny button has appeared: sound the siren, once per charge. */
function soundBattleSiren() {
  if (sirenCycle === save.trainingGate.cycle) return;
  sirenCycle = save.trainingGate.cycle;
  audio.playSiren();
}

/** The horde moved up a checkpoint: a warning, and the radar shows it on the way home. @param {number} checkpoint */
function announceHordeCheckpoint(checkpoint) {
  audio.playWaveWarning(1);
  showToast(checkpoint >= GATE.checkpoints[GATE.checkpoints.length - 1]
    ? 'THEY’RE AT THE FENCE! Keep charging Granny’s defences!'
    : 'THE HORDE IS CLOSING IN! Keep those right answers coming!', { variant: 'warn', duration: 3800 });
}

/** Finished a Random mission or a topic set; both in one charge pays the "Mix it up!" bonus. @param {'random'|'topic'} kind */
function noteMissionMix(kind) {
  const r = recordMissionMix(save.trainingGate, kind);
  save.trainingGate = r.gate;
  persistSave();
  if (r.earned) {
    window.setTimeout(() => awardUpgradeCore('MIX IT UP!', screenCentre()), 900);
    showToast('MIX IT UP! A Random mission and a topic card in one charge — bonus crystal!', { variant: 'success', duration: 4200 });
  }
}

const TOPIC_SCREENS = new Set(['timesTables', 'measurement', 'fractions', 'placeValue', 'angles', 'mathsQuest', 'expanded']);

/** The might builder just filled during a topic set: the battle comes once the set is finished. */
function showChargedBanner() {
  const active = Object.entries(screens).find(([, el]) => el?.classList.contains('active'))?.[0];
  if (!active || !TOPIC_SCREENS.has(active)) return;
  document.querySelector('.charged-banner')?.remove();
  const banner = document.createElement('div');
  banner.className = 'charged-banner';
  banner.setAttribute('role', 'status');
  banner.innerHTML = `
    <div class="charged-banner-text"><b>DEFENCES CHARGED!</b><span>Hit Defend Granny on the radar whenever you’re ready!</span></div>
    <button type="button" class="charged-banner-go">GOT IT</button>`;
  banner.querySelector('.charged-banner-go')?.addEventListener('click', () => banner.remove());
  document.body.append(banner);
}

/** Straight from a finished maths session into the siege, without passing Maths HQ, so the music plays on. */
function goToTheAction() {
  audio.stopSiren();
  disposeActiveTraining?.();
  disposeActiveTraining = null;
  beginMission();
}

function maybeNudgeRecommendedLevel(topicId) {
  const rec = recommendModuleLevel(save.levelMastery, topicId);
  const cur = getDifficultyLevel();
  if (cur < rec) {
    showToast(`Granny recommends Level ${rec} here — ${xpMultiplierLabel(rec)}`, {
      variant: 'shop',
      duration: 3800,
    });
  }
}

function persistGate(nextGate) {
  save.trainingGate = nextGate;
  persistSave();
}

function getDifficultyLevel() {
  return normalizeDifficultyLevel(save.settings.difficultyLevel);
}

function setDifficultyLevel(level) {
  save.settings.difficultyLevel = normalizeDifficultyLevel(level);
  persistSave();
}

function getActiveMission() {
  const mission = getMissionForDifficulty(SLICE_MISSION_ID, getDifficultyLevel());
  return mission ? balanceMission(mission, save.siegesCompleted) : null;
}

const LAUNCH_ARROW_KEY = 'grannyboom.launch-arrow-seen';
/** Same red pointer as the Landing Zone / Warp guides. */
const LAUNCH_ARROW = `<svg class="siege-launch-arrow" viewBox="0 0 80 96" aria-hidden="true">
  <path d="M40 88 L12 48 H28 V8 H52 V48 H68 Z"
    fill="#e82010" stroke="#fff" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`;

function hasSeenLaunchArrow() {
  try {
    return localStorage.getItem(LAUNCH_ARROW_KEY) === '1';
  } catch {
    return false;
  }
}

function markLaunchArrowSeen() {
  try {
    localStorage.setItem(LAUNCH_ARROW_KEY, '1');
  } catch {}
  document.querySelector('.siege-launch-arrow')?.remove();
  document.getElementById('siege-launch-wrap')?.classList.remove('has-arrow');
}

/** First visit only: float the red arrow above the GO button. */
function syncLaunchArrow() {
  const wrap = document.getElementById('siege-launch-wrap');
  const panel = document.getElementById('siege-deploy-panel');
  if (!wrap) return;
  const phase = tdEngine?.getPhase?.() ?? 'deploy';
  if (!panel || panel.hidden || phase !== 'deploy' || hasSeenLaunchArrow()) {
    wrap.querySelector('.siege-launch-arrow')?.remove();
    wrap.classList.remove('has-arrow');
    return;
  }
  if (!wrap.querySelector('.siege-launch-arrow')) {
    wrap.insertAdjacentHTML('afterbegin', LAUNCH_ARROW);
  }
  wrap.classList.add('has-arrow');
}

function refreshDeploymentPanel() {
  const panel = document.getElementById('siege-deploy-panel');
  if (!panel || panel.hidden) return;
  const btn = /** @type {HTMLButtonElement|null} */ (document.getElementById('btn-launch-siege'));
  if (!btn) {
    syncLaunchArrow();
    return;
  }
  const phase = tdEngine?.getPhase?.() ?? 'deploy';
  const paused = Boolean(tdEngine?.isBattlePaused?.());
  btn.classList.remove('is-pause', 'is-resume');
  if (phase === 'deploy') {
    btn.textContent = 'GO!';
    btn.disabled = deploymentTurretsPlaced < 1;
    btn.setAttribute('aria-label', 'Start the alien attack');
  } else if (paused) {
    btn.textContent = 'RESUME';
    btn.disabled = false;
    btn.classList.add('is-resume');
    btn.setAttribute('aria-label', 'Resume the battle');
  } else if (phase === 'announce' || phase === 'wave') {
    btn.textContent = 'PAUSE';
    btn.disabled = false;
    btn.classList.add('is-pause');
    btn.setAttribute('aria-label', 'Pause the battle to place turrets');
  } else {
    btn.disabled = true;
  }
  syncLaunchArrow();
}

function showBonusAssaultOffer(seconds) {
  bonusBankProtected = run.waveBudget;
  const panel = document.getElementById('siege-bonus-panel');
  const amount = document.getElementById('siege-bonus-seconds');
  if (amount) amount.textContent = `+${seconds} seconds`;
  if (!panel) return;
  panel.hidden = false;
  bonusChoiceFocus = document.activeElement;
  /** @type {HTMLButtonElement|null} */ (document.getElementById('btn-bonus-accept'))?.focus();
}

function resolveBonusAssault(accept) {
  if (!tdEngine?.chooseBonusAssault(accept)) return;
  const panel = document.getElementById('siege-bonus-panel');
  if (panel) panel.hidden = true;
  if (accept) setShopActive(true);
  else if (bonusChoiceFocus instanceof HTMLElement) bonusChoiceFocus.focus();
  bonusChoiceFocus = null;
}

/** Soft-ceiling backyard pressure from owned turret levels + siege rank. */
function currentSiegePressure() {
  return siegePressure({
    unlockedTurrets: save.unlockedTurrets,
    turretLevels: save.turretLevels,
    rank: siegeRankLevel(save.siegeRecord),
    firstSiege: save.siegesCompleted === 0,
  });
}

/** The next siege's opening assault, shrunk by any scouts that extra right answers have zapped. */
function currentHorde() {
  return openingHorde({
    firstSiege: save.siegesCompleted === 0,
    rank: siegeRankLevel(save.siegeRecord),
    pressure: currentSiegePressure(),
    extraRight: Math.max(0, (save.trainingGate.questionsDone || 0) - GATE.questionsRequired),
  });
}

/** What the player takes into the next siege: the same coin sum the siege starts with, and bonus time. */
function currentWarChest() {
  const mission = getActiveMission();
  const coins = (mission ? startingSiegeCoins(mission, save.siegesCompleted, save.trainingGate.bonusSiegeCoins) : 90)
    + gearEffects(save.gear).extraStartCoins + save.stretchCoins;
  const answered = save.trainingGate.questionsDone || 0;
  return {
    coins,
    bonusSeconds: bonusSiegeSeconds(save.trainingGate),
    extraLeft: Math.max(0, GATE.maxQuestions - Math.max(answered, GATE.questionsRequired)),
    coinsPerAnswer: STRETCH_COINS_PER_ANSWER,
  };
}

function makeDashboardState() {
  return {
    playerName: save.playerName || 'Recruit',
    xp: save.xp,
    horde: currentHorde(),
    warChest: currentWarChest(),
    onZap: showZapRun,
    unlockedTurrets: getUnlockedSet(),
    enemyDefeated: save.enemyDefeated,
    rares: save.rares,
    onArmory: openArmory,
    siegesCompleted: save.siegesCompleted,
    crystalsCollected: save.crystalsCollected,
    crystalsToSpend: save.upgradeCores,
    crystalChips: save.crystalChips,
    bestKills: save.bestKills[SLICE_MISSION_ID] ?? 0,
    bestBankedCoins: save.bestBankedCoins[SLICE_MISSION_ID] ?? 0,
    bestStars: save.bestStars,
    primaryMissionId: SLICE_MISSION_ID,
    gate: save.trainingGate,
    levelMastery: save.levelMastery,
    mapProgress: save.mapProgress,
    topicProgress: save.topicProgress,
    difficultyLevel: getDifficultyLevel(),
    recommendedLevel: recommendGlobalLevel(save.levelMastery),
    onDifficultyChange(level) {
      setDifficultyLevel(level);
      showHome({ reroll: false });
    },
    onTopic(topicId) {
      const topic = getTopic(topicId);
      if (!topic?.available) {
        showToast('Granny is still forging that topic!');
        return;
      }
      maybeNudgeRecommendedLevel(topicId);
      if (topicId === 'times-tables') {
        showTimesTables();
        return;
      }
      if (topicId === 'maths-quest') {
        showMathsQuest();
        return;
      }
      if (topic.trainingMode === 'drill') {
        if (topicId === 'place-value-siege') showPlaceValue();
        else if (topicId === 'measurement-length') showMeasurementLength();
        else if (topicId === 'fractions') showFractions();
        else if (topicId === 'angles') showAnglesShapes();
        else if (['operations', 'decimals-percent', 'time', 'mass-capacity'].includes(topicId)) showExpandedMath(topicId);
        else showToast('That training is still in the forge.');
        return;
      }
      showToast('That training is still in the forge.');
    },
    onRandomMission() {
      audio.warmUp();
      disposeActiveTraining?.();
      disposeActiveTraining = null;
      // Random Mission stays maths — even when the radar Defend button is lit.
      if (DEV.skipForge || isGateOpen(save.trainingGate)) {
        if (zapsLeft() > 0 || currentWarChest().extraLeft > 0) {
          showZapRun();
          return;
        }
        showToast('Hit Defend Granny on the radar whenever you’re ready!', { variant: 'success' });
        return;
      }
      showBattlePrep({ special: isSpecialMission() });
    },
    onHoldTheLine() {
      audio.warmUp();
      audio.stopSiren();
      audio.playLockAndLoad();
      disposeActiveTraining?.();
      disposeActiveTraining = null;
      if (!DEV.skipForge && !isGateOpen(save.trainingGate)) {
        showBattlePrep({ special: isSpecialMission() });
        return;
      }
      beginMission();
    },
    onHome() {
      disposeActiveTraining?.();
      disposeActiveTraining = null;
      showHome();
    },
    showToast,
  };
}

/** Rebuild just the persistent control room, without touching a live maths activity. */
function refreshMissionControl() {
  const host = document.getElementById('mission-control');
  if (!host) return;
  const state = makeDashboardState();
  const scrollTop = host.scrollTop;
  renderMissionControl(host, state);
  host.scrollTop = scrollTop;
  const powerHost = document.getElementById('mission-power');
  const ownedTurrets = TURRET_ORDER.filter((id) => save.unlockedTurrets.includes(id));
  if (!forgeSquad || ![forgeSquad.main, forgeSquad.left, forgeSquad.right].every((id) => ownedTurrets.includes(id))) {
    forgeSquad = pickForgeSquad(ownedTurrets, turretLevel);
    forgeTitle = pickForgeTitle(forgeTitle);
  }
  const answers = answersProgress(save.trainingGate, getDifficultyLevel());
  renderPowerCore(powerHost, {
    done: answers.done,
    total: answers.total,
    correct: lastTrainingAnswerCorrect,
    squad: forgeSquad,
    mainLevel: turretLevel(forgeSquad.main),
    title: forgeTitle,
  });
  renderSiegeStats(powerHost, state);
  const active = Object.entries(screens).find(([, el]) => el?.classList.contains('active'))?.[0] || 'home';
  syncMissionControlAction(active);
  // Keep the under-quiz "INVASION IN" strip live as answers charge the gate.
  syncInvasionStrip(active, LEARNING_SCREENS.has(active));
}

/** @param {{ reroll?: boolean }} [opts] Changing level redraws Maths HQ but must keep the mission the player is looking at. */
function showHome(opts) {
  const host = document.getElementById('home-host');
  if (!host) return;
  const state = makeDashboardState();
  if (opts?.reroll !== false) rerollMissionArt();
  renderHome(host, state);
  forgeSquad = null;
  refreshMissionControl();
  renderTopbarBadges(document.getElementById('topbar-badges'), save.siegeRecord, { title: trophyTitle(save.title), onOpen: () => openProfile() });
  showScreen('home');
  showPendingStory();
  showPendingWeaponAnnouncement();
  scheduleTips('home');
  if (isGateOpen(save.trainingGate)) soundBattleSiren();
}

/** Tips this screen could show now, in order: the opening tour first, then one-off moments. */
function tipsFor(where) {
  const seen = new Set(save.tips.seen);
  if (where === 'siege') return seen.has('siege') ? [] : ['siege'];
  const tour = TOUR_TIPS.filter((id) => !seen.has(id));
  if (tour.length) return tour;
  // Only when Defend Granny is actually on-screen (hidden during drills).
  if (!seen.has('contact') && tipTargetsPresent('contact')) return ['contact'];
  if (!seen.has('crystal') && save.upgradeCores > 0) return ['crystal'];
  if (!seen.has('homeland') && tipTargetsPresent('homeland')) return ['homeland'];
  return [];
}

let tipsTimer = 0;

/** Show any due tips once the screen has settled and nothing else is on top. */
function scheduleTips(where, attempt = 0) {
  clearTimeout(tipsTimer);
  if (save.tips.off || attempt > 8) return;
  tipsTimer = window.setTimeout(() => {
    if (isCoachOpen() || save.tips.off) return;
    const onScreen = screens[where]?.classList.contains('active');
    const blocked = document.body.classList.contains('modal-open') || document.querySelector('.gb-sheet-backdrop');
    if (!onScreen) return;
    if (blocked) {
      scheduleTips(where, attempt + 1);
      return;
    }
    const ids = tipsFor(where);
    if (!ids.length) return;
    showCoachTips(ids, {
      onSeen(id) {
        if (!save.tips.seen.includes(id)) save.tips.seen.push(id);
        persistSave();
      },
      onTurnOff() {
        save.tips.off = true;
        persistSave();
      },
    });
  }, attempt === 0 ? 700 : 1500);
}

/** How to Play's "Show tips again". */
function replayTips() {
  save.tips = { off: false, seen: [] };
  persistSave();
  closeHowTo();
  if (screens.home?.classList.contains('active')) scheduleTips('home');
}

/** Level 4+ players are offered more questions once their defences are charged, for bonus time and coins. */
const STRETCH_MIN_LEVEL = 4;
const STRETCH_COINS_PER_ANSWER = 5;

/** @param {number} level @returns {{ more: number, seconds: number, coins: number }|null} */
function stretchOffer(level) {
  if (level < STRETCH_MIN_LEVEL) return null;
  const done = Math.max(0, save.trainingGate.questionsDone || 0);
  if (done < GATE.questionsRequired || done >= GATE.maxQuestions) return null;
  const halfway = GATE.questionsRequired + 5;
  const target = done < halfway ? halfway : GATE.maxQuestions;
  return { more: Math.ceil(target - done), seconds: target === halfway ? 15 : 30, coins: STRETCH_COINS_PER_ANSWER };
}

/** @param {{ special?: boolean }} [opts] A special mission doubles the Forge XP from its answers. */
function showBattlePrep(opts = {}) {
  const host = document.getElementById('battle-prep-host');
  if (!host) return;
  disposeActiveTraining?.();
  disposeActiveTraining = null;
  const level = getDifficultyLevel();
  const xpBoost = opts.special ? SPECIAL_MISSION_XP_MULTIPLIER : 1;
  if (opts.special) {
    window.setTimeout(() => showPop('<img class="gear-pop-art" src="assets/ui/alien-crystal.png" alt="" />', 'SPECIAL MISSION!', `${SPECIAL_MISSION_XP_MULTIPLIER}× Forge XP for every right answer`), 300);
  }
  let prepRecorded = false;
  disposeActiveTraining = initBattlePrep(host, {
    level,
    cycle: save.trainingGate.cycle,
    questionsNeeded: answersForCharge(GATE.questionsRequired - gateProgress(save.trainingGate).done, level),
    remainingNeeded: () => answersForCharge(GATE.questionsRequired - gateProgress(save.trainingGate).done, level),
    isCharged: () => DEV.skipForge || isGateOpen(save.trainingGate),
    chargeLine: () => {
      const a = answersProgress(save.trainingGate, level);
      return `${a.done} / ${a.total} right answers`;
    },
    onAgain: () => showBattlePrep(),
    stretchOffer: () => stretchOffer(level),
    onAwardXp(baseAmount) {
      awardScaledTrainingXp(baseAmount * xpBoost, level);
    },
    onAnswer: (right, moduleId) => creditMixedAnswer(right, moduleId, level),
    onFinished(_results, overall) {
      // A random mission asks only one or two questions per topic, so it does not count towards
      // map sectors or level shields; those need a full topic drill or Maths Quest.
      if (prepRecorded) return;
      prepRecorded = true;
      if (overall >= GATE.passAccuracy) noteMissionMix('random');
      battlePrepCoinBonus = save.trainingGate.bonusSiegeCoins;
      persistSave();
      refreshMissionControl();
      showToast(`Battle Prep logged · ${battlePrepCoinBonus} bonus siege coins`, { variant: 'success' });
    },
    onReady() {
      disposeActiveTraining?.();
      disposeActiveTraining = null;
      beginMission();
    },
    onHome: () => disposeTrainingAndGoHome(showHome),
    showToast,
  });
  showScreen('battlePrep');
}

/** After a siege: 10 mixed questions, 10/10 to fight the same backyard again. */
function showReplayBattlePrep() {
  const host = document.getElementById('battle-prep-host');
  if (!host) return;
  disposeActiveTraining?.();
  disposeActiveTraining = null;
  const level = getDifficultyLevel();
  disposeActiveTraining = initBattlePrep(host, {
    mode: 'replay',
    banner: 'Score 10/10 to replay this mission',
    level,
    cycle: save.trainingGate.cycle,
    questionsNeeded: 10,
    remainingNeeded: () => 0,
    isCharged: () => false,
    onAgain: () => showReplayBattlePrep(),
    onAwardXp: (baseAmount) => awardScaledTrainingXp(baseAmount, level),
    onAnswer: (right, moduleId) => creditMixedAnswer(right, moduleId, level),
    onFinished() {
      persistSave();
      refreshMissionControl();
    },
    onReady() {
      disposeActiveTraining?.();
      disposeActiveTraining = null;
      // Open the gate for this one siege; results will reset it again afterward.
      save.trainingGate = {
        ...save.trainingGate,
        questionsDone: Math.max(save.trainingGate.questionsDone || 0, GATE.questionsRequired),
        battlePrepComplete: true,
      };
      persistSave();
      beginMission();
    },
    onHome: () => {
      replayYardSeed = null;
      replaySiegeMap = null;
      disposeTrainingAndGoHome(showHome);
    },
    showToast,
  });
  showScreen('battlePrep');
}

function startMissionReplay() {
  replayYardSeed = lastSiegeYardSeed;
  replaySiegeMap = lastSiegeMap;
  showReplayBattlePrep();
}

/** One answer from a mixed run (Battle Prep or a zap run), credited like any other maths answer. */
function creditMixedAnswer(right, moduleId, level) {
  if (right) audio.playCorrect();
  else audio.playWrong();
  trackAnswerStreak(right);
  if (right) creditEngagementAnswer(moduleId, level);
  creditTopicAnswer(moduleId, level, right);
  creditTrainingAnswer(right, level);
}

/** Right answers still worth having: scouts left to zap, and extra answers left to earn coins with. */
function zapsLeft() {
  const horde = currentHorde();
  return Math.min(horde.zapCap - horde.zapped, currentWarChest().extraLeft);
}

/**
 * Once a siege is earned: a short mixed run that zaps scouts out of the horde and fills the war chest.
 * It runs until the scouts are all zapped; once there are none left to zap, it is a run for coins.
 */
function showZapRun() {
  const host = document.getElementById('battle-prep-host');
  const zapping = zapsLeft() > 0;
  const remaining = zapping ? zapsLeft : () => currentWarChest().extraLeft;
  if (!host || remaining() <= 0) return;
  disposeActiveTraining?.();
  disposeActiveTraining = null;
  const level = getDifficultyLevel();
  disposeActiveTraining = initBattlePrep(host, {
    mode: 'zap',
    level,
    cycle: save.trainingGate.cycle,
    questionsNeeded: remaining(),
    remainingNeeded: remaining,
    doneTitle: (right) => (zapping
      ? `${right} scout${right === 1 ? '' : 's'} zapped!`
      : `+${right * STRETCH_COINS_PER_ANSWER} coins for the war chest!`),
    onAwardXp: (baseAmount) => awardScaledTrainingXp(baseAmount, level),
    onAnswer: (right, moduleId) => creditMixedAnswer(right, moduleId, level),
    onFinished() {
      persistSave();
      refreshMissionControl();
    },
    onReady: goToTheAction,
    onHome: () => disposeTrainingAndGoHome(showHome),
    showToast,
  });
  showScreen('battlePrep');
}

function showTimesTables() {
  const host = document.getElementById('times-tables-host');
  if (!host) return;
  const training = createTrainingHandlers('times-tables');
  initTimesTables(host, {
    playerName: save.playerName || 'Recruit',
    completedTables: save.trainingGate.timesTablesDone,
    difficultyLevel: training.difficultyLevel,
    onAwardXp: training.onAwardXp,
    onAnswer: training.onAnswer,
    onSessionComplete({ table, accuracy, passed }) {
      training.onSessionComplete(accuracy);
      if (passed) {
        const result = recordTimesTable(save.trainingGate, table, accuracy);
        if (result.added) persistGate(result.gate);
      }
      const open = isGateOpen(save.trainingGate);
      return {
        gateAdded: open,
        reason: open ? 'Siege unlocked — hit Defend Granny on the radar!' : undefined,
      };
    },
    onHome: training.onHome,
    siegeReady: training.siegeReady,
    onAction: training.onAction,
    showToast: training.showToast,
    resume: training.resume,
    onProgress: training.onProgress,
  });
  showScreen('timesTables');
}

/** @type {(() => void)|null} */
let disposeActiveTraining = null;

function disposeTrainingAndGoHome(onHome) {
  disposeActiveTraining?.();
  disposeActiveTraining = null;
  onHome();
}

function showMeasurementLength() {
  const host = document.getElementById('measurement-host');
  if (!host) return;
  disposeActiveTraining?.();
  disposeActiveTraining = null;
  const topic = getTopic('measurement-length');
  const training = createTrainingHandlers('measurement-length');
  disposeActiveTraining = initMeasurementLength(host, {
    difficultyLevel: training.difficultyLevel,
    unitDone: topic?.unitId ? isUnitDone(save.trainingGate, topic.unitId) : false,
    onAwardXp: training.onAwardXp,
    onAnswer: training.onAnswer,
    onSessionComplete({ accuracy, passed }) {
      training.onSessionComplete(accuracy);
      if (passed) creditGateModule('measurement-length', accuracy);
    },
    onHome: () => disposeTrainingAndGoHome(training.onHome),
    siegeReady: training.siegeReady,
    gateNote: training.gateNote,
    onAction: training.onAction,
    showToast: training.showToast,
    resume: training.resume,
    onProgress: training.onProgress,
  });
  showScreen('measurement');
}

function showFractions() {
  const host = document.getElementById('fractions-host');
  if (!host) return;
  disposeActiveTraining?.();
  disposeActiveTraining = null;
  const training = createTrainingHandlers('fractions');
  disposeActiveTraining = initFractions(host, {
    difficultyLevel: training.difficultyLevel,
    onAwardXp: training.onAwardXp,
    onAnswer: training.onAnswer,
    onSessionComplete({ accuracy }) {
      training.onSessionComplete(accuracy);
      creditGateModule('fractions', accuracy);
    },
    onHome: () => disposeTrainingAndGoHome(training.onHome),
    siegeReady: training.siegeReady,
    gateNote: training.gateNote,
    onAction: training.onAction,
    showToast: training.showToast,
    resume: training.resume,
    onProgress: training.onProgress,
  });
  showScreen('fractions');
}

function showAnglesShapes() {
  const host = document.getElementById('angles-host');
  if (!host) return;
  disposeActiveTraining?.();
  disposeActiveTraining = null;
  const training = createTrainingHandlers('angles');
  disposeActiveTraining = initAnglesShapes(host, {
    difficultyLevel: training.difficultyLevel,
    onAwardXp: training.onAwardXp,
    onAnswer: training.onAnswer,
    onSessionComplete({ accuracy }) {
      training.onSessionComplete(accuracy);
      creditGateModule('angles', accuracy);
    },
    onHome: () => disposeTrainingAndGoHome(training.onHome),
    siegeReady: training.siegeReady,
    gateNote: training.gateNote,
    onAction: training.onAction,
    showToast: training.showToast,
    resume: training.resume,
    onProgress: training.onProgress,
  });
  showScreen('angles');
}

function showMathsQuest() {
  const host = document.getElementById('maths-quest-host');
  if (!host) return;
  disposeActiveTraining?.();
  disposeActiveTraining = null;
  const training = createTrainingHandlers('maths-quest');
  disposeActiveTraining = initMathsQuest(host, {
    difficultyLevel: training.difficultyLevel,
    onAwardXp: training.onAwardXp,
    onAnswer: training.onAnswer,
    onSessionComplete(accuracy) {
      training.onSessionComplete(accuracy);
      creditGateModule('maths-quest', accuracy);
      if (accuracy >= MATHS_QUEST.accuracyBonusThreshold) {
        awardUpgradeCore('MATHS QUEST CLEARED');
        challengeEvent('quest80');
      }
    },
    onHome: () => disposeTrainingAndGoHome(training.onHome),
    siegeReady: training.siegeReady,
    onAction: training.onAction,
    showToast: training.showToast,
    resume: training.resume,
    onProgress: training.onProgress,
  });
  showScreen('mathsQuest');
}

function showExpandedMath(topicId) {
  const host = document.getElementById('expanded-host');
  const topic = getTopic(topicId);
  if (!host || !topic) return;
  disposeActiveTraining?.();
  disposeActiveTraining = null;
  const training = createTrainingHandlers(topicId);
  disposeActiveTraining = initExpandedMath(host, {
    topicId,
    difficultyLevel: training.difficultyLevel,
    onAwardXp: training.onAwardXp,
    onAnswer: training.onAnswer,
    onSessionComplete({ accuracy }) {
      training.onSessionComplete(accuracy);
    },
    onHome: () => disposeTrainingAndGoHome(training.onHome),
    siegeReady: training.siegeReady,
    gateNote: training.gateNote,
    onAction: training.onAction,
    showToast: training.showToast,
    resume: training.resume,
    onProgress: training.onProgress,
  });
  showScreen('expanded');
}

/** @param {string} topicId @param {number} accuracy 0–1 @returns {boolean} */
function creditGateModule(topicId, accuracy) {
  if (accuracy < GATE.passAccuracy) return false;
  const topic = getTopic(topicId);
  if (!topic?.unitId) return false;
  const result = recordTopicUnit(save.trainingGate, topic.id, topic.unitId);
  if (result.added) {
    persistGate(result.gate);
    showToast(`${topic.title} pushed the attack back!`, { variant: 'success' });
    return true;
  }
  return false;
}

/** @param {import('./topics-data.js').MathTopic} topic @returns {boolean} */
function creditTopicTraining(topic) {
  return creditGateModule(topic.id, 1);
}

function showPlaceValue() {
  const host = document.getElementById('place-value-host');
  if (!host) return;
  disposeActiveTraining?.();
  disposeActiveTraining = null;
  const training = createTrainingHandlers('place-value-siege');
  disposeActiveTraining = initPlaceValue(host, {
    difficultyLevel: training.difficultyLevel,
    onAwardXp: training.onAwardXp,
    onAnswer: training.onAnswer,
    onSessionComplete({ accuracy }) {
      training.onSessionComplete(accuracy);
      creditGateModule('place-value-siege', accuracy);
    },
    onHome: () => disposeTrainingAndGoHome(training.onHome),
    siegeReady: training.siegeReady,
    gateNote: training.gateNote,
    onAction: training.onAction,
    showToast: training.showToast,
    resume: training.resume,
    onProgress: training.onProgress,
  });
  showScreen('placeValue');
}

function startWelcome() {
  const input = document.getElementById('player-name');
  if (input && save.playerName) input.value = save.playerName;
  preloadDeployAssets({ unlocked: getUnlockedSet(), grannyUnlocked: save.grannyUnlocked });
  showScreen('welcome');
}

function initSiegeScreen() {
  tdEngine?.destroy();
  tdEngine = null;

  shopBarEl = document.getElementById('shop-bar');
  const canvas = /** @type {HTMLCanvasElement|null} */ (document.getElementById('siege-canvas'));
  const mission = getActiveMission();
  if (!shopBarEl || !canvas || !mission) return;

  shopState = {
    budget: run.waveBudget,
    persistentXp: save.xp,
    unlocked: getUnlockedSet(),
    selectedId: run.selectedTurret,
    onSelect: selectTurret,
    onUnlock: tryUnlockTurret,
    showToast,
    maze: !DEV.lanes,
  };

  renderShopBar(shopBarEl, shopState);
  if (!DEV.lanes) scheduleTips('siege');
  deploymentTurretsPlaced = 0;
  bonusBankProtected = 0;
  document.querySelector('.siege-layout')?.classList.remove('is-bonus-offer', 'is-battle-done');
  const deployPanel = document.getElementById('siege-deploy-panel');
  if (deployPanel) deployPanel.hidden = false;
  const bonusPanel = document.getElementById('siege-bonus-panel');
  if (bonusPanel) bonusPanel.hidden = true;

  mountTDEngine(canvas, mission);
  selectTurret('granny-blaster');
  tdEngine?.setGoLive(false);
  const speedButton = document.getElementById('btn-speed');
  if (speedButton) {
    speedButton.dataset.speed = '1';
    speedButton.textContent = '1× SPEED';
  }
  refreshDeploymentPanel();
  syncLaunchArrow();
  const yard = tdEngine?.getYardLayout?.();
  if (yard) {
    showToast(`Yard: ${yard.label}`, { variant: 'info', title: 'Backyard' });
  }
  preloadField()
    .then(() => tdEngine?.relayout?.())
    .catch(() => {});
}

function beginMission() {
  audio.warmUp();
  if (!DEV.skipForge && !isGateOpen(save.trainingGate)) {
    showToast('The attack is still coming — finish your drills first!');
    showHome();
    return;
  }

  run = {
    waveBudget: 0,
    runForgeXpEarned: 0,
    startCoins: 0,
    selectedTurret: null,
    cacheProgress: 0,
    bossCrystalPaid: false,
    rare: null,
  };
  nukeCacheWasReady = false;

  // Earning ten maths-question credits is the complete gate. Don't add
  // another mandatory forge puzzle after the child has earned a siege.
  if (DEV.skipForge || isGateOpen(save.trainingGate)) {
    const mission = getActiveMission();
    onForgeSuccess({
      forgeXp: 0,
      placementBudget: mission
        ? startingSiegeCoins(mission, save.siegesCompleted, save.trainingGate.bonusSiegeCoins) + DEV.extraBudget
        : 90 + DEV.extraBudget,
    });
    return;
  }

  const forgeHost = document.getElementById('forge-host');
  const mission = getActiveMission();
  if (forgeHost && mission) {
    initForge(forgeHost, { mission, difficultyLevel: getDifficultyLevel(), onSuccess: onForgeSuccess, showToast });
  }
  showScreen('forge');
}

function onForgeSuccess(rewards) {
  const level = getDifficultyLevel();
  const mission = getActiveMission();
  const baseForgeXp = rewards.forgeXp ?? mission?.rewards.forgeXp ?? 40;
  const forgeXp = scaleTrainingXp(baseForgeXp, level);
  const placementBudget = rewards.placementBudget ?? mission?.rewards.placementBudget ?? 90;

  const startCoins = placementBudget + gearEffects(save.gear).extraStartCoins + save.stretchCoins;
  // Stretch coins are spent into this siege — persist immediately so a second tab
  // or refresh during build mode does not show them still waiting in the war chest.
  save.stretchCoins = 0;
  persistSave();
  run.waveBudget = startCoins;
  run.startCoins = startCoins;
  run.runForgeXpEarned = forgeXp;
  run.selectedTurret = null;
  battlePrepCoinBonus = 0;
  // The normal maths-to-siege route skips the old Place Value forge.
  // Only award its one-question credit when the puzzle was actually played.
  if (forgeXp > 0) {
    creditForgeXp(forgeXp);
    creditTopicAnswer('place-value-siege', level, true);
    completeTrainingSession('place-value-siege', level, 1);
    const placeValueTopic = getTopic('place-value-siege');
    if (placeValueTopic) creditTopicTraining(placeValueTopic);
  }
  const xpLine =
    forgeXp > 0
      ? `+${forgeXp} ${ECONOMY.forgeXpLabel} (unlocks gear) · `
      : 'Maths mission cleared · ';
  showToast(`${xpLine}${startCoins} ${ECONOMY.siegeCoinsLabel} for this fight.`);
  if (save.grannyUnlocked) {
    addCacheProgress(GRANNY_CACHE.forgeBonusPoints);
  }
  showScreen('siege');
  initSiegeScreen();
}

/** Dev / QA — jump to siege with budget, no forge or training side effects. */
function launchTestSiege() {
  tdEngine?.destroy();
  tdEngine = null;

  const mission = getActiveMission();
  const placementBudget = (mission ? startingSiegeCoins(mission, save.siegesCompleted) : 90) + DEV.extraBudget;

  run = {
    waveBudget: placementBudget,
    runForgeXpEarned: 0,
    startCoins: placementBudget,
    selectedTurret: null,
    cacheProgress: 0,
    bossCrystalPaid: false,
    rare: null,
  };
  nukeCacheWasReady = false;

  preloadDeployAssets({ unlocked: getUnlockedSet(), grannyUnlocked: save.grannyUnlocked });
  showScreen('siege');
  initSiegeScreen();
  if (save.activeChallenge) {
    const { from, score, yardSeed, mapId } = save.activeChallenge;
    const sameYard = yardSeed != null || mapId ? ' Same backyard!' : '';
    window.setTimeout(
      () =>
        showPop(
          '🤝',
          'CHALLENGE ON!',
          `Beat ${from || 'your friend'}’s score of ${Number(score).toLocaleString()}!${sameYard}`,
        ),
      600,
    );
  }
}

/** A lost heart explodes: a flash, the red heart swelling and popping, and shards flying out in a ring. */
const HEART_BURST = `<span class="heart-burst">
  <span class="heart-burst-flash"></span>
  <span class="heart-burst-ring"></span>
  <span class="heart-burst-core">❤️</span>
  ${Array.from({ length: 12 }, (_, i) => `<span class="heart-shard" style="--a:${i * 30 + (i % 2) * 12}deg;--d:${44 + (i % 3) * 16}px"></span>`).join('')}
</span>`;

/**
 * Granny's porch: one heart per alien she can afford to let through. Each leak blows a heart up,
 * shakes the meter and flashes the field red, so kids always see it happen.
 * @param {number} leaks @param {number} max @param {boolean} [hit]
 */
function renderLeakMeter(leaks, max, hit = false) {
  const el = document.getElementById('leak-meter');
  if (!el) return;
  const left = Math.max(0, max - leaks);
  el.innerHTML = `<span class="leak-meter-label">PORCH</span>${Array.from({ length: max }, (_, i) => {
    const breaking = hit && i === left;
    return `<span class="leak-heart${i < left ? '' : ' is-lost'}${breaking ? ' is-breaking' : ''}" aria-hidden="true"><span class="leak-heart-glyph">${i < left ? '❤️' : '🖤'}</span>${breaking ? HEART_BURST : ''}</span>`;
  }).join('')}`;
  el.setAttribute('aria-label', `${left} of ${max} porch hearts left`);
  el.classList.toggle('is-danger', left <= 2);
  if (!hit) return;
  audio.playHeartBurst();
  el.classList.remove('is-hit');
  void el.offsetWidth;
  el.classList.add('is-hit');
  const wrap = el.closest('.siege-canvas-wrap');
  wrap?.classList.remove('is-leak-flash');
  void wrap?.offsetWidth;
  wrap?.classList.add('is-leak-flash');
}

function mountTDEngine(canvas, mission) {
  if (tdEngine) return;

  audio.warmUp();
  nukeCacheWasReady = false;
  const rareShip = rollRareShipForBattle();
  const gearFx = gearEffects(save.gear);
  renderLeakMeter(0, (mission?.maxLeaks ?? 5) + gearFx.extraLeaks);
  const siegeYardSeed = DEV.yard ? null : (replayYardSeed ?? save.activeChallenge?.yardSeed ?? null);
  const curatedMap = DEV.lanes || DEV.yard ? null
    : previewSiegeMap ?? replaySiegeMap ?? (siegeYardSeed != null ? null
      : save.activeChallenge?.mapId ?? mapForSiege(save.pendingSiegeTopic, save.siegesCompleted));
  selectSiegeMap(curatedMap);
  replayYardSeed = null;
  replaySiegeMap = null;
  if (!DEV.enabled && save.pendingSiegeTopic) {
    save.pendingSiegeTopic = null;
    persistSave();
  }
  const headerStats = Object.fromEntries(
    ['wave', 'time', 'blasted', 'score', 'coins'].map((key) => [key, document.getElementById(`siege-header-${key}`)])
  );
  tdEngine = createTDEngine(canvas, {
    devTester: DEV.enabled,
    maze: !DEV.lanes,
    yardLayout: DEV.yard,
    // Friend challenges / mission replay rebuild the same seeded backyard.
    yardSeed: siegeYardSeed,
    mission: {
      ...mission,
      maxLeaks: (mission?.maxLeaks ?? 5) + gearFx.extraLeaks,
      siegeDurationSec: (mission?.siegeDurationSec ?? SIEGE_DURATION_SEC) + gearFx.extraSeconds,
    },
    nukeBoost: { damage: gearFx.nukeDamageMul, aoe: gearFx.nukeAoeMul, salvo: gearFx.nukeSalvoMul },
    firstSiege: save.siegesCompleted === 0,
    hordeRank: siegeRankLevel(save.siegeRecord),
    pressure: currentSiegePressure(),
    zapped: currentHorde().zapped,
    bonusSiegeSec: bonusSiegeSeconds(save.trainingGate),
    onBonusOffer: showBonusAssaultOffer,
    spawnGranddaddy: shouldSpawnGranddaddy(save),
    grannyEnabled: () => save.grannyUnlocked,
    rareShip,
    rareFirst: Boolean(DEV.rare),
    onRareShipSpawn(ship) {
      save.rares = recordRareSighted(save.rares, ship.id);
      persistSave();
      showRareAlert(ship);
    },
    onRareShipEscaped(ship) {
      run.rare = { name: ship.name, outcome: 'escaped' };
      showToast(`${ship.name} got away! Shoot it down if it ever comes back.`, { variant: 'warn', duration: 4200 });
    },
    onRareShipDestroyed(ship, at) {
      run.rare = { name: ship.name, outcome: 'destroyed' };
      const firstCatch = !(save.rares.caught[ship.id] > 0);
      save.rares = recordRareCaught(save.rares, ship.id);
      awardUpgradeCore(`${ship.name} DESTROYED`, { x: at.screenX, y: at.screenY }, rareCrystalReward(ship));
      showRareDestroyed(ship, firstCatch);
    },
    onGranddaddySpawn() {
      onGranddaddySpawned(save);
      persistSave();
      showToast('Granddaddy?! Fill the nuke cache, then hit Fire nukes!');
      updateNukeCachePanel();
      tdEngine?.relayout?.();
    },
    onCupcakeUsed() {
      updateNukeCachePanel();
    },
    onCupcakeFinished() {
      updateNukeCachePanel();
    },
    onNukeStateChange() {
      updateNukeCachePanel();
    },
    getBudget: () => run.waveBudget,
    onBattleHud(hud) {
      const timer = headerStats.time;
      timer?.style.setProperty('--timer-progress', String(hud.timeProgress));
      timer?.style.setProperty('--timer-angle', `${hud.timeProgress * 360}deg`);
      timer?.classList.toggle('is-urgent', hud.timeUrgent);
      timer?.classList.toggle('is-critical', hud.timeCritical);

      for (const [key, text] of Object.entries(hud)) {
        if (typeof text !== 'string') continue;
        const stat = headerStats[key];
        if (!stat) continue;
        const valueEl = stat.querySelector('.siege-scoreboard-value, .siege-race-timer-value');
        const colon = text.indexOf(':');
        const value = key === 'wave'
          ? text.replace(/^Wave\s+/i, '')
          : colon >= 0 ? text.slice(colon + 1).trim() : text;
        if (valueEl && valueEl.textContent !== value) {
          valueEl.textContent = value;
          if (valueEl.classList.contains('siege-scoreboard-value')) {
            valueEl.classList.remove('is-changing');
            void valueEl.offsetWidth;
            valueEl.classList.add('is-changing');
          }
        }
        if (key === 'time') {
          const label = stat.querySelector('.siege-race-timer-label');
          if (label) label.textContent = text.toLowerCase().startsWith('bonus') ? 'Bonus' : 'Time';
        }
        stat.setAttribute('aria-label', text);
      }
    },
    trySpend: (type) => {
      if (DEV.enabled) return true;
      if (type !== 'hedge' && !isUnlocked(type)) {
        showToast(`Unlock that turret with ${ECONOMY.forgeXpLabel} first.`, { variant: 'shop' });
        return false;
      }
      const cost = type === 'hedge' ? HEDGE.placementCost : TURRETS[type]?.placementCost ?? 0;
      if (run.waveBudget < cost) {
        showToast(`Need ${cost} ${ECONOMY.siegeCoinsLabel} to place that.`, { variant: 'warn' });
        return false;
      }
      run.waveBudget -= cost;
      refreshShop();
      refreshDeploymentPanel();
      return true;
    },
    onKillReward({ xp, isBoss, rare, screenX, screenY }) {
      run.waveBudget += Math.round(xp * gearEffects(save.gear).coinMultiplier);
      refreshShop();
      addCacheProgress(isBoss ? GRANNY_CACHE.bossKillPoints : GRANNY_CACHE.killPoints);
      if (isBoss) {
        // Only the first boss of each siege pays a crystal, so sieges don't swamp the maths rewards.
        // Rare ships pay their own, bigger reward.
        if (!rare && !run.bossCrystalPaid) {
          run.bossCrystalPaid = true;
          awardUpgradeCore('BOSS DEFEATED', { x: screenX, y: screenY });
        }
        save.records.bosses += 1;
        challengeEvent('boss');
      }
    },
    onEnemyDestroyed({ key }) {
      save.enemyDefeated = recordEnemyDefeat(save.enemyDefeated, key);
      persistSave();
    },
    onWaveCleared({ wave, remaining = 0 }) {
      const bonus = mission.waveClearBudgetXp ?? 10;
      run.waveBudget += bonus;
      refreshShop();
      addCacheProgress(GRANNY_CACHE.waveClearPoints);
      const msg = remaining
        ? `Wave ${wave} survived! +${bonus} ${ECONOMY.siegeCoinsLabel} — ${remaining} still in the maze!`
        : `Wave ${wave} cleared! +${bonus} ${ECONOMY.siegeCoinsLabel} — reinforce the lawn!`;
      showToast(msg, {
        variant: 'success',
      });
    },
    onLeak({ leaks, maxLeaks, penalty }) {
      renderLeakMeter(leaks, maxLeaks, true);
      run.waveBudget = Math.max(0, run.waveBudget - penalty);
      refreshShop();
      showToast(`Leak! −${penalty} ${ECONOMY.siegeCoinsLabel} (${leaks}/${maxLeaks})`, { variant: 'warn' });
    },
    onTowerRemoved({ refund }) {
      if (refund > 0) {
        run.waveBudget += refund;
        refreshShop();
        refreshDeploymentPanel();
      }
      showToast(refund > 0 ? `Removed — ${refund} ${ECONOMY.siegeCoinsLabel} back.` : 'Removed.', { variant: 'shop' });
    },
    onTurretPlaced() {
      if (tdEngine?.getPhase() === 'deploy') {
        deploymentTurretsPlaced += 1;
        refreshDeploymentPanel();
        if (deploymentTurretsPlaced === 1) showToast('Nice! Keep placing turrets or hit the big battle button.', { variant: 'success' });
      }
    },
    onPhaseChange(phase) {
      const layout = document.querySelector('.siege-layout');
      layout?.classList.toggle('is-bonus-offer', phase === 'bonus-offer');
      layout?.classList.toggle('is-battle-done', phase === 'done' || phase === 'finale');
      if (phase === 'deploy' || phase === 'wave' || phase === 'announce') {
        setShopActive(true);
      } else {
        setShopActive(false);
      }
      const deployPanel = document.getElementById('siege-deploy-panel');
      if (deployPanel) {
        deployPanel.hidden = !(phase === 'deploy' || phase === 'announce' || phase === 'wave');
      }
      refreshDeploymentPanel();
      updateNukeCachePanel();
    },
    onPauseChange() {
      refreshDeploymentPanel();
    },
    showToast,
    audio,
    onMissionEnd(stats) {
      finishRun(stats);
    },
  });

  if (run.selectedTurret && isUnlocked(run.selectedTurret)) {
    tdEngine.setSelectedType(run.selectedTurret);
  }

  // Button keeps the last picked speed across sieges; a fresh engine starts at 1× unless we re-apply it.
  const speedBtn = /** @type {HTMLButtonElement|null} */ (document.getElementById('btn-speed'));
  const speed = Number(speedBtn?.dataset.speed) || 1;
  tdEngine.setSpeed(speed);
  if (speedBtn) {
    speedBtn.dataset.speed = String(speed);
    speedBtn.textContent = `${speed}× SPEED`;
  }

  setShopActive(true);
  updateNukeCachePanel();
  if (getFieldImage()) {
    showToast(`${ECONOMY.forgeXpLabel} unlocks turrets forever. ${ECONOMY.siegeCoinsLabel} only last this siege!`, {
      variant: 'shop',
    });
  }
}

function finishRun(stats) {
  const mission = getActiveMission();
  const missionId = SLICE_MISSION_ID;
  const bonus = stats.won ? (mission?.winBonusXp ?? 60) : (mission?.loseBonusXp ?? 20);
  // Taking the optional challenge can never reduce the original victory's banked reward.
  const bankedCoins = stats.bonusPlayed ? Math.max(run.waveBudget, bonusBankProtected) : run.waveBudget;
  const bankBonus = bankBonusForgeXp(bankedCoins);
  const bonusAssaultXp = stats.bonusPlayed ? Math.min(50, (stats.bonusKills || 0) * 2) : 0;

  run.runForgeXpEarned += bonus + bankBonus + bonusAssaultXp;
  creditForgeXp(bonus + bankBonus + bonusAssaultXp);

  const starResult = computeStars({
    won: stats.won,
    leaks: stats.leaks,
    maxLeaks: stats.maxLeaks,
    wavesCleared: stats.wavesCleared ?? 0,
  });
  const prevBestStars = save.bestStars[missionId] ?? 0;
  const prevBestKills = save.bestKills[missionId] ?? 0;
  const prevBestScore = save.bestScore[missionId] ?? 0;
  const siegeScore = Math.max(0, Math.floor(Number(stats.score) || 0));

  const brag = computeBragHeadline({
    stats,
    starResult,
    prevBestKills,
    prevBestStars,
  });

  const isScoreRecord = siegeScore > prevBestScore;
  if (starResult.stars > prevBestStars) save.bestStars[missionId] = starResult.stars;
  if (stats.kills > prevBestKills) save.bestKills[missionId] = stats.kills;
  if (isScoreRecord) save.bestScore[missionId] = siegeScore;
  save.totalScore = Math.max(0, Math.floor(Number(save.totalScore) || 0)) + siegeScore;
  const prevBestBanked = save.bestBankedCoins[missionId] ?? 0;
  if (bankedCoins > prevBestBanked) save.bestBankedCoins[missionId] = bankedCoins;
  if (stats.won && !save.completedMissions.includes(missionId)) {
    save.completedMissions.push(missionId);
  }
  save.siegesCompleted += 1;
  const prevRankLevel = siegeRankLevel(save.siegeRecord);
  save.siegeRecord = recordSiege(save.siegeRecord, starResult.earned);
  save.trainingGate = resetTrainingGate(save.trainingGate);
  persistSave();
  refreshTopbar();

  const headlineEl = document.getElementById('results-headline');
  const sublineEl = document.getElementById('results-subline');
  if (headlineEl) headlineEl.textContent = brag.headline;
  if (sublineEl) {
    const xpParts = [`+${bonus} ${ECONOMY.forgeXpLabel} from the fight`];
    if (bankBonus > 0) {
      xpParts.push(`+${bankBonus} from banked ${ECONOMY.siegeCoinsLabel}`);
    }
    if (stats.bonusPlayed) {
      xpParts.push(`+${bonusAssaultXp} XP from ${stats.bonusKills || 0} bonus-assault kills`);
    }
    const rareLine = run.rare ? `${run.rare.name} ${run.rare.outcome === 'destroyed' ? 'SHOT DOWN!' : 'GOT AWAY!'} ` : '';
    sublineEl.textContent = `${rareLine}${brag.subline} ${stats.bonusPlayed ? 'BONUS ASSAULT COMPLETED! The original win was protected. ' : ''}${xpParts.join(' · ')}.`;
  }

  const badgesEl = document.getElementById('results-badges');
  if (badgesEl) badgesEl.innerHTML = renderRankResult(save.siegeRecord, prevRankLevel, badgeSrc);
  renderResultsExtras(document.getElementById('results-extras'), recordSiegeEngagement(stats, prevBestKills));

  const maxLeaksEl = document.getElementById('results-max-leaks');
  if (maxLeaksEl) maxLeaksEl.textContent = '0';

  const heroStat = document.getElementById('results-hero-stat');
  const recordMsg = document.getElementById('results-record-msg');
  if (heroStat) heroStat.classList.toggle('is-record', isScoreRecord);
  if (recordMsg) {
    if (isScoreRecord) {
      recordMsg.hidden = false;
      recordMsg.textContent = prevBestScore > 0
        ? `NEW HIGH SCORE! Beat ${prevBestScore.toLocaleString()}`
        : 'NEW HIGH SCORE!';
    } else {
      recordMsg.hidden = true;
      recordMsg.textContent = 'NEW HIGH SCORE!';
    }
  }

  document.getElementById('results-score').textContent = '0';
  document.getElementById('results-kills').textContent = '0';
  document.getElementById('results-leaks').textContent = '0';
  document.getElementById('results-forge-xp').textContent = '0';
  document.getElementById('results-coins-left').textContent = '0';
  const bestEl = document.getElementById('results-best');
  if (bestEl) bestEl.textContent = '0';

  const nextGoalEl = document.getElementById('results-next-goal');
  const nextGoal = computeNextGoal({ save, missionId, stats });
  if (nextGoalEl) {
    renderNextGoal(nextGoalEl, nextGoal);
  }

  showScreen('results');

  animateResultsStats({
    score: siegeScore,
    kills: stats.kills,
    leaks: stats.leaks,
    forgeXp: run.runForgeXpEarned,
    coins: bankedCoins,
    best: save.bestScore[missionId] ?? siegeScore,
    maxLeaks: stats.maxLeaks,
  });

  if (nextGoalEl) {
    const fillEl = nextGoalEl.querySelector('.next-goal-progress-fill');
    const progressText = nextGoalEl.querySelector('.next-goal-progress-text');
    animateProgressFill(fillEl, nextGoal.progress, { delay: 720, duration: 950 });

    const pairMatch = nextGoal.progressLabel.match(/^([\d,]+)\s*\/\s*([\d,]+)(.*)$/);
    if (pairMatch && progressText) {
      animateTallyPair(
        progressText,
        Number(pairMatch[1].replace(/,/g, '')),
        Number(pairMatch[2].replace(/,/g, '')),
        { delay: 720, duration: 950, suffix: pairMatch[3] ?? '' }
      );
    }
  }
}

function bindUI() {
  initPopups();
  bindTipPills(document.querySelector('.topbar-hud') || document);
  keepFullscreen({
    button: document.getElementById('btn-fullscreen'),
  });

  document.getElementById('topbar-score-pill')?.addEventListener('click', () => openProfile('records'));
  document.getElementById('topbar-streak')?.addEventListener('click', () => showStreakPanel(streakStatus(save.streak)));
  document.getElementById('topbar-daily')?.addEventListener('click', () => showDailyPanel(dailyState()));

  const actionsRoot = document.getElementById('topbar-actions');
  const overflowBtn = document.getElementById('topbar-overflow');

  const closeTopbarOverflow = () => {
    actionsRoot?.classList.remove('is-open');
    overflowBtn?.setAttribute('aria-expanded', 'false');
  };

  overflowBtn?.addEventListener('click', (event) => {
    event.stopPropagation();
    const open = !actionsRoot?.classList.contains('is-open');
    actionsRoot?.classList.toggle('is-open', open);
    overflowBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('click', (event) => {
    if (!actionsRoot || !actionsRoot.classList.contains('is-open')) return;
    if (actionsRoot.contains(/** @type {Node} */ (event.target))) return;
    closeTopbarOverflow();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeTopbarOverflow();
  });
  actionsRoot?.addEventListener('click', (event) => {
    const target = /** @type {HTMLElement|null} */ (event.target instanceof Element ? event.target.closest('a, button') : null);
    if (!target || target === overflowBtn || target.id === 'topbar-daily') return;
    // Keep the tray open for mute so kids can find it again.
    if (target.id === 'btn-sound') return;
    closeTopbarOverflow();
  });

  document.getElementById('btn-launch-siege')?.addEventListener('click', () => {
    const phase = tdEngine?.getPhase?.();
    if (tdEngine?.isBattlePaused?.()) {
      tdEngine.resumeBattle();
      return;
    }
    if (phase === 'announce' || phase === 'wave') {
      tdEngine?.pauseBattle();
      return;
    }
    if (deploymentTurretsPlaced < 1) {
      showToast('Place at least one turret before challenging the aliens!');
      return;
    }
    if (!tdEngine?.startWave()) return;
    markLaunchArrowSeen();
    refreshDeploymentPanel();
    showToast('HERE THEY COME! Protect Granny!', { variant: 'success' });
  });

  document.getElementById('btn-bonus-accept')?.addEventListener('click', () => resolveBonusAssault(true));
  document.getElementById('btn-bonus-decline')?.addEventListener('click', () => resolveBonusAssault(false));

  function clearTitleGateLock() {
    // Safety net if the title overlay left #app inert (Opera has stuck here).
    [document.querySelector('header'), document.getElementById('app'), document.getElementById('toast')].forEach((el) => {
      if (!el) return;
      try {
        el.inert = false;
        el.removeAttribute('inert');
      } catch {
        /* ignore */
      }
    });
    const title = document.getElementById('title-screen');
    if (title) {
      title.style.pointerEvents = 'none';
      title.remove();
    }
  }

  function submitWelcomeName() {
    clearTitleGateLock();
    try {
      audio.warmUp();
    } catch {
      /* audio unlock is best-effort */
    }
    const input = /** @type {HTMLInputElement|null} */ (document.getElementById('player-name'));
    // Opera autofill can paint a name before .value updates — nudge then re-read.
    if (input) {
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    const name = (input?.value || '').trim();
    if (!name) {
      showToast('Tell Granny your name first.');
      input?.focus();
      return;
    }
    save.playerName = name;
    persistSave();
    preloadDeployAssets({ unlocked: getUnlockedSet(), grannyUnlocked: save.grannyUnlocked });
    showHome();
  }

  document.getElementById('btn-welcome-go')?.addEventListener('click', submitWelcomeName);
  document.getElementById('player-name')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submitWelcomeName();
    }
  });

  /** Cupcake nukes: button, Space, or N — same as Doompickle. */
  function tryFireNukes({ quiet = false } = {}) {
    if (!document.body.classList.contains('siege-mode') || !tdEngine) return false;
    // GO / PAUSE stays on screen during fights — only block nukes before the battle starts.
    if (tdEngine.getPhase?.() === 'deploy') return false;
    audio.warmUp();
    if (run.cacheProgress < GRANNY_CACHE.cost) {
      if (!quiet) showToast('Nuke cache not full yet — keep blasting!');
      return false;
    }
    if (!tdEngine.fireNukes()) return false;
    run.cacheProgress -= GRANNY_CACHE.cost;
    showToast('Nukes away!', { variant: 'success' });
    save.records.nukes += 1;
    challengeEvent('nuke');
    updateNukeCachePanel();
    return true;
  }

  document.getElementById('btn-fire-nukes')?.addEventListener('click', () => {
    tryFireNukes();
  });

  window.addEventListener('keydown', (e) => {
    if (!document.body.classList.contains('siege-mode')) return;
    const t = e.target;
    if (t instanceof HTMLElement) {
      const tag = t.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || t.isContentEditable) return;
    }
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (k !== ' ' && k !== 'n' && k !== 'N') return;
    if (tdEngine?.getPhase?.() === 'deploy') return;
    e.preventDefault();
    tryFireNukes({ quiet: true });
  });

  document.getElementById('btn-speed')?.addEventListener('click', (e) => {
    const btn = /** @type {HTMLButtonElement} */ (e.currentTarget);
    const speeds = [1, 2, 3];
    const cur = Number(btn.dataset.speed) || 1;
    const next = speeds[(speeds.indexOf(cur) + 1) % speeds.length];
    btn.dataset.speed = String(next);
    btn.textContent = `${next}× SPEED`;
    tdEngine?.setSpeed(next);
  });

  document.getElementById('btn-results-done')?.addEventListener('click', () => {
    replayYardSeed = null;
    replaySiegeMap = null;
    showHome();
  });

  document.getElementById('btn-results-replay')?.addEventListener('click', () => {
    startMissionReplay();
  });

  document.getElementById('btn-sound')?.addEventListener('click', () => {
    audio.warmUp();
    toggleSound();
  });

  document.getElementById('btn-howto')?.addEventListener('click', () => {
    openHowTo();
  });

  document.getElementById('topbar-cores-pill')?.addEventListener('click', () => {
    openArmory();
  });

  if (DEV.enabled) {
    document.body.classList.add('dev-mode');
    const actions = document.querySelector('.topbar-actions');
    const devBtn = document.createElement('button');
    devBtn.type = 'button';
    devBtn.className = 'btn btn-ghost btn-sm dev-play-btn';
    devBtn.textContent = 'Test siege';
    devBtn.setAttribute('aria-label', 'Skip to siege (dev)');
    devBtn.addEventListener('click', () => {
      launchTestSiege();
      showToast('Dev: siege loaded.', { variant: 'success' });
    });
    actions?.insertBefore(devBtn, actions.firstChild);
    const panel = document.createElement('details');
    panel.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:9999;background:#14192a;color:#fff;border:1px solid #ffc766;border-radius:10px;padding:9px;max-width:calc(100vw - 24px);font:14px system-ui;box-shadow:0 4px 20px #0008';
    panel.innerHTML = '<summary style="cursor:pointer;color:#ffc766;font-weight:bold">DEV · WEAPON LAB</summary><div style="display:grid;gap:7px;margin-top:8px"><select aria-label="Turret" data-dev-turret></select><div style="display:flex;gap:6px"><button data-dev-prev>◀</button><select aria-label="Upgrade level" data-dev-level><option value="1">★ Level 1</option><option value="2">★★ Level 2</option><option value="3">★★★ Level 3</option></select><button data-dev-next>▶</button></div><button data-dev-place>SELECT / PLACE FREE</button><button data-dev-all>APPLY LEVEL TO ALL</button><button data-dev-restart>RESET TEST SIEGE</button><button data-dev-armory>OPEN ARMORY</button><a href="./" style="color:#ffc766">EXIT DEV MODE</a><small>Test save only · click lawn to place</small></div>';
    document.body.append(panel);
    const weapon = panel.querySelector('[data-dev-turret]');
    const tier = panel.querySelector('[data-dev-level]');
    for (const id of TURRET_ORDER) weapon.add(new Option(TURRETS[id].name,id));
    function applyTestLevel(all=false) {
      const id = weapon.value, level = Number(tier.value);
      const levels = {...save.turretLevels};
      for (const key of all ? TURRET_ORDER : [id]) { if(level===1) delete levels[key]; else levels[key]=level; }
      save.turretLevels=levels; setTurretLevels(levels);
      tdEngine?.refreshDevLevels();
      refreshShopBarFromSave();
      if (screens.armory?.classList.contains('active')) renderArmoryScreen();
      showToast(`DEV: ${all?'All turrets':TURRETS[id].name} · Level ${level}`);
    }
    weapon.addEventListener('change',()=>{tier.value=String(turretLevel(weapon.value)); if(tdEngine) selectTurret(weapon.value);});
    tier.addEventListener('change',()=>applyTestLevel());
    function cycle(delta){weapon.selectedIndex=(weapon.selectedIndex+delta+TURRET_ORDER.length)%TURRET_ORDER.length;weapon.dispatchEvent(new Event('change'));}
    panel.querySelector('[data-dev-prev]').onclick=()=>cycle(-1);
    panel.querySelector('[data-dev-next]').onclick=()=>cycle(1);
    panel.querySelector('[data-dev-all]').onclick=()=>applyTestLevel(true);
    panel.querySelector('[data-dev-place]').onclick=()=>{if(!screens.siege?.classList.contains('active') || !tdEngine) launchTestSiege(); applyTestLevel();selectTurret(weapon.value);};
    panel.querySelector('[data-dev-restart]').onclick=()=>{launchTestSiege();selectTurret(weapon.value);};
    panel.querySelector('[data-dev-armory]').onclick=()=>openArmory();
    tier.value=String(turretLevel(weapon.value));
    showToast(DEV.skipToSiege ? 'Dev mode — loading siege…' : 'Dev mode on.');
  }
}

// ?tips replays the onboarding tips from the start (for testing).
if (new URLSearchParams(location.search).has('tips')) {
  save.tips = { off: false, seen: [] };
  persistSave();
  try {
    localStorage.removeItem(LAUNCH_ARROW_KEY);
    localStorage.removeItem('grannyboom.warp-arrow-seen');
  } catch {}
}

// ?maps=all → Season 1 complete (Warp + Doompickle L1).
// ?maps=all&tiers=2|3 → also fill later seasons for L2/L3 testing.
// Resets homeland progress so the first-visit Survive/NUKE briefing shows again while testing.
{
  const q = new URLSearchParams(location.search);
  if (q.get('maps') === 'all') {
    const tiers = Math.max(1, Math.min(3, Number(q.get('tiers')) || 1));
    let map = normalizeMapProgress(save.mapProgress);
    for (let s = 1; s <= tiers; s += 1) map = fillMapSeason(map, /** @type {1|2|3} */ (s));
    save.mapProgress = map;
    if (!save.playerName) save.playerName = 'Tester';
    persistSave();
    try {
      localStorage.removeItem('hl-progress');
      localStorage.removeItem('grannyboom.warp-arrow-seen');
    } catch {}
  }
}

bindUI();
checkNewTrophies({ quiet: true });
if (DEV.skipToSiege) {
  if (!save.playerName) save.playerName = 'Dev';
  launchTestSiege();
} else if (save.playerName) {
  preloadDeployAssets({ unlocked: getUnlockedSet(), grannyUnlocked: save.grannyUnlocked });
  showHome();
  window.setTimeout(claimHomelandRewards, 900);
} else {
  startWelcome();
}
// Coming back from Doompickle with the browser's Back button can restore this page without reloading it.
window.addEventListener('pageshow', (e) => {
  if (e.persisted && save.playerName) claimHomelandRewards();
});
