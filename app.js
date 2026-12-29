const STORAGE_KEY = 'fitnessLog.v1';
const SYNC_KEY = 'fitnessLog.sync.v1';
const DB_CONFIG_KEY = 'fitnessLog.dbConfig.v1';
const EXERCISE_LIBRARY_KEY = 'fitnessLog.exerciseLibrary.v1';
const ROUTINES_KEY = 'fitnessLog.routines.v1';
const UI_PAGE_KEY = 'fitnessLog.uiPage.v1';
const ROUTINE_UI_KEY = 'fitnessLog.routineDay.v1';
const ROUTINE_OPTION_UI_KEY = 'fitnessLog.routineOption.v1';
const DASHBOARD_WEEK_KEY = 'fitnessLog.dashboardWeek.v1';
const DASHBOARD_PERIOD_KEY = 'fitnessLog.dashboardPeriod.v1';
const DASHBOARD_PERIOD_VALUES_KEY = 'fitnessLog.dashboardPeriodValues.v1';
const VISIT_GRANULARITY_KEY = 'fitnessLog.visitGranularity.v1';
const PROGRESS_ENTRIES_KEY = 'fitnessLog.progressEntries.v1';
const VISION_SETTINGS_KEY = 'fitnessLog.visionSettings.v1';
const FOOD_LIBRARY_KEY = 'fitnessLog.foodLibrary.v1';

const dateInput = document.getElementById('dateInput');
const nutritionDateInput = document.getElementById('nutritionDateInput');
const sessionNameInput = document.getElementById('sessionName');
const bodyweightInput = document.getElementById('bodyweightInput');
const startTimeInput = document.getElementById('startTimeInput');
const endTimeInput = document.getElementById('endTimeInput');
const dayRatingInput = document.getElementById('dayRatingInput');
const moveLogDateInput = document.getElementById('moveLogDateInput');
const moveLogDateBtn = document.getElementById('moveLogDateBtn');
const routineSourceDaySelect = document.getElementById('routineSourceDay');
const routineSourceOptionSelect = document.getElementById('routineSourceOption');
const pageStoryBtn = document.getElementById('pageStoryBtn');
const pageLogBtn = document.getElementById('pageLogBtn');
const pageNutritionBtn = document.getElementById('pageNutritionBtn');
const pageDashboardBtn = document.getElementById('pageDashboardBtn');
const pageProgressBtn = document.getElementById('pageProgressBtn');
const pageRoutinesBtn = document.getElementById('pageRoutinesBtn');
const storyPage = document.getElementById('storyPage');
const logPage = document.getElementById('logPage');
const nutritionPage = document.getElementById('nutritionPage');
const dashboardPage = document.getElementById('dashboardPage');
const progressPage = document.getElementById('progressPage');
const routinesPage = document.getElementById('routinesPage');
const addExerciseBtn = document.getElementById('addExercise');
const addRoutineToDayBtn = document.getElementById('addRoutineToDayBtn');
const addExerciseMiniBtn = document.getElementById('addExerciseMini');
const addExerciseEmptyBtn = document.getElementById('addExerciseEmpty');
const saveDayBtn = document.getElementById('saveDay');
const exportLogRangeSelect = document.getElementById('exportLogRange');
const exportExcelLogBtn = document.getElementById('exportExcelLogBtn');
const exportNutritionRangeSelect = document.getElementById('exportNutritionRange');
const exportNutritionBtn = document.getElementById('exportNutritionBtn');
const exerciseList = document.getElementById('exerciseList');
const emptyState = document.getElementById('emptyState');
const dayBadge = document.getElementById('dayBadge');
const dayExerciseSummary = document.getElementById('dayExerciseSummary');
const dayEmpty = document.getElementById('dayEmpty');
const primarySummary = document.getElementById('primarySummary');
const weekPrimaryChart = document.getElementById('weekPrimaryChart');
const weekSecondaryChart = document.getElementById('weekSecondaryChart');
const durationChart = document.getElementById('durationChart');
const visitCountChart = document.getElementById('visitCountChart');
const dayRatingChart = document.getElementById('dayRatingChart');
const weekPrimaryReadout = document.getElementById('weekPrimaryReadout');
const weekSecondaryReadout = document.getElementById('weekSecondaryReadout');
const durationReadout = document.getElementById('durationReadout');
const visitCountReadout = document.getElementById('visitCountReadout');
const dayRatingReadout = document.getElementById('dayRatingReadout');
const weekPrimaryLegend = document.getElementById('weekPrimaryLegend');
const weekSecondaryLegend = document.getElementById('weekSecondaryLegend');
const dashboardWeekInput = document.getElementById('dashboardWeek');
const dashboardPeriodSelect = document.getElementById('dashboardPeriod');
const dashboardPeriodControl = document.getElementById('dashboardPeriodControl');
const dashboardPeriodInputLabel = document.getElementById('dashboardPeriodInputLabel');
const dashboardWeekNowBtn = document.getElementById('dashboardWeekNow');
const dashboardWeekPrevBtn = document.getElementById('dashboardWeekPrev');
const dashboardWeekNextBtn = document.getElementById('dashboardWeekNext');
const dashboardWeekLabel = document.getElementById('dashboardWeekLabel');
const dashboardWeekKpis = document.getElementById('dashboardWeekKpis');
const dashboardSessionBadge = document.getElementById('dashboardSessionBadge');
const dashboardWeekSessions = document.getElementById('dashboardWeekSessions');
const dashboardWeekExercises = document.getElementById('dashboardWeekExercises');
const dashboardWeekMuscles = document.getElementById('dashboardWeekMuscles');
const dashboardWeightNutritionKpis = document.getElementById('dashboardWeightNutritionKpis');
const dashboardNutritionDays = document.getElementById('dashboardNutritionDays');
const dashboardGymBadge = document.getElementById('dashboardGymBadge');
const dashboardGymKpis = document.getElementById('dashboardGymKpis');
const dashboardGymBreakdown = document.getElementById('dashboardGymBreakdown');
const weightTrendRangeSelect = document.getElementById('weightTrendRange');
const weightWeeklyChart = document.getElementById('weightWeeklyChart');
const weightWeeklyReadout = document.getElementById('weightWeeklyReadout');
const nutritionWeekChart = document.getElementById('nutritionWeekChart');
const nutritionWeekReadout = document.getElementById('nutritionWeekReadout');
const exportDashboardWeekBtn = document.getElementById('exportDashboardWeekBtn');
const exportWeekExercisesBtn = document.getElementById('exportWeekExercisesBtn');
const exportWeekMusclesBtn = document.getElementById('exportWeekMusclesBtn');
const exportWeightNutritionBtn = document.getElementById('exportWeightNutritionBtn');
const visitCountGranularitySelect = document.getElementById('visitCountGranularity');
const focusName = document.getElementById('focusName');
const focusExerciseSelect = document.getElementById('focusExerciseSelect');
const focusChart = document.getElementById('focusChart');
const focusRatingChart = document.getElementById('focusRatingChart');
const focusRatingReadout = document.getElementById('focusRatingReadout');
const focusMetrics = document.getElementById('focusMetrics');
const focusStartNow = document.getElementById('focusStartNow');
const focusTable = document.getElementById('focusTable');
const focusEmpty = document.getElementById('focusEmpty');
const bodyweightChart = document.getElementById('bodyweightChart');
const bodyweightHint = document.getElementById('bodyweightHint');
const nutritionDateBadge = document.getElementById('nutritionDateBadge');
const nutritionCaloriesInput = document.getElementById('nutritionCaloriesInput');
const nutritionProteinInput = document.getElementById('nutritionProteinInput');
const nutritionFatInput = document.getElementById('nutritionFatInput');
const nutritionCarbsInput = document.getElementById('nutritionCarbsInput');
const nutritionStepsInput = document.getElementById('nutritionStepsInput');
const nutritionBedTimeInput = document.getElementById('nutritionBedTimeInput');
const nutritionWakeTimeInput = document.getElementById('nutritionWakeTimeInput');
const nutritionSummaryCards = document.getElementById('nutritionSummaryCards');
const nutritionMacroPanel = document.getElementById('nutritionMacroPanel');
const nutritionMeals = document.getElementById('nutritionMeals');
const nutritionMicros = document.getElementById('nutritionMicros');
const foodSearchInput = document.getElementById('foodSearchInput');
const foodBarcodeInput = document.getElementById('foodBarcodeInput');
const foodSearchResults = document.getElementById('foodSearchResults');
const foodMealSelect = document.getElementById('foodMealSelect');
const customFoodList = document.getElementById('customFoodList');
const favoriteFoodQuickList = document.getElementById('favoriteFoodQuickList');
const selectedFoodPanel = document.getElementById('selectedFoodPanel');
const exportWeekPrimaryBtn = document.getElementById('exportWeekPrimaryBtn');
const exportWeekSecondaryBtn = document.getElementById('exportWeekSecondaryBtn');
const exportDurationBtn = document.getElementById('exportDurationBtn');
const exportFocusBtn = document.getElementById('exportFocusBtn');
const exportBodyweightBtn = document.getElementById('exportBodyweightBtn');
const progressDateInput = document.getElementById('progressDateInput');
const progressWeightInput = document.getElementById('progressWeightInput');
const progressPhotoInput = document.getElementById('progressPhotoInput');
const progressPhotoPreview = document.getElementById('progressPhotoPreview');
const progressWeekBadge = document.getElementById('progressWeekBadge');
const progressEntryTitle = document.getElementById('progressEntryTitle');
const progressEntryMeta = document.getElementById('progressEntryMeta');
const progressTimeline = document.getElementById('progressTimeline');
const progressEmpty = document.getElementById('progressEmpty');
const saveProgressEntryBtn = document.getElementById('saveProgressEntryBtn');
const analyzeProgressBtn = document.getElementById('analyzeProgressBtn');
const visionApiKeyInput = document.getElementById('visionApiKeyInput');
const visionModelSelect = document.getElementById('visionModelSelect');
const saveVisionSettingsBtn = document.getElementById('saveVisionSettingsBtn');
const visionStatus = document.getElementById('visionStatus');
const routineDayTabs = document.getElementById('routineDayTabs');
const routineOptionSelect = document.getElementById('routineOptionSelect');
const routineOptionNameInput = document.getElementById('routineOptionName');
const routineList = document.getElementById('routineList');
const routineEmpty = document.getElementById('routineEmpty');
const addRoutineExerciseBtn = document.getElementById('addRoutineExerciseBtn');
const addRoutineOptionBtn = document.getElementById('addRoutineOptionBtn');
const removeRoutineOptionBtn = document.getElementById('removeRoutineOptionBtn');
const saveRoutineDayBtn = document.getElementById('saveRoutineDayBtn');
const downloadRoutinesBtn = document.getElementById('downloadRoutinesBtn');
const routineSaveHint = document.getElementById('routineSaveHint');
const exportBtn = document.getElementById('exportData');
const importInput = document.getElementById('importData');
const syncUrlInput = document.getElementById('syncUrl');
const syncSheetIdInput = document.getElementById('syncSheetId');
const syncTokenInput = document.getElementById('syncToken');
const syncAutoInput = document.getElementById('syncAuto');
const syncAutoPullInput = document.getElementById('syncAutoPull');
const syncNowBtn = document.getElementById('syncNow');
const syncAllBtn = document.getElementById('syncAll');
const syncPullBtn = document.getElementById('syncPull');
const syncTestBtn = document.getElementById('syncTest');
const syncStatus = document.getElementById('syncStatus');

const statExercises = document.getElementById('statExercises');
const statSets = document.getElementById('statSets');
const statVolume = document.getElementById('statVolume');

const exerciseTemplate = document.getElementById('exerciseTemplate');
const setRowTemplate = document.getElementById('setRowTemplate');
const targetSetRowTemplate = document.getElementById('targetSetRowTemplate');
const routineTemplate = document.getElementById('routineTemplate');

const state = {
  date: '',
  sessionName: '',
  bodyweight: '',
  startTime: '',
  endTime: '',
  dayRating: '',
  nutrition: {
    calories: '',
    protein: '',
    fat: '',
    carbs: '',
    steps: '',
    bedTime: '',
    wakeTime: '',
    mealEntries: []
  },
  updatedAt: 0,
  targetHistory: [],
  exercises: []
};
const sessionProtectedDates = new Set();

const ROUTINE_DAYS = [
  { key: 'monday', label: 'Maandag', index: 1 },
  { key: 'tuesday', label: 'Dinsdag', index: 2 },
  { key: 'wednesday', label: 'Woensdag', index: 3 },
  { key: 'thursday', label: 'Donderdag', index: 4 },
  { key: 'friday', label: 'Vrijdag', index: 5 },
  { key: 'saturday', label: 'Zaterdag', index: 6 },
  { key: 'sunday', label: 'Zondag', index: 0 }
];

function createEmptyNutrition() {
  return {
    calories: '',
    protein: '',
    fat: '',
    carbs: '',
    steps: '',
    bedTime: '',
    wakeTime: '',
    mealEntries: []
  };
}

function normalizeNutritionData(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  return {
    calories: source.calories ?? source.kcal ?? '',
    protein: source.protein ?? source.proteins ?? source.eiwitten ?? '',
    fat: source.fat ?? source.fats ?? source.vetten ?? '',
    carbs: source.carbs ?? source.carbohydrates ?? source.koolhydraten ?? '',
    steps: source.steps ?? source.stepCount ?? '',
    bedTime: source.bedTime ?? source.bedtime ?? '',
    wakeTime: source.wakeTime ?? source.waketime ?? source.wakeUpTime ?? '',
    mealEntries: Array.isArray(source.mealEntries) ? source.mealEntries.map(normalizeMealEntry).filter(Boolean) : []
  };
}

function mergeNutritionData(primary, fallback) {
  const preferred = normalizeNutritionData(primary);
  const backup = normalizeNutritionData(fallback);
  return {
    calories: String(preferred.calories ?? '').trim() !== '' ? preferred.calories : backup.calories,
    protein: String(preferred.protein ?? '').trim() !== '' ? preferred.protein : backup.protein,
    fat: String(preferred.fat ?? '').trim() !== '' ? preferred.fat : backup.fat,
    carbs: String(preferred.carbs ?? '').trim() !== '' ? preferred.carbs : backup.carbs,
    steps: String(preferred.steps ?? '').trim() !== '' ? preferred.steps : backup.steps,
    bedTime: String(preferred.bedTime ?? '').trim() !== '' ? preferred.bedTime : backup.bedTime,
    wakeTime: String(preferred.wakeTime ?? '').trim() !== '' ? preferred.wakeTime : backup.wakeTime,
    mealEntries: preferred.mealEntries.length ? preferred.mealEntries : backup.mealEntries
  };
}

const MEAL_GROUPS = [
  ['breakfast', 'Ontbijt'], ['morningSnack', 'Ochtendsnack'], ['lunch', 'Lunch'],
  ['afternoonSnack', 'Middagsnack'], ['dinner', 'Avondeten'], ['eveningSnack', 'Avondsnack']
];
const NUTRIENT_KEYS = ['calories', 'protein', 'fat', 'carbs', 'fiber', 'salt', 'sugar', 'saturatedFat', 'sodium', 'calcium', 'iron', 'potassium', 'magnesium', 'vitaminC'];

function cleanNumber(value) {
  const number = Number(String(value ?? '').replace(',', '.'));
  return Number.isFinite(number) && number >= 0 ? number : 0;
}

function normalizeNutrients(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  return NUTRIENT_KEYS.reduce((result, key) => {
    result[key] = cleanNumber(source[key]);
    return result;
  }, {});
}

function normalizeMealEntry(raw) {
  if (!raw || typeof raw !== 'object') return null;
  return {
    id: raw.id || uid(), meal: MEAL_GROUPS.some(([key]) => key === raw.meal) ? raw.meal : 'breakfast',
    name: String(raw.name || 'Snelle invoer'), brand: String(raw.brand || ''), source: String(raw.source || 'quick'),
    barcode: String(raw.barcode || ''), amount: cleanNumber(raw.amount || 100), unit: raw.unit === 'ml' ? 'ml' : 'g',
    basisAmount: cleanNumber(raw.basisAmount || 100) || 100,
    nutrients: normalizeNutrients(raw.nutrients), directTotals: !!raw.directTotals
  };
}

function normalizeRatingValue(value) {
  if (value === '' || value === null || value === undefined) return '';
  const num = Number(value);
  if (!Number.isFinite(num)) return '';
  return Math.min(10, Math.max(0, num));
}

function createRoutineOption(dayKey = '', index = 1) {
  const label = getRoutineDayLabel(dayKey);
  return {
    id: uid(),
    name: dayKey ? `${label} - optie ${index}` : `Optie ${index}`,
    exercises: []
  };
}

function normalizeRoutineExercise(item) {
  return {
    id: item?.id || uid(),
    name: String(item?.name || '').trim(),
    notes: String(item?.notes || '').trim(),
    targetNote: String(item?.targetNote || '').trim(),
    primaryGroup: sanitizeMuscleGroup(item?.primaryGroup) || sanitizeMuscleGroup(item?.primary) || '',
    secondaryGroups: normalizeSecondaryGroups(
      item?.secondaryGroups ?? item?.secondaryGroup ?? item?.secondary,
      sanitizeMuscleGroup(item?.primaryGroup) || sanitizeMuscleGroup(item?.primary) || ''
    ),
    weightMode: item?.weightMode === 'percentage' ? 'percentage' : 'fixed',
    roundingIncrement: Number(item?.roundingIncrement) === 1.25 ? 1.25 : 2.5,
    plannedSets: Array.isArray(item?.plannedSets) ? item.plannedSets.map(normalizeRoutinePlannedSet) : []
  };
}

function normalizeRoutinePlannedSet(set) {
  return {
    id: String(set?.id || uid()),
    reps: set?.reps ?? '',
    weight: set?.weight ?? '',
    percentage: set?.percentage ?? ''
  };
}

function normalizeExerciseRoutineLink(link) {
  if (!link || typeof link !== 'object') return null;
  const dayKey = ROUTINE_DAYS.some(day => day.key === link.dayKey) ? link.dayKey : '';
  if (!dayKey || !link.optionId || !link.routineExerciseId) return null;
  return {
    dayKey,
    optionId: String(link.optionId),
    routineExerciseId: String(link.routineExerciseId),
    optionName: String(link.optionName || '')
  };
}

function normalizeRoutineTargetSnapshot(target) {
  if (!target || typeof target !== 'object') return null;
  return {
    weightMode: target.weightMode === 'percentage' ? 'percentage' : 'fixed',
    roundingIncrement: Number(target.roundingIncrement) === 1.25 ? 1.25 : 2.5,
    note: String(target.targetNote ?? target.note ?? '').trim(),
    plannedSets: Array.isArray(target.plannedSets) ? target.plannedSets.map(normalizeRoutinePlannedSet) : []
  };
}

const syncState = {
  url: '',
  sheetId: '',
  token: '',
  auto: false,
  pullOnLoad: true,
  debounceId: null,
  dirty: false,
  lastLocalChange: 0,
  lastChangedDate: '',
  lastChangedScope: 'day',
  lastPull: 0,
  pullInFlight: false,
  pushInFlight: false,
  autoPullIntervalId: null
};

const AUTO_PULL_INTERVAL_MS = 10000;
const AUTO_PULL_MIN_GAP_MS = 8000;
const AUTO_PULL_DIRTY_GRACE_MS = 1500;

function setActivePage(page, options = {}) {
  const nextPage = page === 'log' || page === 'nutrition' || page === 'dashboard' || page === 'routines' || page === 'progress' || page === 'story' ? page : 'story';
  if (storyPage) storyPage.classList.toggle('active', nextPage === 'story');
  if (logPage) logPage.classList.toggle('active', nextPage === 'log');
  if (nutritionPage) nutritionPage.classList.toggle('active', nextPage === 'nutrition');
  if (dashboardPage) dashboardPage.classList.toggle('active', nextPage === 'dashboard');
  if (progressPage) progressPage.classList.toggle('active', nextPage === 'progress');
  if (routinesPage) routinesPage.classList.toggle('active', nextPage === 'routines');
  if (pageStoryBtn) pageStoryBtn.classList.toggle('active', nextPage === 'story');
  if (pageLogBtn) pageLogBtn.classList.toggle('active', nextPage === 'log');
  if (pageNutritionBtn) pageNutritionBtn.classList.toggle('active', nextPage === 'nutrition');
  if (pageDashboardBtn) pageDashboardBtn.classList.toggle('active', nextPage === 'dashboard');
  if (pageProgressBtn) pageProgressBtn.classList.toggle('active', nextPage === 'progress');
  if (pageRoutinesBtn) pageRoutinesBtn.classList.toggle('active', nextPage === 'routines');
  if (!options.skipPersist) {
    localStorage.setItem(UI_PAGE_KEY, nextPage);
  }
  if (!options.skipScroll) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function getPreferredPage() {
  return 'story';
}

function todayISO() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function loadAll() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    const normalized = normalizeAllData(parsed);
    const before = JSON.stringify(parsed);
    const after = JSON.stringify(normalized);
    if (before !== after) {
      saveAll(normalized);
    }
    return normalized;
  } catch {
    return {};
  }
}

function saveAll(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function loadCustomExerciseLibrary() {
  const raw = localStorage.getItem(EXERCISE_LIBRARY_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map(item => normalizeExerciseProfile({
        name: item?.name,
        primary: item?.primary,
        secondaryGroups: item?.secondaryGroups ?? item?.secondary,
        nextTarget: item?.nextTarget,
        trainingMax: item?.trainingMax,
        splitTrainingMax: item?.splitTrainingMax,
        leftTrainingMax: item?.leftTrainingMax,
        rightTrainingMax: item?.rightTrainingMax
      }))
      .filter(item => item.name);
  } catch {
    return [];
  }
}

function saveCustomExerciseLibrary(items) {
  const normalized = (items || [])
    .map(item => normalizeExerciseProfile(item))
    .filter(item => item.name);
  localStorage.setItem(EXERCISE_LIBRARY_KEY, JSON.stringify(normalized));
}

function persistCustomExerciseLibrary(items) {
  saveCustomExerciseLibrary(items);
  syncState.dirty = true;
  syncState.lastLocalChange = Date.now();
  syncState.lastChangedDate = state.date;
  syncState.lastChangedScope = 'meta';
  scheduleAutoSync();
  emitCloudChange('meta');
}

function normalizeProgressEntries(entries) {
  if (!Array.isArray(entries)) return [];
  return entries
    .map(entry => {
      const date = normalizeDateValue(entry?.date);
      if (!date) return null;
      return {
        id: String(entry?.id || uid()),
        date,
        bodyweight: entry?.bodyweight ?? '',
        imageData: typeof entry?.imageData === 'string' ? entry.imageData : '',
        aiSummary: typeof entry?.aiSummary === 'string' ? entry.aiSummary : '',
        aiHeadline: typeof entry?.aiHeadline === 'string' ? entry.aiHeadline : '',
        aiObservations: Array.isArray(entry?.aiObservations) ? entry.aiObservations.map(item => String(item || '').trim()).filter(Boolean) : [],
        aiVerdict: typeof entry?.aiVerdict === 'string' ? entry.aiVerdict : '',
        analyzedAt: Number(entry?.analyzedAt) || 0,
        updatedAt: Number(entry?.updatedAt) || 0
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.date.localeCompare(b.date));
}

function loadLegacyProgressEntries() {
  const raw = localStorage.getItem(PROGRESS_ENTRIES_KEY);
  if (!raw) return [];
  try {
    return normalizeProgressEntries(JSON.parse(raw));
  } catch {
    return [];
  }
}

let progressEntriesCache = null;
let progressStorageReady;
let progressWriteQueue = Promise.resolve();

function openProgressStorage() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('fitnessLog.progress', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('progress');
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error('Sluit andere geopende tabbladen van het fitnesslogboek en probeer opnieuw.'));
    request.onsuccess = () => resolve(request.result);
  });
}

async function accessProgressStorage(entries) {
  const db = await openProgressStorage();
  try {
    return await new Promise((resolve, reject) => {
      const writing = entries !== undefined;
      const transaction = db.transaction('progress', writing ? 'readwrite' : 'readonly');
      const store = transaction.objectStore('progress');
      const request = writing ? store.put(entries, 'entries') : store.get('entries');
      transaction.oncomplete = () => resolve(request.result);
      transaction.onabort = () => reject(transaction.error || request.error || new Error('Foto-opslag afgebroken.'));
    });
  } finally {
    db.close();
  }
}

function initializeProgressStorage() {
  if (!progressStorageReady) {
    progressStorageReady = (async () => {
      const stored = await accessProgressStorage();
      const entries = normalizeProgressEntries(stored ?? loadLegacyProgressEntries());
      if (stored === undefined && entries.length) {
        await accessProgressStorage(entries);
      }
      // Free the old photo space only after the new copy is committed.
      if (stored !== undefined || entries.length) localStorage.removeItem(PROGRESS_ENTRIES_KEY);
      progressEntriesCache = entries;
    })().catch(error => {
      progressStorageReady = null;
      throw error;
    });
  }
  return progressStorageReady;
}

function loadProgressEntries() {
  return (progressEntriesCache ?? loadLegacyProgressEntries()).slice();
}

function saveProgressEntries(entries) {
  const operation = progressWriteQueue.then(async () => {
    await initializeProgressStorage();
    const normalized = normalizeProgressEntries(typeof entries === 'function' ? entries(loadProgressEntries()) : entries);
    await accessProgressStorage(normalized);
    progressEntriesCache = normalized;
  });
  progressWriteQueue = operation.catch(() => {});
  return operation;
}

function loadVisionSettings() {
  const raw = localStorage.getItem(VISION_SETTINGS_KEY);
  if (!raw) return { apiKey: '', model: 'gpt-4.1-mini' };
  try {
    const parsed = JSON.parse(raw);
    return {
      apiKey: String(parsed?.apiKey || '').trim(),
      model: String(parsed?.model || 'gpt-4.1-mini').trim() || 'gpt-4.1-mini'
    };
  } catch {
    return { apiKey: '', model: 'gpt-4.1-mini' };
  }
}

function saveVisionSettings(settings) {
  localStorage.setItem(VISION_SETTINGS_KEY, JSON.stringify({
    apiKey: String(settings?.apiKey || '').trim(),
    model: String(settings?.model || 'gpt-4.1-mini').trim() || 'gpt-4.1-mini'
  }));
}

function createEmptyRoutines() {
  return ROUTINE_DAYS.reduce((acc, day) => {
    acc[day.key] = [];
    return acc;
  }, {});
}

function normalizeRoutineState(data) {
  const normalized = createEmptyRoutines();
  if (!data || typeof data !== 'object') return normalized;

  ROUTINE_DAYS.forEach(day => {
    const rawValue = data[day.key];
    const list = Array.isArray(rawValue) ? rawValue : [];
    const isOptionShape = list.some(item => Array.isArray(item?.exercises));

    if (isOptionShape) {
      normalized[day.key] = list.map((option, index) => ({
        id: option?.id || uid(),
        name: String(option?.name || '').trim() || createRoutineOption(day.key, index + 1).name,
        exercises: Array.isArray(option?.exercises)
          ? option.exercises.map(normalizeRoutineExercise)
          : []
      }));
      return;
    }

    if (list.length) {
      normalized[day.key] = [{
        id: uid(),
        name: createRoutineOption(day.key, 1).name,
        exercises: list.map(normalizeRoutineExercise)
      }];
    }
  });

  return normalized;
}

function loadRoutines() {
  const raw = localStorage.getItem(ROUTINES_KEY);
  if (!raw) return createEmptyRoutines();
  try {
    return normalizeRoutineState(JSON.parse(raw));
  } catch {
    return createEmptyRoutines();
  }
}

function saveRoutines(routines) {
  localStorage.setItem(ROUTINES_KEY, JSON.stringify(normalizeRoutineState(routines)));
}

function isDriveCloudConfigured() {
  const raw = localStorage.getItem(DB_CONFIG_KEY);
  if (!raw) return false;
  try {
    const parsed = JSON.parse(raw);
    return !!(parsed?.provider === 'drive'
      && String(parsed?.clientId || '').trim());
  } catch {
    return false;
  }
}

function emitCloudChange(scope) {
  if (window.__fitnessApplyingRemote) return;
  window.dispatchEvent(new CustomEvent('fitness:data-changed', {
    detail: {
      scope,
      date: state.date,
      updatedAt: state.updatedAt || Date.now()
    }
  }));
}

function getRoutineDayKeyFromDate(value) {
  const date = parseDate(value) || new Date();
  const match = ROUTINE_DAYS.find(day => day.index === date.getDay());
  return match?.key || 'monday';
}

function getRoutineDayLabel(dayKey) {
  return ROUTINE_DAYS.find(day => day.key === dayKey)?.label || 'Dag';
}

function loadRoutineOptionSelectionMap() {
  try {
    const parsed = JSON.parse(localStorage.getItem(ROUTINE_OPTION_UI_KEY) || '{}');
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveRoutineOptionSelectionMap(map) {
  localStorage.setItem(ROUTINE_OPTION_UI_KEY, JSON.stringify(map || {}));
}

function getStoredRoutineOptionId(dayKey, routines = loadRoutines()) {
  const options = routines?.[dayKey] || [];
  if (!options.length) return '';
  const selectionMap = loadRoutineOptionSelectionMap();
  const selected = selectionMap?.[dayKey] || '';
  if (options.some(option => option.id === selected)) return selected;
  return options[0]?.id || '';
}

function setStoredRoutineOptionId(dayKey, optionId) {
  const selectionMap = loadRoutineOptionSelectionMap();
  if (!optionId) delete selectionMap[dayKey];
  else selectionMap[dayKey] = optionId;
  saveRoutineOptionSelectionMap(selectionMap);
}

function populateRoutineSourceDaySelect() {
  if (!routineSourceDaySelect || routineSourceDaySelect.options.length) return;
  ROUTINE_DAYS.forEach(day => {
    const option = document.createElement('option');
    option.value = day.key;
    option.textContent = day.label;
    routineSourceDaySelect.appendChild(option);
  });
}

function getSelectedRoutineSourceDay() {
  populateRoutineSourceDaySelect();
  const selected = routineSourceDaySelect?.value || '';
  if (ROUTINE_DAYS.some(day => day.key === selected)) return selected;
  return getRoutineDayKeyFromDate(state.date || todayISO());
}

function populateRoutineSourceOptionSelect(routines, dayKey, preferredOptionId = '') {
  if (!routineSourceOptionSelect) return '';
  const options = routines?.[dayKey] || [];
  routineSourceOptionSelect.innerHTML = '';

  if (!options.length) {
    const option = document.createElement('option');
    option.value = '';
    option.textContent = 'Geen vaste optie';
    routineSourceOptionSelect.appendChild(option);
    routineSourceOptionSelect.disabled = true;
    routineSourceOptionSelect.value = '';
    return '';
  }

  options.forEach(optionData => {
    const option = document.createElement('option');
    option.value = optionData.id;
    option.textContent = optionData.name || 'Optie';
    routineSourceOptionSelect.appendChild(option);
  });

  routineSourceOptionSelect.disabled = false;
  const selected = options.some(option => option.id === preferredOptionId)
    ? preferredOptionId
    : options[0]?.id || '';
  routineSourceOptionSelect.value = selected;
  return selected;
}

function getSelectedRoutineSourceOptionId(routines = loadRoutines(), dayKey = getSelectedRoutineSourceDay()) {
  const options = routines?.[dayKey] || [];
  if (!options.length) return '';
  const selected = routineSourceOptionSelect?.value || '';
  if (options.some(option => option.id === selected)) return selected;
  return options[0]?.id || '';
}

function updateRoutineApplyButton(options = {}) {
  populateRoutineSourceDaySelect();
  const routines = options.routines || loadRoutines();
  const targetKey = options.syncSelect === true
    ? getRoutineDayKeyFromDate(state.date || todayISO())
    : getSelectedRoutineSourceDay();

  if (routineSourceDaySelect) {
    routineSourceDaySelect.value = targetKey;
  }
  const selectedOptionId = populateRoutineSourceOptionSelect(
    routines,
    targetKey,
    options.optionId || getSelectedRoutineSourceOptionId(routines, targetKey)
  );
  if (!addRoutineToDayBtn) return;
  const label = getRoutineDayLabel(targetKey).toLowerCase();
  const optionName = (routines[targetKey] || []).find(option => option.id === selectedOptionId)?.name || '';
  addRoutineToDayBtn.textContent = optionName
    ? `Voeg ${optionName} van ${label} toe`
    : `Voeg vaste oefeningen van ${label} toe`;
}

function mergeTargetHistory(...lists) {
  const records = new Map();
  lists.forEach(list => {
    if (!Array.isArray(list)) return;
    list.forEach(record => {
      if (record && typeof record === 'object' && record.id && Array.isArray(record.sets)) {
        records.set(record.id, record);
      }
    });
  });
  return Array.from(records.values()).sort((a, b) => Number(a.savedAt) - Number(b.savedAt));
}

function recordTargetHistory(exercise, details) {
  state.targetHistory = mergeTargetHistory(state.targetHistory, [{
    id: uid(),
    exerciseId: exercise.id,
    name: exercise.name,
    sessionName: state.sessionName,
    savedAt: Date.now(),
    ...JSON.parse(JSON.stringify(details))
  }]);
}

function buildTmPlanRecord(exercise, target, trainingMaxes, source) {
  return {
    name: exercise.name,
    exerciseId: exercise.id,
    mode: 'percentage',
    routine: exercise.routineLink?.optionName || '',
    note: target.note || '',
    roundingIncrement: target.roundingIncrement,
    trainingMaxes,
    source,
    sets: target.plannedSets.filter(set => hasInputValue(set.percentage)).map(set => {
      const calculate = tm => calculateRoutinePercentageWeight(tm, set.percentage, target.roundingIncrement);
      return trainingMaxes.split
        ? { ...set, reps: '', weight: '', leftReps: set.reps, rightReps: set.reps, leftWeight: calculate(trainingMaxes.left), rightWeight: calculate(trainingMaxes.right) }
        : { ...set, weight: calculate(trainingMaxes.single) };
    })
  };
}

function normalizeAllData(data) {
  if (!data || typeof data !== 'object') return {};
  const normalized = {};

  Object.entries(data).forEach(([rawDate, rawDay]) => {
    const date = normalizeDateValue(rawDate);
    if (!date) return;

    const day = rawDay && typeof rawDay === 'object' ? rawDay : {};
    const sourceExercises = Array.isArray(day.exercises) ? day.exercises : [];

    const mappedExercises = sourceExercises.map(ex => ({
      id: ex?.id || uid(),
      name: ex?.name || '',
      notes: ex?.notes || '',
      rating: normalizeRatingValue(ex?.rating),
      primaryGroup: sanitizeMuscleGroup(ex?.primaryGroup) || '',
      secondaryGroups: normalizeSecondaryGroups(ex?.secondaryGroups ?? ex?.secondaryGroup, sanitizeMuscleGroup(ex?.primaryGroup) || ''),
      routineLink: normalizeExerciseRoutineLink(ex?.routineLink),
      routineTargetSnapshot: normalizeRoutineTargetSnapshot(ex?.routineTargetSnapshot),
      splitWeightMode: !!ex?.splitWeightMode || (Array.isArray(ex?.sets) && ex.sets.some(set => (set?.weightMode === 'split') || (set?.leftWeight ?? '') !== '' || (set?.rightWeight ?? '') !== '')),
      sets: Array.isArray(ex?.sets)
        ? ex.sets.map(set => ({
          id: set?.id || uid(),
          reps: set?.reps ?? '',
          leftReps: set?.leftReps ?? '',
          rightReps: set?.rightReps ?? '',
          weight: set?.weight ?? '',
          leftWeight: set?.leftWeight ?? '',
          rightWeight: set?.rightWeight ?? '',
          weightMode: set?.weightMode || (((set?.leftWeight ?? '') !== '' || (set?.rightWeight ?? '') !== '') ? 'split' : 'single'),
          rpe: set?.rpe ?? '',
          done: !!set?.done
        }))
        : []
    }));

    if (!normalized[date]) {
      normalized[date] = {
        sessionName: day.sessionName || '',
        bodyweight: day.bodyweight ?? '',
        startTime: typeof day.startTime === 'string' ? day.startTime : '',
        endTime: typeof day.endTime === 'string' ? day.endTime : '',
        dayRating: normalizeRatingValue(day?.dayRating ?? day?.rating),
        nutrition: normalizeNutritionData(day?.nutrition || day),
        updatedAt: Number(day.updatedAt) || 0,
        targetHistory: [],
        exercises: []
      };
    }
    if (!normalized[date].sessionName && day.sessionName) {
      normalized[date].sessionName = day.sessionName;
    }
    if ((normalized[date].bodyweight === '' || normalized[date].bodyweight === undefined) && day.bodyweight !== undefined) {
      normalized[date].bodyweight = day.bodyweight;
    }
    if (!normalized[date].startTime && day.startTime) {
      normalized[date].startTime = day.startTime;
    }
    if (!normalized[date].endTime && day.endTime) {
      normalized[date].endTime = day.endTime;
    }
    if (normalized[date].dayRating === '' && day?.dayRating !== undefined) {
      normalized[date].dayRating = normalizeRatingValue(day.dayRating);
    }
    normalized[date].nutrition = mergeNutritionData(normalized[date].nutrition, day?.nutrition || day);
    normalized[date].targetHistory = mergeTargetHistory(normalized[date].targetHistory, day.targetHistory);
    if ((Number(day.updatedAt) || 0) > (Number(normalized[date].updatedAt) || 0)) {
      normalized[date].updatedAt = Number(day.updatedAt) || 0;
    }
    normalized[date].exercises.push(...mappedExercises);
  });

  return normalized;
}

function cloneState() {
  return JSON.parse(JSON.stringify({
    sessionName: state.sessionName,
    bodyweight: state.bodyweight,
    startTime: state.startTime,
    endTime: state.endTime,
    dayRating: state.dayRating,
    nutrition: state.nutrition,
    updatedAt: state.updatedAt || 0,
    targetHistory: state.targetHistory,
    exercises: state.exercises
  }));
}

function loadDay(date) {
  const all = loadAll();
  const day = all[date];
  state.date = date;
  state.sessionName = day?.sessionName || '';
  state.bodyweight = day?.bodyweight ?? '';
  state.startTime = day?.startTime || '';
  state.endTime = day?.endTime || '';
  state.dayRating = normalizeRatingValue(day?.dayRating ?? day?.rating);
  state.nutrition = normalizeNutritionData(day?.nutrition || day);
  state.updatedAt = Number(day?.updatedAt) || 0;
  state.targetHistory = mergeTargetHistory(day?.targetHistory);
  state.exercises = (day?.exercises || []).map(ex => ({
      id: ex.id || uid(),
      name: ex.name || '',
      notes: ex.notes || '',
      rating: normalizeRatingValue(ex.rating),
      primaryGroup: sanitizeMuscleGroup(ex.primaryGroup) || '',
    secondaryGroups: normalizeSecondaryGroups(ex.secondaryGroups ?? ex.secondaryGroup, sanitizeMuscleGroup(ex.primaryGroup) || ''),
    routineLink: normalizeExerciseRoutineLink(ex.routineLink),
    routineTargetSnapshot: normalizeRoutineTargetSnapshot(ex.routineTargetSnapshot),
    splitWeightMode: !!ex.splitWeightMode || (Array.isArray(ex.sets) && ex.sets.some(set => (set?.weightMode === 'split') || (set?.leftWeight ?? '') !== '' || (set?.rightWeight ?? '') !== '')),
    sets: (ex.sets || []).map(set => ({
      id: set.id || uid(),
      reps: set.reps ?? '',
      leftReps: set.leftReps ?? '',
      rightReps: set.rightReps ?? '',
      weight: set.weight ?? '',
      leftWeight: set.leftWeight ?? '',
      rightWeight: set.rightWeight ?? '',
      weightMode: set.weightMode || (((set.leftWeight ?? '') !== '' || (set.rightWeight ?? '') !== '') ? 'split' : 'single'),
      rpe: set.rpe ?? '',
      done: !!set.done
    }))
  }));

  sessionNameInput.value = state.sessionName;
  if (bodyweightInput) bodyweightInput.value = state.bodyweight === '' ? '' : state.bodyweight;
  if (startTimeInput) startTimeInput.value = state.startTime || '';
  if (endTimeInput) endTimeInput.value = state.endTime || '';
  if (dayRatingInput) dayRatingInput.value = state.dayRating === '' ? '' : state.dayRating;
  if (nutritionDateInput) nutritionDateInput.value = state.date || '';
  if (nutritionCaloriesInput) nutritionCaloriesInput.value = state.nutrition.calories === '' ? '' : state.nutrition.calories;
  if (nutritionProteinInput) nutritionProteinInput.value = state.nutrition.protein === '' ? '' : state.nutrition.protein;
  if (nutritionFatInput) nutritionFatInput.value = state.nutrition.fat === '' ? '' : state.nutrition.fat;
  if (nutritionCarbsInput) nutritionCarbsInput.value = state.nutrition.carbs === '' ? '' : state.nutrition.carbs;
  if (nutritionStepsInput) nutritionStepsInput.value = state.nutrition.steps === '' ? '' : state.nutrition.steps;
  if (nutritionBedTimeInput) nutritionBedTimeInput.value = state.nutrition.bedTime || '';
  if (nutritionWakeTimeInput) nutritionWakeTimeInput.value = state.nutrition.wakeTime || '';
  updateRoutineApplyButton({ syncSelect: true });
  renderNutritionPage();
}

function switchToDate(nextDate) {
  const normalizedDate = normalizeDateValue(nextDate);
  if (!normalizedDate) return;
  persist();
  if (dateInput) dateInput.value = normalizedDate;
  if (nutritionDateInput) nutritionDateInput.value = normalizedDate;
  loadDay(normalizedDate);
  renderExercises();
  refreshProgress();
}

function persist() {
  state.updatedAt = Date.now();
  const all = loadAll();
  all[state.date] = cloneState();
  saveAll(all);
  refreshProgress();
  if (state.date) sessionProtectedDates.add(state.date);
  syncState.dirty = true;
  syncState.lastLocalChange = Date.now();
  syncState.lastChangedDate = state.date;
  syncState.lastChangedScope = 'day';
  scheduleAutoSync();
  emitCloudChange('day');
}

function markAllDataChanged(scope = 'all', changedDate = state.date) {
  syncState.dirty = true;
  syncState.lastLocalChange = Date.now();
  syncState.lastChangedDate = changedDate;
  syncState.lastChangedScope = scope;
  scheduleAutoSync();
  emitCloudChange(scope);
}

function createEmptyDay() {
  return {
    sessionName: '',
    bodyweight: '',
    startTime: '',
    endTime: '',
    dayRating: '',
    nutrition: createEmptyNutrition(),
    updatedAt: 0,
    targetHistory: [],
    exercises: []
  };
}

function mergeDayData(sourceDay, targetDay) {
  const target = targetDay || createEmptyDay();
  const source = sourceDay || createEmptyDay();
  return {
    sessionName: target.sessionName || source.sessionName || '',
    bodyweight: target.bodyweight !== '' && target.bodyweight !== undefined && target.bodyweight !== null
      ? target.bodyweight
      : (source.bodyweight ?? ''),
    startTime: target.startTime || source.startTime || '',
    endTime: target.endTime || source.endTime || '',
    dayRating: target.dayRating !== '' && target.dayRating !== undefined && target.dayRating !== null
      ? normalizeRatingValue(target.dayRating)
      : normalizeRatingValue(source.dayRating),
    nutrition: mergeNutritionData(target.nutrition, source.nutrition),
    targetHistory: mergeTargetHistory(target.targetHistory, source.targetHistory),
    updatedAt: Date.now(),
    exercises: [
      ...(target.exercises || []),
      ...(source.exercises || []).map(exercise => ({
        ...exercise,
        id: uid(),
        sets: (exercise.sets || []).map(set => ({ ...set, id: uid() }))
      }))
    ]
  };
}

function moveCurrentLogToDate() {
  const sourceDate = state.date;
  const targetDate = normalizeDateValue(moveLogDateInput?.value || '');
  if (!sourceDate || !targetDate) {
    alert('Kies eerst een doeldatum.');
    return;
  }
  if (sourceDate === targetDate) {
    alert('De doeldatum is hetzelfde als de huidige datum.');
    return;
  }

  const all = loadAll();
  all[sourceDate] = cloneState();
  const sourceDay = all[sourceDate] || createEmptyDay();
  if (!hasDayExportContent(sourceDay)) {
    alert('Er staat geen logboekdata op de huidige datum om te verplaatsen.');
    return;
  }

  const targetDay = all[targetDate] || createEmptyDay();
  if (hasDayExportContent(targetDay)) {
    const merge = confirm(`${formatLongDate(targetDate)} bevat al logboekdata. Klik OK om samen te voegen, of Annuleren om niets te wijzigen.`);
    if (!merge) return;
    all[targetDate] = mergeDayData(sourceDay, targetDay);
  } else {
    all[targetDate] = {
      ...JSON.parse(JSON.stringify(sourceDay)),
      updatedAt: Date.now()
    };
  }

  delete all[sourceDate];
  saveAll(all);

  if (dateInput) dateInput.value = targetDate;
  loadDay(targetDate);
  renderExercises();
  renderRoutinePage();
  refreshProgress();
  sessionProtectedDates.delete(sourceDate);
  sessionProtectedDates.add(targetDate);
  markAllDataChanged('all', targetDate);
  flashButtonLabel(moveLogDateBtn, 'Verplaatst', 1200);
}

function addExercise() {
  const exercise = {
    id: uid(),
    name: '',
    notes: '',
    rating: '',
    primaryGroup: '',
    secondaryGroups: [],
    splitWeightMode: false,
    sets: [newSet()]
  };
  state.exercises.push(exercise);
  activeExerciseId = exercise.id;
  renderExercises();
  persist();
}

function newSet(seed) {
  const inferredMode = seed?.weightMode === 'split'
    || (seed?.weightMode !== 'single' && ((seed?.leftWeight ?? '') !== '' || (seed?.rightWeight ?? '') !== ''))
    ? 'split'
    : 'single';
  return {
    id: uid(),
    reps: seed?.reps ?? '',
    leftReps: seed?.leftReps ?? '',
    rightReps: seed?.rightReps ?? '',
    weight: seed?.weight ?? '',
    leftWeight: seed?.leftWeight ?? '',
    rightWeight: seed?.rightWeight ?? '',
    weightMode: inferredMode,
    rpe: seed?.rpe ?? '',
    done: false
  };
}

function normalizeTargetSet(seed) {
  const inferredMode = seed?.weightMode === 'split'
    || (seed?.weightMode !== 'single' && (
      (seed?.leftWeight ?? '') !== ''
      || (seed?.rightWeight ?? '') !== ''
      || (seed?.leftReps ?? '') !== ''
      || (seed?.rightReps ?? '') !== ''
    ))
    ? 'split'
    : 'single';
  return {
    id: String(seed?.id || uid()),
    reps: seed?.reps ?? '',
    leftReps: seed?.leftReps ?? '',
    rightReps: seed?.rightReps ?? '',
    weight: seed?.weight ?? '',
    leftWeight: seed?.leftWeight ?? '',
    rightWeight: seed?.rightWeight ?? '',
    weightMode: inferredMode
  };
}

function populateMuscleSelect(select, options) {
  if (!select) return;
  if (select.options.length) return;
  options.forEach(option => {
    const el = document.createElement('option');
    el.value = option;
    el.textContent = option;
    select.appendChild(el);
  });
}

function renderSecondaryPicker(container, selectedValues, primaryValue, inputClassName) {
  if (!container) return;
  const selected = new Set(normalizeSecondaryGroups(selectedValues, primaryValue));
  container.innerHTML = '';

  PRIMARY_GROUPS.forEach(group => {
    const chip = document.createElement('label');
    const isDisabled = group === primaryValue;
    chip.className = `secondary-chip${isDisabled ? ' disabled' : ''}`;

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.className = inputClassName;
    input.value = group;
    input.checked = selected.has(group);
    input.disabled = isDisabled;

    const text = document.createElement('span');
    text.textContent = group;

    chip.appendChild(input);
    chip.appendChild(text);
    container.appendChild(chip);
  });

  if (!PRIMARY_GROUPS.length) {
    const empty = document.createElement('span');
    empty.className = 'secondary-empty';
    empty.textContent = 'Geen secondary muscles beschikbaar.';
    container.appendChild(empty);
  }
}

function readSecondaryPickerValues(card, inputClassName, primaryValue) {
  return normalizeSecondaryGroups(
    Array.from(card.querySelectorAll(`.${inputClassName}:checked`)).map(input => input.value),
    primaryValue
  );
}

function normalizeExerciseName(value) {
  return String(value || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function isRoutineTmTarget(target) {
  const normalized = normalizeRoutineTargetSnapshot(target);
  return normalized?.weightMode === 'percentage'
    && normalized.plannedSets.some(set => hasInputValue(set.percentage));
}

function hasValidExerciseTrainingMax(profile) {
  if (!profile) return false;
  return profile.splitTrainingMax
    ? Number(profile.leftTrainingMax) > 0 && Number(profile.rightTrainingMax) > 0
    : Number(profile.trainingMax) > 0;
}

function isExerciseTmRoutineContext(context, exerciseName, profile = null) {
  if (!isRoutineTmTarget(context?.target)) return false;
  const exerciseProfile = profile || getAutoExerciseProfile(exerciseName, getExerciseCatalog(getCurrentDataSnapshot()));
  return hasValidExerciseTrainingMax(exerciseProfile);
}

function exerciseLogToTarget(exercise) {
  const sets = (exercise?.sets || []).filter(hasMeaningfulSetData);
  if (!sets.length) return null;
  const splitMode = !!exercise?.splitWeightMode || sets.some(set => usesSplitWeight(set, exercise));
  return normalizeExerciseTarget({
    mode: 'detailed',
    splitMode,
    targetSets: sets.map(set => ({
      reps: set.reps ?? '',
      leftReps: set.leftReps ?? '',
      rightReps: set.rightReps ?? '',
      weight: set.weight ?? '',
      leftWeight: set.leftWeight ?? '',
      rightWeight: set.rightWeight ?? '',
      weightMode: usesSplitWeight(set, exercise) ? 'split' : 'single'
    }))
  });
}

function findLatestExerciseWideTargetFallback(name, currentDate = state.date, all = getCurrentDataSnapshot()) {
  const key = normalizeExerciseName(name);
  if (!key) return null;
  const dates = Object.keys(all || {}).filter(date => !currentDate || date < currentDate).sort((a, b) => b.localeCompare(a));
  for (const date of dates) {
    const matches = (all[date]?.exercises || []).filter(exercise => normalizeExerciseName(exercise.name) === key);
    for (const exercise of matches) {
      const snapshot = normalizeRoutineTargetSnapshot(exercise.routineTargetSnapshot);
      if (snapshot?.weightMode === 'fixed' && snapshot.plannedSets.some(set => hasInputValue(set.reps) || hasInputValue(set.weight))) {
        return normalizeExerciseTarget({ ...routineFixedTargetToExerciseTarget(snapshot), updatedDate: date });
      }
      const performedTarget = exerciseLogToTarget(exercise);
      if (hasExerciseTarget(performedTarget)) return normalizeExerciseTarget({ ...performedTarget, updatedDate: date });
    }
  }
  return null;
}

function getExerciseWideTarget(profile, name, all = null) {
  const savedTarget = hasExerciseTarget(profile?.nextTarget) ? normalizeExerciseTarget(profile.nextTarget) : null;
  const latestTarget = findLatestExerciseWideTargetFallback(name, state.date, all || getCurrentDataSnapshot());
  if (!savedTarget) return latestTarget;
  if (!latestTarget) return savedTarget;
  if (!savedTarget.updatedDate || savedTarget.updatedDate < latestTarget.updatedDate) return latestTarget;
  return savedTarget;
}

function getCurrentDataSnapshot() {
  const all = loadAll();
  all[state.date] = cloneState();
  return all;
}

function getAutoExerciseProfile(name, catalog) {
  const cleanName = (name || '').trim();
  if (!cleanName) return null;
  const key = normalizeExerciseName(cleanName);
  const match = (catalog || []).find(item => normalizeExerciseName(item.name) === key);
  if (match) return match;

  return classifyExercise(cleanName);
}

function applyExerciseProfile(exercise, card, profile, catalog) {
  const nameInput = card?.querySelector('.exercise-name');
  const selectInput = card?.querySelector('.exercise-select');
  const primarySelect = card?.querySelector('.exercise-primary');
  const secondaryPicker = card?.querySelector('.exercise-secondary-picker');
  const nextTarget = getExerciseWideTarget(profile, profile?.name || exercise?.name);

  if (!profile) {
    exercise.primaryGroup = '';
    exercise.secondaryGroups = [];
    if (selectInput) selectInput.value = '';
    if (primarySelect) primarySelect.value = 'Automatisch';
    renderSecondaryPicker(secondaryPicker, [], '', 'exercise-secondary');
    renderNextTargetInputs(card, null, '');
    return { didPrefill: false };
  }

  exercise.name = profile.name;
  exercise.primaryGroup = profile.primary || '';
  exercise.secondaryGroups = normalizeSecondaryGroups(profile.secondaryGroups ?? profile.secondary, exercise.primaryGroup);
  const didPrefill = applyExerciseTargetIfNeeded(exercise, nextTarget);

  if (nameInput) nameInput.value = exercise.name;
  if (selectInput) {
    const exact = (catalog || []).find(item => normalizeExerciseName(item.name) === normalizeExerciseName(exercise.name));
    selectInput.value = exact ? exact.name : '';
  }
  if (primarySelect) primarySelect.value = exercise.primaryGroup || 'Automatisch';
  renderSecondaryPicker(secondaryPicker, exercise.secondaryGroups, exercise.primaryGroup, 'exercise-secondary');
  renderNextTargetInputs(card, nextTarget, profile.trainingMax);
  return { didPrefill };
}

function populateExerciseSelect(select, catalog, currentName) {
  if (!select) return;
  select.innerHTML = '';

  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Kies oefening uit lijst';
  select.appendChild(placeholder);

  catalog.forEach(item => {
    const option = document.createElement('option');
    option.value = item.name;
    option.textContent = item.name;
    select.appendChild(option);
  });

  const exact = getAutoExerciseProfile(currentName, catalog);
  select.value = exact && catalog.some(item => normalizeExerciseName(item.name) === normalizeExerciseName(currentName))
    ? exact.name
    : '';
}

function buildExerciseProfileFromExercise(exercise) {
  const name = (exercise?.name || '').trim();
  if (!name) return null;
  const { primary, secondaryGroups } = resolveExerciseMuscles(exercise);
  return normalizeExerciseProfile({ name, primary, secondaryGroups });
}

function saveExerciseProfileToLibrary(exercise) {
  const profile = buildExerciseProfileFromExercise(exercise);
  if (!profile) return false;

  const key = normalizeExerciseName(profile.name);
  const currentLibrary = loadCustomExerciseLibrary();
  const existing = currentLibrary.find(item => normalizeExerciseName(item.name) === key);
  if (existing?.nextTarget) {
    profile.nextTarget = normalizeExerciseTarget(existing.nextTarget);
  }
  if (hasInputValue(existing?.trainingMax)) profile.trainingMax = existing.trainingMax;
  profile.splitTrainingMax = !!existing?.splitTrainingMax;
  profile.leftTrainingMax = existing?.leftTrainingMax ?? '';
  profile.rightTrainingMax = existing?.rightTrainingMax ?? '';
  const library = currentLibrary.filter(item => normalizeExerciseName(item.name) !== key);

  library.push(profile);
  library.sort((a, b) => a.name.localeCompare(b.name, 'nl-NL'));
  persistCustomExerciseLibrary(library);
  return true;
}

function upsertExerciseLibraryProfile(profile) {
  const normalized = normalizeExerciseProfile(profile);
  if (!normalized.name) return false;
  const key = normalizeExerciseName(normalized.name);
  const library = loadCustomExerciseLibrary().filter(item => normalizeExerciseName(item.name) !== key);
  library.push(normalized);
  library.sort((a, b) => a.name.localeCompare(b.name, 'nl-NL'));
  persistCustomExerciseLibrary(library);
  return true;
}

function saveExerciseNextTarget(exercise, card) {
  if (!exercise || !card) return { ok: false, message: 'Geen oefening gevonden.' };
  const name = String(exercise.name || '').trim();
  if (!name) return { ok: false, message: 'Geef eerst een naam aan je oefening.' };

  const routineContext = resolveExerciseRoutineContext(exercise);
  if (isExerciseTmRoutineContext(routineContext, name)) {
    return saveLinkedRoutineExerciseTarget(exercise, card, routineContext);
  }

  const target = normalizeExerciseTarget({
    ...readNextTargetFromCard(card, !!exercise.splitWeightMode),
    updatedDate: state.date || todayISO(),
    updatedAt: Date.now()
  });
  const trainingMaxInput = card.querySelector('.next-target-tm');
  const trainingMax = trainingMaxInput && hasInputValue(trainingMaxInput.value) ? Number(trainingMaxInput.value) : '';
  if (!hasExerciseTarget(target)) {
    return { ok: false, message: 'Vul voor je volgende keer minstens sets en reps of gewicht in.' };
  }

  const baseProfile = getAutoExerciseProfile(name, getExerciseCatalog(getCurrentDataSnapshot())) || buildExerciseProfileFromExercise(exercise) || {
    name,
    primary: resolveExerciseMuscles(exercise).primary,
    secondaryGroups: resolveExerciseMuscles(exercise).secondaryGroups
  };

  const saved = upsertExerciseLibraryProfile({
    ...baseProfile,
    name,
    primary: resolveExerciseMuscles(exercise).primary,
    secondaryGroups: resolveExerciseMuscles(exercise).secondaryGroups,
    nextTarget: target,
    trainingMax
  });

  const routineCount = countRoutineOccurrences(name);
  if (saved) {
    recordTargetHistory(exercise, {
      mode: 'fixed', note: target.note,
      sets: buildSetsFromExerciseTarget(target)
    });
    persist();
  }
  return saved
    ? { ok: true, message: hasInputValue(trainingMax) ? `Target opgeslagen. TM ${formatNumber(trainingMax)} kg werkt door in ${routineCount} vaste schema${routineCount === 1 ? '' : "'s"}.` : `Target voor ${name} opgeslagen en beschikbaar op iedere trainingsdag.` }
    : { ok: false, message: 'Kon je target niet opslaan.' };
}

function saveLinkedRoutineExerciseTarget(exercise, card, context) {
  const trainingMaxes = readTrainingMaxesFromCard(card);
  const targetNote = String(card.querySelector('.next-target-note')?.value || '').trim();
  let routineTarget;

  if (context.target.weightMode === 'percentage') {
    routineTarget = readPercentageTargetFromCard(card);
    const validSets = routineTarget.plannedSets.filter(set => hasInputValue(set.reps) && hasInputValue(set.percentage));
    const validTrainingMax = trainingMaxes.split
      ? Number(trainingMaxes.left) > 0 && Number(trainingMaxes.right) > 0
      : Number(trainingMaxes.single) > 0;
    if (!validTrainingMax) {
      return { ok: false, message: trainingMaxes.split ? 'Vul een geldige linker én rechter TM in.' : 'Vul een geldige TM in voor dit percentage-target.' };
    }
    if (!validSets.length) {
      return { ok: false, message: 'Vul minstens één target set met reps en een TM-percentage in.' };
    }
    routineTarget.plannedSets = validSets;
  } else {
    const exerciseTarget = readNextTargetFromCard(card, false);
    if (!hasExerciseTarget(exerciseTarget)) {
      return { ok: false, message: 'Vul minstens één target set met reps en gewicht in.' };
    }
    routineTarget = normalizeRoutineTargetSnapshot({
      weightMode: 'fixed',
      roundingIncrement: context.target.roundingIncrement,
      plannedSets: buildSetsFromExerciseTarget(exerciseTarget).map(set => ({ reps: set.reps, weight: set.weight, percentage: '' }))
    });
  }

  const routines = loadRoutines();
  const option = (routines[context.link.dayKey] || []).find(entry => entry.id === context.link.optionId);
  const item = option?.exercises?.find(entry => entry.id === context.link.routineExerciseId);
  if (!item) return { ok: false, message: 'De gekoppelde vaste oefening bestaat niet meer.' };

  item.weightMode = routineTarget.weightMode;
  item.roundingIncrement = routineTarget.roundingIncrement;
  item.targetNote = targetNote;
  item.plannedSets = routineTarget.plannedSets.map(normalizeRoutinePlannedSet);
  exercise.routineTargetSnapshot = normalizeRoutineTargetSnapshot(item);
  recordTargetHistory(exercise, {
    mode: routineTarget.weightMode,
    routine: context.label,
    note: targetNote,
    roundingIncrement: routineTarget.roundingIncrement,
    trainingMaxes,
    sets: routineTarget.plannedSets.map(set => {
      if (routineTarget.weightMode !== 'percentage') return set;
      const calculate = tm => calculateRoutinePercentageWeight(tm, set.percentage, routineTarget.roundingIncrement);
      return trainingMaxes.split
        ? { ...set, reps: '', leftReps: set.reps, rightReps: set.reps, leftWeight: calculate(trainingMaxes.left), rightWeight: calculate(trainingMaxes.right), weightMode: 'split' }
        : { ...set, weight: calculate(trainingMaxes.single) };
    })
  });
  if (context.target.weightMode === 'percentage') updateExerciseTrainingMax(exercise.name, trainingMaxes);
  persistRoutines(routines, { rerenderRoutine: false });
  persist();

  const routineCount = countRoutineOccurrences(exercise.name);
  const tmLabel = trainingMaxes.split
    ? `TM links ${formatNumber(trainingMaxes.left)} kg en rechts ${formatNumber(trainingMaxes.right)} kg`
    : `TM ${formatNumber(trainingMaxes.single)} kg`;
  return {
    ok: true,
    message: `Target voor ${context.label} opgeslagen.${context.target.weightMode === 'percentage' ? ` ${tmLabel} werkt door in ${routineCount} vaste schema${routineCount === 1 ? '' : "'s"}.` : ''}`
  };
}

function countRoutineOccurrences(name) {
  const key = normalizeExerciseName(name);
  return Object.values(loadRoutines()).flat().reduce((count, option) => count + (option.exercises || []).filter(item => normalizeExerciseName(item.name) === key).length, 0);
}

function readTrainingMaxesFromCard(card) {
  const split = !!card?.querySelector('.next-target-split-tm')?.checked;
  return {
    split,
    single: card?.querySelector('.next-target-tm')?.value ?? '',
    left: card?.querySelector('.next-target-left-tm')?.value ?? '',
    right: card?.querySelector('.next-target-right-tm')?.value ?? ''
  };
}

function updateExerciseTrainingMax(name, value) {
  const cleanName = String(name || '').trim();
  if (!cleanName) return false;
  const catalog = getExerciseCatalog(getCurrentDataSnapshot());
  const current = getAutoExerciseProfile(cleanName, catalog) || normalizeExerciseProfile({ name: cleanName, primary: 'Overig' });
  const settings = value && typeof value === 'object'
    ? value
    : { split: false, single: value, left: current.leftTrainingMax, right: current.rightTrainingMax };
  return upsertExerciseLibraryProfile({
    ...current,
    name: cleanName,
    trainingMax: hasInputValue(settings.single) ? Number(settings.single) : current.trainingMax,
    splitTrainingMax: !!settings.split,
    leftTrainingMax: hasInputValue(settings.left) ? Number(settings.left) : current.leftTrainingMax,
    rightTrainingMax: hasInputValue(settings.right) ? Number(settings.right) : current.rightTrainingMax
  });
}

function getExerciseTrainingMax(name, catalog = null) {
  return getAutoExerciseProfile(name, catalog || getExerciseCatalog(getCurrentDataSnapshot()))?.trainingMax ?? '';
}

function getExerciseTrainingMaxProfile(name, catalog = null) {
  const profile = getAutoExerciseProfile(name, catalog || getExerciseCatalog(getCurrentDataSnapshot()));
  return {
    split: !!profile?.splitTrainingMax,
    single: profile?.trainingMax ?? '',
    left: profile?.leftTrainingMax ?? '',
    right: profile?.rightTrainingMax ?? ''
  };
}

function roundRoutineWeight(value, increment) {
  const step = Number(increment) === 1.25 ? 1.25 : 2.5;
  return Math.round((Number(value) || 0) / step) * step;
}

function calculateRoutinePercentageWeight(tm, percentage, increment) {
  if (!Number(tm) || !Number(percentage)) return '';
  return Math.round(roundRoutineWeight(Number(tm) * Number(percentage) / 100, increment) * 100) / 100;
}

function getRoutineSetWeights(item, set, catalog = null) {
  if (item?.weightMode !== 'percentage') return { split: false, single: set?.weight ?? '', left: '', right: '' };
  const profile = getExerciseTrainingMaxProfile(item.name, catalog);
  const percentage = Number(set?.percentage);
  if (profile.split) {
    return {
      split: true,
      single: '',
      left: calculateRoutinePercentageWeight(profile.left, percentage, item.roundingIncrement),
      right: calculateRoutinePercentageWeight(profile.right, percentage, item.roundingIncrement)
    };
  }
  return {
    split: false,
    single: calculateRoutinePercentageWeight(profile.single, percentage, item.roundingIncrement),
    left: '',
    right: ''
  };
}

function formatRoutineSetWeights(item, set, catalog = null) {
  const weights = getRoutineSetWeights(item, set, catalog);
  if (weights.split) {
    if (!hasInputValue(weights.left) && !hasInputValue(weights.right)) return '-';
    return `L ${hasInputValue(weights.left) ? `${formatNumber(weights.left)} kg` : '-'} · R ${hasInputValue(weights.right) ? `${formatNumber(weights.right)} kg` : '-'}`;
  }
  return hasInputValue(weights.single) ? `${formatNumber(weights.single)} kg` : '-';
}

function getFilledRoutineSets(item) {
  return (item?.plannedSets || []).filter(set => hasInputValue(set.reps) || (item.weightMode === 'percentage' ? hasInputValue(set.percentage) : hasInputValue(set.weight)));
}

function getRoutineTargetSignature(item) {
  const target = normalizeRoutineTargetSnapshot(item);
  return JSON.stringify({
    weightMode: target?.weightMode || 'fixed',
    roundingIncrement: target?.roundingIncrement || 2.5,
    note: target?.note || '',
    plannedSets: (target?.plannedSets || []).map(set => ({
      reps: String(set.reps ?? ''),
      weight: String(set.weight ?? ''),
      percentage: String(set.percentage ?? '')
    }))
  });
}

function routineWeightMatches(actual, expected) {
  if (!hasInputValue(actual) || !hasInputValue(expected)) return false;
  return Math.abs(Number(actual) - Number(expected)) < 0.011;
}

function getRoutineExerciseCandidates(exercise, routines = loadRoutines()) {
  const exerciseKey = normalizeExerciseName(exercise?.name);
  if (!exerciseKey) return [];
  const actualSets = Array.isArray(exercise?.sets) ? exercise.sets : [];
  const logDayKey = getRoutineDayKeyFromDate(state.date || todayISO());
  const selectedDayKey = routineSourceDaySelect?.value || '';
  const selectedOptionId = routineSourceOptionSelect?.value || '';
  const catalog = getExerciseCatalog(getCurrentDataSnapshot());

  return ROUTINE_DAYS.flatMap(day => (routines[day.key] || []).flatMap(option => (option.exercises || [])
    .filter(item => normalizeExerciseName(item.name) === exerciseKey)
    .map(item => {
      const plannedSets = getFilledRoutineSets(item);
      let score = 0;
      if (day.key === logDayKey) score += 40;
      if (day.key === selectedDayKey) score += 50;
      if (option.id === selectedOptionId) score += 70;
      if (plannedSets.length && plannedSets.length === actualSets.length) score += 45;
      plannedSets.forEach((set, index) => {
        const actualSet = actualSets[index];
        if (hasInputValue(set.reps) && Number(set.reps) === Number(actualSet?.reps)) score += 3;
        const expectedWeights = getRoutineSetWeights(item, set, catalog);
        if (expectedWeights.split) {
          if (routineWeightMatches(actualSet?.leftWeight, expectedWeights.left)) score += 6;
          if (routineWeightMatches(actualSet?.rightWeight, expectedWeights.right)) score += 6;
        } else if (routineWeightMatches(actualSet?.weight, expectedWeights.single)) {
          score += 8;
        }
      });
      return { dayKey: day.key, option, item, score, signature: getRoutineTargetSignature(item) };
    })));
}

function setExerciseRoutineContext(exercise, dayKey, option, item) {
  exercise.routineLink = {
    dayKey,
    optionId: option.id,
    routineExerciseId: item.id,
    optionName: option.name || ''
  };
  exercise.routineTargetSnapshot = normalizeRoutineTargetSnapshot(item);
}

function resolveExerciseRoutineContext(exercise) {
  const link = normalizeExerciseRoutineLink(exercise?.routineLink);
  const storedSnapshot = normalizeRoutineTargetSnapshot(exercise?.routineTargetSnapshot);
  const routines = loadRoutines();
  let option = link
    ? (routines[link.dayKey] || []).find(entry => entry.id === link.optionId)
      || (routines[link.dayKey] || []).find(entry => link.optionName && entry.name === link.optionName)
      || null
    : null;
  let item = option?.exercises?.find(entry => entry.id === link?.routineExerciseId) || null;

  // Cloud imports can regenerate routine IDs. Recover the link by its stable
  // day/option/name data before falling back to the generic exercise target.
  if (option && (!item || normalizeExerciseName(item.name) !== normalizeExerciseName(exercise?.name))) {
    item = option.exercises?.find(entry => normalizeExerciseName(entry.name) === normalizeExerciseName(exercise?.name)) || null;
  }

  let resolvedDayKey = link?.dayKey || '';
  if (link && !item) {
    const candidates = getRoutineExerciseCandidates(exercise, routines).sort((a, b) => b.score - a.score);
    const best = candidates[0];
    const second = candidates[1];
    const tiedCandidatesMatch = best && second && best.score === second.score
      && candidates.filter(candidate => candidate.score === best.score).every(candidate => candidate.signature === best.signature);
    if (best && best.score >= 40 && (!second || best.score > second.score || tiedCandidatesMatch)) {
      resolvedDayKey = best.dayKey;
      option = best.option;
      item = best.item;
    }
  }

  if (item && option && resolvedDayKey) {
    setExerciseRoutineContext(exercise, resolvedDayKey, option, item);
  }

  const repairedLink = normalizeExerciseRoutineLink(exercise?.routineLink);
  const target = item ? normalizeRoutineTargetSnapshot(item) : normalizeRoutineTargetSnapshot(exercise?.routineTargetSnapshot);
  if (!target || !(repairedLink || link)) return null;
  return {
    link: repairedLink || link,
    option,
    item,
    target,
    label: `${getRoutineDayLabel(repairedLink?.dayKey || link?.dayKey)} · ${option?.name || repairedLink?.optionName || link?.optionName || 'Vaste dag'}`
  };
}

function routineFixedTargetToExerciseTarget(target) {
  return normalizeExerciseTarget({
    mode: 'detailed',
    splitMode: false,
    note: target?.note || '',
    targetSets: (target?.plannedSets || []).map(set => ({ reps: set.reps, weight: set.weight, weightMode: 'single' }))
  });
}

function renderExerciseRoutineTarget(card, exercise, context, profile = null) {
  if (!card) return;
  const banner = card.querySelector('.routine-target-link-banner');
  const editor = card.querySelector('.percentage-target-editor');
  const normalMode = card.querySelector('.next-target-mode');
  card.classList.toggle('is-routine-percentage-target', isRoutineTmTarget(context?.target));
  if (!context) {
    card.classList.remove('is-split-tm');
    if (banner) banner.hidden = true;
    if (editor) editor.hidden = true;
    if (normalMode) normalMode.hidden = false;
    return;
  }
  const percentageMode = isRoutineTmTarget(context.target);
  if (banner) {
    banner.hidden = false;
    banner.innerHTML = percentageMode
      ? `<strong>Gekoppeld aan ${escapeHtml(context.label)}</strong><span>TM geldt voor deze oefening op alle vaste dagen; sets en percentages alleen voor deze routine.</span>`
      : `<strong>Vast schema: ${escapeHtml(context.label)}</strong><span>Een target dat je hier bewaart, geldt voor ${escapeHtml(exercise?.name || 'deze oefening')} op iedere trainingsdag.</span>`;
  }
  if (percentageMode) {
    card.classList.remove('is-target-detailed');
    const normalTargetRows = card.querySelector('.target-sets-body');
    if (normalTargetRows) normalTargetRows.innerHTML = '';
  }
  if (normalMode) normalMode.hidden = percentageMode;
  if (editor) editor.hidden = !percentageMode;
  if (!percentageMode) return;
  const splitTrainingMax = !!profile?.splitTrainingMax;
  card.classList.toggle('is-split-tm', splitTrainingMax);
  const splitToggle = card.querySelector('.next-target-split-tm');
  if (splitToggle) splitToggle.checked = splitTrainingMax;
  const tmInput = card.querySelector('.next-target-tm');
  if (tmInput) tmInput.value = profile?.trainingMax ?? '';
  const leftTmInput = card.querySelector('.next-target-left-tm');
  if (leftTmInput) leftTmInput.value = profile?.leftTrainingMax ?? '';
  const rightTmInput = card.querySelector('.next-target-right-tm');
  if (rightTmInput) rightTmInput.value = profile?.rightTrainingMax ?? '';
  const noteInput = card.querySelector('.next-target-note');
  if (noteInput) noteInput.value = context.target.note || '';
  const rounding = card.querySelector('.percentage-target-rounding');
  if (rounding) rounding.value = String(context.target.roundingIncrement || 2.5);
  const container = card.querySelector('.percentage-target-sets');
  if (!container) return;
  const sets = context.target.plannedSets || [];
  container.innerHTML = sets.map((set, index) => percentageTargetSetRowHtml(set, index)).join('') || '<p class="routine-sets-empty">Nog geen percentagesets. Voeg een target set toe.</p>';
  updatePercentageTargetCalculated(card);
}

function percentageTargetSetRowHtml(set, index) {
  return `<div class="percentage-target-set-row" data-set-id="${set.id || uid()}"><span>Set ${index + 1}</span><label><span>Reps</span><input class="percentage-target-reps" type="number" min="0" step="1" value="${set.reps ?? ''}" /></label><label><span>% TM</span><input class="percentage-target-value" type="number" min="0" step="0.25" value="${set.percentage ?? ''}" /></label><div><span>Werkgewicht</span><strong class="percentage-target-weight">-</strong></div><button class="remove-percentage-target-set" type="button" title="Verwijder target set">x</button></div>`;
}

function updatePercentageTargetCalculated(card) {
  const trainingMaxes = readTrainingMaxesFromCard(card);
  const increment = Number(card?.querySelector('.percentage-target-rounding')?.value) === 1.25 ? 1.25 : 2.5;
  card?.querySelectorAll('.percentage-target-set-row').forEach(row => {
    const percentage = Number(row.querySelector('.percentage-target-value')?.value || 0);
    const output = row.querySelector('.percentage-target-weight');
    if (!output) return;
    if (trainingMaxes.split) {
      const left = calculateRoutinePercentageWeight(trainingMaxes.left, percentage, increment);
      const right = calculateRoutinePercentageWeight(trainingMaxes.right, percentage, increment);
      output.textContent = !hasInputValue(left) && !hasInputValue(right)
        ? '-'
        : `L ${hasInputValue(left) ? `${formatNumber(left)} kg` : '-'} · R ${hasInputValue(right) ? `${formatNumber(right)} kg` : '-'}`;
      return;
    }
    const weight = calculateRoutinePercentageWeight(trainingMaxes.single, percentage, increment);
    output.textContent = hasInputValue(weight) ? `${formatNumber(weight)} kg` : '-';
  });
}

function readPercentageTargetFromCard(card) {
  return normalizeRoutineTargetSnapshot({
    weightMode: 'percentage',
    roundingIncrement: Number(card.querySelector('.percentage-target-rounding')?.value) === 1.25 ? 1.25 : 2.5,
    plannedSets: Array.from(card.querySelectorAll('.percentage-target-set-row')).map(row => ({
      id: row.dataset.setId || uid(),
      reps: row.querySelector('.percentage-target-reps')?.value ?? '',
      percentage: row.querySelector('.percentage-target-value')?.value ?? '',
      weight: ''
    }))
  });
}

function renumberPercentageTargetRows(card) {
  card?.querySelectorAll('.percentage-target-set-row').forEach((row, index) => {
    const labels = row.querySelectorAll(':scope > span, :scope > label > span, :scope > div > span');
    if (labels[0]) labels[0].textContent = `Set ${index + 1}`;
    if (labels[1]) labels[1].textContent = 'Reps';
    if (labels[2]) labels[2].textContent = '% TM';
    if (labels[3]) labels[3].textContent = 'Werkgewicht';
  });
}

function hasInputValue(value) {
  return value !== '' && value !== null && value !== undefined;
}

function getNumericField(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) && `${value}` !== '' ? numeric : null;
}

function usesSplitWeight(set, exerciseOrMode = null) {
  if (typeof exerciseOrMode === 'boolean') return exerciseOrMode;
  if (typeof exerciseOrMode === 'string') return exerciseOrMode === 'split';
  if (exerciseOrMode && typeof exerciseOrMode === 'object' && 'splitWeightMode' in exerciseOrMode) {
    return !!exerciseOrMode.splitWeightMode;
  }
  if (set?.weightMode) return set.weightMode === 'split';
  return hasInputValue(set?.leftWeight) || hasInputValue(set?.rightWeight);
}

function getSetWeightData(set, exerciseOrMode = null) {
  const splitMode = usesSplitWeight(set, exerciseOrMode);
  if (splitMode) {
    const left = getNumericField(set?.leftWeight);
    const right = getNumericField(set?.rightWeight);
    return {
      splitMode: true,
      left,
      right,
      total: (left || 0) + (right || 0),
      hasWeight: left !== null || right !== null
    };
  }

  const weight = getNumericField(set?.weight);
  return {
    splitMode: false,
    weight,
    total: weight || 0,
    hasWeight: weight !== null
  };
}

function getSetRepData(set, exerciseOrMode = null) {
  const splitMode = usesSplitWeight(set, exerciseOrMode);
  if (splitMode) {
    const left = getNumericField(set?.leftReps);
    const right = getNumericField(set?.rightReps);
    return {
      splitMode: true,
      left,
      right,
      total: (left || 0) + (right || 0),
      hasReps: left !== null || right !== null
    };
  }

  const reps = getNumericField(set?.reps);
  return {
    splitMode: false,
    reps,
    total: reps || 0,
    hasReps: reps !== null
  };
}

function formatSetLoad(set, exerciseOrMode = null, includeUnit = false) {
  const weightData = getSetWeightData(set, exerciseOrMode);
  if (!weightData.hasWeight) return '';

  let label = '';
  if (weightData.splitMode) {
    const left = weightData.left !== null ? `${formatNumber(weightData.left)}L` : '-L';
    const right = weightData.right !== null ? `${formatNumber(weightData.right)}R` : '-R';
    label = `${left}/${right}`;
  } else {
    label = formatNumber(weightData.weight);
  }

  return includeUnit ? `${label} kg` : label;
}

function syncExerciseSplitMode(exercise, splitMode) {
  exercise.splitWeightMode = !!splitMode;
  (exercise.sets || []).forEach(set => {
    set.weightMode = exercise.splitWeightMode ? 'split' : 'single';
    if (exercise.splitWeightMode && hasInputValue(set.weight)) {
      if (!hasInputValue(set.leftWeight)) set.leftWeight = set.weight;
      if (!hasInputValue(set.rightWeight)) set.rightWeight = set.weight;
    }
    if (exercise.splitWeightMode && hasInputValue(set.reps)) {
      if (!hasInputValue(set.leftReps)) set.leftReps = set.reps;
      if (!hasInputValue(set.rightReps)) set.rightReps = set.reps;
    }
    if (!exercise.splitWeightMode) {
      if (!hasInputValue(set.weight)) set.weight = set.leftWeight || set.rightWeight || '';
      if (!hasInputValue(set.reps)) set.reps = set.leftReps || set.rightReps || '';
    }
  });
}

function renderNextTargetInputs(card, target = null, trainingMax = '') {
  if (!card) return;
  const normalized = normalizeExerciseTarget(target);
  const fieldMap = {
    '.next-target-count': normalized.count,
    '.next-target-left-count': normalized.leftCount,
    '.next-target-right-count': normalized.rightCount,
    '.next-target-reps': normalized.reps,
    '.next-target-left-reps': normalized.leftReps,
    '.next-target-right-reps': normalized.rightReps,
    '.next-target-weight': normalized.weight,
    '.next-target-left-weight': normalized.leftWeight,
    '.next-target-right-weight': normalized.rightWeight,
    '.next-target-note': normalized.note
  };

  Object.entries(fieldMap).forEach(([selector, value]) => {
    const input = card.querySelector(selector);
    if (input) input.value = value ?? '';
  });
  const tmInput = card.querySelector('.next-target-tm');
  if (tmInput) tmInput.value = trainingMax ?? '';

  const detailedToggle = card.querySelector('.next-target-detailed-toggle');
  if (detailedToggle) detailedToggle.checked = isDetailedExerciseTarget(normalized);
  card.classList.toggle('is-target-detailed', isDetailedExerciseTarget(normalized));
  renderTargetSetRows(card, normalized.targetSets, normalized.splitMode, isDetailedExerciseTarget(normalized));
}

function appendTargetSetRow(card, set, index) {
  const body = card?.querySelector('.target-sets-body');
  if (!body || !targetSetRowTemplate) return;
  const row = targetSetRowTemplate.content.firstElementChild.cloneNode(true);
  row.dataset.id = set.id || uid();
  row.querySelector('.target-set-index').textContent = index + 1;
  row.querySelector('.target-set-reps').value = set.reps ?? '';
  row.querySelector('.target-set-left-reps').value = set.leftReps ?? '';
  row.querySelector('.target-set-weight').value = set.weight ?? '';
  row.querySelector('.target-set-right-reps').value = set.rightReps ?? '';
  row.querySelector('.target-set-left-weight').value = set.leftWeight ?? '';
  row.querySelector('.target-set-right-weight').value = set.rightWeight ?? '';
  body.appendChild(row);
}

function getTargetSetRows(card) {
  return Array.from(card?.querySelectorAll('.target-set-row') || []);
}

function renumberTargetSetRows(card) {
  getTargetSetRows(card).forEach((row, index) => {
    const label = row.querySelector('.target-set-index');
    if (label) label.textContent = index + 1;
  });
}

function renderTargetSetRows(card, sets = [], splitMode = false, ensureRow = false) {
  const body = card?.querySelector('.target-sets-body');
  if (!body) return;
  body.innerHTML = '';
  const normalizedSets = (sets || []).map(normalizeTargetSet).filter(set => !isBlankSet(set));
  const rowsToRender = normalizedSets.length
    ? normalizedSets
    : (ensureRow ? [normalizeTargetSet({ weightMode: splitMode ? 'split' : 'single' })] : []);
  rowsToRender.forEach((set, index) => appendTargetSetRow(card, set, index));
  renumberTargetSetRows(card);
}

function readTargetSetsFromCard(card, splitMode = false) {
  return getTargetSetRows(card)
    .map(row => normalizeTargetSet({
      id: row.dataset.id || uid(),
      reps: row.querySelector('.target-set-reps')?.value ?? '',
      leftReps: row.querySelector('.target-set-left-reps')?.value ?? '',
      rightReps: row.querySelector('.target-set-right-reps')?.value ?? '',
      weight: row.querySelector('.target-set-weight')?.value ?? '',
      leftWeight: row.querySelector('.target-set-left-weight')?.value ?? '',
      rightWeight: row.querySelector('.target-set-right-weight')?.value ?? '',
      weightMode: splitMode
        ? 'split'
        : (`${row.querySelector('.target-set-left-weight')?.value ?? ''}` !== '' || `${row.querySelector('.target-set-right-weight')?.value ?? ''}` !== ''
          ? 'split'
          : 'single')
    }))
    .filter(set => !isBlankSet(set));
}

function readNextTargetFromCard(card, splitMode) {
  const detailed = !!card.querySelector('.next-target-detailed-toggle')?.checked;
  if (detailed) {
  return normalizeExerciseTarget({
      mode: 'detailed',
      splitMode,
      targetSets: readTargetSetsFromCard(card, splitMode),
      note: card.querySelector('.next-target-note')?.value ?? ''
    });
  }

  return normalizeExerciseTarget({
    mode: 'simple',
    splitMode,
    count: card.querySelector('.next-target-count')?.value ?? '',
    leftCount: card.querySelector('.next-target-left-count')?.value ?? '',
    rightCount: card.querySelector('.next-target-right-count')?.value ?? '',
    reps: card.querySelector('.next-target-reps')?.value ?? '',
    leftReps: card.querySelector('.next-target-left-reps')?.value ?? '',
    rightReps: card.querySelector('.next-target-right-reps')?.value ?? '',
    weight: card.querySelector('.next-target-weight')?.value ?? '',
    leftWeight: card.querySelector('.next-target-left-weight')?.value ?? '',
    rightWeight: card.querySelector('.next-target-right-weight')?.value ?? '',
    note: card.querySelector('.next-target-note')?.value ?? ''
  });
}

function buildSetsFromExerciseTarget(target) {
  const normalized = normalizeExerciseTarget(target);
  if (!hasExerciseTarget(normalized)) return [];

  if (normalized.targetSets.length) {
    return normalized.targetSets
      .filter(set => !isBlankSet(set))
      .map(set => newSet({
        reps: set.reps ?? '',
        leftReps: set.leftReps ?? '',
        rightReps: set.rightReps ?? '',
        weight: set.weight ?? '',
        leftWeight: set.leftWeight ?? '',
        rightWeight: set.rightWeight ?? '',
        weightMode: usesSplitWeight(set, set.weightMode) ? 'split' : 'single'
      }));
  }

  if (normalized.splitMode) {
    const leftCount = Number(normalized.leftCount || 0);
    const rightCount = Number(normalized.rightCount || 0);
    return Array.from({ length: Math.max(leftCount, rightCount) }, (_, index) => newSet({
      leftReps: index < leftCount ? normalized.leftReps : '',
      rightReps: index < rightCount ? normalized.rightReps : '',
      leftWeight: index < leftCount ? normalized.leftWeight : '',
      rightWeight: index < rightCount ? normalized.rightWeight : '',
      weightMode: 'split'
    }));
  }

  const count = Number(normalized.count || 0);
  return Array.from({ length: count }, () => newSet({
    reps: normalized.reps,
    weight: normalized.weight,
    weightMode: 'single'
  }));
}

function shouldPrefillExerciseTarget(exercise) {
  return !exercise
    || !Array.isArray(exercise.sets)
    || exercise.sets.length === 0
    || (exercise.sets.length === 1 && isBlankSet(exercise.sets[0]));
}

function applyExerciseTargetIfNeeded(exercise, target) {
  const normalized = normalizeExerciseTarget(target);
  if (!exercise || !hasExerciseTarget(normalized) || !shouldPrefillExerciseTarget(exercise)) return false;
  const generatedSets = buildSetsFromExerciseTarget(normalized);
  if (!generatedSets.length) return false;
  exercise.splitWeightMode = !!normalized.splitMode;
  exercise.sets = generatedSets;
  return true;
}

function isBlankSet(set) {
  return !set
    || ((set.reps ?? '') === ''
      && (set.leftReps ?? '') === ''
      && (set.rightReps ?? '') === ''
      && (set.weight ?? '') === ''
      && (set.leftWeight ?? '') === ''
      && (set.rightWeight ?? '') === ''
      && (set.rpe ?? '') === ''
      && !set.done);
}

function applyQuickSetBuilder(exId, card) {
  const exercise = state.exercises.find(ex => ex.id === exId);
  if (!exercise || !card) return;

  const count = Number(card.querySelector('.quick-set-count')?.value || 0);
  const leftCount = Number(card.querySelector('.quick-set-left-count')?.value || 0);
  const rightCount = Number(card.querySelector('.quick-set-right-count')?.value || 0);
  const reps = card.querySelector('.quick-set-reps')?.value ?? '';
  const leftReps = card.querySelector('.quick-set-left-reps')?.value ?? '';
  const rightReps = card.querySelector('.quick-set-right-reps')?.value ?? '';
  const weight = card.querySelector('.quick-set-weight')?.value ?? '';
  const leftWeight = card.querySelector('.quick-set-left-weight')?.value ?? '';
  const rightWeight = card.querySelector('.quick-set-right-weight')?.value ?? '';
  const rpe = card.querySelector('.quick-set-rpe')?.value ?? '';
  const splitMode = !!exercise.splitWeightMode;

  if (!splitMode && (!Number.isFinite(count) || count < 1)) {
    alert('Vul eerst in hoeveel sets je wilt maken.');
    return;
  }

  if (splitMode && (!Number.isFinite(leftCount) || leftCount < 0 || !Number.isFinite(rightCount) || rightCount < 0 || (leftCount < 1 && rightCount < 1))) {
    alert('Vul in split-modus minstens 1 set links of rechts in.');
    return;
  }

  const hasWeightInput = splitMode
    ? `${leftWeight}` !== '' || `${rightWeight}` !== ''
    : `${weight}` !== '';
  const hasRepsInput = splitMode
    ? `${leftReps}` !== '' || `${rightReps}` !== ''
    : `${reps}` !== '';

  if (!hasRepsInput && !hasWeightInput && `${rpe}` === '') {
    alert('Vul minstens reps, gewicht of RPE in voor je sets.');
    return;
  }

  const generatedSets = splitMode
    ? Array.from({ length: Math.max(leftCount, rightCount) }, (_, index) => newSet({
      leftReps: index < leftCount ? leftReps : '',
      rightReps: index < rightCount ? rightReps : '',
      leftWeight: index < leftCount ? leftWeight : '',
      rightWeight: index < rightCount ? rightWeight : '',
      weightMode: 'split',
      rpe
    }))
    : Array.from({ length: count }, () => newSet({
      reps,
      weight,
      leftWeight,
      rightWeight,
      weightMode: 'single',
      rpe
    }));
  const replaceBlankStarter = exercise.sets.length === 1 && isBlankSet(exercise.sets[0]);

  exercise.sets = replaceBlankStarter
    ? generatedSets
    : [...exercise.sets, ...generatedSets];

  renderExercises();
  persist();
}

function renderExercises() {
  exerciseList.innerHTML = '';
  ensureActiveExercise();
  const catalog = getExerciseCatalog(getCurrentDataSnapshot());
  const all = loadAll();
  all[state.date] = cloneState();

  if (!state.exercises.length) {
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
  }

  state.exercises.forEach(exercise => {
    const card = exerciseTemplate.content.firstElementChild.cloneNode(true);
    card.dataset.id = exercise.id;
    if (exercise.id === activeExerciseId) card.classList.add('active');
    card.classList.toggle('is-split-mode', !!exercise.splitWeightMode);

    const nameInput = card.querySelector('.exercise-name');
    const selectInput = card.querySelector('.exercise-select');
    const notesInput = card.querySelector('.exercise-notes');
    const ratingInput = card.querySelector('.exercise-rating');
    const primarySelect = card.querySelector('.exercise-primary');
    const secondaryPicker = card.querySelector('.exercise-secondary-picker');
    const previousSessionEl = card.querySelector('.exercise-last-session');
    const splitModeInput = card.querySelector('.exercise-split-mode');
    nameInput.value = exercise.name;
    populateExerciseSelect(selectInput, catalog, exercise.name);
    notesInput.value = exercise.notes;
    if (ratingInput) ratingInput.value = exercise.rating === '' ? '' : exercise.rating;
    if (splitModeInput) splitModeInput.checked = !!exercise.splitWeightMode;
    populateMuscleSelect(primarySelect, MUSCLE_SELECT_OPTIONS);
    const displayProfile = getAutoExerciseProfile(exercise.name, catalog);
    primarySelect.value = exercise.primaryGroup || displayProfile?.primary || 'Automatisch';
    renderSecondaryPicker(
      secondaryPicker,
      exercise.secondaryGroups?.length ? exercise.secondaryGroups : (displayProfile?.secondaryGroups || []),
      exercise.primaryGroup || displayProfile?.primary || '',
      'exercise-secondary'
    );
    const routineContext = resolveExerciseRoutineContext(exercise);
    const tmRoutineContext = isExerciseTmRoutineContext(routineContext, exercise.name, displayProfile) ? routineContext : null;
    const targetForDisplay = tmRoutineContext
      ? null
      : getExerciseWideTarget(displayProfile, exercise.name, all);
    card.classList.toggle('is-target-detailed', isDetailedExerciseTarget(targetForDisplay));
    renderNextTargetInputs(card, targetForDisplay, displayProfile?.trainingMax ?? '');
    renderExerciseRoutineTarget(card, exercise, tmRoutineContext, displayProfile);

    const previousSession = findLatestPreviousExerciseSession(exercise.name, state.date, all);
    if (previousSessionEl) {
      if (previousSession) {
        previousSessionEl.innerHTML = `
          <span class="label">Laatste keer</span>
          <span class="date">${formatLongDate(previousSession.date)}</span>
          <span class="sets">${formatFocusSetsDetail(previousSession.sets)}</span>
          <span class="sub">Totaal volume: ${formatNumber(previousSession.volume)} kg</span>
        `;
      } else {
        previousSessionEl.innerHTML = `
          <span class="label">Laatste keer</span>
          <span class="sub">Nog geen eerdere sessie gevonden.</span>
        `;
      }
    }

    const setsBody = card.querySelector('.sets-body');
    exercise.sets.forEach((set, index) => {
      const row = setRowTemplate.content.firstElementChild.cloneNode(true);
      row.dataset.id = set.id;
      row.querySelector('.set-index').textContent = index + 1;
      row.querySelector('.set-reps').value = set.reps;
      row.querySelector('.set-left-reps').value = set.leftReps ?? '';
      row.querySelector('.set-weight').value = set.weight;
      row.querySelector('.set-right-reps').value = set.rightReps ?? '';
      row.querySelector('.set-left-weight').value = set.leftWeight ?? '';
      row.querySelector('.set-right-weight').value = set.rightWeight ?? '';
      row.querySelector('.set-rpe').value = set.rpe;
      row.querySelector('.set-done').checked = set.done;
      setsBody.appendChild(row);
    });

    exerciseList.appendChild(card);
    updateExerciseStats(exercise.id, card);
  });

  updateSummary();
}

function applyRoutineProfile(item, card, profile, catalog) {
  const nameInput = card?.querySelector('.routine-name');
  const selectInput = card?.querySelector('.routine-select');
  const primarySelect = card?.querySelector('.routine-primary');
  const secondaryPicker = card?.querySelector('.routine-secondary-picker');

  if (!profile) {
    item.primaryGroup = '';
    item.secondaryGroups = [];
    if (selectInput) selectInput.value = '';
    if (primarySelect) primarySelect.value = 'Automatisch';
    renderSecondaryPicker(secondaryPicker, [], '', 'routine-secondary');
    const tmInput = card?.querySelector('.routine-training-max');
    if (tmInput) tmInput.value = '';
    return;
  }

  item.name = profile.name;
  item.primaryGroup = profile.primary || '';
  item.secondaryGroups = normalizeSecondaryGroups(profile.secondaryGroups ?? profile.secondary, item.primaryGroup);

  if (nameInput) nameInput.value = item.name;
  if (selectInput) {
    const exact = (catalog || []).find(entry => normalizeExerciseName(entry.name) === normalizeExerciseName(item.name));
    selectInput.value = exact ? exact.name : '';
  }
  if (primarySelect) primarySelect.value = item.primaryGroup || 'Automatisch';
  renderSecondaryPicker(secondaryPicker, item.secondaryGroups, item.primaryGroup, 'routine-secondary');
  const tmInput = card?.querySelector('.routine-training-max');
  if (tmInput) tmInput.value = profile.trainingMax ?? '';
  renderRoutinePlannedSets(card, item, catalog);
}

function renderRoutinePlannedSets(card, item, catalog = null) {
  if (!card) return;
  const container = card.querySelector('.routine-planned-sets');
  const mode = item.weightMode === 'percentage' ? 'percentage' : 'fixed';
  card.classList.toggle('is-percentage-plan', mode === 'percentage');
  const modeInput = card.querySelector('.routine-weight-mode');
  const roundingInput = card.querySelector('.routine-rounding');
  const tmInput = card.querySelector('.routine-training-max');
  const splitTmInput = card.querySelector('.routine-split-tm');
  const leftTmInput = card.querySelector('.routine-left-training-max');
  const rightTmInput = card.querySelector('.routine-right-training-max');
  const tmProfile = getExerciseTrainingMaxProfile(item.name, catalog);
  if (modeInput) modeInput.value = mode;
  if (roundingInput) roundingInput.value = String(item.roundingIncrement || 2.5);
  card.classList.toggle('is-split-tm', mode === 'percentage' && tmProfile.split);
  if (tmInput) tmInput.value = tmProfile.single ?? '';
  if (splitTmInput) splitTmInput.checked = tmProfile.split;
  if (leftTmInput) leftTmInput.value = tmProfile.left ?? '';
  if (rightTmInput) rightTmInput.value = tmProfile.right ?? '';
  if (!container) return;
  const setRows = (item.plannedSets || []).map((set, index) => {
    const calculated = formatRoutineSetWeights(item, set, catalog);
    return `<div class="routine-set-row" data-set-id="${set.id}"><span class="routine-set-index">Set ${index + 1}</span><label><span>Reps voor set ${index + 1}</span><input class="routine-set-reps" type="number" min="0" step="1" value="${set.reps ?? ''}" /></label><label class="routine-fixed-weight"><span>Gewicht set ${index + 1}</span><input class="routine-set-weight" type="number" min="0" step="0.25" value="${set.weight ?? ''}" /></label><label class="routine-percentage"><span>% TM set ${index + 1}</span><input class="routine-set-percentage" type="number" min="0" step="0.25" value="${set.percentage ?? ''}" /></label><div class="routine-calculated"><span>Werkgewicht set ${index + 1}</span><strong>${calculated === '' ? '-' : `${formatNumber(calculated)} kg`}</strong></div><button class="remove-routine-set" type="button" title="Verwijder set">x</button></div>`;
    return `<div class="routine-set-row" data-set-id="${set.id}"><span class="routine-set-index">Set ${index + 1}</span><label><span>Reps voor set ${index + 1}</span><input class="routine-set-reps" type="number" min="0" step="1" value="${set.reps ?? ''}" /></label><label class="routine-fixed-weight"><span>Gewicht set ${index + 1}</span><input class="routine-set-weight" type="number" min="0" step="0.25" value="${set.weight ?? ''}" /></label><label class="routine-percentage"><span>% TM set ${index + 1}</span><input class="routine-set-percentage" type="number" min="0" step="0.25" value="${set.percentage ?? ''}" /></label><div class="routine-calculated"><span>Werkgewicht set ${index + 1}</span><strong>${calculated}</strong></div><button class="remove-routine-set" type="button" title="Verwijder set">x</button></div>`;
  }).join('');
  container.innerHTML = setRows
    ? `<div class="routine-set-list-head"><div><strong>Setplanning</strong><span>Iedere set is afzonderlijk aanpasbaar.</span></div><span>${item.plannedSets.length} set${item.plannedSets.length === 1 ? '' : 's'}</span></div>${setRows}`
    : '<p class="routine-sets-empty">Nog geen sets gepland. Gebruik de snelle invoer of voeg een lege set toe.</p>';
}

function refreshRoutineCalculatedWeights() {
  const routines = loadRoutines();
  const option = ensureRoutineOption(routines, selectedRoutineDay);
  if (!option) return;
  const catalog = getExerciseCatalog(getCurrentDataSnapshot());
  routineList?.querySelectorAll('.routine-card').forEach(card => {
    const item = option.exercises.find(entry => entry.id === card.dataset.id);
    if (item) renderRoutinePlannedSets(card, item, catalog);
  });
}

function updateRoutinePlanCalculated(card, item, catalog = null) {
  card?.querySelectorAll('.routine-set-row').forEach(row => {
    const set = item.plannedSets.find(entry => entry.id === row.dataset.setId);
    const output = row.querySelector('.routine-calculated strong');
    if (!set || !output) return;
    output.textContent = formatRoutineSetWeights(item, set, catalog);
  });
}

function getStoredRoutineDay() {
  const saved = localStorage.getItem(ROUTINE_UI_KEY);
  if (ROUTINE_DAYS.some(day => day.key === saved)) return saved;
  return getRoutineDayKeyFromDate(state.date || todayISO());
}

function persistRoutines(routines, options = {}) {
  saveRoutines(routines);
  syncState.dirty = true;
  syncState.lastLocalChange = Date.now();
  syncState.lastChangedDate = state.date;
  syncState.lastChangedScope = 'routines';
  if (options.refreshLogbook === true) renderExercises();
  if (options.rerenderRoutine !== false) renderRoutinePage();
  scheduleAutoSync();
  emitCloudChange('meta');
}

function saveRoutineDay() {
  const routines = loadRoutines();
  persistRoutines(routines, { refreshLogbook: true, rerenderRoutine: false });
  if (routineSaveHint) {
    const savedName = (routines[selectedRoutineDay] || []).find(option => option.id === selectedRoutineOptionId)?.name || 'deze optie';
    routineSaveHint.textContent = `${savedName} voor ${getRoutineDayLabel(selectedRoutineDay).toLowerCase()} is opgeslagen.`;
  }
  flashButtonLabel(saveRoutineDayBtn, 'Opgeslagen', 1100);
}

function setSelectedRoutineDay(dayKey, options = {}) {
  selectedRoutineDay = ROUTINE_DAYS.some(day => day.key === dayKey) ? dayKey : 'monday';
  if (!options.skipPersist) {
    localStorage.setItem(ROUTINE_UI_KEY, selectedRoutineDay);
  }
  const routines = loadRoutines();
  selectedRoutineOptionId = getStoredRoutineOptionId(selectedRoutineDay, routines);
  renderRoutinePage();
}

function setSelectedRoutineOption(optionId, options = {}) {
  selectedRoutineOptionId = optionId || '';
  setStoredRoutineOptionId(selectedRoutineDay, selectedRoutineOptionId);
  if (!options.skipRender) renderRoutinePage();
}

function ensureRoutineOption(routines, dayKey, options = {}) {
  const dayOptions = routines[dayKey] || (routines[dayKey] = []);
  let option = dayOptions.find(entry => entry.id === selectedRoutineOptionId);

  if (!option && dayOptions.length) {
    option = dayOptions[0];
  }

  if (!option && options.createIfMissing) {
    option = createRoutineOption(dayKey, dayOptions.length + 1);
    dayOptions.push(option);
  }

  if (option) {
    selectedRoutineOptionId = option.id;
    setStoredRoutineOptionId(dayKey, option.id);
  }

  return option || null;
}

function renderRoutinePage() {
  if (!routineDayTabs || !routineList || !routineEmpty) return;

  const routines = loadRoutines();
  const catalog = getExerciseCatalog(getCurrentDataSnapshot());

  routineDayTabs.innerHTML = '';
  ROUTINE_DAYS.forEach(day => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = day.key === selectedRoutineDay ? 'day-chip active' : 'day-chip';
    button.dataset.day = day.key;
    button.textContent = day.label;
    routineDayTabs.appendChild(button);
  });

  const dayOptions = routines[selectedRoutineDay] || [];
  selectedRoutineOptionId = getStoredRoutineOptionId(selectedRoutineDay, routines);
  const currentOption = dayOptions.find(option => option.id === selectedRoutineOptionId) || null;

  if (routineOptionSelect) {
    routineOptionSelect.innerHTML = '';
    if (!dayOptions.length) {
      const emptyOption = document.createElement('option');
      emptyOption.value = '';
      emptyOption.textContent = 'Nog geen opties';
      routineOptionSelect.appendChild(emptyOption);
      routineOptionSelect.disabled = true;
    } else {
      dayOptions.forEach(option => {
        const optionEl = document.createElement('option');
        optionEl.value = option.id;
        optionEl.textContent = option.name || 'Optie';
        routineOptionSelect.appendChild(optionEl);
      });
      routineOptionSelect.disabled = false;
      routineOptionSelect.value = currentOption?.id || dayOptions[0]?.id || '';
    }
  }

  if (routineOptionNameInput) {
    routineOptionNameInput.disabled = !currentOption;
    routineOptionNameInput.value = currentOption?.name || '';
  }
  if (removeRoutineOptionBtn) {
    removeRoutineOptionBtn.disabled = !currentOption;
  }

  routineList.innerHTML = '';
  const items = currentOption?.exercises || [];
  routineEmpty.style.display = items.length ? 'none' : 'block';
  if (routineEmpty) {
    routineEmpty.innerHTML = currentOption
      ? '<p>Deze optie heeft nog geen vaste oefeningen ingesteld.</p>'
      : '<p>Voor deze dag heb je nog geen routine-opties ingesteld.</p>';
  }

  if (routineSaveHint) {
    if (!currentOption) {
      routineSaveHint.textContent = `Voeg eerst een routine-optie toe voor ${getRoutineDayLabel(selectedRoutineDay).toLowerCase()}.`;
    } else {
      routineSaveHint.textContent = `Klik op opslaan om ${currentOption.name} voor ${getRoutineDayLabel(selectedRoutineDay).toLowerCase()} te bevestigen.`;
    }
  }

  items.forEach(item => {
    const card = routineTemplate.content.firstElementChild.cloneNode(true);
    card.dataset.id = item.id;

    const selectInput = card.querySelector('.routine-select');
    const nameInput = card.querySelector('.routine-name');
    const notesInput = card.querySelector('.routine-notes');
    const primarySelect = card.querySelector('.routine-primary');
    const secondaryPicker = card.querySelector('.routine-secondary-picker');

    populateExerciseSelect(selectInput, catalog, item.name);
    nameInput.value = item.name;
    if (notesInput) notesInput.value = item.notes || '';
    populateMuscleSelect(primarySelect, MUSCLE_SELECT_OPTIONS);
    const profile = getAutoExerciseProfile(item.name, catalog);
    primarySelect.value = item.primaryGroup || profile?.primary || 'Automatisch';
    renderSecondaryPicker(
      secondaryPicker,
      item.secondaryGroups?.length ? item.secondaryGroups : (profile?.secondaryGroups || []),
      item.primaryGroup || profile?.primary || '',
      'routine-secondary'
    );
    renderRoutinePlannedSets(card, item, getExerciseCatalog(getCurrentDataSnapshot()));

    routineList.appendChild(card);
  });

  updateRoutineApplyButton({
    routines,
    optionId: getSelectedRoutineSourceDay() === selectedRoutineDay ? getSelectedRoutineSourceOptionId(routines, selectedRoutineDay) : undefined
  });
}

function addRoutineExercise() {
  const routines = loadRoutines();
  const option = ensureRoutineOption(routines, selectedRoutineDay, { createIfMissing: true });
  option.exercises.push({
    id: uid(),
    name: '',
    notes: '',
    primaryGroup: '',
    secondaryGroups: [],
    weightMode: 'fixed',
    roundingIncrement: 2.5,
    plannedSets: []
  });
  persistRoutines(routines);
  requestAnimationFrame(() => {
    const lastInput = routineList?.querySelector('.routine-card:last-child .routine-name');
    if (lastInput) lastInput.focus();
  });
}

function addRoutineOption() {
  const routines = loadRoutines();
  const nextOption = createRoutineOption(selectedRoutineDay, (routines[selectedRoutineDay] || []).length + 1);
  routines[selectedRoutineDay].push(nextOption);
  selectedRoutineOptionId = nextOption.id;
  setStoredRoutineOptionId(selectedRoutineDay, nextOption.id);
  persistRoutines(routines);
  requestAnimationFrame(() => {
    if (routineOptionNameInput) routineOptionNameInput.focus();
  });
}

function removeRoutineOption() {
  const routines = loadRoutines();
  const dayOptions = routines[selectedRoutineDay] || [];
  if (!selectedRoutineOptionId || !dayOptions.some(option => option.id === selectedRoutineOptionId)) return;

  const nextOptions = dayOptions.filter(option => option.id !== selectedRoutineOptionId);
  routines[selectedRoutineDay] = nextOptions;
  const fallbackId = nextOptions[0]?.id || '';
  selectedRoutineOptionId = fallbackId;
  setStoredRoutineOptionId(selectedRoutineDay, fallbackId);
  persistRoutines(routines);
}

function removeRoutineExercise(routineId) {
  const routines = loadRoutines();
  const option = ensureRoutineOption(routines, selectedRoutineDay);
  if (!option) return;
  option.exercises = (option.exercises || []).filter(item => item.id !== routineId);
  persistRoutines(routines);
}

function handleRoutineInputChange(target) {
  const card = target.closest('.routine-card');
  const routines = loadRoutines();
  const option = ensureRoutineOption(routines, selectedRoutineDay);

  if (target === routineOptionNameInput && option) {
    option.name = String(target.value || '').trim();
    if (!option.name) {
      option.name = createRoutineOption(selectedRoutineDay, 1).name;
      target.value = option.name;
    }
    persistRoutines(routines, { rerenderRoutine: false });
    if (routineOptionSelect) {
      const selectedOption = Array.from(routineOptionSelect.options).find(entry => entry.value === option.id);
      if (selectedOption) selectedOption.textContent = option.name;
    }
    if (routineSaveHint) {
      routineSaveHint.textContent = `Klik op opslaan om ${option.name} voor ${getRoutineDayLabel(selectedRoutineDay).toLowerCase()} te bevestigen.`;
    }
    if (routineSourceDaySelect && getSelectedRoutineSourceDay() === selectedRoutineDay) {
      updateRoutineApplyButton({ routines, optionId: option.id });
    }
    return;
  }

  if (!card || !option) return;

  const item = (option.exercises || []).find(entry => entry.id === card.dataset.id);
  if (!item) return;

  const catalog = getExerciseCatalog(getCurrentDataSnapshot());

  if (target.classList.contains('routine-name')) {
    const profile = getAutoExerciseProfile(target.value, catalog);
    if (profile) {
      applyRoutineProfile(item, card, profile, catalog);
    } else {
      item.name = target.value;
      applyRoutineProfile(item, card, null, catalog);
    }
  }

  if (target.classList.contains('routine-select') && target.value) {
    const profile = getAutoExerciseProfile(target.value, catalog);
    applyRoutineProfile(item, card, profile, catalog);
  }

  if (target.classList.contains('routine-primary')) {
    item.primaryGroup = target.value === 'Automatisch' ? '' : target.value;
    item.secondaryGroups = normalizeSecondaryGroups(item.secondaryGroups, item.primaryGroup);
    renderSecondaryPicker(card.querySelector('.routine-secondary-picker'), item.secondaryGroups, item.primaryGroup, 'routine-secondary');
  }

  if (target.classList.contains('routine-secondary')) {
    item.secondaryGroups = readSecondaryPickerValues(card, 'routine-secondary', item.primaryGroup);
  }

  if (target.classList.contains('routine-notes')) {
    item.notes = target.value;
  }

  if (target.classList.contains('routine-weight-mode')) {
    item.weightMode = target.value === 'percentage' ? 'percentage' : 'fixed';
    renderRoutinePlannedSets(card, item, catalog);
  }

  if (target.classList.contains('routine-rounding')) {
    item.roundingIncrement = Number(target.value) === 1.25 ? 1.25 : 2.5;
    renderRoutinePlannedSets(card, item, catalog);
  }

  if (target.classList.contains('routine-training-max')
    || target.classList.contains('routine-split-tm')
    || target.classList.contains('routine-left-training-max')
    || target.classList.contains('routine-right-training-max')) {
    if (target.classList.contains('routine-split-tm')) {
      card.classList.toggle('is-split-tm', !!target.checked);
      if (target.checked) {
        const singleValue = card.querySelector('.routine-training-max')?.value || '';
        const leftInput = card.querySelector('.routine-left-training-max');
        const rightInput = card.querySelector('.routine-right-training-max');
        if (leftInput && !hasInputValue(leftInput.value)) leftInput.value = singleValue;
        if (rightInput && !hasInputValue(rightInput.value)) rightInput.value = singleValue;
      }
    }
    updateExerciseTrainingMax(item.name, {
      split: !!card.querySelector('.routine-split-tm')?.checked,
      single: card.querySelector('.routine-training-max')?.value ?? '',
      left: card.querySelector('.routine-left-training-max')?.value ?? '',
      right: card.querySelector('.routine-right-training-max')?.value ?? ''
    });
    const freshCatalog = getExerciseCatalog(getCurrentDataSnapshot());
    const key = normalizeExerciseName(item.name);
    routineList?.querySelectorAll('.routine-card').forEach(otherCard => {
      const otherItem = option.exercises.find(entry => entry.id === otherCard.dataset.id);
      if (otherItem && normalizeExerciseName(otherItem.name) === key) {
        const freshProfile = getExerciseTrainingMaxProfile(otherItem.name, freshCatalog);
        otherCard.classList.toggle('is-split-tm', freshProfile.split);
        const field = otherCard.querySelector('.routine-training-max');
        const splitField = otherCard.querySelector('.routine-split-tm');
        const leftField = otherCard.querySelector('.routine-left-training-max');
        const rightField = otherCard.querySelector('.routine-right-training-max');
        if (field && field !== target) field.value = freshProfile.single;
        if (splitField && splitField !== target) splitField.checked = freshProfile.split;
        if (leftField && leftField !== target) leftField.value = freshProfile.left;
        if (rightField && rightField !== target) rightField.value = freshProfile.right;
        updateRoutinePlanCalculated(otherCard, otherItem, freshCatalog);
      }
    });
  }

  const setRow = target.closest('.routine-set-row');
  if (setRow) {
    const set = item.plannedSets.find(entry => entry.id === setRow.dataset.setId);
    if (set) {
      if (target.classList.contains('routine-set-reps')) set.reps = target.value;
      if (target.classList.contains('routine-set-weight')) set.weight = target.value;
      if (target.classList.contains('routine-set-percentage')) set.percentage = target.value;
      const calculated = setRow.querySelector('.routine-calculated strong');
      if (calculated) calculated.textContent = formatRoutineSetWeights(item, set, catalog);
    }
  }

  persistRoutines(routines, { rerenderRoutine: false });
}

function addRoutineExercisesToCurrentDay() {
  const routines = loadRoutines();
  const catalog = getExerciseCatalog(getCurrentDataSnapshot());
  const dayKey = getSelectedRoutineSourceDay();
  const optionId = getSelectedRoutineSourceOptionId(routines, dayKey);
  const option = (routines[dayKey] || []).find(entry => entry.id === optionId) || null;
  const presets = option?.exercises || [];

  if (!presets.length) {
    alert(`Er staan nog geen vaste oefeningen klaar voor ${getRoutineDayLabel(dayKey)}.`);
    return;
  }

  let linkedExisting = 0;
  let refreshedExisting = 0;
  presets.forEach(item => {
    const existingExercise = state.exercises.find(exercise => normalizeExerciseName(exercise.name) === normalizeExerciseName(item.name));
    if (!existingExercise) return;
    const currentLink = normalizeExerciseRoutineLink(existingExercise.routineLink);
    const alreadyLinked = currentLink?.dayKey === dayKey
      && currentLink?.optionId === option.id
      && currentLink?.routineExerciseId === item.id;
    setExerciseRoutineContext(existingExercise, dayKey, option, item);
    if (isRoutineTmTarget(existingExercise.routineTargetSnapshot)
      && !state.targetHistory.some(record => record.exerciseId === existingExercise.id && record.mode === 'percentage')) {
      recordTargetHistory(existingExercise, buildTmPlanRecord(existingExercise, existingExercise.routineTargetSnapshot,
        getExerciseTrainingMaxProfile(item.name, catalog), 'Planning bij koppelen vaste dag'));
    }
    refreshedExisting += 1;
    if (!alreadyLinked) linkedExisting += 1;
  });

  const existing = new Set(state.exercises.map(ex => normalizeExerciseName(ex.name)));
  const toAdd = presets.filter(item => !existing.has(normalizeExerciseName(item.name)));

  toAdd.forEach(item => {
    const plannedSets = getFilledRoutineSets(item);
    const tmProfile = getExerciseTrainingMaxProfile(item.name, catalog);
    const usesSplitTm = item.weightMode === 'percentage' && tmProfile.split;
    const exercise = {
      id: uid(),
      name: item.name,
      notes: item.notes || '',
      rating: '',
      primaryGroup: item.primaryGroup || '',
      secondaryGroups: [...(item.secondaryGroups || [])],
      routineLink: {
        dayKey,
        optionId: option.id,
        routineExerciseId: item.id,
        optionName: option.name || ''
      },
      routineTargetSnapshot: normalizeRoutineTargetSnapshot(item),
      splitWeightMode: usesSplitTm,
      sets: plannedSets.length
        ? plannedSets.map(set => {
          const weights = getRoutineSetWeights(item, set, catalog);
          return newSet(usesSplitTm
            ? {
              reps: set.reps,
              leftReps: set.reps,
              rightReps: set.reps,
              leftWeight: weights.left,
              rightWeight: weights.right,
              weightMode: 'split'
            }
            : { reps: set.reps, weight: weights.single, weightMode: 'single' });
        })
        : [newSet()]
    };
    const profile = getAutoExerciseProfile(item.name, catalog);
    if (!plannedSets.length) applyExerciseTargetIfNeeded(exercise, profile?.nextTarget);
    if (isRoutineTmTarget(exercise.routineTargetSnapshot)) {
      recordTargetHistory(exercise, buildTmPlanRecord(exercise, exercise.routineTargetSnapshot, tmProfile, 'Planning bij toevoegen vaste dag'));
    }
    state.exercises.push(exercise);
  });

  activeExerciseId = state.exercises[state.exercises.length - 1]?.id || activeExerciseId;
  renderExercises();
  persist();
  const resultLabel = toAdd.length && linkedExisting
    ? `+${toAdd.length} toegevoegd · ${linkedExisting} gekoppeld`
    : toAdd.length
      ? `+${toAdd.length} toegevoegd`
      : linkedExisting
        ? `${linkedExisting} gekoppeld`
        : `${refreshedExisting} targets bijgewerkt`;
  flashButtonLabel(addRoutineToDayBtn, resultLabel, 1400);
}

function updateExerciseStats(exerciseId, cardEl) {
  const exercise = state.exercises.find(ex => ex.id === exerciseId);
  if (!exercise) return;

  const volume = exercise.sets.reduce((sum, set) => sum + setVolume(set, exercise), 0);
  const best = findBestSet(exercise.sets);

  const volumeEl = cardEl.querySelector('.volume');
  const bestEl = cardEl.querySelector('.best');
  volumeEl.textContent = formatNumber(volume);
  bestEl.textContent = best ? formatBestSet(best) : '-';
}

function updateSummary() {
  const totalExercises = state.exercises.length;
  const totalSets = state.exercises.reduce((sum, ex) => sum + ex.sets.length, 0);
  const totalVolume = state.exercises.reduce((sum, ex) => sum + ex.sets.reduce((s, set) => s + setVolume(set, ex), 0), 0);

  statExercises.textContent = totalExercises;
  statSets.textContent = totalSets;
  statVolume.textContent = formatNumber(totalVolume);
  if (dayBadge) dayBadge.textContent = formatLongDate(state.date);
  renderPrimarySummary();
  renderDayExerciseSummary();
}

function renderPrimarySummary() {
  if (!primarySummary) return;

  const totals = {};
  state.exercises.forEach(exercise => {
    const volume = (exercise.sets || []).reduce((sum, set) => sum + setVolume(set, exercise), 0);
    if (volume <= 0) return;
    const { primary } = resolveExerciseMuscles(exercise);
    totals[primary] = (totals[primary] || 0) + volume;
  });

  const rows = Object.entries(totals)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'nl-NL'));

  if (!rows.length) {
    primarySummary.innerHTML = '<div class="muscle-stat empty">Nog geen kg per primary muscle vandaag.</div>';
    return;
  }

  primarySummary.innerHTML = '';
  rows.forEach(([group, volume]) => {
    const card = document.createElement('div');
    card.className = 'muscle-stat';
    card.style.setProperty('--muscle-color', CATEGORY_COLORS[group] || '#b2bec3');
    card.innerHTML = `
      <span class="label">${group}</span>
      <span class="value">${formatNumber(volume)} kg</span>
      <span class="sub">Primary volume vandaag</span>
    `;
    primarySummary.appendChild(card);
  });
}

function formatSetTag(set) {
  const repData = getSetRepData(set);
  const weightData = getSetWeightData(set);

  if (repData.splitMode || weightData.splitMode) {
    const parts = [];
    const leftUsed = repData.left !== null || weightData.left !== null;
    const rightUsed = repData.right !== null || weightData.right !== null;
    if (leftUsed) parts.push(`L ${repData.left ?? '-'}x${weightData.left !== null ? formatNumber(weightData.left) : '-'}`);
    if (rightUsed) parts.push(`R ${repData.right ?? '-'}x${weightData.right !== null ? formatNumber(weightData.right) : '-'}`);
    return parts.length ? parts.join(' · ') : '-';
  }

  const hasReps = repData.reps !== null;
  const hasWeight = weightData.weight !== null;
  if (hasReps && hasWeight) return `${repData.reps}x${formatNumber(weightData.weight)}`;
  if (hasReps) return `${repData.reps} reps`;
  if (hasWeight) return `${formatNumber(weightData.weight)} kg`;
  return '-';
}

function formatSetsSummary(sets) {
  if (!sets || !sets.length) return '-';
  return sets
    .map((set, index) => `S${index + 1} ${formatSetTag(set)}`)
    .join(', ');
}

function formatMuscleList(groups) {
  if (!groups || !groups.length) return '-';
  return groups.join(', ');
}

function renderDayExerciseSummary() {
  if (!dayExerciseSummary) return;

  const all = loadAll();
  all[state.date] = cloneState();
  dayExerciseSummary.innerHTML = '';
  if (!state.exercises.length) {
    if (dayEmpty) dayEmpty.style.display = 'block';
    return;
  }

  if (dayEmpty) dayEmpty.style.display = 'none';

  state.exercises.forEach(exercise => {
    const card = document.createElement('div');
    card.className = 'day-exercise';
    card.dataset.id = exercise.id;

    const name = (exercise.name || '').trim() || 'Oefening';
    const volume = exercise.sets.reduce((sum, set) => sum + setVolume(set, exercise), 0);
    const { primary, secondaryGroups } = resolveExerciseMuscles(exercise);
    const previousSession = findLatestPreviousExerciseSession(exercise.name, state.date, all);
    const personalRecords = findExercisePersonalRecords(exercise.name, all);

    const head = document.createElement('div');
    head.className = 'day-exercise-head';
    head.innerHTML = `<span class="day-exercise-name">${name}</span><span class="day-exercise-volume">${formatNumber(volume)} kg</span>`;

    const tags = document.createElement('div');
    tags.className = 'set-tags';

    if (!exercise.sets.length) {
      const tag = document.createElement('span');
      tag.className = 'tag muted';
      tag.textContent = 'Geen sets';
      tags.appendChild(tag);
    } else {
      exercise.sets.forEach((set, index) => {
        const tag = document.createElement('span');
        const label = formatSetTag(set);
        tag.className = set.done ? 'tag' : 'tag muted';
        tag.textContent = `S${index + 1} ${label}`;
        tags.appendChild(tag);
      });
    }

    const muscles = document.createElement('div');
    muscles.className = 'day-exercise-muscles';
    muscles.innerHTML = `
      <div><span class="label">Primary:</span> <span>${primary || '-'}</span></div>
      <div><span class="label">Secondary:</span> <span>${formatMuscleList(secondaryGroups)}</span></div>
      <div><span class="label">Laatste keer:</span> <span>${previousSession ? formatShortDate(previousSession.date) : '-'}</span></div>
      <div><span class="label">Vorige sets:</span> <span>${previousSession ? formatFocusSetsDetail(previousSession.sets) : 'Nog geen eerdere sessie'}</span></div>
      <div><span class="label">Vorig volume:</span> <span>${previousSession ? `${formatNumber(previousSession.volume)} kg` : '-'}</span></div>
      <div><span class="label">PR volume:</span> <span>${personalRecords.bestSession ? `${formatNumber(personalRecords.bestSession.volume)} kg • ${formatShortDate(personalRecords.bestSession.date)} • ${personalRecords.bestSession.setsDetail}` : '-'}</span></div>
      <div><span class="label">Beste set ooit:</span> <span>${personalRecords.bestSet ? `${formatNumber(personalRecords.bestSet.volume)} kg • ${formatShortDate(personalRecords.bestSet.date)} • ${personalRecords.bestSet.detail}` : '-'}</span></div>
      <div><span class="label">Tevredenheid:</span> <span>${exercise.rating === '' ? '-' : `${formatNumber(exercise.rating)} / 10`}</span></div>
    `;

    const link = document.createElement('button');
    link.type = 'button';
    link.className = 'day-exercise-link';
    link.dataset.id = exercise.id;
    link.textContent = 'Ga naar oefening';

    card.appendChild(head);
    card.appendChild(tags);
    card.appendChild(muscles);
    card.appendChild(link);
    dayExerciseSummary.appendChild(card);
  });
}

function hasNutritionContent(day) {
  const nutrition = normalizeNutritionData(day?.nutrition || day);
  return Object.values(nutrition).some(value => Array.isArray(value) ? value.length > 0 : String(value ?? '').trim() !== '');
}

function hasMacroContent(nutrition) {
  const totals = getNutritionTotals(nutrition);
  return ['calories', 'protein', 'fat', 'carbs'].some(key => totals[key] > 0);
}

function formatNutritionDisplay(value, unit = '') {
  if (String(value ?? '').trim() === '') return '-';
  const parsed = parseMaybeNumber(value);
  if (parsed === '') return '-';
  const base = typeof parsed === 'number' ? formatNumber(parsed) : String(parsed);
  return unit ? `${base} ${unit}` : base;
}

function computeSleepDurationMinutes(bedTime, wakeTime) {
  const bed = parseTimeToMinutes(bedTime);
  const wake = parseTimeToMinutes(wakeTime);
  if (bed === null || wake === null) return 0;
  if (wake >= bed) return wake - bed;
  return (24 * 60 - bed) + wake;
}

function formatSleepDuration(minutes) {
  if (!minutes) return '-';
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (!rest) return `${hours}u`;
  return `${hours}u ${rest}m`;
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}

function loadFoodLibrary() {
  try {
    const parsed = JSON.parse(localStorage.getItem(FOOD_LIBRARY_KEY) || '[]');
    return Array.isArray(parsed) ? parsed.map(normalizeFoodProduct).filter(Boolean) : [];
  } catch (_) { return []; }
}

function saveFoodLibrary(items) {
  localStorage.setItem(FOOD_LIBRARY_KEY, JSON.stringify((items || []).map(normalizeFoodProduct).filter(Boolean)));
  renderCustomFoodLibrary();
  renderFavoriteFoodQuickList();
  markAllDataChanged('foodLibrary');
}

function normalizeFoodProduct(raw) {
  if (!raw || typeof raw !== 'object' || !String(raw.name || '').trim()) return null;
  return {
    id: raw.id || uid(), name: String(raw.name).trim(), brand: String(raw.brand || '').trim(),
    barcode: String(raw.barcode || ''), source: String(raw.source || 'custom'), unit: raw.unit === 'ml' ? 'ml' : 'g',
    nutrients: normalizeNutrients(raw.nutrients)
  };
}

function scaleEntryNutrients(entry) {
  const factor = entry.directTotals ? 1 : cleanNumber(entry.amount) / (cleanNumber(entry.basisAmount) || 100);
  return NUTRIENT_KEYS.reduce((result, key) => {
    result[key] = cleanNumber(entry.nutrients?.[key]) * factor;
    return result;
  }, {});
}

function getNutritionTotals(nutritionLike) {
  const nutrition = normalizeNutritionData(nutritionLike);
  const totals = normalizeNutrients({ calories: nutrition.calories, protein: nutrition.protein, fat: nutrition.fat, carbs: nutrition.carbs });
  nutrition.mealEntries.forEach(entry => {
    const values = scaleEntryNutrients(entry);
    NUTRIENT_KEYS.forEach(key => { totals[key] += values[key]; });
  });
  return totals;
}

function formatNutrient(value, unit) {
  return value > 0 ? `${formatNumber(Math.round(value * 10) / 10)} ${unit}` : '-';
}

function addFoodEntry(product, options = {}) {
  const amount = cleanNumber(options.amount || 100) || 100;
  state.nutrition.mealEntries.push(normalizeMealEntry({
    id: uid(), meal: options.meal || foodMealSelect?.value || 'breakfast', name: product.name,
    brand: product.brand, barcode: product.barcode, source: product.source, amount,
    unit: product.unit || 'g', basisAmount: 100, nutrients: product.nutrients, directTotals: !!options.directTotals
  }));
  persist();
  renderNutritionPage();
}

function renderNutritionMeals() {
  if (!nutritionMeals) return;
  const entries = normalizeNutritionData(state.nutrition).mealEntries;
  nutritionMeals.innerHTML = MEAL_GROUPS.map(([key, label]) => {
    const mealEntries = entries.filter(entry => entry.meal === key);
    const mealTotals = mealEntries.reduce((totals, entry) => {
      const values = scaleEntryNutrients(entry);
      NUTRIENT_KEYS.forEach(nutrient => { totals[nutrient] += values[nutrient]; });
      return totals;
    }, normalizeNutrients({}));
    const rows = mealEntries.length ? mealEntries.map(entry => {
      const values = scaleEntryNutrients(entry);
      const amountControl = entry.directTotals ? '' : `<label class="meal-entry-amount-control"><span>Hoeveelheid</span><div><input class="meal-entry-amount" data-entry-id="${entry.id}" type="number" min="0.1" step="0.1" value="${entry.amount}" /><b>${entry.unit}</b></div></label>`;
      const productName = entry.directTotals ? `<strong>${escapeHtml(entry.name)}</strong>` : `<button type="button" class="meal-entry-product" data-entry-id="${entry.id}">${escapeHtml(entry.name)}</button>`;
      return `<article class="meal-entry"><div>${productName}<span>${escapeHtml(entry.brand)}</span></div>${amountControl}<div class="meal-entry-macros"><b>${formatNumber(values.calories)} kcal</b><span>E ${formatNumber(values.protein)} · V ${formatNumber(values.fat)} · K ${formatNumber(values.carbs)}</span></div><button type="button" class="icon-button remove-food-entry" data-entry-id="${entry.id}" aria-label="Verwijder ${escapeHtml(entry.name)}">×</button></article>`;
    }).join('') : '<p class="meal-empty">Nog niets ingevuld.</p>';
    return `<section class="panel meal-card"><div class="meal-card-head"><div><span class="meal-kicker">Dagdeel</span><h3>${label}</h3></div><div><strong>${formatNumber(mealTotals.calories)} kcal</strong><span>E ${formatNumber(mealTotals.protein)} · V ${formatNumber(mealTotals.fat)} · K ${formatNumber(mealTotals.carbs)}</span></div></div>${rows}<button type="button" class="ghost small choose-meal" data-meal="${key}">+ Voeg product toe</button></section>`;
  }).join('');
}

function renderNutritionMicros(totals) {
  if (!nutritionMicros) return;
  const items = [['fiber','Vezels','g'],['salt','Zout','g'],['sugar','Suikers','g'],['saturatedFat','Verzadigd vet','g'],['calcium','Calcium','mg'],['iron','IJzer','mg'],['potassium','Kalium','mg'],['magnesium','Magnesium','mg'],['vitaminC','Vitamine C','mg']];
  nutritionMicros.innerHTML = items.map(([key, label, unit]) => `<article><span>${label}</span><strong>${formatNutrient(totals[key], unit)}</strong></article>`).join('');
}

function renderCustomFoodLibrary() {
  if (!customFoodList) return;
  const products = loadFoodLibrary();
  customFoodList.innerHTML = products.length ? products.map(product => `<article class="panel custom-food-card"><div><span class="meal-kicker">Eigen product</span><h3>${escapeHtml(product.name)}</h3><p>${escapeHtml(product.brand || 'Zonder merk')} · per 100 ${product.unit}</p></div><div class="custom-food-values"><b>${formatNumber(product.nutrients.calories)} kcal</b><span>E ${formatNumber(product.nutrients.protein)} · V ${formatNumber(product.nutrients.fat)} · K ${formatNumber(product.nutrients.carbs)}</span></div><div class="buttons"><button type="button" class="primary small add-library-food" data-food-id="${product.id}">Toevoegen</button><button type="button" class="ghost small delete-library-food" data-food-id="${product.id}">Verwijder</button></div></article>`).join('') : '<section class="panel empty compact"><p>Nog geen eigen producten. Sla hierboven je eerste product op.</p></section>';
}

function renderFavoriteFoodQuickList() {
  if (!favoriteFoodQuickList) return;
  const products = loadFoodLibrary();
  favoriteFoodQuickList.innerHTML = products.length ? `
    <div class="favorite-food-head"><strong>Snel kiezen</strong><span>${products.length} opgeslagen product${products.length === 1 ? '' : 'en'}</span></div>
    <div class="favorite-food-chips">${products.map(product => `<button type="button" class="favorite-food-chip" data-food-id="${product.id}"><span>${escapeHtml(product.name)}</span><small>${escapeHtml(product.brand || `${formatNumber(product.nutrients.calories)} kcal`)}</small></button>`).join('')}</div>
  ` : '';
}

function foodNutrientGridHtml(nutrients, factor = 1) {
  const items = [
    ['calories', 'Calorieen', 'kcal'], ['protein', 'Eiwitten', 'g'], ['carbs', 'Koolhydraten', 'g'],
    ['fat', 'Vetten', 'g'], ['saturatedFat', 'Verzadigd vet', 'g'], ['sugar', 'Suikers', 'g'],
    ['fiber', 'Vezels', 'g'], ['salt', 'Zout', 'g']
  ];
  return items.map(([key, label, unit]) => `<div><span>${label}</span><strong>${formatNumber(cleanNumber(nutrients?.[key]) * factor)} ${unit}</strong></div>`).join('');
}

let selectedFoodProduct = null;
let selectedFoodAmount = 100;
let editingFoodEntryId = null;

function isFoodSaved(product) {
  const signature = `${product.name}|${product.brand}`.toLocaleLowerCase('nl-NL');
  return loadFoodLibrary().some(item => (product.barcode && item.barcode === product.barcode) || `${item.name}|${item.brand}`.toLocaleLowerCase('nl-NL') === signature);
}

function saveFoodAsFavorite(product) {
  if (isFoodSaved(product)) return;
  saveFoodLibrary([...loadFoodLibrary(), { ...product, id: uid(), source: 'favorite' }]);
}

function renderSelectedFoodPanel() {
  if (!selectedFoodPanel || !selectedFoodProduct) return;
  const currentAmount = cleanNumber(selectedFoodPanel.querySelector('#selectedFoodAmount')?.value || selectedFoodAmount) || 100;
  const saved = isFoodSaved(selectedFoodProduct);
  selectedFoodPanel.hidden = false;
  selectedFoodPanel.innerHTML = `
    <div class="selected-food-heading">
      <div><span class="meal-kicker">${editingFoodEntryId ? 'Product aanpassen' : 'Gekozen product'}</span><h3>${escapeHtml(selectedFoodProduct.name)}</h3><p>${escapeHtml(selectedFoodProduct.brand || 'Merk onbekend')} · waarden per 100 ${selectedFoodProduct.unit}</p></div>
      <button type="button" class="icon-button close-selected-food" aria-label="Sluiten">×</button>
    </div>
    <div class="selected-food-per100">${foodNutrientGridHtml(selectedFoodProduct.nutrients)}</div>
    <div class="selected-food-controls">
      <label class="control"><span>Hoeveelheid (${selectedFoodProduct.unit})</span><input id="selectedFoodAmount" type="number" min="0.1" step="0.1" value="${currentAmount}" /></label>
      <label class="favorite-check"><input id="saveSelectedFoodFavorite" type="checkbox" ${saved ? 'checked disabled' : ''} /><span>${saved ? 'Al opgeslagen' : 'Bewaar voor de volgende keer'}</span></label>
      <button type="button" class="primary confirm-selected-food">${editingFoodEntryId ? 'Wijzigingen opslaan' : `Toevoegen aan ${escapeHtml(MEAL_GROUPS.find(([key]) => key === foodMealSelect?.value)?.[1] || 'dagdeel')}`}</button>
    </div>
    <div class="selected-food-calculated"><div><span>Voor ${formatNumber(currentAmount)} ${selectedFoodProduct.unit}</span><strong>${formatNumber(selectedFoodProduct.nutrients.calories * currentAmount / 100)} kcal</strong></div><div class="selected-food-current-grid">${foodNutrientGridHtml(selectedFoodProduct.nutrients, currentAmount / 100)}</div></div>
  `;
}

function selectFoodProduct(product, options = {}) {
  selectedFoodProduct = normalizeFoodProduct(product);
  if (!selectedFoodProduct) return;
  selectedFoodAmount = cleanNumber(options.amount || 100) || 100;
  editingFoodEntryId = options.entryId || null;
  if (selectedFoodPanel) selectedFoodPanel.innerHTML = '';
  document.querySelectorAll('.nutrition-tab').forEach(item => item.classList.toggle('active', item.dataset.nutritionTab === 'meals'));
  document.querySelectorAll('.nutrition-tab-panel').forEach(panel => panel.classList.toggle('active', panel.dataset.nutritionPanel === 'meals'));
  renderSelectedFoodPanel();
  selectedFoodPanel?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function updateSelectedFoodCalculation() {
  if (!selectedFoodPanel || !selectedFoodProduct) return;
  const amount = cleanNumber(selectedFoodPanel.querySelector('#selectedFoodAmount')?.value);
  const target = selectedFoodPanel.querySelector('.selected-food-calculated');
  if (!target) return;
  target.innerHTML = `<div><span>Voor ${formatNumber(amount)} ${selectedFoodProduct.unit}</span><strong>${formatNumber(selectedFoodProduct.nutrients.calories * amount / 100)} kcal</strong></div><div class="selected-food-current-grid">${foodNutrientGridHtml(selectedFoodProduct.nutrients, amount / 100)}</div>`;
}

let currentFoodResults = [];
let foodSearchInFlight = false;
const FOOD_SEARCH_CACHE_KEY = 'fitnessLog.foodSearchCache.v1';

function pickFoodText(value) {
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return value.map(item => pickFoodText(item)).filter(Boolean).join(', ');
  if (value && typeof value === 'object') {
    return value.nl || value.en || value.main || value.name || value.text || Object.values(value).find(item => typeof item === 'string') || '';
  }
  return '';
}

function mapOpenFoodProduct(raw) {
  const n = raw?.nutriments || {};
  return normalizeFoodProduct({ id: `off-${raw.code || uid()}`, name: pickFoodText(raw.product_name) || pickFoodText(raw.generic_name) || 'Onbekend product', brand: pickFoodText(raw.brands), barcode: raw.code || '', source: 'openfoodfacts', nutrients: {
    calories: n['energy-kcal_100g'] ?? (cleanNumber(n.energy_100g) / 4.184), protein: n.proteins_100g, fat: n.fat_100g, carbs: n.carbohydrates_100g,
    fiber: n.fiber_100g, salt: n.salt_100g, sugar: n.sugars_100g, saturatedFat: n['saturated-fat_100g'],
    sodium: n.sodium_100g, calcium: cleanNumber(n.calcium_100g) * 1000, iron: cleanNumber(n.iron_100g) * 1000,
    potassium: cleanNumber(n.potassium_100g) * 1000, magnesium: cleanNumber(n.magnesium_100g) * 1000,
    vitaminC: cleanNumber(n['vitamin-c_100g']) * 1000
  }});
}

function loadFoodSearchCache() {
  try { return JSON.parse(localStorage.getItem(FOOD_SEARCH_CACHE_KEY) || '{}') || {}; }
  catch (_) { return {}; }
}

function getCachedFoodResults(term) {
  const entry = loadFoodSearchCache()[term.toLocaleLowerCase('nl-NL')];
  if (!entry || !Array.isArray(entry.products)) return [];
  return entry.products.map(normalizeFoodProduct).filter(Boolean);
}

function cacheFoodResults(term, products) {
  const cache = loadFoodSearchCache();
  cache[term.toLocaleLowerCase('nl-NL')] = { savedAt: Date.now(), products };
  const recent = Object.entries(cache).sort((a, b) => (b[1]?.savedAt || 0) - (a[1]?.savedAt || 0)).slice(0, 40);
  localStorage.setItem(FOOD_SEARCH_CACHE_KEY, JSON.stringify(Object.fromEntries(recent)));
}

async function fetchFoodJson(url, options = {}, timeoutMs = 9000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } finally { clearTimeout(timer); }
}

function extractFoodSearchProducts(data) {
  const hits = Array.isArray(data?.hits) ? data.hits : (Array.isArray(data?.hits?.hits) ? data.hits.hits : null);
  return (hits || data?.products || [])
    .map(item => item?._source || item?.document || item)
    .map(mapOpenFoodProduct)
    .filter(Boolean);
}

function wait(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }

async function performFoodTextSearch(term) {
  const fields = 'code,product_name,generic_name,brands,nutriments';
  const attempts = [
    () => fetchFoodJson(`https://search.openfoodfacts.org/search?q=${encodeURIComponent(term)}&langs=nl,en&page=1&page_size=12&fields=${fields}`),
    () => fetchFoodJson('https://search.openfoodfacts.org/search', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ q: term, langs: ['nl', 'en'], page: 1, page_size: 12, fields: fields.split(',') })
    }),
    () => fetchFoodJson(`https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(term)}&search_simple=1&action=process&json=1&page_size=12&fields=${fields}`)
  ];
  let lastError;
  for (let index = 0; index < attempts.length; index += 1) {
    try {
      const products = extractFoodSearchProducts(await attempts[index]());
      if (products.length) return products;
    } catch (error) { lastError = error; }
    if (index < attempts.length - 1) await wait(450 * (index + 1));
  }
  throw lastError || new Error('Geen producten gevonden');
}

function renderFoodSearchResults(message = '') {
  if (!foodSearchResults) return;
  if (message) { foodSearchResults.innerHTML = `<p class="food-search-message">${escapeHtml(message)}</p>`; return; }
  foodSearchResults.innerHTML = currentFoodResults.map((product, index) => `<article class="food-result food-result-detailed"><div class="food-result-heading"><strong>${escapeHtml(product.name)}</strong><span>${escapeHtml(product.brand || 'Merk onbekend')} · per 100 ${product.unit}</span></div><div class="food-result-nutrients">${foodNutrientGridHtml(product.nutrients)}</div><button type="button" class="primary small add-search-food" data-result-index="${index}">Kies product</button></article>`).join('') || '<p class="food-search-message">Geen producten gevonden. Je kunt dit product zelf opslaan.</p>';
}

async function searchOpenFoodFacts(barcode = '') {
  const term = barcode || foodSearchInput?.value.trim();
  if (!term || foodSearchInFlight) return;
  foodSearchInFlight = true;
  const originalLabel = barcode ? foodBarcodeBtn?.textContent : foodSearchBtn?.textContent;
  const activeButton = barcode ? foodBarcodeBtn : foodSearchBtn;
  if (activeButton) { activeButton.disabled = true; activeButton.textContent = 'Zoeken...'; }
  renderFoodSearchResults('Producten zoeken...');
  try {
    if (barcode) {
      const data = await fetchFoodJson(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(term)}.json?fields=code,product_name,generic_name,brands,nutriments`);
      currentFoodResults = data.product ? [mapOpenFoodProduct(data.product)].filter(Boolean) : [];
    } else {
      const ownMatches = loadFoodLibrary().filter(product => `${product.name} ${product.brand}`.toLocaleLowerCase('nl-NL').includes(term.toLocaleLowerCase('nl-NL')));
      const cached = getCachedFoodResults(term);
      try {
        const online = await performFoodTextSearch(term);
        cacheFoodResults(term, online);
        currentFoodResults = [...ownMatches, ...online];
      } catch (error) {
        if (!cached.length && !ownMatches.length) throw error;
        currentFoodResults = [...ownMatches, ...cached];
        renderFoodSearchResults();
        foodSearchResults?.insertAdjacentHTML('afterbegin', '<p class="food-search-message">Open Food Facts reageerde niet; dit zijn je laatst opgeslagen zoekresultaten.</p>');
        return;
      }
    }
    renderFoodSearchResults();
  } catch (error) {
    console.error('Open Food Facts zoeken mislukt:', error);
    renderFoodSearchResults('Open Food Facts reageert momenteel niet na meerdere pogingen. Probeer een barcode; die route is doorgaans stabieler.');
  } finally {
    foodSearchInFlight = false;
    if (activeButton) { activeButton.disabled = false; activeButton.textContent = originalLabel || 'Zoeken'; }
  }
}

function renderNutritionPage() {
  if (!nutritionSummaryCards || !nutritionMacroPanel) return;

  if (nutritionDateInput) nutritionDateInput.value = state.date || '';
  if (nutritionDateBadge) nutritionDateBadge.textContent = formatLongDate(state.date);

  const nutrition = normalizeNutritionData(state.nutrition);
  const totals = getNutritionTotals(nutrition);
  const calories = totals.calories;
  const protein = totals.protein;
  const fat = totals.fat;
  const carbs = totals.carbs;
  renderNutritionMeals();
  renderNutritionMicros(totals);
  renderCustomFoodLibrary();
  renderFavoriteFoodQuickList();

  const proteinKcal = typeof protein === 'number' ? protein * 4 : 0;
  const fatKcal = typeof fat === 'number' ? fat * 9 : 0;
  const carbsKcal = typeof carbs === 'number' ? carbs * 4 : 0;
  const macroKcal = proteinKcal + fatKcal + carbsKcal;
  const enteredCalories = typeof calories === 'number' ? calories : 0;
  const referenceCalories = macroKcal || enteredCalories;
  const steps = parseMaybeNumber(nutrition.steps);
  const sleepMinutes = computeSleepDurationMinutes(nutrition.bedTime, nutrition.wakeTime);
  const sleepWindow = nutrition.bedTime || nutrition.wakeTime
    ? `${nutrition.bedTime || '-'} - ${nutrition.wakeTime || '-'}`
    : 'Nog geen slaapvenster ingevuld';

  nutritionSummaryCards.innerHTML = '';
  [
    {
      label: 'Calorieen',
      value: formatNutritionDisplay(calories, 'kcal'),
      detail: referenceCalories ? `Macro-kcal: ${formatNumber(macroKcal)} kcal` : 'Nog geen calorieen ingevuld',
      className: 'nutrition-card calories'
    },
    {
      label: 'Eiwitten',
      value: formatNutritionDisplay(protein, 'g'),
      detail: proteinKcal ? `${formatNumber(proteinKcal)} kcal uit eiwit` : 'Vul je eiwitten in',
      className: 'nutrition-card protein'
    },
    {
      label: 'Vetten',
      value: formatNutritionDisplay(fat, 'g'),
      detail: fatKcal ? `${formatNumber(fatKcal)} kcal uit vetten` : 'Vul je vetten in',
      className: 'nutrition-card fat'
    },
    {
      label: 'Koolhydraten',
      value: formatNutritionDisplay(carbs, 'g'),
      detail: carbsKcal ? `${formatNumber(carbsKcal)} kcal uit koolhydraten` : 'Vul je koolhydraten in',
      className: 'nutrition-card carbs'
    },
    {
      label: 'Stappen',
      value: formatNutritionDisplay(steps),
      detail: steps !== '' ? 'Beweging van deze dag' : 'Vul je stappen in',
      className: 'nutrition-card steps'
    },
    {
      label: 'Slaap',
      value: formatSleepDuration(sleepMinutes),
      detail: sleepWindow,
      className: 'nutrition-card sleep'
    }
  ].forEach(item => {
    const card = document.createElement('article');
    card.className = item.className;
    card.innerHTML = `
      <span class="label">${item.label}</span>
      <strong class="value">${item.value}</strong>
      <span class="sub">${item.detail}</span>
    `;
    nutritionSummaryCards.appendChild(card);
  });

  if (!hasMacroContent(nutrition)) {
    nutritionMacroPanel.innerHTML = `
      <div class="empty compact">
        <p>Vul hierboven je calorieen en macro's in om hier direct je macroverdeling te zien.</p>
      </div>
    `;
    return;
  }

  const segments = [
    { label: 'Eiwitten', grams: protein, kcal: proteinKcal, className: 'protein' },
    { label: 'Vetten', grams: fat, kcal: fatKcal, className: 'fat' },
    { label: 'Koolhydraten', grams: carbs, kcal: carbsKcal, className: 'carbs' }
  ];

  const difference = enteredCalories && macroKcal ? enteredCalories - macroKcal : null;
  const barHtml = segments
    .filter(segment => segment.kcal > 0)
    .map(segment => {
      const ratio = macroKcal > 0 ? (segment.kcal / macroKcal) * 100 : 0;
      return `<span class="nutrition-macro-segment ${segment.className}" style="width:${ratio}%"></span>`;
    })
    .join('');

  const listHtml = segments.map(segment => {
    const ratio = macroKcal > 0 ? Math.round((segment.kcal / macroKcal) * 100) : 0;
    return `
      <div class="nutrition-breakdown-row">
        <span class="nutrition-breakdown-name">${segment.label}</span>
        <span class="nutrition-breakdown-value">${formatNutritionDisplay(segment.grams, 'g')}</span>
        <span class="nutrition-breakdown-kcal">${segment.kcal ? `${formatNumber(segment.kcal)} kcal` : '-'}</span>
        <span class="nutrition-breakdown-share">${segment.kcal ? `${ratio}%` : '-'}</span>
      </div>
    `;
  }).join('');

  nutritionMacroPanel.innerHTML = `
    <div class="nutrition-macro-hero">
      <div>
        <span class="label">Ingevuld</span>
        <strong>${formatNutritionDisplay(calories, 'kcal')}</strong>
      </div>
      <div>
        <span class="label">Macro-kcal</span>
        <strong>${macroKcal ? `${formatNumber(macroKcal)} kcal` : '-'}</strong>
      </div>
      <div>
        <span class="label">Verschil</span>
        <strong>${difference === null ? '-' : `${difference > 0 ? '+' : ''}${formatNumber(difference)} kcal`}</strong>
      </div>
    </div>
    <div class="nutrition-macro-bar" role="img" aria-label="Verdeling van macro calorieen">
      ${barHtml || '<span class="nutrition-macro-segment empty" style="width:100%"></span>'}
    </div>
    <div class="nutrition-breakdown-grid">
      ${listHtml}
    </div>
  `;
}

function setVolume(set, exerciseOrMode = null) {
  const repData = getSetRepData(set, exerciseOrMode);
  const weightData = getSetWeightData(set, exerciseOrMode);
  if (repData.splitMode || weightData.splitMode) {
    return (repData.left || 0) * (weightData.left || 0) + (repData.right || 0) * (weightData.right || 0);
  }
  return (repData.reps || 0) * (weightData.weight || 0);
}

function formatBestSet(set) {
  const repData = getSetRepData(set);
  const weightData = getSetWeightData(set);
  if (repData.splitMode || weightData.splitMode) {
    const parts = [];
    if (repData.left !== null || weightData.left !== null) parts.push(`L ${repData.left ?? '-'}x${weightData.left !== null ? formatNumber(weightData.left) : '-'} kg`);
    if (repData.right !== null || weightData.right !== null) parts.push(`R ${repData.right ?? '-'}x${weightData.right !== null ? formatNumber(weightData.right) : '-'} kg`);
    return parts.length ? parts.join(' · ') : '-';
  }

  const reps = repData.reps;
  const load = formatSetLoad(set, null, true);
  if (reps !== null && load) return `${load} x ${reps}`;
  if (reps !== null) return `${reps} reps`;
  if (load) return load;
  return '-';
}

function findBestSet(sets) {
  let best = null;
  let bestVol = -1;
  sets.forEach(set => {
    const vol = setVolume(set);
    if (vol > bestVol) {
      bestVol = vol;
      best = set;
    }
  });
  return bestVol > 0 ? best : null;
}

function formatNumber(value) {
  return new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 1 }).format(value);
}

function getNiceAxisMax(value, ticks = 4) {
  const safeValue = Math.max(Number(value) || 0, 10);
  const roughStep = safeValue / ticks;
  const magnitude = 10 ** Math.floor(Math.log10(roughStep));
  const normalized = roughStep / magnitude;

  let niceStep = 1;
  if (normalized <= 1) niceStep = 1;
  else if (normalized <= 2) niceStep = 2;
  else if (normalized <= 2.5) niceStep = 2.5;
  else if (normalized <= 5) niceStep = 5;
  else niceStep = 10;

  return Math.ceil(safeValue / (niceStep * magnitude)) * niceStep * magnitude;
}

function parseDate(value) {
  if (!value) return null;
  const raw = String(value).trim();
  const date = raw.includes('T') ? new Date(raw) : new Date(`${raw}T00:00:00`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatShortDate(value) {
  const date = parseDate(value);
  if (!date) return value || '-';
  return new Intl.DateTimeFormat('nl-NL', {
    day: '2-digit',
    month: 'short',
    year: '2-digit'
  }).format(date);
}

function formatTinyDate(value) {
  const date = parseDate(value);
  if (!date) return value || '-';
  return new Intl.DateTimeFormat('nl-NL', {
    weekday: 'short',
    day: '2-digit'
  }).format(date);
}

function formatAxisDate(value) {
  const date = parseDate(value);
  if (!date) return value || '-';
  return new Intl.DateTimeFormat('nl-NL', {
    day: '2-digit',
    month: '2-digit'
  }).format(date);
}

function formatLongDate(value) {
  const date = parseDate(value);
  if (!date) return value || '-';
  return new Intl.DateTimeFormat('nl-NL', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(date);
}

function parseTimeToMinutes(value) {
  const raw = String(value || '').trim();
  if (!/^\d{2}:\d{2}$/.test(raw)) return null;
  const [hours, minutes] = raw.split(':').map(Number);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return null;
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;
  return hours * 60 + minutes;
}

function computeTrainingDurationMinutes(day) {
  const start = parseTimeToMinutes(day?.startTime);
  const end = parseTimeToMinutes(day?.endTime);
  if (start === null || end === null) return 0;
  if (end >= start) return end - start;
  return (24 * 60 - start) + end;
}

function formatTrainingWindow(startTime, endTime) {
  const start = startTime || '-';
  const end = endTime || '-';
  return `${start} - ${end}`;
}

function hasMeaningfulSetData(set) {
  if (!set || typeof set !== 'object') return false;
  return [
    set.reps,
    set.leftReps,
    set.rightReps,
    set.weight,
    set.leftWeight,
    set.rightWeight,
    set.rpe
  ].some(value => String(value ?? '').trim() !== '') || !!set.done;
}

function isWorkoutDay(day) {
  if (!day || typeof day !== 'object') return false;
  if (String(day.startTime || '').trim() || String(day.endTime || '').trim()) return true;
  return (day.exercises || []).some(exercise => (exercise.sets || []).some(hasMeaningfulSetData));
}

function handleInputChange(target) {
  const card = target.closest('.exercise-card');
  if (!card) return;
  if (
    target.classList.contains('percentage-target-reps')
    || target.classList.contains('percentage-target-value')
    || target.classList.contains('percentage-target-rounding')
    || target.classList.contains('next-target-tm')
    || target.classList.contains('next-target-split-tm')
    || target.classList.contains('next-target-left-tm')
    || target.classList.contains('next-target-right-tm')
  ) {
    if (card.classList.contains('is-routine-percentage-target')) {
      if (target.classList.contains('next-target-split-tm')) {
        card.classList.toggle('is-split-tm', !!target.checked);
        if (target.checked) {
          const singleValue = card.querySelector('.next-target-tm')?.value || '';
          const leftInput = card.querySelector('.next-target-left-tm');
          const rightInput = card.querySelector('.next-target-right-tm');
          if (leftInput && !hasInputValue(leftInput.value)) leftInput.value = singleValue;
          if (rightInput && !hasInputValue(rightInput.value)) rightInput.value = singleValue;
        }
      }
      updatePercentageTargetCalculated(card);
    }
    return;
  }
  if (
    target.classList.contains('quick-set-count')
    || target.classList.contains('quick-set-left-count')
    || target.classList.contains('quick-set-right-count')
    || target.classList.contains('quick-set-reps')
    || target.classList.contains('quick-set-left-reps')
    || target.classList.contains('quick-set-right-reps')
    || target.classList.contains('quick-set-weight')
    || target.classList.contains('quick-set-left-weight')
    || target.classList.contains('quick-set-right-weight')
    || target.classList.contains('quick-set-rpe')
    || target.classList.contains('next-target-count')
    || target.classList.contains('next-target-left-count')
    || target.classList.contains('next-target-right-count')
    || target.classList.contains('next-target-reps')
    || target.classList.contains('next-target-left-reps')
    || target.classList.contains('next-target-right-reps')
    || target.classList.contains('next-target-weight')
    || target.classList.contains('next-target-left-weight')
    || target.classList.contains('next-target-right-weight')
    || target.classList.contains('next-target-note')
    || target.classList.contains('target-set-reps')
    || target.classList.contains('target-set-left-reps')
    || target.classList.contains('target-set-right-reps')
    || target.classList.contains('target-set-weight')
    || target.classList.contains('target-set-left-weight')
    || target.classList.contains('target-set-right-weight')
  ) return;
  const exId = card.dataset.id;
  const exercise = state.exercises.find(ex => ex.id === exId);
  if (!exercise) return;
  const catalog = getExerciseCatalog(getCurrentDataSnapshot());

  if (target.classList.contains('exercise-name')) {
    const profile = getAutoExerciseProfile(target.value, catalog);
    if (profile) {
      const result = applyExerciseProfile(exercise, card, profile, catalog);
      if (result?.didPrefill) {
        renderExercises();
        persist();
        return;
      }
    } else {
      exercise.name = target.value;
      applyExerciseProfile(exercise, card, null, catalog);
    }
  }
  if (target.classList.contains('exercise-select')) {
    if (target.value) {
      const profile = getAutoExerciseProfile(target.value, catalog);
      const result = applyExerciseProfile(exercise, card, profile, catalog);
      if (result?.didPrefill) {
        renderExercises();
        persist();
        return;
      }
    }
  }
  if (target.classList.contains('exercise-notes')) {
    exercise.notes = target.value;
  }
  if (target.classList.contains('exercise-rating')) {
    exercise.rating = normalizeRatingValue(target.value);
  }
  if (target.classList.contains('exercise-primary')) {
    exercise.primaryGroup = target.value === 'Automatisch' ? '' : target.value;
    exercise.secondaryGroups = normalizeSecondaryGroups(exercise.secondaryGroups, exercise.primaryGroup);
    renderSecondaryPicker(card.querySelector('.exercise-secondary-picker'), exercise.secondaryGroups, exercise.primaryGroup, 'exercise-secondary');
  }
  if (target.classList.contains('exercise-secondary')) {
    exercise.secondaryGroups = readSecondaryPickerValues(card, 'exercise-secondary', exercise.primaryGroup);
  }
  if (target.classList.contains('exercise-split-mode')) {
    syncExerciseSplitMode(exercise, target.checked);
    renderExercises();
    persist();
    return;
  }
  if (target.classList.contains('next-target-detailed-toggle')) {
    card.classList.toggle('is-target-detailed', target.checked);
    if (target.checked) {
      renderTargetSetRows(card, readTargetSetsFromCard(card, !!exercise.splitWeightMode), !!exercise.splitWeightMode, true);
    }
    return;
  }

  const setRow = target.closest('.set-row');
  if (setRow) {
    const setId = setRow.dataset.id;
    const set = exercise.sets.find(s => s.id === setId);
    if (!set) return;

    if (target.classList.contains('set-reps')) set.reps = target.value;
    if (target.classList.contains('set-left-reps')) {
      set.leftReps = target.value;
      set.weightMode = 'split';
    }
    if (target.classList.contains('set-weight')) {
      set.weight = target.value;
      if (!exercise.splitWeightMode) set.weightMode = 'single';
    }
    if (target.classList.contains('set-right-reps')) {
      set.rightReps = target.value;
      set.weightMode = 'split';
    }
    if (target.classList.contains('set-left-weight')) {
      set.leftWeight = target.value;
      set.weightMode = 'split';
    }
    if (target.classList.contains('set-right-weight')) {
      set.rightWeight = target.value;
      set.weightMode = 'split';
    }
    if (target.classList.contains('set-rpe')) set.rpe = target.value;
    if (target.classList.contains('set-done')) set.done = target.checked;
  }

  updateExerciseStats(exId, card);
  updateSummary();
  persist();
}

function addSet(exId, seed) {
  const exercise = state.exercises.find(ex => ex.id === exId);
  if (!exercise) return;
  exercise.sets.push(newSet({
    ...seed,
    weightMode: exercise.splitWeightMode ? 'split' : (seed?.weightMode || 'single')
  }));
  renderExercises();
  persist();
}

function removeSet(exId, setId) {
  const exercise = state.exercises.find(ex => ex.id === exId);
  if (!exercise) return;
  exercise.sets = exercise.sets.filter(set => set.id !== setId);
  renderExercises();
  persist();
}

function removeExercise(exId) {
  const removedActive = exId === activeExerciseId;
  state.exercises = state.exercises.filter(ex => ex.id !== exId);
  if (removedActive) {
    activeExerciseId = state.exercises[0]?.id || null;
  }
  renderExercises();
  persist();
}

function refreshProgress() {
  const all = loadAll();
  all[state.date] = cloneState();

  renderDashboardReport(all);
  renderWeekCharts(all);
  updateFocusExerciseSelector(all);
  renderExerciseFocus(all);
  renderBodyweightTrend(all);
  renderTrainingDurationTrend(all);
  renderVisitCountTrend(all);
  renderDayRatingTrend(all);
}

function collectExerciseNames(all) {
  const names = new Set();
  Object.values(all).forEach(day => {
    (day.exercises || []).forEach(ex => {
      const name = (ex.name || '').trim();
      if (name) names.add(name);
    });
  });
  return Array.from(names).sort((a, b) => a.localeCompare(b, 'nl-NL'));
}

function formatFocusSetsDetail(sets) {
  if (!sets || !sets.length) return '-';
  return sets
    .map((set, index) => {
      const repData = getSetRepData(set);
      const weightData = getSetWeightData(set);
      if (repData.splitMode || weightData.splitMode) {
        const parts = [];
        if (repData.left !== null || weightData.left !== null) {
          parts.push(`L ${repData.left ?? '-'}x${weightData.left !== null ? formatNumber(weightData.left) : '-'} kg`);
        }
        if (repData.right !== null || weightData.right !== null) {
          parts.push(`R ${repData.right ?? '-'}x${weightData.right !== null ? formatNumber(weightData.right) : '-'} kg`);
        }
        return `S${index + 1} ${parts.length ? parts.join(' · ') : '-'}`;
      }

      const label = formatSetTag(set);
      if (label === '-') return `S${index + 1} -`;
      const suffix = getSetWeightData(set).hasWeight && !label.endsWith('kg') ? ' kg' : '';
      return `S${index + 1} ${label}${suffix}`;
    })
    .join(', ');
}

function findLatestPreviousExerciseSession(name, currentDate, all = loadAll()) {
  const normalizedName = normalizeExerciseName(name);
  if (!normalizedName) return null;

  let latest = null;

  Object.entries(all)
    .sort(([a], [b]) => a.localeCompare(b))
    .forEach(([date, day]) => {
      if (!date || date >= currentDate) return;
      const matches = (day.exercises || []).filter(ex => normalizeExerciseName(ex.name) === normalizedName);
      if (!matches.length) return;
      const sets = matches.flatMap(ex => (ex.sets || []).filter(hasMeaningfulSetData));
      if (!sets.length) return;
      latest = {
        date,
        sets,
        volume: sets.reduce((sum, set) => sum + setVolume(set), 0)
      };
    });

  return latest;
}

function findExercisePersonalRecords(name, all = loadAll()) {
  const normalizedName = normalizeExerciseName(name);
  if (!normalizedName) {
    return {
      bestSession: null,
      bestSet: null
    };
  }

  let bestSession = null;
  let bestSet = null;

  Object.entries(all)
    .sort(([a], [b]) => a.localeCompare(b))
    .forEach(([date, day]) => {
      const matches = (day.exercises || []).filter(ex => normalizeExerciseName(ex.name) === normalizedName);
      if (!matches.length) return;

      const sets = matches.flatMap(ex => ex.sets || []);
      const volume = sets.reduce((sum, set) => sum + setVolume(set), 0);

      if (
        volume > 0
        && (
          !bestSession
          || volume > bestSession.volume
          || (volume === bestSession.volume && date > bestSession.date)
        )
      ) {
        bestSession = {
          date,
          volume,
          sets,
          setsDetail: formatFocusSetsDetail(sets)
        };
      }

      matches.forEach(exercise => {
        (exercise.sets || []).forEach(set => {
          const setVol = setVolume(set, exercise);
          if (
            setVol > 0
            && (
              !bestSet
              || setVol > bestSet.volume
              || (setVol === bestSet.volume && date > bestSet.date)
            )
          ) {
            bestSet = {
              date,
              volume: setVol,
              set,
              detail: formatFocusSetsDetail([set])
            };
          }
        });
      });
    });

  return { bestSession, bestSet };
}

function formatMetricValue(point) {
  if (!point) {
    return {
      date: '-',
      bullets: ['Totaal volume: <strong>-</strong>', 'Sets: -']
    };
  }

  return {
    date: formatShortDate(point.date),
    bullets: [
      `Totaal volume: <strong>${formatNumber(point.volume)} kg</strong>`,
      `Sets: ${point.setsDetail || '-'}`
    ]
  };
}


function getPointAtOrBefore(points, targetDate) {
  let candidate = null;
  points.forEach(point => {
    const date = parseDate(point.date);
    if (!date || date > targetDate) return;
    if (!candidate || date > parseDate(candidate.date)) {
      candidate = point;
    }
  });
  return candidate;
}

function buildMetrics(points) {
  const metrics = [
    { label: 'Start', value: '-', bullets: ['Totaal volume: -', 'Sets: -'] },
    { label: 'Vorige week', value: '-', bullets: ['Totaal volume: -', 'Sets: -'] },
    { label: 'Vorige sessie', value: '-', bullets: ['Totaal volume: -', 'Sets: -'] },
    { label: 'Laatste', value: '-', bullets: ['Totaal volume: -', 'Sets: -'] }
  ];

  if (!points.length) return metrics;

  const sorted = [...points].sort((a, b) => a.date.localeCompare(b.date));
  const first = sorted[0];
  const last = sorted[sorted.length - 1];
  const prev = sorted.length > 1 ? sorted[sorted.length - 2] : null;
  const lastDate = parseDate(last.date);
  const weekAgoTarget = lastDate ? new Date(lastDate.getTime() - 7 * 24 * 60 * 60 * 1000) : null;
  const weekAgo = weekAgoTarget ? getPointAtOrBefore(sorted, weekAgoTarget) : null;

  const nextValues = [
    formatMetricValue(first),
    formatMetricValue(weekAgo),
    formatMetricValue(prev),
    formatMetricValue(last)
  ];

  nextValues.forEach((entry, index) => {
    metrics[index].value = entry.date;
    metrics[index].bullets = entry.bullets;
  });
  return metrics;
}

function buildPRAnnotations(points) {
  if (!points.length) return [];
  const sorted = [...points].sort((a, b) => a.date.localeCompare(b.date));
  let allIndex = 0;
  let allMax = -1;
  sorted.forEach((point, idx) => {
    if (point.volume > allMax) {
      allMax = point.volume;
      allIndex = idx;
    }
  });

  const lastDate = parseDate(sorted[sorted.length - 1].date);
  const weekStart = lastDate ? new Date(lastDate.getTime() - 7 * 24 * 60 * 60 * 1000) : null;
  let weekIndex = allIndex;
  let weekMax = -1;
  if (weekStart) {
    sorted.forEach((point, idx) => {
      const date = parseDate(point.date);
      if (!date || date < weekStart) return;
      if (point.volume > weekMax) {
        weekMax = point.volume;
        weekIndex = idx;
      }
    });
  }

  const annotations = [];
  if (allIndex !== undefined) {
    annotations.push({ index: allIndex, label: 'PR', color: '#c2552d' });
  }
  if (weekIndex !== undefined && weekIndex !== allIndex) {
    annotations.push({ index: weekIndex, label: 'Week PR', color: '#0f6b66' });
  } else if (weekIndex === allIndex) {
    annotations[0].label = 'PR / Week PR';
  }

  return annotations;
}

function renderMetrics(container, metrics) {
  if (!container) return;
  container.innerHTML = '';
  metrics.forEach(metric => {
    const item = document.createElement('div');
    item.className = 'metric';
    const bullets = Array.isArray(metric.bullets)
      ? `<ul class="metric-bullets">${metric.bullets.map(entry => `<li>${entry}</li>`).join('')}</ul>`
      : '';
    item.innerHTML = `<span class="label">${metric.label}</span><span class="value">${metric.value}</span>${bullets}`;
    container.appendChild(item);
  });
}

function renderStartNow(container, points, currentExercise) {
  if (!container) return;
  container.innerHTML = '';
  container.style.display = 'none';
}

const PRIMARY_GROUPS = [
  'Biceps',
  'Triceps',
  'Borst',
  'Anterior delts',
  'Lateral delts',
  'Rear delts',
  'Schouders',
  'Kuiten',
  'Hamstrings',
  'Quads',
  'Upper back',
  'Traps',
  'Abs',
  'Overig'
];

const EXERCISE_LIBRARY = [
  { name: 'Bench Press', primary: 'Borst', secondaryGroups: ['Triceps', 'Anterior delts'] },
  { name: 'Incline Bench Press', primary: 'Borst', secondaryGroups: ['Triceps', 'Anterior delts'] },
  { name: 'Chest Press', primary: 'Borst', secondaryGroups: ['Triceps', 'Anterior delts'] },
  { name: 'Incline Fly', primary: 'Borst', secondaryGroups: ['Anterior delts'] },
  { name: 'Cable Fly', primary: 'Borst', secondaryGroups: ['Anterior delts'] },
  { name: 'Push-Up', primary: 'Borst', secondaryGroups: ['Triceps', 'Anterior delts'] },
  { name: 'Shoulder Press', primary: 'Anterior delts', secondaryGroups: ['Triceps'] },
  { name: 'Military Press', primary: 'Anterior delts', secondaryGroups: ['Triceps'] },
  { name: 'Arnold Press', primary: 'Anterior delts', secondaryGroups: ['Triceps'] },
  { name: 'Lateral Raise', primary: 'Lateral delts', secondaryGroups: ['Traps'] },
  { name: 'Rear Delt Fly', primary: 'Rear delts', secondaryGroups: ['Upper back', 'Traps'] },
  { name: 'Face Pull', primary: 'Rear delts', secondaryGroups: ['Upper back', 'Traps'] },
  { name: 'Barbell Curl', primary: 'Biceps', secondaryGroups: [] },
  { name: 'Dumbbell Curl', primary: 'Biceps', secondaryGroups: [] },
  { name: 'Hammer Curl', primary: 'Biceps', secondaryGroups: ['Upper back'] },
  { name: 'Tricep Pushdown', primary: 'Triceps', secondaryGroups: [] },
  { name: 'Skull Crusher', primary: 'Triceps', secondaryGroups: [] },
  { name: 'Overhead Tricep Extension', primary: 'Triceps', secondaryGroups: [] },
  { name: 'Squat', primary: 'Quads', secondaryGroups: ['Hamstrings'] },
  { name: 'Hack Squat', primary: 'Quads', secondaryGroups: ['Hamstrings'] },
  { name: 'Leg Press', primary: 'Quads', secondaryGroups: ['Hamstrings'] },
  { name: 'Walking Lunge', primary: 'Quads', secondaryGroups: ['Hamstrings'] },
  { name: 'Leg Extension', primary: 'Quads', secondaryGroups: [] },
  { name: 'Romanian Deadlift', primary: 'Hamstrings', secondaryGroups: ['Upper back', 'Traps'] },
  { name: 'Deadlift', primary: 'Hamstrings', secondaryGroups: ['Upper back', 'Traps'] },
  { name: 'Leg Curl', primary: 'Hamstrings', secondaryGroups: [] },
  { name: 'Calf Raise', primary: 'Kuiten', secondaryGroups: [] },
  { name: 'Lat Pulldown', primary: 'Upper back', secondaryGroups: ['Biceps', 'Rear delts'] },
  { name: 'Pull-Up', primary: 'Upper back', secondaryGroups: ['Biceps', 'Rear delts'] },
  { name: 'Seated Cable Row', primary: 'Upper back', secondaryGroups: ['Biceps', 'Rear delts'] },
  { name: 'Barbell Row', primary: 'Upper back', secondaryGroups: ['Biceps', 'Rear delts'] },
  { name: 'Shrug', primary: 'Traps', secondaryGroups: [] },
  { name: 'Crunch', primary: 'Abs', secondaryGroups: [] },
  { name: 'Cable Crunch', primary: 'Abs', secondaryGroups: [] },
  { name: 'Hanging Leg Raise', primary: 'Abs', secondaryGroups: [] },
  { name: 'Plank', primary: 'Abs', secondaryGroups: [] }
];

const MUSCLE_SELECT_OPTIONS = ['Automatisch', ...PRIMARY_GROUPS];

const CATEGORY_COLORS = {
  Biceps: '#6c5ce7',
  Triceps: '#00b894',
  Borst: '#d63031',
  'Anterior delts': '#f08c6c',
  'Lateral delts': '#e17055',
  'Rear delts': '#b85c38',
  Schouders: '#d9822b',
  Kuiten: '#0984e3',
  Hamstrings: '#2d3436',
  Quads: '#e84393',
  'Upper back': '#00cec9',
  Traps: '#fdcb6e',
  Abs: '#636e72',
  Overig: '#b2bec3'
};

function sanitizeMuscleGroup(value) {
  const raw = String(value || '').trim();
  return PRIMARY_GROUPS.includes(raw) ? raw : '';
}

function normalizeSecondaryGroups(value, primary = '') {
  const source = Array.isArray(value)
    ? value
    : typeof value === 'string'
      ? value.split(',')
      : value
        ? [value]
        : [];
  const normalized = [];
  const used = new Set();

  source.forEach(item => {
    const group = sanitizeMuscleGroup(item);
    if (!group || group === primary || used.has(group)) return;
    used.add(group);
    normalized.push(group);
  });

  return normalized;
}

function normalizeExerciseProfile(profile) {
  const name = String(profile?.name || '').trim();
  const primary = sanitizeMuscleGroup(profile?.primary) || 'Overig';
  const secondaryGroups = normalizeSecondaryGroups(
    profile?.secondaryGroups ?? profile?.secondary,
    primary
  );
  return {
    name,
    primary,
    secondaryGroups,
    secondary: secondaryGroups[0] || '',
    nextTarget: normalizeExerciseTarget(profile?.nextTarget),
    trainingMax: hasInputValue(profile?.trainingMax) && Number.isFinite(Number(profile.trainingMax)) ? Number(profile.trainingMax) : '',
    splitTrainingMax: !!profile?.splitTrainingMax,
    leftTrainingMax: hasInputValue(profile?.leftTrainingMax) && Number.isFinite(Number(profile.leftTrainingMax)) ? Number(profile.leftTrainingMax) : '',
    rightTrainingMax: hasInputValue(profile?.rightTrainingMax) && Number.isFinite(Number(profile.rightTrainingMax)) ? Number(profile.rightTrainingMax) : ''
  };
}

function normalizeExerciseTarget(target) {
  const targetSets = Array.isArray(target?.targetSets)
    ? target.targetSets.map(normalizeTargetSet)
    : [];
  const splitMode = !!target?.splitMode
    || ((target?.leftCount ?? '') !== '')
    || ((target?.rightCount ?? '') !== '')
    || ((target?.leftReps ?? '') !== '')
    || ((target?.rightReps ?? '') !== '')
    || ((target?.leftWeight ?? '') !== '')
    || ((target?.rightWeight ?? '') !== '')
    || targetSets.some(set =>
      usesSplitWeight(set, set?.weightMode)
      || (set?.leftReps ?? '') !== ''
      || (set?.rightReps ?? '') !== ''
    );
  const mode = (target?.mode === 'detailed' || targetSets.length) ? 'detailed' : 'simple';

  return {
    mode,
    splitMode,
    count: target?.count ?? '',
    leftCount: target?.leftCount ?? '',
    rightCount: target?.rightCount ?? '',
    reps: target?.reps ?? '',
    leftReps: target?.leftReps ?? '',
    rightReps: target?.rightReps ?? '',
    weight: target?.weight ?? '',
    leftWeight: target?.leftWeight ?? '',
    rightWeight: target?.rightWeight ?? '',
    note: String(target?.note || '').trim(),
    targetSets,
    updatedDate: /^\d{4}-\d{2}-\d{2}$/.test(String(target?.updatedDate || '')) ? String(target.updatedDate) : '',
    updatedAt: Number.isFinite(Number(target?.updatedAt)) ? Number(target.updatedAt) : 0
  };
}

function hasExerciseTarget(target) {
  const normalized = normalizeExerciseTarget(target);
  if (normalized.targetSets.some(set => !isBlankSet(set))) return true;
  const countReady = normalized.splitMode
    ? Number(normalized.leftCount || 0) > 0 || Number(normalized.rightCount || 0) > 0
    : Number(normalized.count || 0) > 0;
  const detailReady = normalized.splitMode
    ? [normalized.leftReps, normalized.rightReps, normalized.leftWeight, normalized.rightWeight].some(value => `${value}` !== '')
    : [normalized.reps, normalized.weight].some(value => `${value}` !== '');
  return countReady && detailReady;
}

function isDetailedExerciseTarget(target) {
  const normalized = normalizeExerciseTarget(target);
  return normalized.mode === 'detailed';
}

function mergeExerciseProfiles(current, incoming) {
  const base = normalizeExerciseProfile(incoming);
  const merged = { ...base };
  if (!hasExerciseTarget(base.nextTarget) && current && hasExerciseTarget(current.nextTarget)) {
    merged.nextTarget = normalizeExerciseTarget(current.nextTarget);
  }
  if (!hasInputValue(base.trainingMax) && current && hasInputValue(current.trainingMax)) {
    merged.trainingMax = current.trainingMax;
  }
  if (current?.splitTrainingMax && !base.splitTrainingMax) {
    merged.splitTrainingMax = true;
    merged.leftTrainingMax = current.leftTrainingMax;
    merged.rightTrainingMax = current.rightTrainingMax;
  }
  return merged;
}

function classifyExercise(name) {
  const n = (name || '').toLowerCase();

  if (/(rear delt|rear raise|reverse fly|face pull)/.test(n)) {
    return normalizeExerciseProfile({ name, primary: 'Rear delts', secondaryGroups: ['Upper back', 'Traps'] });
  }
  if (/(lateral raise|side raise)/.test(n)) {
    return normalizeExerciseProfile({ name, primary: 'Lateral delts', secondaryGroups: ['Traps'] });
  }
  if (/(shoulder press|overhead|military|arnold|front raise)/.test(n)) {
    return normalizeExerciseProfile({ name, primary: 'Anterior delts', secondaryGroups: ['Triceps'] });
  }
  if (/(shoulder|delt)/.test(n)) {
    return normalizeExerciseProfile({ name, primary: 'Schouders', secondaryGroups: ['Triceps'] });
  }
  if (/(bench|chest|incline|decline|pec)/.test(n)) {
    const secondaryGroups = /fly/.test(n) ? ['Anterior delts'] : ['Triceps', 'Anterior delts'];
    return normalizeExerciseProfile({ name, primary: 'Borst', secondaryGroups });
  }
  if (/(fly)/.test(n)) {
    return normalizeExerciseProfile({ name, primary: 'Borst', secondaryGroups: ['Anterior delts'] });
  }
  if (/(bicep|curl)/.test(n)) {
    return normalizeExerciseProfile({ name, primary: 'Biceps', secondaryGroups: [] });
  }
  if (/(tricep|pushdown|skull|extension)/.test(n)) {
    return normalizeExerciseProfile({ name, primary: 'Triceps', secondaryGroups: [] });
  }
  if (/(squat|leg press|lunge|leg extension|hack squat)/.test(n)) {
    return normalizeExerciseProfile({ name, primary: 'Quads', secondaryGroups: ['Hamstrings'] });
  }
  if (/(hamstring|leg curl|rdl|romanian|deadlift|good morning)/.test(n)) {
    return normalizeExerciseProfile({ name, primary: 'Hamstrings', secondaryGroups: ['Upper back', 'Traps'] });
  }
  if (/(calf)/.test(n)) {
    return normalizeExerciseProfile({ name, primary: 'Kuiten', secondaryGroups: [] });
  }
  if (/(row|pull|pulldown|lat|chin|pullup|pull-up)/.test(n)) {
    return normalizeExerciseProfile({ name, primary: 'Upper back', secondaryGroups: ['Biceps', 'Rear delts'] });
  }
  if (/(shrug|trap)/.test(n)) {
    return normalizeExerciseProfile({ name, primary: 'Traps', secondaryGroups: [] });
  }
  if (/(abs|core|crunch|plank|sit-up|leg raise)/.test(n)) {
    return normalizeExerciseProfile({ name, primary: 'Abs', secondaryGroups: [] });
  }

  return normalizeExerciseProfile({ name, primary: 'Overig', secondaryGroups: [] });
}

function resolveExerciseMuscles(exercise) {
  const fallback = classifyExercise(exercise?.name || '');
  const primary = sanitizeMuscleGroup(exercise?.primaryGroup) || fallback.primary;
  const secondaryGroups = normalizeSecondaryGroups(
    exercise?.secondaryGroups ?? exercise?.secondaryGroup ?? fallback.secondaryGroups,
    primary
  );
  return {
    primary,
    secondaryGroups,
    secondary: secondaryGroups[0] || ''
  };
}

function getExerciseCatalog(all) {
  const byName = new Map();
  const addToCatalog = profile => {
    const normalized = normalizeExerciseProfile(profile);
    const key = normalizeExerciseName(normalized.name);
    const current = byName.get(key);
    byName.set(key, mergeExerciseProfiles(current, normalized));
  };

  EXERCISE_LIBRARY.forEach(item => {
    addToCatalog(item);
  });

  loadCustomExerciseLibrary().forEach(item => {
    addToCatalog(item);
  });

  Object.values(loadRoutines()).flat().forEach(item => {
    if (!item?.name) return;
    addToCatalog({
      name: item.name,
      primary: item.primaryGroup || '',
      secondaryGroups: item.secondaryGroups ?? item.secondaryGroup
    });
  });

  Object.entries(all || {})
    .sort(([a], [b]) => a.localeCompare(b))
    .forEach(([, day]) => {
      (day?.exercises || []).forEach(exercise => {
        const name = (exercise?.name || '').trim();
        if (!name) return;
        const { primary, secondaryGroups } = resolveExerciseMuscles(exercise);
        addToCatalog({ name, primary, secondaryGroups });
      });
    });

  return Array.from(byName.values())
    .filter(item => item.name)
    .sort((a, b) => a.name.localeCompare(b.name, 'nl-NL'));
}

function toIsoDateString(date) {
  const safe = new Date(date);
  safe.setHours(0, 0, 0, 0);
  const local = new Date(safe.getTime() - safe.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function getWeekStartDate(value) {
  const base = parseDate(value) || new Date();
  const date = new Date(base);
  date.setHours(0, 0, 0, 0);
  const offset = (date.getDay() + 6) % 7;
  date.setDate(date.getDate() - offset);
  return date;
}

function formatWeekInputValue(value) {
  const weekStart = getWeekStartDate(value);
  const anchor = new Date(Date.UTC(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + 3));
  const weekYear = anchor.getUTCFullYear();
  const jan4 = new Date(Date.UTC(weekYear, 0, 4));
  const jan4Offset = (jan4.getUTCDay() + 6) % 7;
  const weekOneStart = new Date(jan4);
  weekOneStart.setUTCDate(jan4.getUTCDate() - jan4Offset);
  const week = 1 + Math.round((anchor - weekOneStart) / 604800000);
  return `${weekYear}-W${String(week).padStart(2, '0')}`;
}

function parseWeekInputValue(value) {
  const match = /^(\d{4})-W(\d{2})$/.exec(String(value || '').trim());
  if (!match) return getWeekStartDate(state.date || todayISO());

  const year = Number(match[1]);
  const week = Number(match[2]);
  const jan4 = new Date(Date.UTC(year, 0, 4));
  const jan4Offset = (jan4.getUTCDay() + 6) % 7;
  const weekOneStart = new Date(jan4);
  weekOneStart.setUTCDate(jan4.getUTCDate() - jan4Offset);
  const monday = new Date(weekOneStart);
  monday.setUTCDate(weekOneStart.getUTCDate() + (week - 1) * 7);
  return new Date(monday.getUTCFullYear(), monday.getUTCMonth(), monday.getUTCDate());
}

function getWeekDates(weekValue) {
  const weekStart = parseWeekInputValue(weekValue);
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + index);
    return toIsoDateString(date);
  });
}

function getStoredDashboardWeek() {
  const stored = localStorage.getItem(DASHBOARD_WEEK_KEY);
  if (/^\d{4}-W\d{2}$/.test(stored || '')) return stored;
  return formatWeekInputValue(state.date || todayISO());
}

function getStoredDashboardPeriod() {
  const stored = String(localStorage.getItem(DASHBOARD_PERIOD_KEY) || '').toLowerCase();
  return ['week', 'month', 'year', 'all'].includes(stored) ? stored : 'week';
}

function getStoredDashboardPeriodValues() {
  try {
    const stored = JSON.parse(localStorage.getItem(DASHBOARD_PERIOD_VALUES_KEY) || '{}');
    return stored && typeof stored === 'object' ? stored : {};
  } catch {
    return {};
  }
}

function getDefaultDashboardPeriodValue(period) {
  const date = state.date || todayISO();
  if (period === 'month') return date.slice(0, 7);
  if (period === 'year') return date.slice(0, 4);
  if (period === 'all') return 'all';
  return formatWeekInputValue(date);
}

function normalizeDashboardPeriodValue(period, value) {
  const text = String(value || '');
  if (period === 'month' && /^\d{4}-\d{2}$/.test(text)) return text;
  if (period === 'year' && /^\d{4}$/.test(text)) return text;
  if (period === 'all') return 'all';
  if (period === 'week' && /^\d{4}-W\d{2}$/.test(text)) return text;
  return getDefaultDashboardPeriodValue(period);
}

function getStoredDashboardPeriodValue(period) {
  const stored = getStoredDashboardPeriodValues();
  if (period === 'week') return normalizeDashboardPeriodValue(period, stored.week || getStoredDashboardWeek());
  return normalizeDashboardPeriodValue(period, stored[period]);
}

function persistDashboardPeriodValue(period, value) {
  const stored = getStoredDashboardPeriodValues();
  stored[period] = value;
  localStorage.setItem(DASHBOARD_PERIOD_VALUES_KEY, JSON.stringify(stored));
}

function getDateRange(startDate, endDate) {
  const dates = [];
  const cursor = parseDate(startDate);
  const end = parseDate(endDate);
  while (cursor <= end) {
    dates.push(toIsoDateString(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
}

function getDashboardPeriodDates(all = {}) {
  const period = selectedDashboardPeriod || 'week';
  const value = normalizeDashboardPeriodValue(period, selectedDashboardPeriodValue);
  if (period === 'week') return getWeekDates(value);
  if (period === 'month') {
    const [year, month] = value.split('-').map(Number);
    const lastDay = new Date(year, month, 0).getDate();
    return getDateRange(`${value}-01`, `${value}-${String(lastDay).padStart(2, '0')}`);
  }
  if (period === 'year') return getDateRange(`${value}-01-01`, `${value}-12-31`);
  return Object.keys(all).filter(date => /^\d{4}-\d{2}-\d{2}$/.test(date)).sort();
}

function getDashboardPeriodEndDate(all = {}) {
  const dates = getDashboardPeriodDates(all);
  return dates[dates.length - 1] || state.date || todayISO();
}

function getPreviousDashboardPeriodDates(all = {}) {
  const period = selectedDashboardPeriod || 'week';
  const value = normalizeDashboardPeriodValue(period, selectedDashboardPeriodValue);
  if (period === 'all') return [];
  if (period === 'week') {
    const start = parseDate(getWeekDates(value)[0]);
    start.setDate(start.getDate() - 7);
    return getDateRange(toIsoDateString(start), toIsoDateString(new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6)));
  }
  if (period === 'month') {
    const [year, month] = value.split('-').map(Number);
    const previous = new Date(year, month - 2, 1);
    const previousValue = `${previous.getFullYear()}-${String(previous.getMonth() + 1).padStart(2, '0')}`;
    const lastDay = new Date(previous.getFullYear(), previous.getMonth() + 1, 0).getDate();
    return getDateRange(`${previousValue}-01`, `${previousValue}-${String(lastDay).padStart(2, '0')}`);
  }
  const previousYear = Number(value) - 1;
  return getDateRange(`${previousYear}-01-01`, `${previousYear}-12-31`);
}

function getStoredVisitGranularity() {
  const stored = String(localStorage.getItem(VISIT_GRANULARITY_KEY) || '').trim().toLowerCase();
  return ['day', 'week', 'month', 'year'].includes(stored) ? stored : 'week';
}

function updateDashboardWeekLabel() {
  if (!dashboardWeekLabel) return;
  const all = loadAll();
  if (state.date) all[state.date] = cloneState();
  const dates = getDashboardPeriodDates(all);
  const period = selectedDashboardPeriod || 'week';
  const value = normalizeDashboardPeriodValue(period, selectedDashboardPeriodValue);
  if (period === 'week') dashboardWeekLabel.textContent = `${value.replace('-W', ' · week ')} · ${formatShortDate(dates[0])} t/m ${formatShortDate(dates[dates.length - 1])}`;
  if (period === 'month') dashboardWeekLabel.textContent = new Intl.DateTimeFormat('nl-NL', { month: 'long', year: 'numeric' }).format(parseDate(`${value}-01`));
  if (period === 'year') dashboardWeekLabel.textContent = `Jaaroverzicht ${value}`;
  if (period === 'all') dashboardWeekLabel.textContent = dates.length ? `Alle data · ${formatShortDate(dates[0])} t/m ${formatShortDate(dates[dates.length - 1])}` : 'Alle data';
}

function updateDashboardPeriodControls() {
  const period = selectedDashboardPeriod || 'week';
  const value = normalizeDashboardPeriodValue(period, selectedDashboardPeriodValue);
  if (dashboardPeriodSelect) dashboardPeriodSelect.value = period;
  if (dashboardPeriodControl) dashboardPeriodControl.hidden = period === 'all';
  if (dashboardWeekPrevBtn) dashboardWeekPrevBtn.hidden = period === 'all';
  if (dashboardWeekNextBtn) dashboardWeekNextBtn.hidden = period === 'all';
  if (dashboardWeekNowBtn) dashboardWeekNowBtn.hidden = period === 'all';
  if (dashboardWeekInput) {
    dashboardWeekInput.type = period === 'month' ? 'month' : period === 'year' ? 'number' : 'week';
    dashboardWeekInput.min = period === 'year' ? '2000' : '';
    dashboardWeekInput.max = period === 'year' ? '2100' : '';
    dashboardWeekInput.step = period === 'year' ? '1' : '';
    dashboardWeekInput.value = period === 'all' ? '' : value;
  }
  if (dashboardPeriodInputLabel) dashboardPeriodInputLabel.textContent = period === 'month' ? 'Maand kiezen' : period === 'year' ? 'Jaar kiezen' : 'Week kiezen';
}

function setSelectedDashboardPeriod(period, value, options = {}) {
  selectedDashboardPeriod = ['week', 'month', 'year', 'all'].includes(period) ? period : 'week';
  selectedDashboardPeriodValue = normalizeDashboardPeriodValue(selectedDashboardPeriod, value || getStoredDashboardPeriodValue(selectedDashboardPeriod));
  if (selectedDashboardPeriod === 'week') selectedDashboardWeek = selectedDashboardPeriodValue;
  else if (selectedDashboardPeriod === 'month') selectedDashboardWeek = formatWeekInputValue(`${selectedDashboardPeriodValue}-01`);
  else if (selectedDashboardPeriod === 'year') selectedDashboardWeek = formatWeekInputValue(`${selectedDashboardPeriodValue}-01-01`);
  updateDashboardPeriodControls();
  if (!options.skipPersist) {
    localStorage.setItem(DASHBOARD_PERIOD_KEY, selectedDashboardPeriod);
    persistDashboardPeriodValue(selectedDashboardPeriod, selectedDashboardPeriodValue);
    if (selectedDashboardPeriod === 'week') localStorage.setItem(DASHBOARD_WEEK_KEY, selectedDashboardWeek);
  }
  updateDashboardWeekLabel();
  if (!options.skipRefresh) refreshProgress();
}

function setSelectedDashboardWeek(value, options = {}) {
  setSelectedDashboardPeriod('week', value, options);
}

function shiftDashboardPeriod(amount) {
  const step = Number(amount || 0);
  if (selectedDashboardPeriod === 'month') {
    const [year, month] = selectedDashboardPeriodValue.split('-').map(Number);
    const next = new Date(year, month - 1 + step, 1);
    setSelectedDashboardPeriod('month', `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}`);
    return;
  }
  if (selectedDashboardPeriod === 'year') {
    setSelectedDashboardPeriod('year', String(Number(selectedDashboardPeriodValue) + step));
    return;
  }
  const dates = getWeekDates(selectedDashboardPeriodValue || getStoredDashboardWeek());
  const next = parseDate(dates[0]);
  next.setDate(next.getDate() + step * 7);
  setSelectedDashboardPeriod('week', formatWeekInputValue(toIsoDateString(next)));
}

function setSelectedVisitGranularity(value, options = {}) {
  selectedVisitGranularity = ['day', 'week', 'month', 'year'].includes(String(value || '').toLowerCase())
    ? String(value).toLowerCase()
    : 'week';
  if (visitCountGranularitySelect) visitCountGranularitySelect.value = selectedVisitGranularity;
  if (!options.skipPersist) localStorage.setItem(VISIT_GRANULARITY_KEY, selectedVisitGranularity);
  if (!options.skipRefresh) refreshProgress();
}

function computeWeekTotals(all, dates) {
  const primaryTotals = {};
  const secondaryTotals = {};
  PRIMARY_GROUPS.forEach(group => {
    primaryTotals[group] = new Array(dates.length).fill(0);
    secondaryTotals[group] = new Array(dates.length).fill(0);
  });

  dates.forEach((date, index) => {
    const day = all[date];
    if (!day || !day.exercises) return;
    day.exercises.forEach(exercise => {
      const name = (exercise.name || '').trim();
      if (!name) return;
      const volume = (exercise.sets || []).reduce((sum, set) => sum + setVolume(set, exercise), 0);
      const { primary, secondaryGroups } = resolveExerciseMuscles(exercise);
      primaryTotals[primary][index] += volume;
      secondaryGroups.forEach(group => {
        if (secondaryTotals[group]) secondaryTotals[group][index] += volume;
      });
    });
  });

  return { primaryTotals, secondaryTotals };
}

function getDashboardSetRows(exercise) {
  return (exercise?.sets || []).filter(hasMeaningfulSetData);
}

function getDashboardSetReps(set, exercise) {
  return getSetRepData(set, exercise).total || 0;
}

function getDashboardHeaviestSetCandidate(set, exercise, date) {
  const reps = getSetRepData(set, exercise);
  const weights = getSetWeightData(set, exercise);
  const candidates = weights.splitMode
    ? [
      { side: 'L', weight: weights.left, reps: reps.left },
      { side: 'R', weight: weights.right, reps: reps.right }
    ]
    : [{ side: '', weight: weights.weight, reps: reps.reps }];
  return candidates
    .filter(candidate => Number(candidate.weight) > 0 && Number(candidate.reps) >= 1)
    .sort((a, b) => Number(b.weight) - Number(a.weight) || Number(b.reps) - Number(a.reps))
    .map(candidate => ({ ...candidate, date }))[0] || null;
}

function formatDashboardBestVolumeSet(record) {
  if (!record) return '-';
  const reps = getSetRepData(record.set, record.exercise);
  const weights = getSetWeightData(record.set, record.exercise);
  const calculation = weights.splitMode
    ? [
      Number(reps.left) > 0 && Number(weights.left) > 0 ? `L ${formatNumber(reps.left)} × ${formatNumber(weights.left)}` : '',
      Number(reps.right) > 0 && Number(weights.right) > 0 ? `R ${formatNumber(reps.right)} × ${formatNumber(weights.right)}` : ''
    ].filter(Boolean).join(' + ')
    : `1 × ${formatNumber(reps.reps || 0)} × ${formatNumber(weights.weight || 0)}`;
  return `${calculation} kg = ${formatNumber(Math.round(record.volume * 10) / 10)} kg`;
}

function formatDashboardHeaviestSet(record) {
  if (!record) return '-';
  return `${record.side ? `${record.side} · ` : ''}${formatNumber(record.weight)} kg × ${formatNumber(record.reps)} rep${Number(record.reps) === 1 ? '' : 's'}`;
}

function buildDashboardWeekSummary(all, dates) {
  const exercisesByKey = new Map();
  const musclesByKey = new Map();
  const sessions = [];

  dates.forEach(date => {
    const day = all[date] || {};
    const dayExercises = [];

    (day.exercises || []).forEach(exercise => {
      const name = String(exercise.name || '').trim();
      const sets = getDashboardSetRows(exercise);
      if (!name || !sets.length) return;
      const reps = sets.reduce((sum, set) => sum + getDashboardSetReps(set, exercise), 0);
      const volume = sets.reduce((sum, set) => sum + setVolume(set, exercise), 0);
      const muscles = resolveExerciseMuscles(exercise);
      const key = normalizeExerciseName(name);
      const dayRow = { date, name, sets: sets.length, reps, volume, primary: muscles.primary };
      dayExercises.push(dayRow);

      if (!exercisesByKey.has(key)) {
        exercisesByKey.set(key, { name, occurrences: 0, sets: 0, reps: 0, volume: 0, days: [], bestVolumeSet: null, heaviestSet: null });
      }
      const exerciseTotal = exercisesByKey.get(key);
      exerciseTotal.occurrences += 1;
      exerciseTotal.sets += sets.length;
      exerciseTotal.reps += reps;
      exerciseTotal.volume += volume;
      exerciseTotal.days.push(dayRow);
      sets.forEach(set => {
        const setRecord = { date, set, exercise, volume: setVolume(set, exercise) };
        if (setRecord.volume > 0 && (!exerciseTotal.bestVolumeSet || setRecord.volume > exerciseTotal.bestVolumeSet.volume)) {
          exerciseTotal.bestVolumeSet = setRecord;
        }
        const heaviestCandidate = getDashboardHeaviestSetCandidate(set, exercise, date);
        if (heaviestCandidate && (!exerciseTotal.heaviestSet
          || Number(heaviestCandidate.weight) > Number(exerciseTotal.heaviestSet.weight)
          || (Number(heaviestCandidate.weight) === Number(exerciseTotal.heaviestSet.weight) && Number(heaviestCandidate.reps) > Number(exerciseTotal.heaviestSet.reps)))) {
          exerciseTotal.heaviestSet = heaviestCandidate;
        }
      });

      const primary = muscles.primary || 'Overig';
      if (!musclesByKey.has(primary)) {
        musclesByKey.set(primary, { name: primary, dates: new Set(), exercises: new Map(), sets: 0, reps: 0, volume: 0 });
      }
      const muscleTotal = musclesByKey.get(primary);
      muscleTotal.dates.add(date);
      muscleTotal.sets += sets.length;
      muscleTotal.reps += reps;
      muscleTotal.volume += volume;
      if (!muscleTotal.exercises.has(key)) {
        muscleTotal.exercises.set(key, { name, sets: 0, reps: 0, volume: 0 });
      }
      const muscleExercise = muscleTotal.exercises.get(key);
      muscleExercise.sets += sets.length;
      muscleExercise.reps += reps;
      muscleExercise.volume += volume;
    });

    if (dayExercises.length || isWorkoutDay(day)) {
      sessions.push({
        date,
        sessionName: String(day.sessionName || '').trim() || 'Training',
        exercises: dayExercises,
        exerciseCount: dayExercises.length,
        sets: dayExercises.reduce((sum, row) => sum + row.sets, 0),
        reps: dayExercises.reduce((sum, row) => sum + row.reps, 0),
        volume: dayExercises.reduce((sum, row) => sum + row.volume, 0),
        minutes: computeTrainingDurationMinutes(day)
      });
    }
  });

  const exercises = Array.from(exercisesByKey.values()).sort((a, b) => b.sets - a.sets || b.volume - a.volume || a.name.localeCompare(b.name, 'nl-NL'));
  const muscles = Array.from(musclesByKey.values()).map(row => ({
    ...row,
    trainingDays: row.dates.size,
    exerciseCount: row.exercises.size,
    exerciseRows: Array.from(row.exercises.values()).sort((a, b) => b.sets - a.sets || b.volume - a.volume)
  })).sort((a, b) => b.sets - a.sets || b.volume - a.volume || a.name.localeCompare(b.name, 'nl-NL'));

  return {
    sessions,
    exercises,
    muscles,
    totals: {
      sessions: sessions.length,
      exercises: exercises.length,
      sets: exercises.reduce((sum, row) => sum + row.sets, 0),
      reps: exercises.reduce((sum, row) => sum + row.reps, 0),
      volume: exercises.reduce((sum, row) => sum + row.volume, 0),
      minutes: sessions.reduce((sum, row) => sum + row.minutes, 0)
    }
  };
}

function hasDashboardNutrition(day) {
  const nutrition = normalizeNutritionData(day?.nutrition || day);
  return nutrition.mealEntries.length > 0
    || [nutrition.calories, nutrition.protein, nutrition.fat, nutrition.carbs].some(value => String(value ?? '').trim() !== '');
}

function buildDashboardNutritionRows(all, dates) {
  return dates.map(date => {
    const day = all[date] || {};
    const nutrition = normalizeNutritionData(day?.nutrition || day);
    const totals = getNutritionTotals(nutrition);
    const meals = MEAL_GROUPS.map(([key, label]) => {
      const entries = nutrition.mealEntries.filter(entry => entry.meal === key);
      const mealTotals = entries.reduce((result, entry) => {
        const values = scaleEntryNutrients(entry);
        NUTRIENT_KEYS.forEach(nutrient => { result[nutrient] += values[nutrient]; });
        return result;
      }, normalizeNutrients({}));
      return { key, label, entries, totals: mealTotals };
    }).filter(meal => meal.entries.length);
    return {
      date,
      filled: hasDashboardNutrition(day),
      totals,
      meals,
      steps: Number(nutrition.steps) || 0,
      sleepMinutes: computeSleepDurationMinutes(nutrition.bedTime, nutrition.wakeTime),
      bodyweight: Number(day.bodyweight) || 0
    };
  });
}

function averageDashboardValue(rows, getter) {
  if (!rows.length) return 0;
  return rows.reduce((sum, row) => sum + Number(getter(row) || 0), 0) / rows.length;
}

function formatDashboardDelta(value, suffix = '') {
  if (!Number.isFinite(value) || Math.abs(value) < 0.005) return `0${suffix}`;
  return `${value > 0 ? '+' : ''}${formatNumber(Math.round(value * 10) / 10)}${suffix}`;
}

function dashboardKpiHtml(label, value, detail = '', tone = '') {
  return `<article class="dashboard-kpi ${tone}"><span>${escapeHtml(label)}</span><strong>${value}</strong>${detail ? `<small>${detail}</small>` : ''}</article>`;
}

function renderDashboardWeekKpis(summary, previousSummary, nutritionRows, previousNutritionRows, all, dates, previousDates) {
  if (!dashboardWeekKpis) return;
  const filledNutrition = nutritionRows.filter(row => row.filled);
  const previousFilledNutrition = previousNutritionRows.filter(row => row.filled);
  const weights = dates.map(date => Number(all[date]?.bodyweight)).filter(value => value > 0);
  const previousWeights = previousDates.map(date => Number(all[date]?.bodyweight)).filter(value => value > 0);
  const weightAverage = weights.length ? averageDashboardValue(weights, value => value) : 0;
  const previousWeightAverage = previousWeights.length ? averageDashboardValue(previousWeights, value => value) : 0;
  const calorieAverage = averageDashboardValue(filledNutrition, row => row.totals.calories);
  const previousCalorieAverage = averageDashboardValue(previousFilledNutrition, row => row.totals.calories);
  const proteinAverage = averageDashboardValue(filledNutrition, row => row.totals.protein);
  const stepDays = nutritionRows.filter(row => Number(row.steps) > 0);
  const previousStepDays = previousNutritionRows.filter(row => Number(row.steps) > 0);
  const averageSteps = averageDashboardValue(stepDays, row => row.steps);
  const previousAverageSteps = averageDashboardValue(previousStepDays, row => row.steps);
  const timedSessions = summary.sessions.filter(session => Number(session.minutes) > 0);
  const previousTimedSessions = previousSummary.sessions.filter(session => Number(session.minutes) > 0);
  const averageDuration = averageDashboardValue(timedSessions, session => session.minutes);
  const previousAverageDuration = averageDashboardValue(previousTimedSessions, session => session.minutes);

  dashboardWeekKpis.innerHTML = [
    dashboardKpiHtml('Trainingen', formatNumber(summary.totals.sessions), previousDates.length ? `${formatDashboardDelta(summary.totals.sessions - previousSummary.totals.sessions)} t.o.v. vorige periode` : 'over alle opgeslagen data', 'accent'),
    dashboardKpiHtml('Gemiddelde trainingsduur', averageDuration ? `${formatNumber(Math.round(averageDuration))} min` : '-', previousAverageDuration ? `${formatDashboardDelta(averageDuration - previousAverageDuration, ' min')} t.o.v. vorige periode` : `${timedSessions.length} training${timedSessions.length === 1 ? '' : 'en'} met tijd`),
    dashboardKpiHtml('Gemiddelde stappen', averageSteps ? formatNumber(Math.round(averageSteps)) : '-', previousAverageSteps ? `${formatDashboardDelta(averageSteps - previousAverageSteps)} per dag t.o.v. vorige periode` : `${stepDays.length} ingevulde dag${stepDays.length === 1 ? '' : 'en'}`),
    dashboardKpiHtml('Gewicht gemiddeld', weightAverage ? `${formatNumber(Math.round(weightAverage * 100) / 100)} kg` : '-', weightAverage && previousWeightAverage ? `${formatDashboardDelta(weightAverage - previousWeightAverage, ' kg')} t.o.v. vorige periode` : `${weights.length} meting${weights.length === 1 ? '' : 'en'}`),
    dashboardKpiHtml('Calorieën gemiddeld', calorieAverage ? `${formatNumber(Math.round(calorieAverage))} kcal` : '-', previousCalorieAverage ? `${formatDashboardDelta(calorieAverage - previousCalorieAverage, ' kcal')} t.o.v. vorige periode` : `${filledNutrition.length} voedingsdag${filledNutrition.length === 1 ? '' : 'en'}`),
    dashboardKpiHtml('Eiwit gemiddeld', proteinAverage ? `${formatNumber(Math.round(proteinAverage))} g` : '-', `${filledNutrition.length} ingevulde dag${filledNutrition.length === 1 ? '' : 'en'}`)
  ].join('');
}

function renderDashboardSessions(summary) {
  if (!dashboardWeekSessions) return;
  if (dashboardSessionBadge) dashboardSessionBadge.textContent = `${summary.sessions.length} training${summary.sessions.length === 1 ? '' : 'en'}`;
  if (!summary.sessions.length) {
    dashboardWeekSessions.innerHTML = '<p class="dashboard-empty">Geen uitgevoerde trainingen in deze periode.</p>';
    return;
  }
  const counts = summary.sessions.reduce((result, session) => {
    result[session.sessionName] = (result[session.sessionName] || 0) + 1;
    return result;
  }, {});
  const countLine = Object.entries(counts).map(([name, count]) => `${escapeHtml(name)} <b>${count}×</b>`).join('<span class="dot">·</span>');
  dashboardWeekSessions.innerHTML = `<div class="session-count-line">${countLine}</div><div class="session-cards">${summary.sessions.map(session => `
    <button class="session-card" type="button" data-dashboard-date="${session.date}">
      <span>${formatLongDate(session.date)}</span><strong>${escapeHtml(session.sessionName)}</strong>
      <small>${session.exerciseCount} oefeningen · ${session.sets} sets · ${formatNumber(session.reps)} reps · ${formatNumber(Math.round(session.volume))} kg${session.minutes ? ` · ${session.minutes} min` : ''}</small>
    </button>`).join('')}</div>`;
}

function renderDashboardExerciseSummary(summary) {
  if (!dashboardWeekExercises) return;
  if (!summary.exercises.length) {
    dashboardWeekExercises.innerHTML = '<p class="dashboard-empty">Nog geen oefeningen gelogd in deze periode.</p>';
    return;
  }
  dashboardWeekExercises.innerHTML = summary.exercises.map(row => `<details class="weekly-report-row exercise-row">
    <summary><span class="report-name"><strong>${escapeHtml(row.name)}</strong><small>${row.occurrences}× uitgevoerd</small></span><span><b>${row.sets}</b><small>sets</small></span><span><b>${formatNumber(row.reps)}</b><small>reps</small></span><span class="report-volume"><b>${formatNumber(Math.round(row.volume))} kg</b><small>volume</small></span><span class="report-record"><b>${formatDashboardBestVolumeSet(row.bestVolumeSet)}</b><small>beste setvolume${row.bestVolumeSet ? ` · ${formatShortDate(row.bestVolumeSet.date)}` : ''}</small></span><span class="report-record"><b>${formatDashboardHeaviestSet(row.heaviestSet)}</b><small>zwaarste set${row.heaviestSet ? ` · ${formatShortDate(row.heaviestSet.date)}` : ''}</small></span></summary>
    <div class="report-detail">${row.days.map(day => `<button type="button" data-dashboard-date="${day.date}"><span>${formatLongDate(day.date)}</span><b>${day.sets} sets · ${formatNumber(day.reps)} reps · ${formatNumber(Math.round(day.volume))} kg</b></button>`).join('')}</div>
  </details>`).join('');
}

function renderDashboardMuscleSummary(summary) {
  if (!dashboardWeekMuscles) return;
  if (!summary.muscles.length) {
    dashboardWeekMuscles.innerHTML = '<p class="dashboard-empty">Nog geen primary-muscledata in deze periode.</p>';
    return;
  }
  dashboardWeekMuscles.innerHTML = summary.muscles.map(row => `<details class="weekly-report-row muscle-row" style="--row-color:${CATEGORY_COLORS[row.name] || '#0f6b66'}">
    <summary><span class="report-name"><strong>${escapeHtml(row.name)}</strong><small>${row.trainingDays} trainingsdag${row.trainingDays === 1 ? '' : 'en'} · ${row.exerciseCount} oefeningen</small></span><span><b>${row.sets}</b><small>sets</small></span><span><b>${formatNumber(row.reps)}</b><small>reps</small></span><span class="report-volume"><b>${formatNumber(Math.round(row.volume))} kg</b><small>volume</small></span></summary>
    <div class="report-detail">${row.exerciseRows.map(exercise => `<div><span>${escapeHtml(exercise.name)}</span><b>${exercise.sets} sets · ${formatNumber(exercise.reps)} reps · ${formatNumber(Math.round(exercise.volume))} kg</b></div>`).join('')}</div>
  </details>`).join('');
}

function getDashboardWeightWeeks(all) {
  const groups = new Map();
  getBodyweightPoints(all).forEach(point => {
    const week = formatWeekInputValue(point.date);
    if (!groups.has(week)) groups.set(week, []);
    groups.get(week).push(point);
  });
  return Array.from(groups.entries()).sort(([a], [b]) => a.localeCompare(b)).map(([week, points]) => {
    const values = points.map(point => point.weight);
    const dates = getWeekDates(week);
    return {
      week,
      date: dates[0],
      endDate: dates[6],
      weight: averageDashboardValue(values, value => value),
      min: Math.min(...values),
      max: Math.max(...values),
      count: values.length
    };
  });
}

function renderDashboardWeightChart(all) {
  if (!weightWeeklyChart) return;
  const rangeValue = weightTrendRangeSelect?.value || '8';
  const periodDates = getDashboardPeriodDates(all);
  const periodStart = periodDates[0] || '';
  const periodEnd = periodDates[periodDates.length - 1] || '';
  let points = getDashboardWeightWeeks(all);
  if (selectedDashboardPeriod === 'week') {
    const cutoffWeek = formatWeekInputValue(getDashboardPeriodEndDate(all));
    points = points.filter(point => point.week <= cutoffWeek);
    if (rangeValue !== 'all') points = points.slice(-Math.max(1, Number(rangeValue) || 8));
  } else if (selectedDashboardPeriod !== 'all') {
    points = points.filter(point => point.endDate >= periodStart && point.date <= periodEnd);
  }
  if (weightTrendRangeSelect) {
    weightTrendRangeSelect.disabled = selectedDashboardPeriod !== 'week';
    weightTrendRangeSelect.title = selectedDashboardPeriod === 'week' ? 'Aantal weken tonen' : 'De gekozen dashboardperiode bepaalt het bereik';
  }
  const weights = points.map(point => point.weight);
  const lowest = weights.length ? Math.min(...weights) : 0;
  const highest = weights.length ? Math.max(...weights) : 0;
  const spread = Math.max(0.5, highest - lowest);
  const rawStep = spread / 4;
  const step = [0.1, 0.2, 0.25, 0.5, 1, 2, 2.5, 5].find(candidate => candidate >= rawStep) || 5;
  let axisMin = Math.floor((lowest - step) / step) * step;
  let axisMax = Math.ceil((highest + step) / step) * step;
  if (axisMax <= axisMin) axisMax = axisMin + step * 4;
  drawChart(weightWeeklyChart, points, {
    valueKey: 'weight',
    lineColor: '#0f6b66',
    dotColor: '#c2552d',
    emptyLabel: 'Nog geen lichaamsgewicht beschikbaar.',
    yLabel: 'Weekgemiddelde (kg)',
    minValue: Math.max(0, axisMin),
    maxValue: axisMax,
    tickFormatter: value => `${formatNumber(Math.round(value * 100) / 100)} kg`,
    readoutEl: weightWeeklyReadout,
    readoutFormatter: hit => `${hit.week.replace('-W', ' · week ')} • ${formatNumber(Math.round(hit.weight * 100) / 100)} kg gemiddeld • ${hit.count} meting${hit.count === 1 ? '' : 'en'}`,
    tooltipBuilder: hit => `<span class="title">${hit.week.replace('-W', ' · week ')}</span><span class="value">Gemiddeld: ${formatNumber(Math.round(hit.weight * 100) / 100)} kg</span><span class="title">Laag ${formatNumber(hit.min)} kg · Hoog ${formatNumber(hit.max)} kg · ${hit.count} metingen</span>`
  });
}

function drawNutritionWeekChart(canvas, rows) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const padding = { left: 54, right: 52, top: 24, bottom: 42 };
  const chartWidth = w - padding.left - padding.right;
  const chartHeight = h - padding.top - padding.bottom;
  const maxCalories = Math.max(1, ...rows.map(row => row.totals.calories));
  const maxProtein = Math.max(1, ...rows.map(row => row.totals.protein));
  const slot = chartWidth / Math.max(rows.length, 1);
  const labelStep = Math.max(1, Math.ceil(rows.length / 8));
  const hitboxes = [];
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(26,26,26,.12)';
  ctx.beginPath(); ctx.moveTo(padding.left, padding.top); ctx.lineTo(padding.left, h - padding.bottom); ctx.lineTo(w - padding.right, h - padding.bottom); ctx.stroke();
  rows.forEach((row, index) => {
    const x = padding.left + index * slot + slot * 0.18;
    const width = slot * 0.64;
    const barHeight = row.filled ? (row.totals.calories / maxCalories) * chartHeight : 0;
    const y = h - padding.bottom - barHeight;
    ctx.fillStyle = row.filled ? 'rgba(194,85,45,.72)' : 'rgba(26,26,26,.06)';
    ctx.fillRect(x, row.filled ? y : h - padding.bottom - 2, width, row.filled ? barHeight : 2);
    ctx.fillStyle = '#6a5e54'; ctx.font = '11px Space Grotesk'; ctx.textAlign = 'center';
    if (index === 0 || index === rows.length - 1 || index % labelStep === 0) {
      const axisLabel = row.label
        ? new Intl.DateTimeFormat('nl-NL', { month: 'short' }).format(parseDate(row.date))
        : selectedDashboardPeriod === 'month'
          ? String(parseDate(row.date).getDate())
          : new Intl.DateTimeFormat('nl-NL', { weekday: 'short' }).format(parseDate(row.date));
      ctx.fillText(axisLabel, x + width / 2, h - 14);
    }
    hitboxes.push({ x, y: padding.top, width, height: chartHeight, row });
  });
  ctx.strokeStyle = '#0f6b66'; ctx.lineWidth = 3; ctx.beginPath();
  let started = false;
  rows.forEach((row, index) => {
    if (!row.filled) return;
    const x = padding.left + index * slot + slot / 2;
    const y = h - padding.bottom - (row.totals.protein / maxProtein) * chartHeight;
    if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
  });
  ctx.stroke();
  rows.forEach((row, index) => {
    if (!row.filled) return;
    const x = padding.left + index * slot + slot / 2;
    const y = h - padding.bottom - (row.totals.protein / maxProtein) * chartHeight;
    ctx.fillStyle = '#0f6b66'; ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
  });
  ctx.fillStyle = '#c2552d'; ctx.font = '700 11px Space Grotesk'; ctx.textAlign = 'left'; ctx.fillText('kcal', 8, 16);
  ctx.fillStyle = '#0f6b66'; ctx.textAlign = 'right'; ctx.fillText('eiwit', w - 8, 16);
  canvas._nutritionHitboxes = hitboxes;
  if (canvas._nutritionHoverBound) return;
  canvas._nutritionHoverBound = true;
  const nutritionHoverHandler = event => {
    const point = getCanvasPointer(canvas, event);
    if (!point) return;
    const hit = (canvas._nutritionHitboxes || []).find(box => point.x >= box.x && point.x <= box.x + box.width && point.y >= box.y && point.y <= box.y + box.height);
    if (!hit) { hideChartTooltip(); return; }
    const row = hit.row;
    const periodLabel = row.label || formatShortDate(row.date);
    if (nutritionWeekReadout) nutritionWeekReadout.textContent = row.filled
      ? `${periodLabel} • ${formatNumber(Math.round(row.totals.calories))} kcal • E ${formatNumber(Math.round(row.totals.protein))} g • K ${formatNumber(Math.round(row.totals.carbs))} g • V ${formatNumber(Math.round(row.totals.fat))} g`
      : `${periodLabel} • geen voeding ingevuld`;
    showChartTooltip(`<span class="title">${row.label || formatLongDate(row.date)}</span><span class="value">${row.filled ? `${formatNumber(Math.round(row.totals.calories))} kcal` : 'Geen voeding ingevuld'}</span>${row.filled ? `<span class="title">Eiwit ${formatNumber(row.totals.protein)} g · Koolhydraten ${formatNumber(row.totals.carbs)} g · Vet ${formatNumber(row.totals.fat)} g · Vezels ${formatNumber(row.totals.fiber)} g</span>` : ''}`, point.clientX, point.clientY);
  };
  ['pointermove', 'mousemove', 'pointerdown', 'touchstart', 'touchmove'].forEach(eventName => {
    canvas.addEventListener(eventName, nutritionHoverHandler, eventName.startsWith('touch') ? { passive: true } : undefined);
  });
  const nutritionLeaveHandler = () => {
    hideChartTooltip();
    if (nutritionWeekReadout) nutritionWeekReadout.textContent = 'Beweeg over een dag voor alle macro\'s.';
  };
  canvas.addEventListener('mouseleave', nutritionLeaveHandler);
  canvas.addEventListener('pointerleave', nutritionLeaveHandler);
  canvas.addEventListener('touchend', nutritionLeaveHandler, { passive: true });
}

function getDashboardNutritionChartRows(rows) {
  if (selectedDashboardPeriod === 'week' || selectedDashboardPeriod === 'month') return rows;
  const groups = new Map();
  rows.filter(row => row.filled).forEach(row => {
    const key = row.date.slice(0, 7);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(row);
  });
  return Array.from(groups.entries()).map(([key, monthRows]) => {
    const totals = normalizeNutrients({});
    NUTRIENT_KEYS.forEach(nutrient => { totals[nutrient] = averageDashboardValue(monthRows, row => row.totals[nutrient]); });
    return {
      date: `${key}-01`,
      label: new Intl.DateTimeFormat('nl-NL', { month: 'short', year: 'numeric' }).format(parseDate(`${key}-01`)),
      filled: true,
      totals
    };
  });
}

function renderDashboardNutrition(nutritionRows, all, dates, previousDates) {
  const filled = nutritionRows.filter(row => row.filled);
  const weights = dates.map(date => Number(all[date]?.bodyweight)).filter(value => value > 0);
  const previousWeights = previousDates.map(date => Number(all[date]?.bodyweight)).filter(value => value > 0);
  const weightAverage = weights.length ? averageDashboardValue(weights, value => value) : 0;
  const previousWeightAverage = previousWeights.length ? averageDashboardValue(previousWeights, value => value) : 0;
  const averages = key => averageDashboardValue(filled, row => row.totals[key]);
  if (dashboardWeightNutritionKpis) {
    dashboardWeightNutritionKpis.innerHTML = [
      dashboardKpiHtml('Gemiddeld gewicht', weightAverage ? `${formatNumber(Math.round(weightAverage * 100) / 100)} kg` : '-', weightAverage && previousWeightAverage ? `${formatDashboardDelta(weightAverage - previousWeightAverage, ' kg')} vs vorige periode` : `${weights.length} metingen`),
      dashboardKpiHtml('Calorieën', filled.length ? `${formatNumber(Math.round(averages('calories')))} kcal` : '-', 'gemiddeld per ingevulde dag', 'volume'),
      dashboardKpiHtml('Eiwit', filled.length ? `${formatNumber(Math.round(averages('protein')))} g` : '-', 'gemiddeld per ingevulde dag'),
      dashboardKpiHtml('Koolhydraten', filled.length ? `${formatNumber(Math.round(averages('carbs')))} g` : '-', 'gemiddeld per ingevulde dag'),
      dashboardKpiHtml('Vet', filled.length ? `${formatNumber(Math.round(averages('fat')))} g` : '-', 'gemiddeld per ingevulde dag'),
      dashboardKpiHtml('Vezels', filled.length ? `${formatNumber(Math.round(averages('fiber') * 10) / 10)} g` : '-', `${filled.length} ingevulde voedingsdag${filled.length === 1 ? '' : 'en'}`)
    ].join('');
  }
  drawNutritionWeekChart(nutritionWeekChart, getDashboardNutritionChartRows(nutritionRows));
  if (!dashboardNutritionDays) return;
  const visibleRows = selectedDashboardPeriod === 'week'
    ? nutritionRows
    : nutritionRows.filter(row => row.filled || row.bodyweight || row.steps || row.sleepMinutes);
  dashboardNutritionDays.innerHTML = visibleRows.length ? visibleRows.map(row => `<details class="nutrition-day-row${row.filled ? '' : ' empty'}">
    <summary><span><strong>${formatLongDate(row.date)}</strong><small>${row.bodyweight ? `${formatNumber(row.bodyweight)} kg` : 'geen weging'}</small></span><b>${row.filled ? `${formatNumber(Math.round(row.totals.calories))} kcal` : 'niet ingevuld'}</b><small>${row.filled ? `E ${formatNumber(row.totals.protein)} · K ${formatNumber(row.totals.carbs)} · V ${formatNumber(row.totals.fat)} · vezels ${formatNumber(row.totals.fiber)} g` : 'Open het voedingstabblad om deze dag aan te vullen'}</small></summary>
    <div>${row.meals.length ? row.meals.map(meal => `<article><span>${escapeHtml(meal.label)}</span><b>${formatNumber(Math.round(meal.totals.calories))} kcal · ${formatNumber(meal.totals.protein)} g eiwit</b><small>${meal.entries.map(entry => escapeHtml(entry.name)).join(', ')}</small></article>`).join('') : '<p>Geen maaltijdproducten vastgelegd.</p>'}<button class="ghost small" type="button" data-dashboard-nutrition-date="${row.date}">Open voeding</button></div>
  </details>`).join('') : '<p class="dashboard-empty">Geen voeding of gewicht gevonden in deze periode.</p>';
}

function renderDashboardGymSummary(summary, previousSummary, previousDates) {
  if (dashboardGymBadge) dashboardGymBadge.textContent = `${summary.totals.sessions} training${summary.totals.sessions === 1 ? '' : 'en'}`;
  const timedSessions = summary.sessions.filter(session => Number(session.minutes) > 0);
  const previousTimedSessions = previousSummary.sessions.filter(session => Number(session.minutes) > 0);
  const totalMinutes = timedSessions.reduce((sum, session) => sum + Number(session.minutes || 0), 0);
  const previousTotalMinutes = previousTimedSessions.reduce((sum, session) => sum + Number(session.minutes || 0), 0);
  const averageMinutes = averageDashboardValue(timedSessions, session => session.minutes);
  const previousAverageMinutes = averageDashboardValue(previousTimedSessions, session => session.minutes);
  if (dashboardGymKpis) {
    dashboardGymKpis.innerHTML = [
      dashboardKpiHtml('Aantal trainingen', formatNumber(summary.totals.sessions), previousDates.length ? `${formatDashboardDelta(summary.totals.sessions - previousSummary.totals.sessions)} t.o.v. vorige periode` : 'over alle opgeslagen data', 'accent'),
      dashboardKpiHtml('Totale trainingsduur', totalMinutes ? `${formatNumber(totalMinutes)} min` : '-', previousTotalMinutes ? `${formatDashboardDelta(totalMinutes - previousTotalMinutes, ' min')} t.o.v. vorige periode` : `${timedSessions.length} trainingen met tijd`),
      dashboardKpiHtml('Gemiddelde duur', averageMinutes ? `${formatNumber(Math.round(averageMinutes))} min` : '-', previousAverageMinutes ? `${formatDashboardDelta(averageMinutes - previousAverageMinutes, ' min')} t.o.v. vorige periode` : 'per training met start- en eindtijd')
    ].join('');
  }
  if (!dashboardGymBreakdown) return;
  const counts = summary.sessions.reduce((result, session) => {
    result[session.sessionName] = (result[session.sessionName] || 0) + 1;
    return result;
  }, {});
  dashboardGymBreakdown.innerHTML = Object.keys(counts).length
    ? Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([name, count]) => `${escapeHtml(name)} <b>${count}×</b>`).join('<span class="dot">·</span>')
    : '<span>Geen trainingen in deze periode.</span>';
}

function renderDashboardReport(all) {
  const dates = getDashboardPeriodDates(all);
  const previousDates = getPreviousDashboardPeriodDates(all);
  const summary = buildDashboardWeekSummary(all, dates);
  const previousSummary = buildDashboardWeekSummary(all, previousDates);
  const nutritionRows = buildDashboardNutritionRows(all, dates);
  const previousNutritionRows = buildDashboardNutritionRows(all, previousDates);
  renderDashboardWeekKpis(summary, previousSummary, nutritionRows, previousNutritionRows, all, dates, previousDates);
  renderDashboardSessions(summary);
  renderDashboardExerciseSummary(summary);
  renderDashboardMuscleSummary(summary);
  renderDashboardNutrition(nutritionRows, all, dates, previousDates);
  renderDashboardGymSummary(summary, previousSummary, previousDates);
  renderDashboardWeightChart(all);
}

function renderLegend(container, groups, activeGroup = '', chartKey = '') {
  if (!container) return;
  container.innerHTML = '';

  if (!groups.length) return;

  const allItem = document.createElement('button');
  allItem.type = 'button';
  allItem.className = `legend-item ${!activeGroup ? 'is-active' : 'is-muted'}`.trim();
  allItem.dataset.chartFilter = chartKey;
  allItem.dataset.group = '';
  allItem.textContent = 'Alles';
  container.appendChild(allItem);

  groups.forEach(group => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = `legend-item ${activeGroup === group ? 'is-active' : activeGroup ? 'is-muted' : ''}`.trim();
    item.dataset.chartFilter = chartKey;
    item.dataset.group = group;
    item.innerHTML = `<span class="legend-swatch" style="background:${CATEGORY_COLORS[group] || '#b2bec3'}"></span>${group}`;
    container.appendChild(item);
  });
}

function getChartTooltip() {
  if (chartTooltip) return chartTooltip;
  chartTooltip = document.createElement('div');
  chartTooltip.className = 'chart-tooltip';
  document.body.appendChild(chartTooltip);
  return chartTooltip;
}

function hideChartTooltip() {
  const tooltip = getChartTooltip();
  tooltip.classList.remove('visible');
}

function showChartTooltip(content, x, y) {
  const tooltip = getChartTooltip();
  tooltip.innerHTML = content;
  tooltip.classList.add('visible');
  tooltip.style.left = `${x + 14}px`;
  tooltip.style.top = `${y + 14}px`;
}

function updateChartReadout(readoutEl, hit) {
  if (!readoutEl) return;
  if (!hit) {
    readoutEl.textContent = 'Beweeg over de chart voor details.';
    return;
  }
  readoutEl.textContent = `${formatShortDate(hit.date)} • ${hit.group}: ${formatNumber(hit.value)} kg • Dagtotaal: ${formatNumber(hit.total)} kg`;
}

function updateLineChartReadout(readoutEl, hit, formatter) {
  if (!readoutEl) return;
  if (!hit) {
    readoutEl.textContent = 'Beweeg over de chart voor details.';
    return;
  }
  readoutEl.textContent = typeof formatter === 'function'
    ? formatter(hit)
    : `${formatShortDate(hit.date)} • ${formatNumber(hit.volume)} kg`;
}

function getCanvasPointer(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const clientX = event.clientX ?? event.touches?.[0]?.clientX;
  const clientY = event.clientY ?? event.touches?.[0]?.clientY;
  if (clientX == null || clientY == null) return null;

  const x = (clientX - rect.left) * scaleX;
  const y = (clientY - rect.top) * scaleY;
  return {
    x,
    y,
    clientX,
    clientY
  };
}

function getCanvasHit(canvas, event) {
  const position = getCanvasPointer(canvas, event);
  if (!position) return null;

  const hit = (canvas._stackedHitboxes || []).find(box =>
    position.x >= box.x && position.x <= box.x + box.width && position.y >= box.y && position.y <= box.y + box.height
  );

  return {
    hit,
    clientX: position.clientX,
    clientY: position.clientY
  };
}

function setChartGroupFilter(chartKey, group) {
  if (chartKey === 'primary') {
    selectedPrimaryChartGroup = selectedPrimaryChartGroup === group ? '' : group;
  }
  if (chartKey === 'secondary') {
    selectedSecondaryChartGroup = selectedSecondaryChartGroup === group ? '' : group;
  }
  refreshProgress();
}

function bindStackedChartHover(canvas, hitboxes, readoutEl) {
  if (!canvas) return;
  canvas._stackedHitboxes = hitboxes;
  canvas._stackedReadout = readoutEl || null;
  canvas.classList.toggle('chart-hover', hitboxes.length > 0);
  updateChartReadout(canvas._stackedReadout, null);

  if (canvas._hoverBound) return;
  canvas._hoverBound = true;

  const moveHandler = event => {
    const position = getCanvasHit(canvas, event);
    const hit = position?.hit || null;

    if (!hit) {
      hideChartTooltip();
      updateChartReadout(canvas._stackedReadout, null);
      return false;
    }

    updateChartReadout(canvas._stackedReadout, hit);
    showChartTooltip(
      `<span class="title">${formatShortDate(hit.date)} · ${hit.group}</span><span class="value">${formatNumber(hit.value)} kg</span><span class="title">Dagtotaal: ${formatNumber(hit.total)} kg</span>`,
      position.clientX,
      position.clientY
    );
    return true;
  };

  canvas.addEventListener('pointermove', moveHandler);
  canvas.addEventListener('mousemove', moveHandler);
  canvas.addEventListener('pointerdown', moveHandler);
  canvas.addEventListener('touchstart', moveHandler, { passive: true });
  canvas.addEventListener('touchmove', moveHandler, { passive: true });

  const leaveHandler = () => {
    hideChartTooltip();
    updateChartReadout(canvas._stackedReadout, null);
  };

  canvas.addEventListener('mouseleave', leaveHandler);
  canvas.addEventListener('pointerleave', leaveHandler);
  canvas.addEventListener('touchend', leaveHandler, { passive: true });
}

function bindLineChartHover(canvas, hitboxes, options = {}) {
  if (!canvas) return;
  canvas._lineHitboxes = hitboxes;
  canvas._lineTooltipBuilder = options.tooltipBuilder || null;
  canvas._lineReadout = options.readoutEl || null;
  canvas._lineReadoutFormatter = options.readoutFormatter || null;
  canvas.classList.toggle('chart-hover', hitboxes.length > 0);
  updateLineChartReadout(canvas._lineReadout, null, canvas._lineReadoutFormatter);

  if (canvas._lineHoverBound) return;
  canvas._lineHoverBound = true;

  const moveHandler = event => {
    const position = getCanvasPointer(canvas, event);
    if (!position) return false;

    const hit = (canvas._lineHitboxes || []).find(point =>
      Math.hypot(position.x - point.x, position.y - point.y) <= point.radius
    );

    if (!hit) {
      hideChartTooltip();
      updateLineChartReadout(canvas._lineReadout, null, canvas._lineReadoutFormatter);
      return false;
    }

    updateLineChartReadout(canvas._lineReadout, hit, canvas._lineReadoutFormatter);
    showChartTooltip(
      typeof canvas._lineTooltipBuilder === 'function'
        ? canvas._lineTooltipBuilder(hit)
        : `<span class="title">${formatShortDate(hit.date)}</span><span class="value">Totaal volume: ${formatNumber(hit.volume)} kg</span><span class="title">Sets x reps x gewicht</span><span class="value">${hit.setsDetail || '-'}</span>`,
      position.clientX,
      position.clientY
    );
    return true;
  };

  canvas.addEventListener('pointermove', moveHandler);
  canvas.addEventListener('mousemove', moveHandler);
  canvas.addEventListener('pointerdown', moveHandler);
  canvas.addEventListener('touchstart', moveHandler, { passive: true });
  canvas.addEventListener('touchmove', moveHandler, { passive: true });

  const leaveHandler = () => {
    hideChartTooltip();
    updateLineChartReadout(canvas._lineReadout, null, canvas._lineReadoutFormatter);
  };
  canvas.addEventListener('mouseleave', leaveHandler);
  canvas.addEventListener('pointerleave', leaveHandler);
  canvas.addEventListener('touchend', leaveHandler, { passive: true });
}

function updateDurationReadout(readoutEl, hit) {
  if (!readoutEl) return;
  if (!hit) {
    readoutEl.textContent = 'Beweeg over de chart voor details.';
    return;
  }
  const sessionPart = hit.sessionName ? ` • ${hit.sessionName}` : '';
  readoutEl.textContent = `${formatShortDate(hit.date)} • ${formatNumber(hit.minutes)} min • ${formatTrainingWindow(hit.startTime, hit.endTime)}${sessionPart}`;
}

function bindDurationChartHover(canvas, hitboxes, readoutEl) {
  if (!canvas) return;
  canvas._durationHitboxes = hitboxes;
  canvas._durationReadout = readoutEl || null;
  canvas.classList.toggle('chart-hover', hitboxes.length > 0);
  updateDurationReadout(canvas._durationReadout, null);

  if (canvas._durationHoverBound) return;
  canvas._durationHoverBound = true;

  const moveHandler = event => {
    const position = getCanvasPointer(canvas, event);
    if (!position) return false;

    const hit = (canvas._durationHitboxes || []).find(box =>
      position.x >= box.x && position.x <= box.x + box.width && position.y >= box.y && position.y <= box.y + box.height
    );

    if (!hit) {
      hideChartTooltip();
      updateDurationReadout(canvas._durationReadout, null);
      return false;
    }

    updateDurationReadout(canvas._durationReadout, hit);
    showChartTooltip(
      `<span class="title">${formatShortDate(hit.date)}</span><span class="value">${formatNumber(hit.minutes)} minuten</span><span class="title">Start: ${hit.startTime || '-'}</span><span class="title">Einde: ${hit.endTime || '-'}</span><span class="title">Sessie: ${hit.sessionName || '-'}</span>`,
      position.clientX,
      position.clientY
    );
    return true;
  };

  canvas.addEventListener('pointermove', moveHandler);
  canvas.addEventListener('mousemove', moveHandler);
  canvas.addEventListener('pointerdown', moveHandler);
  canvas.addEventListener('touchstart', moveHandler, { passive: true });
  canvas.addEventListener('touchmove', moveHandler, { passive: true });

  const leaveHandler = () => {
    hideChartTooltip();
    updateDurationReadout(canvas._durationReadout, null);
  };

  canvas.addEventListener('mouseleave', leaveHandler);
  canvas.addEventListener('pointerleave', leaveHandler);
  canvas.addEventListener('touchend', leaveHandler, { passive: true });
}

function formatVisitPeriodLabel(row) {
  if (!row) return '-';
  if (row.granularity === 'day') return formatLongDate(row.date);
  if (row.granularity === 'week') return `Week ${row.code.slice(-2)} (${formatShortDate(row.startDate)} t/m ${formatShortDate(row.endDate)})`;
  if (row.granularity === 'month') {
    return new Intl.DateTimeFormat('nl-NL', {
      month: 'long',
      year: 'numeric'
    }).format(parseDate(row.startDate) || new Date());
  }
  return row.label;
}

function getVisitAxisLabel(row) {
  if (!row) return '-';
  if (row.granularity === 'day') return formatAxisDate(row.date);
  if (row.granularity === 'week') return `W${row.code.slice(-2)}`;
  if (row.granularity === 'month') {
    return new Intl.DateTimeFormat('nl-NL', {
      month: 'short',
      year: '2-digit'
    }).format(parseDate(row.startDate) || new Date());
  }
  return row.label;
}

function getCountAxisScale(maxValue) {
  const safeValue = Math.max(Number(maxValue) || 0, 1);
  const stepChoices = [1, 2, 5, 10, 20, 25, 50, 100];
  const roughStep = safeValue / 4;
  const step = stepChoices.find(choice => roughStep <= choice) || Math.ceil(roughStep);
  const max = Math.ceil(safeValue / step) * step;
  return {
    max,
    step,
    ticks: Math.max(1, Math.round(max / step))
  };
}

function getSessionNameBucket(name) {
  const label = String(name || '').trim();
  const normalized = label.toLocaleLowerCase('nl-NL');
  if (!normalized) {
    return {
      key: '__zonder_naam__',
      label: 'Zonder naam'
    };
  }
  return {
    key: normalized,
    label
  };
}

function summarizeSessionNamesByDates(all, dates) {
  const summaryMap = new Map();
  (dates || []).forEach(date => {
    const day = all?.[date];
    if (!isWorkoutDay(day)) return;
    const bucket = getSessionNameBucket(day?.sessionName);
    if (!summaryMap.has(bucket.key)) {
      summaryMap.set(bucket.key, { label: bucket.label, count: 0 });
    }
    summaryMap.get(bucket.key).count += 1;
  });

  return Array.from(summaryMap.values())
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'nl-NL'));
}

function formatSessionNameBreakdown(summary) {
  if (!Array.isArray(summary) || !summary.length) return 'Geen sessienamen';
  return summary.map(item => `${item.label}: ${item.count}x`).join(' • ');
}

function updateVisitCountReadout(readoutEl, hit) {
  if (!readoutEl) return;
  if (!hit) {
    readoutEl.textContent = 'Beweeg over de chart voor details.';
    return;
  }
  const breakdown = formatSessionNameBreakdown(hit.sessionBreakdown);
  readoutEl.textContent = `${formatVisitPeriodLabel(hit)} • ${hit.count}x fitness${breakdown ? ` • ${breakdown}` : ''}`;
}

function bindVisitCountChartHover(canvas, hitboxes, readoutEl) {
  if (!canvas) return;
  canvas._visitHitboxes = hitboxes;
  canvas._visitReadout = readoutEl || null;
  canvas.classList.toggle('chart-hover', hitboxes.length > 0);
  updateVisitCountReadout(canvas._visitReadout, null);

  if (canvas._visitHoverBound) return;
  canvas._visitHoverBound = true;

  const moveHandler = event => {
    const position = getCanvasPointer(canvas, event);
    if (!position) return false;

    const hit = (canvas._visitHitboxes || []).find(box =>
      position.x >= box.x && position.x <= box.x + box.width && position.y >= box.y && position.y <= box.y + box.height
    );

    if (!hit) {
      hideChartTooltip();
      updateVisitCountReadout(canvas._visitReadout, null);
      return false;
    }

    updateVisitCountReadout(canvas._visitReadout, hit);
    showChartTooltip(
      `<span class="title">${formatVisitPeriodLabel(hit)}</span><span class="value">${hit.count}x fitness</span><span class="title">${formatSessionNameBreakdown(hit.sessionBreakdown)}</span>`,
      position.clientX,
      position.clientY
    );
    return true;
  };

  canvas.addEventListener('pointermove', moveHandler);
  canvas.addEventListener('mousemove', moveHandler);
  canvas.addEventListener('pointerdown', moveHandler);
  canvas.addEventListener('touchstart', moveHandler, { passive: true });
  canvas.addEventListener('touchmove', moveHandler, { passive: true });

  const leaveHandler = () => {
    hideChartTooltip();
    updateVisitCountReadout(canvas._visitReadout, null);
  };

  canvas.addEventListener('mouseleave', leaveHandler);
  canvas.addEventListener('pointerleave', leaveHandler);
  canvas.addEventListener('touchend', leaveHandler, { passive: true });
}

function drawStackedBarChart(canvas, dates, totals, options = {}) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const paddingLeft = 64;
  const paddingRight = 14;
  const paddingTop = 14;
  const paddingBottom = 30;
  const groups = options.groups || PRIMARY_GROUPS;
  const hitboxes = [];

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, w, h);

  if (!groups.length || !dates.length) {
    ctx.fillStyle = '#6a5e54';
    ctx.font = '14px Space Grotesk';
    ctx.fillText('Geen data', 14, h / 2);
    bindStackedChartHover(canvas, [], options.readoutEl);
    return;
  }

  const totalsPerDay = dates.map((_, i) =>
    groups.reduce((sum, group) => sum + (totals[group]?.[i] || 0), 0)
  );
  const ticks = 4;
  const maxTotal = getNiceAxisMax(Math.max(...totalsPerDay, 0), ticks);
  const chartHeight = h - paddingTop - paddingBottom;
  const barGap = 8;
  const chartWidth = w - paddingLeft - paddingRight;
  const barWidth = (chartWidth - barGap * (dates.length - 1)) / dates.length;

  ctx.font = '11px Space Grotesk';
  ctx.textBaseline = 'middle';

  ctx.strokeStyle = 'rgba(26,26,26,0.16)';
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(paddingLeft, paddingTop);
  ctx.lineTo(paddingLeft, h - paddingBottom);
  ctx.lineTo(w - paddingRight, h - paddingBottom);
  ctx.stroke();

  ctx.save();
  ctx.translate(18, h / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#1a1a1a';
  ctx.font = '700 12px Space Grotesk';
  ctx.textAlign = 'center';
  ctx.fillText('kg', 0, 0);
  ctx.restore();

  for (let i = 0; i <= ticks; i += 1) {
    const value = (maxTotal / ticks) * i;
    const y = h - paddingBottom - (value / maxTotal) * chartHeight;
    ctx.strokeStyle = 'rgba(26,26,26,0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(paddingLeft, y);
    ctx.lineTo(w - paddingRight, y);
    ctx.stroke();

      ctx.fillStyle = '#1a1a1a';
      ctx.font = '600 11px Space Grotesk';
      ctx.textAlign = 'right';
      ctx.fillText(`${formatNumber(value)} kg`, paddingLeft - 6, y);
    }

  dates.forEach((date, index) => {
    let y = h - paddingBottom;
    const x = paddingLeft + index * (barWidth + barGap);
    groups.forEach(group => {
      const value = totals[group]?.[index] || 0;
      if (value <= 0) return;
      const height = (value / maxTotal) * chartHeight;
      ctx.fillStyle = CATEGORY_COLORS[group] || '#b2bec3';
      ctx.fillRect(x, y - height, barWidth, height);
        hitboxes.push({
          x,
          y: y - height,
          width: barWidth,
          height,
          group,
          value,
          total: totalsPerDay[index],
          date
        });
      y -= height;
    });

      ctx.fillStyle = '#6a5e54';
      ctx.font = '11px Space Grotesk';
      ctx.textAlign = 'center';
      ctx.fillText(formatTinyDate(date), x + barWidth / 2, h - 10);
    });

  bindStackedChartHover(canvas, hitboxes, options.readoutEl);
}

function drawDurationBarChart(canvas, rows, options = {}) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const paddingLeft = 64;
  const paddingRight = 14;
  const paddingTop = 14;
  const paddingBottom = 30;
  const hitboxes = [];

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, w, h);

  const hasData = rows.some(row => row.minutes > 0);
  if (!rows.length || !hasData) {
    ctx.fillStyle = '#6a5e54';
    ctx.font = '14px Space Grotesk';
    ctx.fillText('Nog geen trainingstijden ingevuld.', 14, h / 2);
    bindDurationChartHover(canvas, [], options.readoutEl);
    return;
  }

  const ticks = 4;
  const maxMinutes = getNiceAxisMax(Math.max(...rows.map(row => row.minutes), 10), ticks);
  const chartHeight = h - paddingTop - paddingBottom;
  const chartWidth = w - paddingLeft - paddingRight;
  const barGap = 8;
  const barWidth = (chartWidth - barGap * (rows.length - 1)) / rows.length;

  ctx.strokeStyle = 'rgba(26,26,26,0.16)';
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(paddingLeft, paddingTop);
  ctx.lineTo(paddingLeft, h - paddingBottom);
  ctx.lineTo(w - paddingRight, h - paddingBottom);
  ctx.stroke();

  ctx.save();
  ctx.translate(18, h / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#1a1a1a';
  ctx.font = '700 12px Space Grotesk';
  ctx.textAlign = 'center';
  ctx.fillText('minuten', 0, 0);
  ctx.restore();

  for (let i = 0; i <= ticks; i += 1) {
    const value = (maxMinutes / ticks) * i;
    const y = h - paddingBottom - (value / maxMinutes) * chartHeight;
    ctx.strokeStyle = 'rgba(26,26,26,0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(paddingLeft, y);
    ctx.lineTo(w - paddingRight, y);
    ctx.stroke();

    ctx.fillStyle = '#1a1a1a';
    ctx.font = '600 11px Space Grotesk';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${formatNumber(value)} min`, paddingLeft - 6, y);
  }

  rows.forEach((row, index) => {
    const x = paddingLeft + index * (barWidth + barGap);
    const height = (row.minutes / maxMinutes) * chartHeight;
    const y = h - paddingBottom - height;
    ctx.fillStyle = '#0f6b66';
    ctx.fillRect(x, y, barWidth, height);
    hitboxes.push({
      x,
      y,
      width: barWidth,
      height: Math.max(height, 4),
      date: row.date,
      minutes: row.minutes,
      sessionName: row.sessionName || '',
      startTime: row.startTime,
      endTime: row.endTime
    });

    ctx.fillStyle = '#6a5e54';
    ctx.font = '11px Space Grotesk';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(formatTinyDate(row.date), x + barWidth / 2, h - 10);
  });

  bindDurationChartHover(canvas, hitboxes, options.readoutEl);
}

function drawVisitCountBarChart(canvas, rows, options = {}) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const paddingLeft = 64;
  const paddingRight = 14;
  const paddingTop = 14;
  const paddingBottom = 30;
  const hitboxes = [];

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, w, h);

  const hasData = rows.some(row => row.count > 0);
  if (!rows.length || !hasData) {
    ctx.fillStyle = '#6a5e54';
    ctx.font = '14px Space Grotesk';
    ctx.fillText('Nog geen fitnessbezoeken gevonden.', 14, h / 2);
    bindVisitCountChartHover(canvas, [], options.readoutEl);
    return;
  }

  const axis = getCountAxisScale(Math.max(...rows.map(row => row.count), 1));
  const chartHeight = h - paddingTop - paddingBottom;
  const chartWidth = w - paddingLeft - paddingRight;
  const barGap = rows.length > 40 ? 0 : rows.length > 18 ? 2 : 8;
  const barWidth = rows.length > 1
    ? Math.max(0.5, (chartWidth - barGap * (rows.length - 1)) / rows.length)
    : Math.min(56, chartWidth);

  ctx.strokeStyle = 'rgba(26,26,26,0.16)';
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(paddingLeft, paddingTop);
  ctx.lineTo(paddingLeft, h - paddingBottom);
  ctx.lineTo(w - paddingRight, h - paddingBottom);
  ctx.stroke();

  ctx.save();
  ctx.translate(18, h / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#1a1a1a';
  ctx.font = '700 12px Space Grotesk';
  ctx.textAlign = 'center';
  ctx.fillText('bezoeken', 0, 0);
  ctx.restore();

  for (let tick = 0; tick <= axis.ticks; tick += 1) {
    const value = tick * axis.step;
    const y = h - paddingBottom - (value / axis.max) * chartHeight;
    ctx.strokeStyle = 'rgba(26,26,26,0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(paddingLeft, y);
    ctx.lineTo(w - paddingRight, y);
    ctx.stroke();

    ctx.fillStyle = '#1a1a1a';
    ctx.font = '600 11px Space Grotesk';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(value), paddingLeft - 6, y);
  }

  const labelStep = Math.max(1, Math.ceil(rows.length / 6));
  rows.forEach((row, index) => {
    const x = paddingLeft + index * (barWidth + barGap);
    const height = axis.max ? (row.count / axis.max) * chartHeight : 0;
    const y = h - paddingBottom - height;
    ctx.fillStyle = '#c2552d';
    ctx.fillRect(x, y, barWidth, height);
    hitboxes.push({
      ...row,
      x,
      y: height > 0 ? y : h - paddingBottom - 4,
      width: barWidth,
      height: Math.max(height, 4)
    });

    if (index % labelStep === 0 || index === rows.length - 1) {
      ctx.fillStyle = '#6a5e54';
      ctx.font = '11px Space Grotesk';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(getVisitAxisLabel(row), x + barWidth / 2, h - 10);
    }
  });

  bindVisitCountChartHover(canvas, hitboxes, options.readoutEl);
}

function getMonthStartDate(value) {
  const base = parseDate(value) || new Date();
  return new Date(base.getFullYear(), base.getMonth(), 1);
}

function getYearStartDate(value) {
  const base = parseDate(value) || new Date();
  return new Date(base.getFullYear(), 0, 1);
}

function buildVisitCountRows(all, granularity = 'week') {
  const workoutDates = Object.entries(all)
    .filter(([, day]) => isWorkoutDay(day))
    .map(([date]) => date)
    .sort((a, b) => a.localeCompare(b));

  if (!workoutDates.length) return [];

  const workoutSet = new Set(workoutDates);
  const first = workoutDates[0];
  const last = workoutDates[workoutDates.length - 1];
  const rows = [];

  if (granularity === 'day') {
    for (let cursor = parseDate(first); cursor && cursor <= parseDate(last); cursor.setDate(cursor.getDate() + 1)) {
      const date = toIsoDateString(cursor);
      const sessionBreakdown = summarizeSessionNamesByDates(all, [date]);
      rows.push({
        granularity: 'day',
        date,
        startDate: date,
        endDate: date,
        label: formatLongDate(date),
        count: workoutSet.has(date) ? 1 : 0,
        sessionBreakdown
      });
    }
    return rows;
  }

  if (granularity === 'week') {
    for (let cursor = getWeekStartDate(first); cursor <= getWeekStartDate(last); cursor.setDate(cursor.getDate() + 7)) {
      const startDate = toIsoDateString(cursor);
      const dates = Array.from({ length: 7 }, (_, index) => {
        const next = new Date(cursor);
        next.setDate(cursor.getDate() + index);
        return toIsoDateString(next);
      });
      const endDate = dates[dates.length - 1];
      const sessionBreakdown = summarizeSessionNamesByDates(all, dates);
      rows.push({
        granularity: 'week',
        code: formatWeekInputValue(startDate),
        startDate,
        endDate,
        label: `Week ${formatWeekInputValue(startDate).slice(-2)}`,
        count: dates.reduce((sum, date) => sum + (workoutSet.has(date) ? 1 : 0), 0),
        sessionBreakdown
      });
    }
    return rows;
  }

  if (granularity === 'month') {
    for (let cursor = getMonthStartDate(first); cursor <= getMonthStartDate(last); cursor.setMonth(cursor.getMonth() + 1)) {
      const startDate = toIsoDateString(cursor);
      const endDate = toIsoDateString(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0));
      const year = cursor.getFullYear();
      const month = cursor.getMonth();
      const dates = workoutDates.filter(date => {
        const parsed = parseDate(date);
        return parsed && parsed.getFullYear() === year && parsed.getMonth() === month;
      });
      const count = dates.length;
      rows.push({
        granularity: 'month',
        startDate,
        endDate,
        label: new Intl.DateTimeFormat('nl-NL', { month: 'long', year: 'numeric' }).format(cursor),
        count,
        sessionBreakdown: summarizeSessionNamesByDates(all, dates)
      });
    }
    return rows;
  }

  for (let cursor = getYearStartDate(first); cursor <= getYearStartDate(last); cursor.setFullYear(cursor.getFullYear() + 1)) {
    const startDate = toIsoDateString(cursor);
    const endDate = toIsoDateString(new Date(cursor.getFullYear(), 11, 31));
    const year = cursor.getFullYear();
    const dates = workoutDates.filter(date => {
      const parsed = parseDate(date);
      return parsed && parsed.getFullYear() === year;
    });
    const count = dates.length;
    rows.push({
      granularity: 'year',
      startDate,
      endDate,
      label: String(year),
      count,
      sessionBreakdown: summarizeSessionNamesByDates(all, dates)
    });
  }

  return rows;
}

function renderWeekCharts(all) {
  const dates = getWeekDates(selectedDashboardWeek || getStoredDashboardWeek());
  const { primaryTotals, secondaryTotals } = computeWeekTotals(all, dates);

  const primaryGroups = PRIMARY_GROUPS.filter(group => primaryTotals[group].some(value => value > 0));
  const secondaryGroups = PRIMARY_GROUPS.filter(group => secondaryTotals[group].some(value => value > 0));

  if (selectedPrimaryChartGroup && !primaryGroups.includes(selectedPrimaryChartGroup)) {
    selectedPrimaryChartGroup = '';
  }
  if (selectedSecondaryChartGroup && !secondaryGroups.includes(selectedSecondaryChartGroup)) {
    selectedSecondaryChartGroup = '';
  }

  const visiblePrimaryGroups = selectedPrimaryChartGroup ? [selectedPrimaryChartGroup] : primaryGroups;
  const visibleSecondaryGroups = selectedSecondaryChartGroup ? [selectedSecondaryChartGroup] : secondaryGroups;

  drawStackedBarChart(weekPrimaryChart, dates, primaryTotals, {
    groups: visiblePrimaryGroups,
    readoutEl: weekPrimaryReadout
  });
  drawStackedBarChart(weekSecondaryChart, dates, secondaryTotals, {
    groups: visibleSecondaryGroups,
    readoutEl: weekSecondaryReadout
  });

  renderLegend(weekPrimaryLegend, primaryGroups, selectedPrimaryChartGroup, 'primary');
  renderLegend(weekSecondaryLegend, secondaryGroups, selectedSecondaryChartGroup, 'secondary');
}

function updateFocusExerciseSelector(all) {
  if (!focusExerciseSelect) return;
  const names = collectExerciseNames(all);
  const activeName = (state.exercises.find(ex => ex.id === activeExerciseId)?.name || '').trim();
  const nextValue = names.includes(focusExerciseName)
    ? focusExerciseName
    : names.includes(activeName)
      ? activeName
      : names[0] || '';

  focusExerciseSelect.innerHTML = '';

  if (!names.length) {
    const option = document.createElement('option');
    option.value = '';
    option.textContent = 'Nog geen oefeningen';
    focusExerciseSelect.appendChild(option);
    focusExerciseName = '';
    return;
  }

  names.forEach(name => {
    const option = document.createElement('option');
    option.value = name;
    option.textContent = name;
    focusExerciseSelect.appendChild(option);
  });

  focusExerciseName = nextValue;
  focusExerciseSelect.value = nextValue;
}

let activeExerciseId = null;
let focusExerciseName = '';
let chartTooltip = null;
let selectedRoutineDay = 'monday';
let selectedRoutineOptionId = '';
let selectedDashboardWeek = '';
let selectedDashboardPeriod = 'week';
let selectedDashboardPeriodValue = '';
let selectedPrimaryChartGroup = '';
let selectedSecondaryChartGroup = '';
let selectedVisitGranularity = 'week';
let progressDraftImage = '';

function ensureActiveExercise() {
  if (!state.exercises.length) {
    activeExerciseId = null;
    return;
  }

  const exists = state.exercises.some(ex => ex.id === activeExerciseId);
  if (!exists) {
    activeExerciseId = state.exercises[0].id;
  }
}

function setActiveExercise(exerciseId) {
  if (!exerciseId) return;
  if (exerciseId === activeExerciseId) {
    const all = loadAll();
    all[state.date] = cloneState();
    renderExerciseFocus(all);
    return;
  }
  activeExerciseId = exerciseId;
  const activeExercise = state.exercises.find(ex => ex.id === exerciseId);
  if (activeExercise?.name?.trim()) {
    focusExerciseName = activeExercise.name.trim();
    if (focusExerciseSelect) focusExerciseSelect.value = focusExerciseName;
  }
  document.querySelectorAll('.exercise-card').forEach(card => {
    card.classList.toggle('active', card.dataset.id === exerciseId);
  });
  const all = loadAll();
  all[state.date] = cloneState();
  renderExerciseFocus(all);
}

function jumpToExerciseInLogbook(exerciseId) {
  if (!exerciseId) return;
  setActiveExercise(exerciseId);
  requestAnimationFrame(() => {
    const card = exerciseList?.querySelector(`.exercise-card[data-id="${exerciseId}"]`);
    if (!card) return;
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    card.classList.add('jump-highlight');
    window.setTimeout(() => card.classList.remove('jump-highlight'), 1600);
  });
}

function buildExerciseProgress(name, all) {
  const points = [];
  const rows = [];

  Object.entries(all)
    .sort(([a], [b]) => a.localeCompare(b))
    .forEach(([date, day]) => {
      const matches = (day.exercises || []).filter(ex => (ex.name || '').trim() === name);
      if (!matches.length) return;

      const sets = matches.flatMap(ex => ex.sets || []);
      const volume = sets.reduce((sum, set) => sum + setVolume(set), 0);
      const best = findBestSet(sets);
      const bestStr = best ? formatBestSet(best) : '-';
      const bestWeight = best ? getSetWeightData(best).total : 0;
      const bestReps = best ? Number(best.reps) || 0 : 0;
      const ratings = matches
        .map(ex => normalizeRatingValue(ex.rating))
        .filter(value => value !== '');
      const rating = ratings.length
        ? ratings.reduce((sum, value) => sum + Number(value || 0), 0) / ratings.length
        : '';
      const setsLabel = formatSetsSummary(sets);
      const setsDetail = formatFocusSetsDetail(sets);

      points.push({ date, volume, rating, best: bestStr, bestWeight, bestReps, setsLabel, setsDetail });
      rows.push({
        date,
        volume,
        rating,
        best: bestStr,
        setsDetail
      });
    });

  return { points, rows };
}

function renderExerciseFocus(all) {
  if (!focusChart || !focusTable || !focusMetrics) return;

  ensureActiveExercise();
  const selectedName = (focusExerciseName || '').trim();
  const active = state.exercises.find(ex => ex.id === activeExerciseId);

  if (!selectedName && !active) {
    if (focusName) focusName.textContent = '-';
    if (focusEmpty) focusEmpty.style.display = 'block';
    drawChart(focusChart, [], { lineColor: '#c2552d', dotColor: '#0f6b66', emptyLabel: 'Geen data' });
    drawChart(focusRatingChart, [], {
      lineColor: '#7b5fd1',
      dotColor: '#c2552d',
      emptyLabel: 'Nog geen oefeningscore.',
      readoutEl: focusRatingReadout
    });
    renderMetrics(focusMetrics, buildMetrics([]));
    renderStartNow(focusStartNow, [], null);
    renderProgressTable([], focusTable, 'Geen oefeningen gelogd.');
    return;
  }

  const name = selectedName || (active?.name || '').trim();
  const currentExercise = state.exercises.find(ex => (ex.name || '').trim() === name) || active || null;
  if (!name) {
    if (focusName) focusName.textContent = 'Oefening';
    if (focusEmpty) {
      focusEmpty.textContent = 'Geef deze oefening een naam om progress te zien.';
      focusEmpty.style.display = 'block';
    }
    drawChart(focusChart, [], { lineColor: '#c2552d', dotColor: '#0f6b66', emptyLabel: 'Geen data' });
    drawChart(focusRatingChart, [], {
      lineColor: '#7b5fd1',
      dotColor: '#c2552d',
      emptyLabel: 'Nog geen oefeningscore.',
      readoutEl: focusRatingReadout
    });
    renderMetrics(focusMetrics, buildMetrics([]));
    renderStartNow(focusStartNow, [], null);
    renderProgressTable([], focusTable, 'Nog geen sessies voor deze oefening.');
    return;
  }

  if (focusName) focusName.textContent = name;
  if (focusEmpty) focusEmpty.style.display = 'none';

  const { points, rows } = buildExerciseProgress(name, all);
  const annotations = buildPRAnnotations(points);

  drawChart(focusChart, points, {
    lineColor: '#c2552d',
    dotColor: '#0f6b66',
    emptyLabel: 'Geen data',
    annotations,
    tooltipBuilder: hit => `<span class="title">${formatShortDate(hit.date)}</span><span class="value">Totaal volume: ${formatNumber(hit.volume)} kg</span><span class="title">Sets x reps x gewicht</span><span class="value">${hit.setsDetail || '-'}</span>`
  });
  const ratingPoints = getExerciseRatingPoints(name, all);
  drawChart(focusRatingChart, ratingPoints, {
    valueKey: 'rating',
    lineColor: '#7b5fd1',
    dotColor: '#c2552d',
    emptyLabel: 'Nog geen oefeningscore ingevuld.',
    yLabel: 'Tevredenheid (0-10)',
    minValue: 0,
    maxValue: 10,
    tickFormatter: value => formatNumber(value),
    readoutEl: focusRatingReadout,
    readoutFormatter: hit => `${formatShortDate(hit.date)} • ${formatNumber(hit.rating)} / 10`,
    tooltipBuilder: hit => `<span class="title">${formatShortDate(hit.date)}</span><span class="value">Tevredenheid: ${formatNumber(hit.rating)} / 10</span><span class="title">${name}</span>`
  });
  renderMetrics(focusMetrics, buildMetrics(points));
  renderStartNow(focusStartNow, points, currentExercise);
  renderProgressTable(rows.slice(-6).reverse(), focusTable, 'Nog geen sessies voor deze oefening.');
}

function renderProgressTable(rows, container, emptyMessage) {
  if (!container) return;
  if (!rows.length) {
    container.innerHTML = `<p class="hint">${emptyMessage}</p>`;
    return;
  }

  container.innerHTML = '';
  rows.forEach(row => {
    const el = document.createElement('div');
    el.className = 'progress-row';
    el.innerHTML = `
      <div class="progress-row-head">${formatShortDate(row.date)}</div>
      <ul class="progress-row-list">
        <li>Totaal volume: <strong>${formatNumber(row.volume)} kg</strong></li>
        <li>Tevredenheid: ${row.rating === '' ? '-' : `${formatNumber(row.rating)} / 10`}</li>
        <li>Sets: ${row.setsDetail || '-'}</li>
      </ul>
    `;
    container.appendChild(el);
  });
}

function getWeightAxisRange(values, ticks = 4) {
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const spread = Math.max(maxValue - minValue, 1);
  const padding = Math.max(spread * 0.15, 0.5);
  const roughStep = (spread + padding * 2) / ticks;
  const stepChoices = [0.1, 0.2, 0.5, 1, 2, 5, 10];
  const step = stepChoices.find(choice => roughStep <= choice) || Math.ceil(roughStep);
  const min = Math.max(0, Math.floor((minValue - padding) / step) * step);
  const max = Math.ceil((maxValue + padding) / step) * step;
  return { min, max: max === min ? min + step : max, ticks };
}

function drawBodyweightChart(canvas, points) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const paddingLeft = 54;
  const paddingRight = 16;
  const paddingTop = 16;
  const paddingBottom = 38;

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, w, h);

  if (!points.length) {
    ctx.fillStyle = '#6a5e54';
    ctx.font = '14px Space Grotesk';
    ctx.fillText('Nog geen lichaamsgewicht ingevuld.', 14, h / 2);
    return;
  }

  const values = points.map(point => point.weight);
  const axis = getWeightAxisRange(values);
  const chartHeight = h - paddingTop - paddingBottom;
  const chartWidth = w - paddingLeft - paddingRight;
  const denominator = points.length - 1 || 1;

  ctx.strokeStyle = 'rgba(26,26,26,0.14)';
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(paddingLeft, paddingTop);
  ctx.lineTo(paddingLeft, h - paddingBottom);
  ctx.lineTo(w - paddingRight, h - paddingBottom);
  ctx.stroke();

  ctx.save();
  ctx.translate(18, h / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#1a1a1a';
  ctx.font = '700 12px Space Grotesk';
  ctx.textAlign = 'center';
  ctx.fillText('kg', 0, 0);
  ctx.restore();

  for (let i = 0; i <= axis.ticks; i += 1) {
    const value = axis.min + ((axis.max - axis.min) / axis.ticks) * i;
    const y = h - paddingBottom - ((value - axis.min) / (axis.max - axis.min)) * chartHeight;
    ctx.strokeStyle = 'rgba(26,26,26,0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(paddingLeft, y);
    ctx.lineTo(w - paddingRight, y);
    ctx.stroke();

    ctx.fillStyle = '#1a1a1a';
    ctx.font = '600 11px Space Grotesk';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${formatNumber(value)} kg`, paddingLeft - 6, y);
  }

  ctx.strokeStyle = '#0f6b66';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  points.forEach((point, index) => {
    const x = points.length === 1
      ? paddingLeft + chartWidth / 2
      : paddingLeft + (index / denominator) * chartWidth;
    const y = h - paddingBottom - ((point.weight - axis.min) / (axis.max - axis.min)) * chartHeight;
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  points.forEach((point, index) => {
    const x = points.length === 1
      ? paddingLeft + chartWidth / 2
      : paddingLeft + (index / denominator) * chartWidth;
    const y = h - paddingBottom - ((point.weight - axis.min) / (axis.max - axis.min)) * chartHeight;
    ctx.fillStyle = '#c2552d';
    ctx.beginPath();
    ctx.arc(x, y, 3.5, 0, Math.PI * 2);
    ctx.fill();
  });

  const labelStep = Math.max(1, Math.ceil(points.length / 6));
  points.forEach((point, index) => {
    if (index % labelStep !== 0 && index !== points.length - 1) return;
    const x = points.length === 1
      ? paddingLeft + chartWidth / 2
      : paddingLeft + (index / denominator) * chartWidth;
    ctx.fillStyle = '#6a5e54';
    ctx.font = '11px Space Grotesk';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(formatAxisDate(point.date), x, h - 10);
  });
}

function getBodyweightPoints(all) {
  return Object.entries(all)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, day]) => {
      const raw = day?.bodyweight;
      if (raw === '' || raw === null || raw === undefined) return null;
      const weight = Number(raw);
      if (!Number.isFinite(weight)) return null;
      return { date, weight };
    })
    .filter(Boolean);
}

function getDayRatingPoints(all) {
  return Object.entries(all)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, day]) => {
      const rating = normalizeRatingValue(day?.dayRating ?? day?.rating);
      if (rating === '') return null;
      return {
        date,
        rating,
        sessionName: day?.sessionName || '',
        volume: rating
      };
    })
    .filter(Boolean);
}

function getExerciseRatingPoints(name, all) {
  const normalizedName = (name || '').trim();
  if (!normalizedName) return [];

  return Object.entries(all)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, day]) => {
      const matches = (day.exercises || []).filter(ex => (ex.name || '').trim() === normalizedName);
      if (!matches.length) return null;
      const ratings = matches
        .map(ex => normalizeRatingValue(ex.rating))
        .filter(value => value !== '');
      if (!ratings.length) return null;
      const average = ratings.reduce((sum, value) => sum + Number(value || 0), 0) / ratings.length;
      return {
        date,
        rating: average,
        exerciseName: normalizedName,
        volume: average
      };
    })
    .filter(Boolean);
}

function getDurationRows(all, dates = null) {
  const entries = dates
    ? dates.map(date => [date, all[date] || {}])
    : Object.entries(all).sort(([a], [b]) => a.localeCompare(b));

  return entries.map(([date, day]) => ({
    date,
    sessionName: String(day?.sessionName || '').trim(),
    startTime: day?.startTime || '',
    endTime: day?.endTime || '',
    minutes: computeTrainingDurationMinutes(day)
  }));
}

function renderBodyweightTrend(all) {
  if (!bodyweightChart) return;
  const points = getBodyweightPoints(all);
  drawBodyweightChart(bodyweightChart, points);
  if (bodyweightHint) {
    bodyweightHint.style.display = points.length ? 'none' : 'block';
  }
}

function renderDayRatingTrend(all) {
  if (!dayRatingChart) return;
  const points = getDayRatingPoints(all);
  drawChart(dayRatingChart, points, {
    valueKey: 'rating',
    lineColor: '#7b5fd1',
    dotColor: '#c2552d',
    emptyLabel: 'Nog geen dagscore ingevuld.',
    yLabel: 'Tevredenheid (0-10)',
    minValue: 0,
    maxValue: 10,
    tickFormatter: value => formatNumber(value),
    readoutEl: dayRatingReadout,
    readoutFormatter: hit => `${formatShortDate(hit.date)} • ${formatNumber(hit.rating)} / 10${hit.sessionName ? ` • ${hit.sessionName}` : ''}`,
    tooltipBuilder: hit => `<span class="title">${formatShortDate(hit.date)}</span><span class="value">${formatNumber(hit.rating)} / 10</span>${hit.sessionName ? `<span class="title">${hit.sessionName}</span>` : ''}`
  });
}

function renderTrainingDurationTrend(all) {
  if (!durationChart) return;
  const dates = getWeekDates(selectedDashboardWeek || getStoredDashboardWeek());
  const rows = getDurationRows(all, dates);
  drawDurationBarChart(durationChart, rows, { readoutEl: durationReadout });
}

function renderVisitCountTrend(all) {
  if (!visitCountChart) return;
  const rows = buildVisitCountRows(all, selectedVisitGranularity || getStoredVisitGranularity());
  drawVisitCountBarChart(visitCountChart, rows, { readoutEl: visitCountReadout });
}

function setVisionStatus(message) {
  if (visionStatus) visionStatus.textContent = message;
}

function formatWeekBadge(value) {
  const weekCode = formatWeekInputValue(value);
  return weekCode.replace('-W', ' · week ');
}

function getProgressEntryByDate(date) {
  return loadProgressEntries().find(entry => entry.date === date) || null;
}

function getDefaultBodyweightForDate(date) {
  const all = loadAll();
  const day = all[date];
  if (day?.bodyweight !== '' && day?.bodyweight !== undefined && day?.bodyweight !== null) {
    return day.bodyweight;
  }
  return '';
}

function fillProgressDraft(date) {
  const normalizedDate = normalizeDateValue(date) || todayISO();
  const existing = getProgressEntryByDate(normalizedDate);
  progressDraftImage = existing?.imageData || '';

  if (progressDateInput) progressDateInput.value = normalizedDate;
  if (progressWeightInput) {
    const weight = existing?.bodyweight ?? getDefaultBodyweightForDate(normalizedDate);
    progressWeightInput.value = weight === '' ? '' : weight;
  }

  renderProgressDraft(existing || {
    date: normalizedDate,
    bodyweight: getDefaultBodyweightForDate(normalizedDate),
    imageData: progressDraftImage,
    aiSummary: '',
    aiHeadline: '',
    aiObservations: [],
    aiVerdict: ''
  });
}

function renderProgressDraft(entry) {
  const date = normalizeDateValue(entry?.date) || todayISO();
  const bodyweight = entry?.bodyweight ?? '';
  const imageData = entry?.imageData || progressDraftImage || '';

  if (progressWeekBadge) progressWeekBadge.textContent = formatWeekBadge(date);
  if (progressEntryTitle) progressEntryTitle.textContent = entry?.id ? `Check-in ${formatShortDate(date)}` : 'Nieuwe check-in';
  if (progressEntryMeta) {
    progressEntryMeta.textContent = `${formatLongDate(date)}${bodyweight !== '' ? ` · ${formatNumber(Number(bodyweight) || bodyweight)} kg` : ' · nog geen gewicht ingevuld'}`;
  }

  if (progressPhotoPreview) {
    progressPhotoPreview.innerHTML = '';
    progressPhotoPreview.classList.toggle('empty', !imageData);
    if (imageData) {
      const img = document.createElement('img');
      img.src = imageData;
      img.alt = `Progressiefoto ${date}`;
      progressPhotoPreview.appendChild(img);
    } else {
      progressPhotoPreview.textContent = 'Nog geen foto gekozen.';
    }
  }
}

function getProgressDraftEntry() {
  const date = normalizeDateValue(progressDateInput?.value || todayISO()) || todayISO();
  const existing = getProgressEntryByDate(date);
  return {
    id: existing?.id || uid(),
    date,
    bodyweight: progressWeightInput?.value ?? '',
    imageData: progressDraftImage || existing?.imageData || '',
    aiSummary: existing?.aiSummary || '',
    aiHeadline: existing?.aiHeadline || '',
    aiObservations: existing?.aiObservations || [],
    aiVerdict: existing?.aiVerdict || '',
    analyzedAt: existing?.analyzedAt || 0,
    updatedAt: Date.now()
  };
}

async function upsertProgressEntry(entry) {
  await saveProgressEntries(entries => [...entries.filter(item => item.date !== entry.date), {
    ...entry,
    updatedAt: Date.now()
  }]);
  emitCloudChange('meta');
  renderProgressTimeline();
}

async function deleteProgressEntry(entryDate) {
  await saveProgressEntries(entries => entries.filter(entry => entry.date !== entryDate));
  emitCloudChange('meta');
  renderProgressTimeline();
  fillProgressDraft(progressDateInput?.value || todayISO());
}

function loadVisionSettingsIntoForm() {
  const settings = loadVisionSettings();
  if (visionApiKeyInput) visionApiKeyInput.value = settings.apiKey;
  if (visionModelSelect) visionModelSelect.value = settings.model;
  setVisionStatus(settings.apiKey
    ? 'OpenAI key staat lokaal klaar op dit apparaat.'
    : 'Je API key blijft lokaal op dit apparaat opgeslagen.');
}

function saveVisionSettingsFromForm() {
  saveVisionSettings({
    apiKey: visionApiKeyInput?.value || '',
    model: visionModelSelect?.value || 'gpt-4.1-mini'
  });
  setVisionStatus('AI-instellingen lokaal opgeslagen op dit apparaat.');
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Kon de foto niet lezen.'));
    reader.readAsDataURL(file);
  });
}

function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Kon de foto niet laden.'));
    img.src = src;
  });
}

async function compressImageFile(file) {
  const source = await fileToDataUrl(file);
  const image = await loadImageElement(source);
  const maxWidth = 1280;
  const scale = Math.min(1, maxWidth / image.width);
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(image.width * scale));
  canvas.height = Math.max(1, Math.round(image.height * scale));
  const ctx = canvas.getContext('2d');
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.82);
}

function getPreviousProgressEntry(date) {
  const entries = loadProgressEntries()
    .filter(entry => entry.date < date && entry.imageData)
    .sort((a, b) => a.date.localeCompare(b.date));
  return entries[entries.length - 1] || null;
}

function extractResponseText(response) {
  const parts = [];
  (response?.output || []).forEach(item => {
    if (item?.type !== 'message') return;
    (item.content || []).forEach(content => {
      if (content?.type === 'output_text' && content.text) {
        parts.push(content.text);
      }
    });
  });
  return parts.join('\n').trim();
}

async function analyzeProgressEntry() {
  const entry = getProgressDraftEntry();
  if (!entry.imageData) {
    alert('Voeg eerst een weekfoto toe voordat je AI-analyse start.');
    return;
  }

  const liveSettings = {
    apiKey: String(visionApiKeyInput?.value || '').trim(),
    model: String(visionModelSelect?.value || 'gpt-4.1-mini').trim() || 'gpt-4.1-mini'
  };
  if (liveSettings.apiKey) {
    saveVisionSettings(liveSettings);
  }
  const settings = liveSettings.apiKey ? liveSettings : loadVisionSettings();
  if (!settings.apiKey) {
    alert('Vul eerst je OpenAI API key in en sla die op.');
    return;
  }

  const previous = getPreviousProgressEntry(entry.date);
  const comparisonLine = previous
    ? `Vergelijk de huidige foto met de vorige check-in van ${formatShortDate(previous.date)} (${previous.bodyweight || '?'} kg).`
    : 'Er is nog geen eerdere foto beschikbaar, beoordeel alleen de huidige vorm.';

  setVisionStatus('AI bekijkt je foto en schrijft een eerlijke samenvatting...');

  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${settings.apiKey}`
    },
    body: JSON.stringify({
      model: settings.model || 'gpt-4.1-mini',
      input: [{
        role: 'user',
        content: [
          {
            type: 'input_text',
            text: `Je bent een eerlijke physique coach. Beoordeel in het Nederlands uitsluitend zichtbare spieropbouw, spiermassa, spierverhoudingen en lichaamsopbouw/lichaamssamenstelling. Negeer expliciet gezicht, huid, kleding, stijl, aantrekkelijkheid, achtergrond en alle andere niet-relevante factoren. Noem alleen kort onzekerheid als de foto door hoek, belichting of pose de beoordeling van spieropbouw belemmert. ${comparisonLine} Huidige datum: ${entry.date}. Huidig gewicht: ${entry.bodyweight || 'onbekend'} kg. Geef JSON met headline, verdict, summary en observations (max 4 korte bullets).`
          },
          ...(previous ? [
            { type: 'input_text', text: `Vorige foto (${previous.date}, ${previous.bodyweight || 'onbekend'} kg):` },
            { type: 'input_image', image_url: previous.imageData, detail: 'high' }
          ] : []),
          { type: 'input_text', text: `Huidige foto (${entry.date}, ${entry.bodyweight || 'onbekend'} kg):` },
          { type: 'input_image', image_url: entry.imageData, detail: 'high' }
        ]
      }],
      text: {
        format: {
          type: 'json_schema',
          name: 'physique_progress_review',
          strict: true,
          schema: {
            type: 'object',
            additionalProperties: false,
            properties: {
              headline: { type: 'string' },
              verdict: { type: 'string' },
              summary: { type: 'string' },
              observations: {
                type: 'array',
                items: { type: 'string' },
                maxItems: 4
              }
            },
            required: ['headline', 'verdict', 'summary', 'observations']
          }
        }
      }
    })
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `OpenAI fout ${response.status}`);
  }

  const data = await response.json();
  const text = extractResponseText(data);
  const parsed = JSON.parse(text);

  const updated = {
    ...entry,
    aiHeadline: parsed.headline || '',
    aiVerdict: parsed.verdict || '',
    aiSummary: parsed.summary || '',
    aiObservations: Array.isArray(parsed.observations) ? parsed.observations : [],
    analyzedAt: Date.now(),
    updatedAt: Date.now()
  };

  await upsertProgressEntry(updated);
  fillProgressDraft(updated.date);
  setVisionStatus('AI-samenvatting opgeslagen.');
}

function renderProgressTimeline() {
  if (!progressTimeline || !progressEmpty) return;
  const entries = loadProgressEntries().sort((a, b) => b.date.localeCompare(a.date));
  progressTimeline.innerHTML = '';
  progressEmpty.style.display = entries.length ? 'none' : 'block';

  entries.forEach(entry => {
    const article = document.createElement('article');
    article.className = 'timeline-card';
    article.innerHTML = `
      <div class="timeline-media">${entry.imageData ? `<img src="${entry.imageData}" alt="Progressiefoto ${entry.date}" />` : ''}</div>
      <div class="timeline-content">
        <div class="timeline-head">
          <span class="timeline-week">${formatWeekBadge(entry.date)}</span>
          <span class="badge">${formatShortDate(entry.date)}</span>
        </div>
        <div class="timeline-meta">
          <span>Datum: ${formatLongDate(entry.date)}</span>
          <span>Gewicht: ${entry.bodyweight !== '' ? `${formatNumber(Number(entry.bodyweight) || entry.bodyweight)} kg` : 'niet ingevuld'}</span>
        </div>
        <div class="timeline-ai">
          <h4>${entry.aiHeadline || 'Nog geen AI-analyse'}</h4>
          <p>${entry.aiSummary || 'Voeg een foto toe en klik op "Analyseer met AI" om een eerlijke samenvatting te laten schrijven.'}</p>
          ${entry.aiVerdict ? `<strong>${entry.aiVerdict}</strong>` : '<span class="timeline-placeholder">Nog geen verdict</span>'}
          ${entry.aiObservations?.length ? `<ul class="timeline-observations">${entry.aiObservations.map(item => `<li>${item}</li>`).join('')}</ul>` : ''}
        </div>
        <div class="timeline-actions">
          <button class="ghost timeline-edit" type="button" data-date="${entry.date}">Bewerk</button>
          <button class="ghost timeline-analyze" type="button" data-date="${entry.date}">Analyseer opnieuw</button>
          <button class="danger timeline-delete" type="button" data-date="${entry.date}">Verwijder</button>
        </div>
      </div>
    `;
    progressTimeline.appendChild(article);
  });
}

async function saveProgressEntry() {
  const entry = getProgressDraftEntry();
  if (!entry.imageData) {
    alert('Voeg eerst een weekfoto toe voordat je deze week opslaat.');
    return;
  }
  try {
    await upsertProgressEntry(entry);
  } catch (error) {
    alert(`Kon de voortgangsfoto niet lokaal opslaan: ${error.message}`);
    return;
  }
  fillProgressDraft(entry.date);
  flashButtonLabel(saveProgressEntryBtn, 'Opgeslagen', 1100);
}

function flashButtonLabel(button, label, duration = 900) {
  if (!button) return;
  const original = button.textContent;
  button.textContent = label;
  window.setTimeout(() => {
    button.textContent = original;
  }, duration);
}

function drawChart(canvas, points, options = {}) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const lineColor = options.lineColor || '#c2552d';
  const dotColor = options.dotColor || '#0f6b66';
  const emptyLabel = options.emptyLabel || 'Geen data';
  const annotations = options.annotations || [];
  const valueKey = options.valueKey || 'volume';
  const yLabel = options.yLabel || 'Totaal volume (kg)';
  const xLabel = options.xLabel || 'Datum';
  const minValue = options.minValue ?? 0;
  const values = points.map(point => Number(point?.[valueKey]) || 0);
  const maxValue = options.maxValue ?? getNiceAxisMax(Math.max(...values, 10), 4);
  const tickFormatter = options.tickFormatter || (value => `${formatNumber(value)} kg`);
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, w, h);

  if (!points.length) {
    ctx.fillStyle = '#6a5e54';
    ctx.font = '14px Space Grotesk';
    ctx.fillText(emptyLabel, 14, h / 2);
    bindLineChartHover(canvas, [], {
      readoutEl: options.readoutEl,
      readoutFormatter: options.readoutFormatter,
      tooltipBuilder: options.tooltipBuilder
    });
    return;
  }

  const paddingLeft = 64;
  const paddingRight = 16;
  const paddingTop = 18;
  const paddingBottom = 42;
  const chartWidth = w - paddingLeft - paddingRight;
  const chartHeight = h - paddingTop - paddingBottom;
  const ticks = 4;
  const xStep = chartWidth / (points.length - 1 || 1);
  const hitboxes = [];

  ctx.strokeStyle = 'rgba(26,26,26,0.14)';
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(paddingLeft, paddingTop);
  ctx.lineTo(paddingLeft, h - paddingBottom);
  ctx.lineTo(w - paddingRight, h - paddingBottom);
  ctx.stroke();

  ctx.save();
  ctx.translate(18, h / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#1a1a1a';
  ctx.font = '700 12px Space Grotesk';
  ctx.textAlign = 'center';
  ctx.fillText(yLabel, 0, 0);
  ctx.restore();

  ctx.fillStyle = '#6a5e54';
  ctx.font = '700 11px Space Grotesk';
  ctx.textAlign = 'center';
  ctx.fillText(xLabel, paddingLeft + chartWidth / 2, h - 8);

  for (let i = 0; i <= ticks; i += 1) {
    const value = minValue + ((maxValue - minValue) / ticks) * i;
    const y = h - paddingBottom - ((value - minValue) / (maxValue - minValue)) * chartHeight;
    ctx.strokeStyle = 'rgba(26,26,26,0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(paddingLeft, y);
    ctx.lineTo(w - paddingRight, y);
    ctx.stroke();

    ctx.fillStyle = '#1a1a1a';
    ctx.font = '600 11px Space Grotesk';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(tickFormatter(value), paddingLeft - 8, y);
  }

  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  points.forEach((point, index) => {
    const x = paddingLeft + index * xStep;
    const y = h - paddingBottom - (((Number(point?.[valueKey]) || 0) - minValue) / (maxValue - minValue)) * chartHeight;
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  ctx.fillStyle = dotColor;
  points.forEach((point, index) => {
    const x = paddingLeft + index * xStep;
    const y = h - paddingBottom - (((Number(point?.[valueKey]) || 0) - minValue) / (maxValue - minValue)) * chartHeight;
    ctx.beginPath();
    ctx.arc(x, y, 3.5, 0, Math.PI * 2);
    ctx.fill();
    hitboxes.push({
      ...point,
      x,
      y,
      radius: 12
    });
  });

  const labelStep = Math.max(1, Math.ceil(points.length / 5));
  points.forEach((point, index) => {
    const isVisible = index === 0 || index === points.length - 1 || index % labelStep === 0;
    if (!isVisible) return;
    const x = paddingLeft + index * xStep;
    ctx.fillStyle = '#6a5e54';
    ctx.font = '11px Space Grotesk';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(formatAxisDate(point.date), x, h - 22);
  });

  if (annotations.length) {
    ctx.font = '12px Space Grotesk';
    annotations.forEach(annotation => {
      const idx = annotation.index;
      if (idx < 0 || idx >= points.length) return;
      const point = points[idx];
      const x = paddingLeft + idx * xStep;
      const y = h - paddingBottom - (((Number(point?.[valueKey]) || 0) - minValue) / (maxValue - minValue)) * chartHeight;
      ctx.fillStyle = annotation.color || '#1a1a1a';
      ctx.fillText(annotation.label, x + 6, y - 8);
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.strokeStyle = annotation.color || '#1a1a1a';
      ctx.lineWidth = 1;
      ctx.stroke();
    });
  }

  bindLineChartHover(canvas, hitboxes, {
    tooltipBuilder: options.tooltipBuilder,
    readoutEl: options.readoutEl,
    readoutFormatter: options.readoutFormatter
  });
}

function flashSaved() {
  const original = saveDayBtn.textContent;
  saveDayBtn.textContent = 'Opgeslagen';
  setTimeout(() => {
    saveDayBtn.textContent = original;
  }, 800);
}

function escapeSpreadsheetXml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
const textEncoder = new TextEncoder();
const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let crc = i;
    for (let j = 0; j < 8; j += 1) {
      crc = (crc & 1) ? (0xedb88320 ^ (crc >>> 1)) : (crc >>> 1);
    }
    table[i] = crc >>> 0;
  }
  return table;
})();

function encodeUtf8(value) {
  return textEncoder.encode(String(value));
}

function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) {
    crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function getZipDosDateTime(date = new Date()) {
  const year = Math.max(1980, date.getFullYear());
  return {
    time: ((date.getHours() & 0x1f) << 11) | ((date.getMinutes() & 0x3f) << 5) | Math.floor(date.getSeconds() / 2),
    date: (((year - 1980) & 0x7f) << 9) | (((date.getMonth() + 1) & 0x0f) << 5) | (date.getDate() & 0x1f)
  };
}

function toSpreadsheetColumnName(index) {
  let column = '';
  let current = index + 1;
  while (current > 0) {
    const remainder = (current - 1) % 26;
    column = String.fromCharCode(65 + remainder) + column;
    current = Math.floor((current - 1) / 26);
  }
  return column;
}

function sanitizeSheetNames(sheets) {
  const used = new Set();
  return sheets.map((sheet, index) => {
    const base = String(sheet?.name || `Sheet ${index + 1}`)
      .replace(/[\\/*?:[\]]/g, ' ')
      .trim() || `Sheet ${index + 1}`;
    let candidate = base.slice(0, 31);
    let suffix = 2;
    while (used.has(candidate)) {
      const token = ` ${suffix}`;
      candidate = `${base.slice(0, Math.max(1, 31 - token.length))}${token}`;
      suffix += 1;
    }
    used.add(candidate);
    return {
      name: candidate,
      rows: Array.isArray(sheet?.rows) ? sheet.rows : []
    };
  });
}

function createXlsxCell(value, rowIndex, cellIndex) {
  const ref = `${toSpreadsheetColumnName(cellIndex)}${rowIndex + 1}`;
  if (typeof value === 'number' && Number.isFinite(value)) {
    return `<c r="${ref}"><v>${value}</v></c>`;
  }
  const text = value === null || value === undefined ? '' : String(value);
  const preserve = /^\s|\s$/.test(text) ? ' xml:space="preserve"' : '';
  return `<c r="${ref}" t="inlineStr"><is><t${preserve}>${escapeSpreadsheetXml(text)}</t></is></c>`;
}

function buildWorksheetXml(rows) {
  const sheetRows = (rows || []).map((row, rowIndex) => {
    const cells = (row || []).map((cell, cellIndex) => createXlsxCell(cell, rowIndex, cellIndex)).join('');
    return `<row r="${rowIndex + 1}">${cells}</row>`;
  }).join('');

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <sheetData>${sheetRows}</sheetData>
</worksheet>`;
}

function buildWorkbookFiles(sheets) {
  const safeSheets = sanitizeSheetNames(sheets);
  const workbookSheets = safeSheets.map((sheet, index) =>
    `<sheet name="${escapeSpreadsheetXml(sheet.name)}" sheetId="${index + 1}" r:id="rId${index + 1}"/>`
  ).join('');
  const workbookRels = safeSheets.map((_, index) =>
    `<Relationship Id="rId${index + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${index + 1}.xml"/>`
  ).join('');
  const worksheetOverrides = safeSheets.map((_, index) =>
    `<Override PartName="/xl/worksheets/sheet${index + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`
  ).join('');

  const files = [
    {
      name: '[Content_Types].xml',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
  <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
  <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
  ${worksheetOverrides}
</Types>`
    },
    {
      name: '_rels/.rels',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>`
    },
    {
      name: 'docProps/core.xml',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <dc:creator>Fitness Daglog</dc:creator>
  <cp:lastModifiedBy>Fitness Daglog</cp:lastModifiedBy>
  <dcterms:created xsi:type="dcterms:W3CDTF">${new Date().toISOString()}</dcterms:created>
  <dcterms:modified xsi:type="dcterms:W3CDTF">${new Date().toISOString()}</dcterms:modified>
</cp:coreProperties>`
    },
    {
      name: 'docProps/app.xml',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">
  <Application>Fitness Daglog</Application>
  <TitlesOfParts>
    <vt:vector size="${safeSheets.length}" baseType="lpstr">${safeSheets.map(sheet => `<vt:lpstr>${escapeSpreadsheetXml(sheet.name)}</vt:lpstr>`).join('')}</vt:vector>
  </TitlesOfParts>
</Properties>`
    },
    {
      name: 'xl/workbook.xml',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>${workbookSheets}</sheets>
</workbook>`
    },
    {
      name: 'xl/_rels/workbook.xml.rels',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${workbookRels}
  <Relationship Id="rId${safeSheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`
    },
    {
      name: 'xl/styles.xml',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="1"><font><sz val="11"/><name val="Aptos"/></font></fonts>
  <fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>
  <borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/></cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`
    }
  ];

  safeSheets.forEach((sheet, index) => {
    files.push({
      name: `xl/worksheets/sheet${index + 1}.xml`,
      data: buildWorksheetXml(sheet.rows)
    });
  });

  return files;
}

function createZipBlob(files) {
  const fileEntries = files.map(file => ({
    nameBytes: encodeUtf8(file.name),
    dataBytes: typeof file.data === 'string' ? encodeUtf8(file.data) : file.data
  }));
  const parts = [];
  const centralDirectory = [];
  let offset = 0;
  const timestamp = getZipDosDateTime();

  fileEntries.forEach(file => {
    const crc = crc32(file.dataBytes);
    const localHeader = new Uint8Array(30 + file.nameBytes.length);
    const localView = new DataView(localHeader.buffer);
    localView.setUint32(0, 0x04034b50, true);
    localView.setUint16(4, 20, true);
    localView.setUint16(6, 0, true);
    localView.setUint16(8, 0, true);
    localView.setUint16(10, timestamp.time, true);
    localView.setUint16(12, timestamp.date, true);
    localView.setUint32(14, crc, true);
    localView.setUint32(18, file.dataBytes.length, true);
    localView.setUint32(22, file.dataBytes.length, true);
    localView.setUint16(26, file.nameBytes.length, true);
    localView.setUint16(28, 0, true);
    localHeader.set(file.nameBytes, 30);
    parts.push(localHeader, file.dataBytes);

    const centralHeader = new Uint8Array(46 + file.nameBytes.length);
    const centralView = new DataView(centralHeader.buffer);
    centralView.setUint32(0, 0x02014b50, true);
    centralView.setUint16(4, 20, true);
    centralView.setUint16(6, 20, true);
    centralView.setUint16(8, 0, true);
    centralView.setUint16(10, 0, true);
    centralView.setUint16(12, timestamp.time, true);
    centralView.setUint16(14, timestamp.date, true);
    centralView.setUint32(16, crc, true);
    centralView.setUint32(20, file.dataBytes.length, true);
    centralView.setUint32(24, file.dataBytes.length, true);
    centralView.setUint16(28, file.nameBytes.length, true);
    centralView.setUint16(30, 0, true);
    centralView.setUint16(32, 0, true);
    centralView.setUint16(34, 0, true);
    centralView.setUint16(36, 0, true);
    centralView.setUint32(38, 0, true);
    centralView.setUint32(42, offset, true);
    centralHeader.set(file.nameBytes, 46);
    centralDirectory.push(centralHeader);

    offset += localHeader.length + file.dataBytes.length;
  });

  const centralSize = centralDirectory.reduce((sum, entry) => sum + entry.length, 0);
  const endRecord = new Uint8Array(22);
  const endView = new DataView(endRecord.buffer);
  endView.setUint32(0, 0x06054b50, true);
  endView.setUint16(4, 0, true);
  endView.setUint16(6, 0, true);
  endView.setUint16(8, fileEntries.length, true);
  endView.setUint16(10, fileEntries.length, true);
  endView.setUint32(12, centralSize, true);
  endView.setUint32(16, offset, true);
  endView.setUint16(20, 0, true);

  return new Blob([...parts, ...centralDirectory, endRecord], { type: XLSX_MIME });
}

function downloadWorkbookXml(filename, sheets) {
  const blob = createZipBlob(buildWorkbookFiles(sheets));
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

function hasDayExportContent(day) {
  if (!day || typeof day !== 'object') return false;
  if (day.targetHistory?.length) return true;
  if (String(day.sessionName || '').trim()) return true;
  if (String(day.bodyweight ?? '').trim()) return true;
  if (String(day.startTime || '').trim() || String(day.endTime || '').trim()) return true;
  if (String(day.dayRating ?? '').trim()) return true;
  return (day.exercises || []).some(exercise =>
    String(exercise?.name || '').trim()
    || String(exercise?.notes || '').trim()
    || String(exercise?.rating ?? '').trim()
    || (exercise?.sets || []).some(set => !isBlankSet(set))
  );
}

function buildLogbookSummaryRowsForEntries(entries) {
  const rows = [[
    'Datum',
    'Sessie',
    'Lichaamsgewicht (kg)',
    'Starttijd',
    'Eindtijd',
    'Tevredenheid training (0-10)',
    'Trainingsduur (min)',
    'Oefeningen',
    'Sets',
    'Totaal volume (kg)'
  ]];

  entries.forEach(({ date, day }) => {
    rows.push([
      date,
      day.sessionName || '',
      day.bodyweight === '' ? '' : Number(day.bodyweight) || day.bodyweight,
      day.startTime || '',
      day.endTime || '',
      normalizeRatingValue(day.dayRating),
      computeTrainingDurationMinutes(day),
      day.exercises.length,
      day.exercises.reduce((sum, exercise) => sum + (exercise.sets || []).length, 0),
      day.exercises.reduce((sum, exercise) => sum + (exercise.sets || []).reduce((setSum, set) => setSum + setVolume(set, exercise), 0), 0)
    ]);
  });

  return rows;
}

function buildLogbookSetRowsForEntries(entries) {
  const setRows = [[
    'Datum',
    'Sessie',
    'Oefening',
    'Primary',
    'Secondary',
    'Notities',
    'Set',
    'Modus',
    'Starttijd',
    'Eindtijd',
    'Tevredenheid oefening (0-10)',
    'Reps',
    'Gewicht',
    'Reps links',
    'Gewicht links',
    'Reps rechts',
    'Gewicht rechts',
    'RPE',
    'Afgevinkt',
    'Volume (kg)'
  ]];

  entries.forEach(({ date, day }) => {
    day.exercises.forEach(exercise => {
      const { primary, secondaryGroups } = resolveExerciseMuscles(exercise);
      (exercise.sets || []).forEach((set, index) => {
        const repData = getSetRepData(set, exercise);
        const weightData = getSetWeightData(set, exercise);
        const splitMode = repData.splitMode || weightData.splitMode;
        setRows.push([
          date,
          day.sessionName || '',
          exercise.name || '',
          primary,
          secondaryGroups.join(', '),
          exercise.notes || '',
          index + 1,
          splitMode ? 'Alternating' : 'Standaard',
          day.startTime || '',
          day.endTime || '',
          normalizeRatingValue(exercise.rating),
          splitMode ? '' : (repData.reps ?? ''),
          splitMode ? '' : (weightData.weight ?? ''),
          splitMode ? (repData.left ?? '') : '',
          splitMode ? (weightData.left ?? '') : '',
          splitMode ? (repData.right ?? '') : '',
          splitMode ? (weightData.right ?? '') : '',
          set.rpe ?? '',
          set.done ? 'Ja' : '',
          setVolume(set, exercise)
        ]);
      });
    });
  });

  return setRows;
}

function buildNutritionSummaryRowsForEntries(entries, range) {
  const rangeLabels = {
    day: 'Dag',
    week: 'Week',
    month: 'Maand',
    year: 'Jaar',
    all: 'Alles'
  };
  const totals = entries.reduce((acc, { day }) => {
    const nutrition = normalizeNutritionData(day?.nutrition || day);
    const calculated = getNutritionTotals(nutrition);
    acc.calories += calculated.calories;
    acc.protein += calculated.protein;
    acc.fat += calculated.fat;
    acc.carbs += calculated.carbs;
    acc.steps += Number(nutrition.steps) || 0;
    acc.sleepMinutes += computeSleepDurationMinutes(nutrition.bedTime, nutrition.wakeTime);
    return acc;
  }, { calories: 0, protein: 0, fat: 0, carbs: 0, steps: 0, sleepMinutes: 0 });

  return [[
    'Periode',
    'Ingevulde dagen',
    'Calorieen totaal',
    'Gem. calorieen',
    'Eiwitten totaal (g)',
    'Vetten totaal (g)',
    'Koolhydraten totaal (g)',
    'Stappen totaal',
    'Gem. stappen',
    'Gem. slaap (uur)'
  ], [
    rangeLabels[range] || range,
    entries.length,
    totals.calories,
    entries.length ? totals.calories / entries.length : 0,
    totals.protein,
    totals.fat,
    totals.carbs,
    totals.steps,
    entries.length ? totals.steps / entries.length : 0,
    entries.length ? totals.sleepMinutes / entries.length / 60 : 0
  ]];
}

function buildNutritionRowsForEntries(entries) {
  const rows = [[
    'Datum',
    'Calorieen',
    'Eiwitten (g)',
    'Vetten (g)',
    'Koolhydraten (g)',
    'Stappen',
    'Bedtijd',
    'Wektijd',
    'Slaapduur (uur)',
    'Slaapduur (min)',
    'Macro-kcal',
    'Vezels (g)', 'Zout (g)', 'Suikers (g)', 'Verzadigd vet (g)', 'Natrium (mg)',
    'Calcium (mg)', 'IJzer (mg)', 'Kalium (mg)', 'Magnesium (mg)', 'Vitamine C (mg)'
  ]];

  entries.forEach(({ date, day }) => {
    const nutrition = normalizeNutritionData(day?.nutrition || day);
    const calculated = getNutritionTotals(nutrition);
    const protein = calculated.protein;
    const fat = calculated.fat;
    const carbs = calculated.carbs;
    const sleepMinutes = computeSleepDurationMinutes(nutrition.bedTime, nutrition.wakeTime);
    rows.push([
      date,
      calculated.calories,
      calculated.protein,
      calculated.fat,
      calculated.carbs,
      parseMaybeNumber(nutrition.steps),
      nutrition.bedTime || '',
      nutrition.wakeTime || '',
      sleepMinutes ? sleepMinutes / 60 : '',
      sleepMinutes || '',
      protein * 4 + fat * 9 + carbs * 4,
      calculated.fiber, calculated.salt, calculated.sugar, calculated.saturatedFat, calculated.sodium,
      calculated.calcium, calculated.iron, calculated.potassium, calculated.magnesium, calculated.vitaminC
    ]);
  });

  return rows;
}

function buildNutritionMealRowsForEntries(entries) {
  const rows = [['Datum', 'Dagdeel', 'Product', 'Merk', 'Hoeveelheid', 'Eenheid', 'Calorieen', 'Eiwitten (g)', 'Vetten (g)', 'Koolhydraten (g)', 'Vezels (g)', 'Zout (g)', 'Suikers (g)', 'Verzadigd vet (g)', 'Calcium (mg)', 'IJzer (mg)', 'Kalium (mg)', 'Magnesium (mg)', 'Vitamine C (mg)', 'Bron']];
  entries.forEach(({ date, day }) => {
    normalizeNutritionData(day?.nutrition || day).mealEntries.forEach(entry => {
      const value = scaleEntryNutrients(entry);
      const mealLabel = MEAL_GROUPS.find(([key]) => key === entry.meal)?.[1] || entry.meal;
      rows.push([date, mealLabel, entry.name, entry.brand, entry.directTotals ? '' : entry.amount, entry.directTotals ? '' : entry.unit, value.calories, value.protein, value.fat, value.carbs, value.fiber, value.salt, value.sugar, value.saturatedFat, value.calcium, value.iron, value.potassium, value.magnesium, value.vitaminC, entry.source]);
    });
  });
  return rows;
}

function getLogbookExportRangeEntries(range) {
  const all = getCurrentAllData();
  const selectedDate = state.date || todayISO();
  const sortedEntries = Object.entries(all)
    .filter(([, day]) => hasDayExportContent(day) || hasNutritionContent(day))
    .sort(([a], [b]) => a.localeCompare(b));

  if (range === 'all') {
    return sortedEntries.map(([date, day]) => ({ date, day }));
  }

  if (range === 'day') {
    return all[selectedDate] && (hasDayExportContent(all[selectedDate]) || hasNutritionContent(all[selectedDate]))
      ? [{ date: selectedDate, day: all[selectedDate] }]
      : [];
  }

  if (range === 'week') {
    const weekDates = new Set(getWeekDates(formatWeekInputValue(selectedDate)));
    return sortedEntries
      .filter(([date]) => weekDates.has(date))
      .map(([date, day]) => ({ date, day }));
  }

  if (range === 'month') {
    const selected = parseDate(selectedDate);
    if (!selected) return [];
    return sortedEntries
      .filter(([date]) => {
        const current = parseDate(date);
        return current && current.getFullYear() === selected.getFullYear() && current.getMonth() === selected.getMonth();
      })
      .map(([date, day]) => ({ date, day }));
  }

  if (range === 'year') {
    const selected = parseDate(selectedDate);
    if (!selected) return [];
    return sortedEntries
      .filter(([date]) => {
        const current = parseDate(date);
        return current && current.getFullYear() === selected.getFullYear();
      })
      .map(([date, day]) => ({ date, day }));
  }

  return [];
}

function getNutritionExportRangeEntries(range) {
  const all = getCurrentAllData();
  const selectedDate = state.date || todayISO();
  const sortedEntries = Object.entries(all)
    .filter(([, day]) => hasNutritionContent(day))
    .sort(([a], [b]) => a.localeCompare(b));

  if (range === 'all') {
    return sortedEntries.map(([date, day]) => ({ date, day }));
  }

  if (range === 'day') {
    return hasNutritionContent(all[selectedDate])
      ? [{ date: selectedDate, day: all[selectedDate] }]
      : [];
  }

  if (range === 'week') {
    const weekDates = new Set(getWeekDates(formatWeekInputValue(selectedDate)));
    return sortedEntries
      .filter(([date]) => weekDates.has(date))
      .map(([date, day]) => ({ date, day }));
  }

  if (range === 'month') {
    const selected = parseDate(selectedDate);
    if (!selected) return [];
    return sortedEntries
      .filter(([date]) => {
        const current = parseDate(date);
        return current && current.getFullYear() === selected.getFullYear() && current.getMonth() === selected.getMonth();
      })
      .map(([date, day]) => ({ date, day }));
  }

  if (range === 'year') {
    const selected = parseDate(selectedDate);
    if (!selected) return [];
    return sortedEntries
      .filter(([date]) => {
        const current = parseDate(date);
        return current && current.getFullYear() === selected.getFullYear();
      })
      .map(([date, day]) => ({ date, day }));
  }

  return [];
}

function getLogbookExportFilename(range, referenceDate, entries) {
  const safeDate = referenceDate || todayISO();
  if (range === 'day') return `fitness-logboek-${safeDate}.xlsx`;
  if (range === 'week') return `fitness-logboek-week-${formatWeekInputValue(safeDate)}.xlsx`;
  if (range === 'month') return `fitness-logboek-maand-${safeDate.slice(0, 7)}.xlsx`;
  if (range === 'year') return `fitness-logboek-jaar-${safeDate.slice(0, 4)}.xlsx`;
  if (range === 'all') {
    const first = entries[0]?.date || safeDate;
    const last = entries[entries.length - 1]?.date || safeDate;
    return `fitness-logboek-alles-${first}-tot-${last}.xlsx`;
  }
  return `fitness-logboek-${safeDate}.xlsx`;
}

function getNutritionExportFilename(range, referenceDate, entries) {
  const safeDate = referenceDate || todayISO();
  if (range === 'day') return `fitness-voeding-${safeDate}.xlsx`;
  if (range === 'week') return `fitness-voeding-week-${formatWeekInputValue(safeDate)}.xlsx`;
  if (range === 'month') return `fitness-voeding-maand-${safeDate.slice(0, 7)}.xlsx`;
  if (range === 'year') return `fitness-voeding-jaar-${safeDate.slice(0, 4)}.xlsx`;
  if (range === 'all') {
    const first = entries[0]?.date || safeDate;
    const last = entries[entries.length - 1]?.date || safeDate;
    return `fitness-voeding-alles-${first}-tot-${last}.xlsx`;
  }
  return `fitness-voeding-${safeDate}.xlsx`;
}

function buildTargetHistoryExportRows(entries) {
  const rows = [['Datum', 'Sessie', 'Oefening', 'Opgeslagen op (UTC)', 'Target ID', 'Modus', 'Vast schema',
    'Set', 'Reps', 'Gewicht (kg)', 'Reps links', 'Gewicht links (kg)', 'Reps rechts', 'Gewicht rechts (kg)',
    'TM (kg)', 'TM links (kg)', 'TM rechts (kg)', '% TM', 'Afronding (kg)', 'Targetnotitie', 'Bron']];
  const profiles = loadCustomExerciseLibrary();
  entries.forEach(({ date, day }) => {
    const records = mergeTargetHistory(day.targetHistory);
    (day.exercises || []).forEach(exercise => {
      if (records.some(record => record.mode === 'percentage' &&
        (record.exerciseId ? record.exerciseId === exercise.id : normalizeExerciseName(record.name) === normalizeExerciseName(exercise.name)))) return;
      const snapshot = normalizeRoutineTargetSnapshot(exercise.routineTargetSnapshot);
      if (!isRoutineTmTarget(snapshot)) return;
      const profile = profiles.find(item => normalizeExerciseName(item.name) === normalizeExerciseName(exercise.name));
      const tm = { split: !!profile?.splitTrainingMax || !!exercise.splitWeightMode,
        single: profile?.trainingMax ?? '', left: profile?.leftTrainingMax ?? '', right: profile?.rightTrainingMax ?? '' };
      records.push({
        ...buildTmPlanRecord(exercise, snapshot, tm, 'Bewaarde routineplanning; gewichten berekend met huidige TM (historische TM onbekend)'),
        id: '', savedAt: 0
      });
    });
    // Older explicitly dated targets can be exported, but are not a complete history.
    profiles.forEach(profile => {
      const target = profile.nextTarget;
      if (target?.updatedDate !== date || !hasExerciseTarget(target)) return;
      if (records.some(record => normalizeExerciseName(record.name) === normalizeExerciseName(profile.name))) return;
      records.push({ id: '', name: profile.name, savedAt: target.updatedAt, mode: 'fixed',
        note: target.note, sets: buildSetsFromExerciseTarget(target), legacy: true });
    });
    records.forEach(record => {
      const stamp = Number(record.savedAt);
      const tm = record.trainingMaxes || {};
      record.sets.forEach((set, index) => rows.push([
        date, record.sessionName || day.sessionName || '', record.name || '',
        stamp > 0 && Number.isFinite(stamp) ? new Date(stamp).toISOString() : '', record.id,
        record.mode === 'percentage' ? 'TM / percentage' : 'Vast gewicht', record.routine || '',
        index + 1, parseMaybeNumber(set.reps ?? ''), parseMaybeNumber(set.weight ?? ''),
        parseMaybeNumber(set.leftReps ?? ''), parseMaybeNumber(set.leftWeight ?? ''),
        parseMaybeNumber(set.rightReps ?? ''), parseMaybeNumber(set.rightWeight ?? ''),
        tm.split ? '' : parseMaybeNumber(tm.single ?? ''), tm.split ? parseMaybeNumber(tm.left ?? '') : '',
        tm.split ? parseMaybeNumber(tm.right ?? '') : '', parseMaybeNumber(set.percentage ?? ''),
        record.roundingIncrement ?? '', record.note || '', record.source || (record.legacy ? 'Bestaand gedateerd target (geen volledige historie)' : 'Historisch opgeslagen target')
      ]));
    });
  });
  return rows;
}

function getPreviousLogbookExportEntry(date, all = getCurrentAllData()) {
  const previous = parseDate(date);
  previous.setDate(previous.getDate() - 1);
  const previousDate = toIsoDateString(previous);
  return { date: previousDate, day: all[previousDate] };
}

function hasDayExportFood(day) {
  const nutrition = normalizeNutritionData(day?.nutrition || day);
  return nutrition.mealEntries.length > 0
    || ['calories', 'protein', 'fat', 'carbs'].some(key => hasInputValue(nutrition[key]));
}

function buildCombinedLogbookSheets(entries, range, previousEntry = null) {
  const daily = range === 'day';
  const previous = daily ? previousEntry || getPreviousLogbookExportEntry(entries[0]?.date || state.date || todayISO()) : null;
  const activityEntries = entries.filter(({ day }) => hasNutritionContent(day));
  const previousSteps = daily ? normalizeNutritionData(previous.day?.nutrition || previous.day).steps : '';
  const nutritionEntries = daily ? (hasDayExportFood(previous.day) ? [previous] : []) : activityEntries;
  const nutritionRows = buildNutritionRowsForEntries(nutritionEntries);
  const foodRows = daily ? nutritionRows.map(row => row.filter((_, index) => index < 6 || index > 9)) : nutritionRows;
  if (daily && !nutritionEntries.length && hasInputValue(previousSteps)) {
    foodRows.push(foodRows[0].map((column, index) => index === 0 ? previous.date : column === 'Stappen' ? parseMaybeNumber(previousSteps) : ''));
  }
  const trainingEntries = entries.filter(({ day }) => hasDayExportContent(day));
  const all = Object.fromEntries(entries.map(({ date, day }) => [date, day]));
  const training = buildDashboardWeekSummary(all, entries.map(entry => entry.date));
  const macros = nutritionEntries.filter(({ day }) => hasMacroContent(day.nutrition));
  const averages = key => averageDashboardValue(macros, ({ day }) => getNutritionTotals(day.nutrition)[key]);
  const timed = training.sessions.filter(session => session.minutes > 0);
  const summary = [['Onderdeel', 'Waarde'], ['Periode', range], ['Van', entries[0]?.date || ''],
    ['Tot', entries[entries.length - 1]?.date || ''], ['Trainingen', training.totals.sessions],
    ['Trainingsduur (min)', training.totals.minutes], ['Gem. trainingsduur (min)', timed.length ? averageDashboardValue(timed, row => row.minutes) : ''],
    ['Totaal volume (kg)', training.totals.volume], ['Sets', training.totals.sets], ['Reps', training.totals.reps],
    ['Voedingsdagen met macros', macros.length],
    ...['calories', 'protein', 'fat', 'carbs'].map((key, index) => [['Gem. calorieen', 'Gem. eiwitten (g)', 'Gem. vetten (g)', 'Gem. koolhydraten (g)'][index], macros.length ? averages(key) : '']),
    ['Targets', 'Volledige historie vanaf deze update; oudere expliciet gedateerde targets indien beschikbaar.']];
  if (daily) {
    summary.push(['Voedingsdatum', previous.date], ['Stappendatum', previous.date], ['Slaapdatum', entries[0]?.date || state.date]);
    summary.push(['Stappen vorige dag', hasInputValue(previousSteps) ? parseMaybeNumber(previousSteps) : 'Niet ingevuld']);
    if (!nutritionEntries.length) summary.push(['Voeding', 'Geen voedingsgegevens beschikbaar voor de vorige dag.']);
  }
  return [
    { name: 'Samenvatting', rows: summary },
    { name: 'Trainingen', rows: buildLogbookSummaryRowsForEntries(trainingEntries) },
    { name: 'Oefeningen', rows: buildLogbookSetRowsForEntries(entries) },
    { name: 'Targets', rows: buildTargetHistoryExportRows(entries) },
    { name: 'Voeding', rows: foodRows },
    { name: 'Maaltijden', rows: buildNutritionMealRowsForEntries(nutritionEntries) },
    { name: 'Lichaamsgewicht', rows: [['Datum', 'Gewicht (kg)'], ...entries.filter(({ day }) => hasInputValue(day.bodyweight)).map(({ date, day }) => [date, parseMaybeNumber(day.bodyweight)])] },
    { name: 'Activiteit en herstel', rows: [['Datum', 'Stappen', 'Bedtijd', 'Wektijd', 'Slaapduur (min)', 'Slaapduur (uur)'],
      ...(daily && hasInputValue(previousSteps) ? [[previous.date, parseMaybeNumber(previousSteps), '', '', '', '']] : []),
      ...activityEntries.map(({ date, day }) => {
      const n = normalizeNutritionData(day.nutrition);
      const minutes = computeSleepDurationMinutes(n.bedTime, n.wakeTime);
      return [date, daily ? '' : parseMaybeNumber(n.steps), n.bedTime, n.wakeTime, minutes || '', minutes ? minutes / 60 : ''];
    })] }
  ];
}

function exportCurrentDayExcel() {
  const range = exportLogRangeSelect?.value || 'day';
  const entries = getLogbookExportRangeEntries(range);
  const date = state.date || todayISO();
  const previous = range === 'day' ? getPreviousLogbookExportEntry(date) : null;
  if (range === 'day' && !entries.length) {
    const nutrition = normalizeNutritionData(previous.day?.nutrition || previous.day);
    if (hasDayExportFood(previous.day) || hasInputValue(nutrition.steps)) entries.push({ date, day: createEmptyDay() });
  }
  if (!entries.length) {
    alert('Geen logboekdata gevonden voor deze periode.');
    return;
  }

  downloadWorkbookXml(getLogbookExportFilename(range, date, entries), buildCombinedLogbookSheets(entries, range, previous));
}

function exportNutritionData() {
  const range = exportNutritionRangeSelect?.value || 'day';
  const entries = getNutritionExportRangeEntries(range);
  if (!entries.length) {
    alert('Geen voedingsdata gevonden voor deze periode.');
    return;
  }

  const summaryRows = buildNutritionSummaryRowsForEntries(entries, range);
  const dataRows = buildNutritionRowsForEntries(entries);
  const mealRows = buildNutritionMealRowsForEntries(entries);

  downloadWorkbookXml(getNutritionExportFilename(range, state.date || todayISO(), entries), [
    { name: 'Samenvatting', rows: summaryRows },
    { name: 'Voeding', rows: dataRows },
    { name: 'Maaltijden', rows: mealRows }
  ]);
}

function getCurrentAllData() {
  const all = loadAll();
  all[state.date] = cloneState();
  return all;
}

function getDashboardExportData() {
  const all = getCurrentAllData();
  const period = selectedDashboardPeriod || 'week';
  const value = normalizeDashboardPeriodValue(period, selectedDashboardPeriodValue);
  const dates = getDashboardPeriodDates(all);
  const token = period === 'all' ? 'alles' : `${period}-${value}`;
  return { all, period, value, token, dates, summary: buildDashboardWeekSummary(all, dates), nutritionRows: buildDashboardNutritionRows(all, dates) };
}

function buildDashboardExerciseExportRows(summary) {
  const rows = [['Oefening', 'Aantal uitvoeringen', 'Sets', 'Reps', 'Volume (kg)', 'Beste setvolume', 'Datum beste setvolume', 'Zwaarste set', 'Datum zwaarste set']];
  summary.exercises.forEach(row => rows.push([
    row.name, row.occurrences, row.sets, row.reps, row.volume,
    formatDashboardBestVolumeSet(row.bestVolumeSet), row.bestVolumeSet?.date || '',
    formatDashboardHeaviestSet(row.heaviestSet), row.heaviestSet?.date || ''
  ]));
  return rows;
}

function buildDashboardMuscleExportRows(summary) {
  const rows = [['Primary muscle', 'Trainingsdagen', 'Oefeningen', 'Sets', 'Reps', 'Volume (kg)']];
  summary.muscles.forEach(row => rows.push([row.name, row.trainingDays, row.exerciseCount, row.sets, row.reps, row.volume]));
  return rows;
}

function buildDashboardSessionExportRows(summary) {
  const rows = [['Datum', 'Training', 'Oefeningen', 'Sets', 'Reps', 'Volume (kg)', 'Duur (min)']];
  summary.sessions.forEach(row => rows.push([row.date, row.sessionName, row.exerciseCount, row.sets, row.reps, row.volume, row.minutes || '']));
  return rows;
}

function buildDashboardNutritionExportRows(rows) {
  const result = [['Datum', 'Calorieen', 'Eiwit (g)', 'Koolhydraten (g)', 'Vet (g)', 'Vezels (g)', 'Zout (g)', 'Stappen', 'Slaap (min)', 'Gewicht (kg)']];
  rows.forEach(row => result.push([
    row.date, row.filled ? row.totals.calories : '', row.filled ? row.totals.protein : '',
    row.filled ? row.totals.carbs : '', row.filled ? row.totals.fat : '', row.filled ? row.totals.fiber : '',
    row.filled ? row.totals.salt : '', row.steps || '', row.sleepMinutes || '', row.bodyweight || ''
  ]));
  return result;
}

function exportDashboardWeekReport() {
  const data = getDashboardExportData();
  const summaryRows = [['Onderdeel', 'Waarde'], ['Periode', data.token], ['Trainingen', data.summary.totals.sessions],
    ['Unieke oefeningen', data.summary.totals.exercises], ['Sets', data.summary.totals.sets], ['Reps', data.summary.totals.reps],
    ['Volume (kg)', data.summary.totals.volume], ['Trainingsduur (min)', data.summary.totals.minutes]];
  downloadWorkbookXml(`fitness-dashboard-${data.token}.xlsx`, [
    { name: 'Samenvatting', rows: summaryRows },
    { name: 'Trainingsdagen', rows: buildDashboardSessionExportRows(data.summary) },
    { name: 'Oefeningen', rows: buildDashboardExerciseExportRows(data.summary) },
    { name: 'Primary muscles', rows: buildDashboardMuscleExportRows(data.summary) },
    { name: 'Voeding en gewicht', rows: buildDashboardNutritionExportRows(data.nutritionRows) }
  ]);
}

function exportDashboardExercises() {
  const data = getDashboardExportData();
  downloadWorkbookXml(`oefeningen-${data.token}.xlsx`, [{ name: 'Oefeningen', rows: buildDashboardExerciseExportRows(data.summary) }]);
}

function exportDashboardMuscles() {
  const data = getDashboardExportData();
  downloadWorkbookXml(`primary-muscles-${data.token}.xlsx`, [{ name: 'Primary muscles', rows: buildDashboardMuscleExportRows(data.summary) }]);
}

function exportDashboardWeightNutrition() {
  const data = getDashboardExportData();
  const weightRows = [['Week', 'Startdatum', 'Einddatum', 'Gemiddeld gewicht (kg)', 'Laagste (kg)', 'Hoogste (kg)', 'Metingen']];
  getDashboardWeightWeeks(data.all).forEach(row => weightRows.push([row.week, row.date, row.endDate, row.weight, row.min, row.max, row.count]));
  downloadWorkbookXml(`gewicht-voeding-${data.token}.xlsx`, [
    { name: 'Voeding periode', rows: buildDashboardNutritionExportRows(data.nutritionRows) },
    { name: 'Gewicht weekgemiddelden', rows: weightRows }
  ]);
}

function exportWeekPrimaryData() {
  const all = getCurrentAllData();
  const dates = getWeekDates(selectedDashboardWeek || getStoredDashboardWeek());
  const { primaryTotals } = computeWeekTotals(all, dates);
  const groups = PRIMARY_GROUPS.filter(group => primaryTotals[group].some(value => value > 0));
  const visibleGroups = selectedPrimaryChartGroup ? [selectedPrimaryChartGroup] : groups;
  const rows = [['Datum', 'Primary muscle', 'Totaal volume (kg)']];

  dates.forEach((date, index) => {
    visibleGroups.forEach(group => {
      const volume = primaryTotals[group]?.[index] || 0;
      if (!volume) return;
      rows.push([date, group, volume]);
    });
  });

  downloadWorkbookXml(`weekvolume-primair-${selectedDashboardWeek || formatWeekInputValue(todayISO())}.xlsx`, [
    { name: 'Weekvolume primair', rows }
  ]);
}

function exportWeekSecondaryData() {
  const all = getCurrentAllData();
  const dates = getWeekDates(selectedDashboardWeek || getStoredDashboardWeek());
  const { secondaryTotals } = computeWeekTotals(all, dates);
  const groups = PRIMARY_GROUPS.filter(group => secondaryTotals[group].some(value => value > 0));
  const visibleGroups = selectedSecondaryChartGroup ? [selectedSecondaryChartGroup] : groups;
  const rows = [['Datum', 'Secondary muscle', 'Totaal volume (kg)']];

  dates.forEach((date, index) => {
    visibleGroups.forEach(group => {
      const volume = secondaryTotals[group]?.[index] || 0;
      if (!volume) return;
      rows.push([date, group, volume]);
    });
  });

  downloadWorkbookXml(`weekvolume-secundair-${selectedDashboardWeek || formatWeekInputValue(todayISO())}.xlsx`, [
    { name: 'Weekvolume secundair', rows }
  ]);
}

function exportDurationData() {
  const all = getCurrentAllData();
  const dates = getWeekDates(selectedDashboardWeek || getStoredDashboardWeek());
  const rows = [['Datum', 'Starttijd', 'Eindtijd', 'Trainingsduur (min)']];
  getDurationRows(all, dates).forEach(row => {
    rows.push([row.date, row.startTime || '', row.endTime || '', row.minutes]);
  });

  downloadWorkbookXml(`trainingsduur-${selectedDashboardWeek || formatWeekInputValue(todayISO())}.xlsx`, [
    { name: 'Trainingsduur', rows }
  ]);
}

function exportFocusData() {
  const all = getCurrentAllData();
  const selectedName = (focusExerciseName || '').trim() || (state.exercises.find(ex => ex.id === activeExerciseId)?.name || '').trim();
  if (!selectedName) {
    alert('Kies eerst een oefening op het dashboard.');
    return;
  }

  const { rows: progressRows } = buildExerciseProgress(selectedName, all);
  const rows = [['Datum', 'Oefening', 'Totaal volume (kg)', 'Sets x reps x gewicht']];
  progressRows.forEach(row => {
    rows.push([row.date, selectedName, row.volume, row.setsDetail || '-']);
  });

  downloadWorkbookXml(`oefening-focus-${selectedName.toLowerCase().replace(/[^a-z0-9]+/gi, '-') || 'oefening'}.xlsx`, [
    { name: 'Oefening focus', rows }
  ]);
}

function exportBodyweightData() {
  const rows = [['Datum', 'Lichaamsgewicht (kg)']];
  getBodyweightPoints(getCurrentAllData()).forEach(point => {
    rows.push([point.date, point.weight]);
  });

  downloadWorkbookXml('lichaamsgewicht-trend.xlsx', [
    { name: 'Lichaamsgewicht', rows }
  ]);
}

async function exportData() {
  try {
    await initializeProgressStorage();
    await progressWriteQueue;
  } catch (error) {
    alert(`Kon geen volledige back-up maken: ${error.message}`);
    return;
  }
  const all = loadAll();
  all[state.date] = cloneState();
  const payload = {
    version: 2,
    days: all,
    routines: loadRoutines(),
    customExercises: loadCustomExerciseLibrary(),
    progressEntries: loadProgressEntries(),
    foodLibrary: loadFoodLibrary()
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `fitness-log-${todayISO()}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function exportRoutinesFile() {
  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    routines: loadRoutines()
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `vaste-dagen-${todayISO()}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
  flashButtonLabel(downloadRoutinesBtn, 'Gedownload', 1100);
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = async () => {
    try {
      const data = JSON.parse(reader.result);
      const nextDays = data?.days && typeof data.days === 'object' ? data.days : data;
      if (Array.isArray(data?.progressEntries)) await saveProgressEntries(data.progressEntries);
      saveAll(nextDays);
      if (data?.routines) saveRoutines(data.routines);
      if (Array.isArray(data?.customExercises)) saveCustomExerciseLibrary(data.customExercises);
      if (Array.isArray(data?.foodLibrary)) localStorage.setItem(FOOD_LIBRARY_KEY, JSON.stringify(data.foodLibrary.map(normalizeFoodProduct).filter(Boolean)));
      loadDay(state.date);
      renderExercises();
      renderRoutinePage();
      refreshProgress();
      renderProgressTimeline();
      fillProgressDraft(progressDateInput?.value || state.date || todayISO());
      emitCloudChange('all');
    } catch (error) {
      alert(`Kon de back-up niet importeren: ${error.message}`);
    }
  };
  reader.readAsText(file);
}

function loadSyncConfig() {
  const raw = localStorage.getItem(SYNC_KEY);
  if (raw) {
    try {
      const data = JSON.parse(raw);
      syncState.url = normalizeScriptUrl(data.url || '');
      syncState.sheetId = data.sheetId || '';
      syncState.token = data.token || '';
      syncState.auto = !!data.auto;
      syncState.pullOnLoad = data.pullOnLoad !== undefined ? !!data.pullOnLoad : true;
    } catch {
      // ignore invalid data
    }
  }

  syncState.pullOnLoad = true;
  if (syncUrlInput) syncUrlInput.value = syncState.url;
  if (syncSheetIdInput) syncSheetIdInput.value = syncState.sheetId;
  if (syncTokenInput) syncTokenInput.value = syncState.token;
  if (syncAutoInput) syncAutoInput.checked = syncState.auto;
  if (syncAutoPullInput) {
    syncAutoPullInput.checked = true;
    syncAutoPullInput.disabled = true;
  }
  updateSyncStatus(isDriveCloudConfigured()
    ? 'Google Sheets-sync staat uit omdat Google Drive JSON actief is.'
    : (hasSyncConfig() ? 'Gereed om te syncen.' : 'Nog niet verbonden.'));
}

function normalizeScriptUrl(url) {
  if (!url) return '';
  return url.replace(/\/dev\s*$/i, '/exec');
}

function saveSyncConfig() {
  if (!syncUrlInput || !syncSheetIdInput || !syncTokenInput || !syncAutoInput) return;
  syncState.url = normalizeScriptUrl(syncUrlInput.value.trim());
  syncState.sheetId = syncSheetIdInput.value.trim();
  syncState.token = syncTokenInput.value.trim();
  syncState.auto = syncAutoInput.checked;
  syncState.pullOnLoad = true;
  syncUrlInput.value = syncState.url;
  localStorage.setItem(SYNC_KEY, JSON.stringify({
    url: syncState.url,
    sheetId: syncState.sheetId,
    token: syncState.token,
    auto: syncState.auto,
    pullOnLoad: true
  }));
  updateSyncStatus(hasSyncConfig() ? 'Gereed om te syncen.' : 'Nog niet verbonden.');
}

function updateSyncStatus(message) {
  if (syncStatus) syncStatus.textContent = message;
}

function hasSyncConfig() {
  if (isDriveCloudConfigured()) return false;
  return !!(syncState.url && syncState.sheetId);
}

function buildRowsForDay(date, day) {
  const rowsSets = [];
  const totalExercises = day.exercises?.length || 0;
  let totalSets = 0;
  let totalVolume = 0;
  let best = null;
  let bestVolume = -1;
  const bodyweightValue = Number(day.bodyweight);
  const bodyweight = Number.isFinite(bodyweightValue) && `${day.bodyweight}` !== '' ? bodyweightValue : '';
  const updatedAt = Number(day.updatedAt) || 0;

  (day.exercises || []).forEach(exercise => {
    const exerciseName = (exercise.name || '').trim() || 'Oefening';
    const notes = exercise.notes || '';
    const { primary, secondaryGroups } = resolveExerciseMuscles(exercise);

    (exercise.sets || []).forEach((set, index) => {
      const repsValue = Number(set.reps);
      const weightData = getSetWeightData(set, exercise);
      const weightValue = weightData.total;
      const reps = Number.isFinite(repsValue) && set.reps !== '' ? repsValue : '';
      const weight = Number.isFinite(weightValue) && weightData.hasWeight ? weightValue : '';
      const rpe = set.rpe ?? '';
      const done = set.done ? 'yes' : '';
      const volume = setVolume(set, exercise);

      totalSets += 1;
      totalVolume += volume;

      if (volume > bestVolume) {
        bestVolume = volume;
        best = set;
      }

      rowsSets.push([
        date,
        day.sessionName || '',
        exerciseName,
        exercise.id || '',
        primary,
        secondaryGroups.join(', '),
        index + 1,
        reps,
        weight,
        rpe,
        done,
        notes,
        volume
      ]);
    });
  });

  const bestStr = best && bestVolume > 0 ? formatBestSet(best) : '-';
  const rowsDays = [[
    date,
    day.sessionName || '',
    totalExercises,
    totalSets,
    totalVolume,
    bestStr,
    bodyweight,
    updatedAt
  ]];

  return { rowsDays, rowsSets };
}

function buildPayloadForAll(all) {
  return Object.entries(all)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, day]) => {
      const rows = buildRowsForDay(date, day);
      return {
        date,
        rowsDays: rows.rowsDays,
        rowsSets: rows.rowsSets
      };
    });
}

function buildRoutineRows(routines) {
  const rows = [];
  ROUTINE_DAYS.forEach(day => {
    (routines?.[day.key] || []).forEach(option => {
      (option?.exercises || []).forEach(item => {
        if (!(item?.name || '').trim()) return;
        const resolved = resolveExerciseMuscles(item);
        rows.push([
          day.key,
          day.label,
          item.name.trim(),
          resolved.primary,
          resolved.secondaryGroups.join(', ')
        ]);
      });
    });
  });
  return rows;
}

function buildRoutinesFromSheets(rows) {
  const routines = createEmptyRoutines();
  (rows || []).forEach(row => {
    const dayKey = String(row[0] || '').trim().toLowerCase();
    if (!ROUTINE_DAYS.some(day => day.key === dayKey)) return;
    const name = String(row[2] || '').trim();
    if (!name) return;
    if (!routines[dayKey].length) {
      routines[dayKey].push(createRoutineOption(dayKey, 1));
    }
    routines[dayKey][0].exercises.push({
      id: uid(),
      name,
      notes: '',
      primaryGroup: sanitizeMuscleGroup(row[3]) || '',
      secondaryGroups: normalizeSecondaryGroups(row[4], sanitizeMuscleGroup(row[3]) || '')
    });
  });
  return normalizeRoutineState(routines);
}

async function postSync(payload) {
  try {
    const response = await fetch(syncState.url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    const text = await response.text();
    let data = {};
    try {
      data = JSON.parse(text);
    } catch {
      data = {};
    }
    if (!response.ok || data.ok === false) {
      throw new Error(data.error || 'Sync mislukt');
    }
    return { ok: true, data };
  } catch (error) {
    updateSyncStatus(`Fout: ${error.message}`);
    return { ok: false };
  }
}

async function syncDay(dateOverride, options = {}) {
  if (!hasSyncConfig()) {
    updateSyncStatus('Vul eerst URL en Sheet ID in.');
    return;
  }

  const all = loadAll();
  const targetDate = dateOverride || state.date;
  all[targetDate] = targetDate === state.date ? cloneState() : all[targetDate];
  const rows = buildRowsForDay(targetDate, all[targetDate] || { sessionName: '', exercises: [] });

  if (!options.silent) updateSyncStatus('Syncen...');
  syncState.pushInFlight = true;
  const result = await postSync({
    action: 'syncDay',
    sheetId: syncState.sheetId,
    token: syncState.token,
    date: targetDate,
    rowsDays: rows.rowsDays,
    rowsSets: rows.rowsSets
  });

  syncState.pushInFlight = false;
  if (result.ok) {
    syncState.dirty = false;
    syncState.lastChangedScope = 'day';
    if (!options.silent) updateSyncStatus(`Gesynct: ${targetDate}`);
  }
}

async function syncAll() {
  if (!hasSyncConfig()) {
    updateSyncStatus('Vul eerst URL en Sheet ID in.');
    return;
  }

  const all = loadAll();
  all[state.date] = cloneState();
  const days = buildPayloadForAll(all);
  const routines = buildRoutineRows(loadRoutines());

  updateSyncStatus('Alles syncen...');
  syncState.pushInFlight = true;
  const result = await postSync({
    action: 'syncAll',
    sheetId: syncState.sheetId,
    token: syncState.token,
    days,
    routines
  });
  syncState.pushInFlight = false;
  if (result.ok) {
    syncState.dirty = false;
    syncState.lastChangedScope = 'day';
    updateSyncStatus('Alles gesynct.');
  }
}

async function testSync() {
  if (!hasSyncConfig()) {
    updateSyncStatus('Vul eerst URL en Sheet ID in.');
    return;
  }

  updateSyncStatus('Testen...');
  const result = await postSync({
    action: 'test',
    sheetId: syncState.sheetId,
    token: syncState.token
  });

  if (result.ok) updateSyncStatus('Verbinding OK.');
}

function scheduleAutoSync() {
  if (!syncState.auto) return;
  if (!hasSyncConfig()) return;
  if (syncState.pushInFlight) return;

  if (syncState.debounceId) clearTimeout(syncState.debounceId);
  syncState.debounceId = setTimeout(() => {
    if (syncState.lastChangedScope === 'routines' || syncState.lastChangedScope === 'all') {
      syncAll();
      return;
    }
    const targetDate = syncState.lastChangedDate || state.date;
    syncDay(targetDate, { silent: true });
  }, 1200);
}

function parseMaybeNumber(value) {
  if (value === null || value === undefined || value === '') return '';
  const num = Number(value);
  return Number.isFinite(num) ? num : value;
}

function parseTimestamp(value) {
  const num = Number(value);
  return Number.isFinite(num) ? num : 0;
}

function normalizeDateValue(value) {
  if (!value) return '';
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  const raw = String(value).trim();
  if (raw.includes('T')) {
    const date = new Date(raw);
    if (!Number.isNaN(date.getTime())) return date.toISOString().slice(0, 10);
  }
  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
  return raw;
}

function isLikelyExerciseId(value) {
  const raw = String(value || '').trim();
  if (!raw) return false;
  if (PRIMARY_GROUPS.includes(raw)) return false;
  if (!raw.includes('-')) return false;
  return /^[a-z0-9-]+$/i.test(raw);
}

function parseSetRow(rawRow) {
  const row = Array.isArray(rawRow) ? rawRow : [];

  const col3 = String(row[3] || '').trim();
  const col4 = String(row[4] || '').trim();
  const col5 = Number(row[5]);

  const looksLikeV13 = row.length >= 13 && isLikelyExerciseId(col3);
  const looksLikeV12 = row.length >= 12
    && (col3 === '' || PRIMARY_GROUPS.includes(col3))
    && (col4 === '' || normalizeSecondaryGroups(col4).length > 0)
    && Number.isFinite(col5);

  if (looksLikeV13) {
    return {
      exerciseId: col3,
      primary: sanitizeMuscleGroup(row[4]),
      secondaryGroups: normalizeSecondaryGroups(row[5], sanitizeMuscleGroup(row[4])),
      setNumber: Number(row[6]) || 0,
      reps: parseMaybeNumber(row[7]),
      weight: parseMaybeNumber(row[8]),
      rpe: parseMaybeNumber(row[9]),
      doneRaw: row[10],
      notes: row[11] || ''
    };
  }

  if (looksLikeV12) {
    return {
      exerciseId: '',
      primary: sanitizeMuscleGroup(row[3]),
      secondaryGroups: normalizeSecondaryGroups(row[4], sanitizeMuscleGroup(row[3])),
      setNumber: Number(row[5]) || 0,
      reps: parseMaybeNumber(row[6]),
      weight: parseMaybeNumber(row[7]),
      rpe: parseMaybeNumber(row[8]),
      doneRaw: row[9],
      notes: row[10] || ''
    };
  }

  return {
    exerciseId: '',
    primary: '',
    secondaryGroups: [],
    setNumber: Number(row[3]) || 0,
    reps: parseMaybeNumber(row[4]),
    weight: parseMaybeNumber(row[5]),
    rpe: parseMaybeNumber(row[6]),
    doneRaw: row[7],
    notes: row[8] || ''
  };
}

function buildAllFromSheets(daysRows, setsRows) {
  const all = {};
  const exerciseIndex = {};
  const fallbackOccurrence = {};

  (daysRows || []).forEach(row => {
    const date = normalizeDateValue(row[0]);
    if (!date) return;
    const sessionName = row[1] || '';
    const bodyweight = parseMaybeNumber(row[6]);
    const updatedAt = parseTimestamp(row[7]);
    all[date] = { sessionName, bodyweight, updatedAt, exercises: [] };
  });

  (setsRows || []).forEach(row => {
    const date = normalizeDateValue(row[0]);
    if (!date) return;
    const sessionName = row[1] || '';
    const exerciseName = (row[2] || '').trim() || 'Oefening';
    const parsed = parseSetRow(row);
    const exerciseId = parsed.exerciseId;
    const primary = parsed.primary;
    const secondaryGroups = parsed.secondaryGroups || [];
    const setNumber = parsed.setNumber;
    const reps = parsed.reps;
    const weight = parsed.weight;
    const rpe = parsed.rpe;
    const doneRaw = parsed.doneRaw;
    const notes = parsed.notes;
    const done = doneRaw === true || doneRaw === 'yes' || doneRaw === 'true' || doneRaw === 1 || doneRaw === '1';

    if (!all[date]) {
      all[date] = { sessionName, bodyweight: '', updatedAt: 0, exercises: [] };
    } else if (!all[date].sessionName && sessionName) {
      all[date].sessionName = sessionName;
    }

    if (!exerciseIndex[date]) exerciseIndex[date] = {};
    const fallbackKey = `${exerciseName}::${primary}::${secondaryGroups.join('|')}`;
    let exerciseKey = exerciseId;
    if (!exerciseKey) {
      if (!fallbackOccurrence[date]) fallbackOccurrence[date] = {};
      const state = fallbackOccurrence[date][fallbackKey] || { block: 0, lastSet: 0 };
      if (state.lastSet > 0 && setNumber > 0 && setNumber <= state.lastSet) {
        state.block += 1;
      }
      state.lastSet = setNumber > 0 ? setNumber : state.lastSet;
      fallbackOccurrence[date][fallbackKey] = state;
      exerciseKey = `${fallbackKey}::${state.block}`;
    }
    if (!exerciseIndex[date][exerciseKey]) {
      exerciseIndex[date][exerciseKey] = {
        exercise: {
          id: exerciseId || uid(),
          name: exerciseName,
          notes: '',
          primaryGroup: primary,
          secondaryGroups: [...secondaryGroups],
          sets: []
        },
        sets: []
      };
    }

    const entry = exerciseIndex[date][exerciseKey];
    if (!entry.exercise.primaryGroup && primary) entry.exercise.primaryGroup = primary;
    if ((!entry.exercise.secondaryGroups || !entry.exercise.secondaryGroups.length) && secondaryGroups.length) {
      entry.exercise.secondaryGroups = [...secondaryGroups];
    }
    if (!entry.exercise.notes && notes) entry.exercise.notes = notes;

    entry.sets.push({
      order: setNumber,
      set: { id: uid(), reps, weight, rpe, done }
    });
  });

  Object.keys(exerciseIndex).forEach(date => {
    const day = all[date] || { sessionName: '', exercises: [] };
    const exercises = Object.values(exerciseIndex[date]).map(entry => {
      const sets = entry.sets
        .sort((a, b) => (a.order || 0) - (b.order || 0))
        .map(item => item.set);
      return { ...entry.exercise, sets };
    });
    day.exercises = exercises;
    all[date] = day;
  });

  return all;
}

function shouldProtectLocalDay() {
  const sessionProtected = !!(state.date && sessionProtectedDates.has(state.date));
  const focusedInsideExercises = !!(document.activeElement && exerciseList.contains(document.activeElement));
  const focusedInsideRoutines = !!(document.activeElement && routineList && routineList.contains(document.activeElement));
  const recentlyEdited = Date.now() - syncState.lastLocalChange < 30000;
  return sessionProtected || focusedInsideExercises || focusedInsideRoutines || recentlyEdited || syncState.dirty;
}

function mergeCurrentLocalDayIntoAll(all, options = {}) {
  if (!state.date) return all;
  const localDay = cloneState();
  const remoteDay = all[state.date] || null;
  const localUpdatedAt = Number(localDay.updatedAt) || 0;
  const remoteUpdatedAt = Number(remoteDay?.updatedAt) || 0;
  const shouldUseLocal = options.skipProtection !== true
    && (shouldProtectLocalDay() || localUpdatedAt >= remoteUpdatedAt);
  if (!shouldUseLocal) return all;

  all[state.date] = {
    sessionName: localDay.sessionName || '',
    bodyweight: localDay.bodyweight ?? '',
    startTime: localDay.startTime || '',
    endTime: localDay.endTime || '',
    updatedAt: localUpdatedAt,
    exercises: localDay.exercises
  };

  return all;
}

async function pullAllFromSheets(options = {}) {
  if (!hasSyncConfig()) {
    updateSyncStatus('Vul eerst URL en Sheet ID in.');
    return;
  }

  const silent = !!options.silent;
  const skipStatus = !!options.skipStatus;
  const confirmOverwrite = options.confirmOverwrite !== false;
  const shouldBypassProtection = !silent && confirmOverwrite;
  if (!silent && confirmOverwrite) {
    const proceed = confirm('Dit overschrijft je lokale data met de data uit Google Sheets. Doorgaan?');
    if (!proceed) return;
  }

  if (!skipStatus) updateSyncStatus('Ophalen...');
  syncState.pullInFlight = true;
  const result = await postSync({
    action: 'pullAll',
    sheetId: syncState.sheetId,
    token: syncState.token
  });

  syncState.pullInFlight = false;
  if (!result.ok) return;

  const hasRoutinesPayload = !!(result.data && Object.prototype.hasOwnProperty.call(result.data, 'routines'));
  if (hasRoutinesPayload) {
    saveRoutines(buildRoutinesFromSheets(result.data?.routines || []));
  }
  if (shouldBypassProtection && state.date) {
    sessionProtectedDates.delete(state.date);
  }
  const all = mergeCurrentLocalDayIntoAll(
    buildAllFromSheets(result.data?.days || [], result.data?.sets || []),
    { skipProtection: shouldBypassProtection }
  );
  saveAll(all);
  syncState.dirty = false;
  syncState.lastChangedScope = 'day';
  loadDay(state.date);
  renderExercises();
  renderRoutinePage();
  refreshProgress();
  syncState.lastPull = Date.now();
  if (!skipStatus) updateSyncStatus('Data opgehaald.');
}

async function maybeAutoPull(reason) {
  if (!syncState.pullOnLoad) return;
  if (!hasSyncConfig()) return;
  if (syncState.pullInFlight || syncState.pushInFlight) return;
  if (document.activeElement && exerciseList.contains(document.activeElement)) return;
  if (document.activeElement && routineList && routineList.contains(document.activeElement)) return;

  const now = Date.now();
  if (reason === 'interval' && now - syncState.lastPull < AUTO_PULL_MIN_GAP_MS) return;
  if (syncState.dirty && now - syncState.lastLocalChange < AUTO_PULL_DIRTY_GRACE_MS) return;

  if (syncState.dirty) {
    if (syncState.lastChangedScope === 'routines') {
      await syncAll();
    } else {
      const targetDate = syncState.lastChangedDate || state.date;
      await syncDay(targetDate, { silent: true });
    }
    if (syncState.dirty) {
      return;
    }
  }

  if (state.date && sessionProtectedDates.has(state.date)) {
    return;
  }

  await pullAllFromSheets({ silent: true, confirmOverwrite: false, skipStatus: true });
}


if (pageLogBtn) {
  pageLogBtn.addEventListener('click', () => {
    if (logPage && !logPage.classList.contains('active')) {
      renderExercises();
      updateRoutineApplyButton();
    }
    setActivePage('log');
  });
}

if (pageNutritionBtn) {
  pageNutritionBtn.addEventListener('click', () => {
    renderNutritionPage();
    setActivePage('nutrition');
  });
}

if (pageStoryBtn) {
  pageStoryBtn.addEventListener('click', () => {
    renderProgressTimeline();
    setActivePage('story');
  });
}

if (pageDashboardBtn) {
  pageDashboardBtn.addEventListener('click', () => {
    setActivePage('dashboard');
  });
}

if (pageProgressBtn) {
  pageProgressBtn.addEventListener('click', () => {
    setActivePage('progress');
  });
}

if (pageRoutinesBtn) {
  pageRoutinesBtn.addEventListener('click', () => {
    setActivePage('routines');
  });
}

addExerciseBtn.addEventListener('click', addExercise);
addExerciseMiniBtn.addEventListener('click', addExercise);
addExerciseEmptyBtn.addEventListener('click', addExercise);
if (exportExcelLogBtn) exportExcelLogBtn.addEventListener('click', exportCurrentDayExcel);
if (exportNutritionBtn) exportNutritionBtn.addEventListener('click', exportNutritionData);
if (moveLogDateBtn) moveLogDateBtn.addEventListener('click', moveCurrentLogToDate);
if (addRoutineToDayBtn) addRoutineToDayBtn.addEventListener('click', addRoutineExercisesToCurrentDay);
if (addRoutineExerciseBtn) addRoutineExerciseBtn.addEventListener('click', addRoutineExercise);
if (addRoutineOptionBtn) addRoutineOptionBtn.addEventListener('click', addRoutineOption);
if (removeRoutineOptionBtn) removeRoutineOptionBtn.addEventListener('click', removeRoutineOption);
if (saveRoutineDayBtn) saveRoutineDayBtn.addEventListener('click', saveRoutineDay);
if (downloadRoutinesBtn) downloadRoutinesBtn.addEventListener('click', exportRoutinesFile);

saveDayBtn.addEventListener('click', () => {
  persist();
  flashSaved();
});

sessionNameInput.addEventListener('input', () => {
  state.sessionName = sessionNameInput.value;
  persist();
});

bodyweightInput.addEventListener('input', () => {
  state.bodyweight = bodyweightInput.value;
  persist();
});

if (dayRatingInput) {
  dayRatingInput.addEventListener('input', () => {
    state.dayRating = normalizeRatingValue(dayRatingInput.value);
    persist();
  });
}

if (nutritionCaloriesInput) {
  nutritionCaloriesInput.addEventListener('input', () => {
    state.nutrition.calories = nutritionCaloriesInput.value;
    renderNutritionPage();
    persist();
  });
}

if (nutritionProteinInput) {
  nutritionProteinInput.addEventListener('input', () => {
    state.nutrition.protein = nutritionProteinInput.value;
    renderNutritionPage();
    persist();
  });
}

if (nutritionFatInput) {
  nutritionFatInput.addEventListener('input', () => {
    state.nutrition.fat = nutritionFatInput.value;
    renderNutritionPage();
    persist();
  });
}

if (nutritionCarbsInput) {
  nutritionCarbsInput.addEventListener('input', () => {
    state.nutrition.carbs = nutritionCarbsInput.value;
    renderNutritionPage();
    persist();
  });
}

if (nutritionStepsInput) {
  nutritionStepsInput.addEventListener('input', () => {
    state.nutrition.steps = nutritionStepsInput.value;
    renderNutritionPage();
    persist();
  });
}

if (nutritionBedTimeInput) {
  nutritionBedTimeInput.addEventListener('input', () => {
    state.nutrition.bedTime = nutritionBedTimeInput.value;
    renderNutritionPage();
    persist();
  });
}

if (nutritionWakeTimeInput) {
  nutritionWakeTimeInput.addEventListener('input', () => {
    state.nutrition.wakeTime = nutritionWakeTimeInput.value;
    renderNutritionPage();
    persist();
  });
}

document.querySelectorAll('.nutrition-tab').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.nutrition-tab').forEach(item => item.classList.toggle('active', item === button));
    document.querySelectorAll('.nutrition-tab-panel').forEach(panel => panel.classList.toggle('active', panel.dataset.nutritionPanel === button.dataset.nutritionTab));
  });
});

const foodSearchBtn = document.getElementById('foodSearchBtn');
const foodBarcodeBtn = document.getElementById('foodBarcodeBtn');
const quickFoodToggle = document.getElementById('quickFoodToggle');
const quickFoodForm = document.getElementById('quickFoodForm');
const customFoodForm = document.getElementById('customFoodForm');
if (foodSearchBtn) foodSearchBtn.addEventListener('click', () => searchOpenFoodFacts());
if (foodBarcodeBtn) foodBarcodeBtn.addEventListener('click', () => searchOpenFoodFacts(foodBarcodeInput?.value.trim()));
if (foodSearchInput) foodSearchInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') { event.preventDefault(); searchOpenFoodFacts(); }
});
if (quickFoodToggle && quickFoodForm) quickFoodToggle.addEventListener('click', () => { quickFoodForm.hidden = !quickFoodForm.hidden; });
if (quickFoodForm) quickFoodForm.addEventListener('submit', event => {
  event.preventDefault();
  const values = new FormData(quickFoodForm);
  addFoodEntry({ name: values.get('name') || 'Snelle invoer', brand: '', source: 'quick', unit: 'g', nutrients: normalizeNutrients(Object.fromEntries(values)) }, { directTotals: true, amount: 100 });
  quickFoodForm.reset();
  quickFoodForm.elements.name.value = 'Snelle invoer';
  quickFoodForm.hidden = true;
});
if (customFoodForm) customFoodForm.addEventListener('submit', event => {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(customFoodForm));
  const product = normalizeFoodProduct({ id: uid(), name: values.name, brand: values.brand, source: 'custom', nutrients: values });
  if (!product) return;
  saveFoodLibrary([...loadFoodLibrary(), product]);
  customFoodForm.reset();
});
if (foodSearchResults) foodSearchResults.addEventListener('click', event => {
  const button = event.target.closest('.add-search-food');
  if (!button) return;
  const product = currentFoodResults[Number(button.dataset.resultIndex)];
  if (product) selectFoodProduct(product);
});
if (favoriteFoodQuickList) favoriteFoodQuickList.addEventListener('click', event => {
  const button = event.target.closest('.favorite-food-chip');
  if (!button) return;
  const product = loadFoodLibrary().find(item => item.id === button.dataset.foodId);
  if (product) selectFoodProduct(product);
});
if (selectedFoodPanel) {
  selectedFoodPanel.addEventListener('input', event => {
    if (event.target.matches('#selectedFoodAmount')) updateSelectedFoodCalculation();
  });
  selectedFoodPanel.addEventListener('click', event => {
    if (event.target.closest('.close-selected-food')) {
      selectedFoodProduct = null;
      selectedFoodAmount = 100;
      editingFoodEntryId = null;
      selectedFoodPanel.hidden = true;
      selectedFoodPanel.innerHTML = '';
      return;
    }
    if (!event.target.closest('.confirm-selected-food') || !selectedFoodProduct) return;
    const amount = cleanNumber(selectedFoodPanel.querySelector('#selectedFoodAmount')?.value);
    if (!amount) {
      selectedFoodPanel.querySelector('#selectedFoodAmount')?.focus();
      return;
    }
    if (selectedFoodPanel.querySelector('#saveSelectedFoodFavorite')?.checked) saveFoodAsFavorite(selectedFoodProduct);
    if (editingFoodEntryId) {
      const entry = state.nutrition.mealEntries.find(item => item.id === editingFoodEntryId);
      if (entry) entry.amount = amount;
      selectedFoodProduct = null;
      selectedFoodAmount = 100;
      editingFoodEntryId = null;
      selectedFoodPanel.hidden = true;
      selectedFoodPanel.innerHTML = '';
      persist();
      renderNutritionPage();
      return;
    }
    const product = selectedFoodProduct;
    selectedFoodProduct = null;
    selectedFoodAmount = 100;
    editingFoodEntryId = null;
    selectedFoodPanel.hidden = true;
    selectedFoodPanel.innerHTML = '';
    addFoodEntry(product, { amount, meal: foodMealSelect?.value || 'breakfast' });
  });
}
if (nutritionMeals) nutritionMeals.addEventListener('click', event => {
  const remove = event.target.closest('.remove-food-entry');
  if (remove) {
    state.nutrition.mealEntries = state.nutrition.mealEntries.filter(entry => entry.id !== remove.dataset.entryId);
    persist(); renderNutritionPage(); return;
  }
  const productButton = event.target.closest('.meal-entry-product');
  if (productButton) {
    const entry = state.nutrition.mealEntries.find(item => item.id === productButton.dataset.entryId);
    if (entry) selectFoodProduct(entry, { amount: entry.amount, entryId: entry.id });
    return;
  }
  const choose = event.target.closest('.choose-meal');
  if (choose && foodMealSelect) {
    foodMealSelect.value = choose.dataset.meal;
    document.querySelector('[data-nutrition-tab="meals"]')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    foodSearchInput?.focus();
  }
});
if (nutritionMeals) nutritionMeals.addEventListener('change', event => {
  const input = event.target.closest('.meal-entry-amount');
  if (!input) return;
  const amount = cleanNumber(input.value);
  if (!amount) {
    const existing = state.nutrition.mealEntries.find(entry => entry.id === input.dataset.entryId);
    input.value = existing?.amount || 100;
    return;
  }
  const entry = state.nutrition.mealEntries.find(item => item.id === input.dataset.entryId);
  if (!entry) return;
  entry.amount = amount;
  persist();
  renderNutritionPage();
});
if (customFoodList) customFoodList.addEventListener('click', event => {
  const add = event.target.closest('.add-library-food');
  const remove = event.target.closest('.delete-library-food');
  if (add) {
    const product = loadFoodLibrary().find(item => item.id === add.dataset.foodId);
    if (product) selectFoodProduct(product);
  }
  if (remove) saveFoodLibrary(loadFoodLibrary().filter(item => item.id !== remove.dataset.foodId));
});

if (startTimeInput) {
  startTimeInput.addEventListener('input', () => {
    state.startTime = startTimeInput.value;
    persist();
  });
}

if (endTimeInput) {
  endTimeInput.addEventListener('input', () => {
    state.endTime = endTimeInput.value;
    persist();
  });
}

if (routineSourceDaySelect) {
  routineSourceDaySelect.addEventListener('change', () => {
    updateRoutineApplyButton();
  });
}

if (routineSourceOptionSelect) {
  routineSourceOptionSelect.addEventListener('change', () => {
    updateRoutineApplyButton();
  });
}

if (dashboardWeekInput) {
  dashboardWeekInput.addEventListener('change', () => {
    setSelectedDashboardPeriod(selectedDashboardPeriod, dashboardWeekInput.value);
  });
}

if (dashboardPeriodSelect) {
  dashboardPeriodSelect.addEventListener('change', () => {
    const period = dashboardPeriodSelect.value;
    setSelectedDashboardPeriod(period, getStoredDashboardPeriodValue(period));
  });
}

if (visitCountGranularitySelect) {
  visitCountGranularitySelect.addEventListener('change', () => {
    setSelectedVisitGranularity(visitCountGranularitySelect.value);
  });
}

[weekPrimaryLegend, weekSecondaryLegend].forEach(legend => {
  if (!legend) return;
  legend.addEventListener('click', event => {
    const button = event.target.closest('[data-chart-filter]');
    if (!button) return;
    setChartGroupFilter(button.dataset.chartFilter || '', button.dataset.group || '');
  });
});

if (dashboardWeekNowBtn) {
  dashboardWeekNowBtn.addEventListener('click', () => {
    setSelectedDashboardPeriod(selectedDashboardPeriod, getDefaultDashboardPeriodValue(selectedDashboardPeriod));
  });
}

if (dashboardWeekPrevBtn) dashboardWeekPrevBtn.addEventListener('click', () => shiftDashboardPeriod(-1));
if (dashboardWeekNextBtn) dashboardWeekNextBtn.addEventListener('click', () => shiftDashboardPeriod(1));
if (weightTrendRangeSelect) weightTrendRangeSelect.addEventListener('change', () => renderDashboardWeightChart(getCurrentAllData()));
if (exportDashboardWeekBtn) exportDashboardWeekBtn.addEventListener('click', exportDashboardWeekReport);
if (exportWeekExercisesBtn) exportWeekExercisesBtn.addEventListener('click', exportDashboardExercises);
if (exportWeekMusclesBtn) exportWeekMusclesBtn.addEventListener('click', exportDashboardMuscles);
if (exportWeightNutritionBtn) exportWeightNutritionBtn.addEventListener('click', exportDashboardWeightNutrition);

if (dashboardPage) {
  dashboardPage.addEventListener('click', event => {
    const logTarget = event.target.closest('[data-dashboard-date]');
    if (logTarget) {
      switchToDate(logTarget.dataset.dashboardDate);
      setActivePage('log');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const nutritionTarget = event.target.closest('[data-dashboard-nutrition-date]');
    if (nutritionTarget) {
      switchToDate(nutritionTarget.dataset.dashboardNutritionDate);
      setActivePage('nutrition');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
}

if (exportWeekPrimaryBtn) exportWeekPrimaryBtn.addEventListener('click', exportWeekPrimaryData);
if (exportWeekSecondaryBtn) exportWeekSecondaryBtn.addEventListener('click', exportWeekSecondaryData);
if (exportDurationBtn) exportDurationBtn.addEventListener('click', exportDurationData);
if (exportFocusBtn) exportFocusBtn.addEventListener('click', exportFocusData);
if (exportBodyweightBtn) exportBodyweightBtn.addEventListener('click', exportBodyweightData);

if (progressDateInput) {
  progressDateInput.addEventListener('change', () => {
    fillProgressDraft(progressDateInput.value || todayISO());
  });
}

if (progressWeightInput) {
  progressWeightInput.addEventListener('input', () => {
    renderProgressDraft(getProgressDraftEntry());
  });
}

if (progressPhotoInput) {
  progressPhotoInput.addEventListener('change', async event => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      progressDraftImage = await compressImageFile(file);
      renderProgressDraft(getProgressDraftEntry());
      setVisionStatus('Weekfoto geladen. Sla hem op of laat AI direct meekijken.');
    } catch (error) {
      alert(error.message || 'Kon de foto niet verwerken.');
    } finally {
      event.target.value = '';
    }
  });
}

if (saveProgressEntryBtn) saveProgressEntryBtn.addEventListener('click', saveProgressEntry);
if (saveVisionSettingsBtn) saveVisionSettingsBtn.addEventListener('click', saveVisionSettingsFromForm);
if (analyzeProgressBtn) {
  analyzeProgressBtn.addEventListener('click', async () => {
    try {
      await analyzeProgressEntry();
    } catch (error) {
      setVisionStatus(`AI-fout: ${error.message}`);
    }
  });
}

if (routineDayTabs) {
  routineDayTabs.addEventListener('click', event => {
    const button = event.target.closest('[data-day]');
    if (!button) return;
    setSelectedRoutineDay(button.dataset.day);
  });
}

if (routineOptionSelect) {
  routineOptionSelect.addEventListener('change', () => {
    setSelectedRoutineOption(routineOptionSelect.value);
  });
}

if (routineOptionNameInput) {
  routineOptionNameInput.addEventListener('input', event => handleRoutineInputChange(event.target));
  routineOptionNameInput.addEventListener('change', event => handleRoutineInputChange(event.target));
}

if (routineList) {
  routineList.addEventListener('input', event => handleRoutineInputChange(event.target));
  routineList.addEventListener('change', event => handleRoutineInputChange(event.target));
  routineList.addEventListener('click', event => {
    if (event.target.classList.contains('remove-routine')) {
      const card = event.target.closest('.routine-card');
      if (card) removeRoutineExercise(card.dataset.id);
      return;
    }
    const card = event.target.closest('.routine-card');
    if (!card) return;
    const routines = loadRoutines();
    const option = ensureRoutineOption(routines, selectedRoutineDay);
    const item = option?.exercises.find(entry => entry.id === card.dataset.id);
    if (!item) return;
    if (event.target.classList.contains('apply-routine-quick-sets')) {
      const count = Math.max(0, Math.floor(Number(card.querySelector('.routine-quick-count')?.value || 0)));
      const reps = card.querySelector('.routine-quick-reps')?.value ?? '';
      const weight = card.querySelector('.routine-quick-weight')?.value ?? '';
      const percentage = card.querySelector('.routine-quick-percent')?.value ?? '';
      const loadReady = item.weightMode === 'percentage' ? hasInputValue(percentage) : hasInputValue(weight);
      if (!count || !hasInputValue(reps) || !loadReady) {
        alert(item.weightMode === 'percentage'
          ? 'Vul aantal sets, reps en percentage van TM in.'
          : 'Vul aantal sets, reps en gewicht in.');
        return;
      }
      item.plannedSets = Array.from({ length: count }, () => normalizeRoutinePlannedSet({ reps, weight, percentage }));
      persistRoutines(routines, { rerenderRoutine: false });
      renderRoutinePlannedSets(card, item, getExerciseCatalog(getCurrentDataSnapshot()));
      card.querySelector('.routine-planned-sets')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }
    if (event.target.classList.contains('add-routine-set')) {
      item.plannedSets.push(normalizeRoutinePlannedSet({}));
      persistRoutines(routines, { rerenderRoutine: false });
      renderRoutinePlannedSets(card, item, getExerciseCatalog(getCurrentDataSnapshot()));
      return;
    }
    if (event.target.classList.contains('remove-routine-set')) {
      const row = event.target.closest('.routine-set-row');
      item.plannedSets = item.plannedSets.filter(set => set.id !== row?.dataset.setId);
      persistRoutines(routines, { rerenderRoutine: false });
      renderRoutinePlannedSets(card, item, getExerciseCatalog(getCurrentDataSnapshot()));
    }
  });
}

if (dayExerciseSummary) {
  dayExerciseSummary.addEventListener('click', event => {
    const trigger = event.target.closest('.day-exercise-link, .day-exercise');
    if (!trigger) return;
    const targetId = trigger.dataset.id || trigger.closest('.day-exercise')?.dataset.id || '';
    if (!targetId) return;
    jumpToExerciseInLogbook(targetId);
  });
}

if (progressTimeline) {
  progressTimeline.addEventListener('click', async event => {
    const editBtn = event.target.closest('.timeline-edit');
    if (editBtn) {
      fillProgressDraft(editBtn.dataset.date);
      setActivePage('progress');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const analyzeBtn = event.target.closest('.timeline-analyze');
    if (analyzeBtn) {
      fillProgressDraft(analyzeBtn.dataset.date);
      setActivePage('progress');
      try {
        await analyzeProgressEntry();
      } catch (error) {
        setVisionStatus(`AI-fout: ${error.message}`);
      }
      return;
    }

    const deleteBtn = event.target.closest('.timeline-delete');
    if (deleteBtn) {
      const targetDate = deleteBtn.dataset.date;
      if (confirm(`Weet je zeker dat je de progressie-entry van ${formatShortDate(targetDate)} wilt verwijderen?`)) {
        try {
          await deleteProgressEntry(targetDate);
        } catch (error) {
          alert(`Kon de voortgangsfoto niet verwijderen: ${error.message}`);
        }
      }
    }
  });
}

exerciseList.addEventListener('input', event => handleInputChange(event.target));
exerciseList.addEventListener('change', event => handleInputChange(event.target));

exerciseList.addEventListener('click', event => {
  const card = event.target.closest('.exercise-card');
  if (!card) return;
  const exId = card.dataset.id;
  if (exId) setActiveExercise(exId);

  if (event.target.classList.contains('save-custom-exercise')) {
    const exercise = state.exercises.find(ex => ex.id === exId);
    if (!exercise || !(exercise.name || '').trim()) {
      alert('Geef eerst een naam aan je oefening.');
      return;
    }

    const saved = saveExerciseProfileToLibrary(exercise);
    if (saved) {
      const catalog = getExerciseCatalog(getCurrentDataSnapshot());
      document.querySelectorAll('.exercise-card').forEach(currentCard => {
        const select = currentCard.querySelector('.exercise-select');
        const currentExercise = state.exercises.find(ex => ex.id === currentCard.dataset.id);
        populateExerciseSelect(select, catalog, currentExercise?.name || '');
      });
      flashButtonLabel(event.target, 'Bewaard');
    }
  }

  if (event.target.classList.contains('save-next-target')) {
    const exercise = state.exercises.find(ex => ex.id === exId);
    const result = saveExerciseNextTarget(exercise, card);
    if (!result.ok) {
      alert(result.message);
      return;
    }
    const catalog = getExerciseCatalog(getCurrentDataSnapshot());
    document.querySelectorAll('.exercise-card').forEach(currentCard => {
      const select = currentCard.querySelector('.exercise-select');
      const currentExercise = state.exercises.find(ex => ex.id === currentCard.dataset.id);
      populateExerciseSelect(select, catalog, currentExercise?.name || '');
    });
    const targetStatus = card.querySelector('.next-target-head .sub');
    if (targetStatus) targetStatus.textContent = result.message;
    flashButtonLabel(event.target, 'Target bewaard', 1100);
    return;
  }

  if (event.target.classList.contains('add-percentage-target-set')) {
    const container = card.querySelector('.percentage-target-sets');
    if (!container) return;
    if (!container.querySelector('.percentage-target-set-row')) container.innerHTML = '';
    container.insertAdjacentHTML('beforeend', percentageTargetSetRowHtml(normalizeRoutinePlannedSet({}), container.querySelectorAll('.percentage-target-set-row').length));
    renumberPercentageTargetRows(card);
    updatePercentageTargetCalculated(card);
    return;
  }

  if (event.target.classList.contains('remove-percentage-target-set')) {
    event.target.closest('.percentage-target-set-row')?.remove();
    renumberPercentageTargetRows(card);
    updatePercentageTargetCalculated(card);
    return;
  }

  if (event.target.classList.contains('add-target-set')) {
    appendTargetSetRow(card, normalizeTargetSet({
      weightMode: state.exercises.find(ex => ex.id === exId)?.splitWeightMode ? 'split' : 'single'
    }), getTargetSetRows(card).length);
    renumberTargetSetRows(card);
    return;
  }

  if (event.target.classList.contains('remove-target-set')) {
    const row = event.target.closest('.target-set-row');
    if (row) {
      row.remove();
      renumberTargetSetRows(card);
    }
    return;
  }

  if (event.target.classList.contains('add-set')) {
    addSet(exId);
  }

  if (event.target.classList.contains('duplicate-set')) {
    const exercise = state.exercises.find(ex => ex.id === exId);
    const last = exercise?.sets[exercise.sets.length - 1];
    if (last) addSet(exId, last);
  }

  if (event.target.classList.contains('remove-set')) {
    const row = event.target.closest('.set-row');
    if (row) removeSet(exId, row.dataset.id);
  }

  if (event.target.classList.contains('apply-quick-sets')) {
    applyQuickSetBuilder(exId, card);
  }

  if (event.target.classList.contains('remove-exercise')) {
    removeExercise(exId);
  }
});

exportBtn.addEventListener('click', exportData);
importInput.addEventListener('change', event => {
  const file = event.target.files?.[0];
  if (file) importData(file);
  event.target.value = '';
});

if (syncUrlInput) syncUrlInput.addEventListener('input', saveSyncConfig);
if (syncSheetIdInput) syncSheetIdInput.addEventListener('input', saveSyncConfig);
if (syncTokenInput) syncTokenInput.addEventListener('input', saveSyncConfig);
if (syncAutoInput) {
  syncAutoInput.addEventListener('change', () => {
    saveSyncConfig();
    scheduleAutoSync();
  });
}
if (syncAutoPullInput) {
  syncAutoPullInput.addEventListener('change', () => {
    saveSyncConfig();
    maybeAutoPull('toggle');
  });
}

if (syncNowBtn) {
  syncNowBtn.addEventListener('click', () => {
    saveSyncConfig();
    syncDay();
  });
}

if (syncAllBtn) {
  syncAllBtn.addEventListener('click', () => {
    saveSyncConfig();
    syncAll();
  });
}

if (syncPullBtn) {
  syncPullBtn.addEventListener('click', () => {
    saveSyncConfig();
    pullAllFromSheets();
  });
}

focusExerciseSelect.addEventListener('change', () => {
  focusExerciseName = focusExerciseSelect.value;
  const matchingCurrent = state.exercises.find(ex => (ex.name || '').trim() === focusExerciseName);
  if (matchingCurrent) {
    activeExerciseId = matchingCurrent.id;
    document.querySelectorAll('.exercise-card').forEach(card => {
      card.classList.toggle('active', card.dataset.id === activeExerciseId);
    });
  }
  const all = loadAll();
  all[state.date] = cloneState();
  renderExerciseFocus(all);
});

if (syncTestBtn) {
  syncTestBtn.addEventListener('click', () => {
    saveSyncConfig();
    testSync();
  });
}

dateInput.addEventListener('change', () => {
  switchToDate(dateInput.value);
});

if (nutritionDateInput) {
  nutritionDateInput.addEventListener('change', () => {
    switchToDate(nutritionDateInput.value);
  });
}

function getCloudPayload() {
  const all = loadAll();
  all[state.date] = cloneState();
  return {
    days: all,
    routines: loadRoutines(),
    customExercises: loadCustomExerciseLibrary(),
    progressEntries: loadProgressEntries(),
    foodLibrary: loadFoodLibrary()
  };
}

async function applyCloudPayload(payload, options = {}) {
  const nextDays = payload?.days && typeof payload.days === 'object' ? payload.days : {};
  const nextRoutines = payload?.routines && typeof payload.routines === 'object'
    ? payload.routines
    : createEmptyRoutines();
  const nextExercises = Array.isArray(payload?.customExercises) ? payload.customExercises : [];
  const nextProgressEntries = Array.isArray(payload?.progressEntries) ? payload.progressEntries : [];
  const nextFoodLibrary = Array.isArray(payload?.foodLibrary) ? payload.foodLibrary : loadFoodLibrary();

  window.__fitnessApplyingRemote = true;
  try {
    await saveProgressEntries(nextProgressEntries);
    saveAll(nextDays);
    saveRoutines(nextRoutines);
    saveCustomExerciseLibrary(nextExercises);
    localStorage.setItem(FOOD_LIBRARY_KEY, JSON.stringify(nextFoodLibrary.map(normalizeFoodProduct).filter(Boolean)));
    if (options.clearSessionProtection !== false) {
      sessionProtectedDates.clear();
    }
    const activeDate = state.date || todayISO();
    if (dateInput) dateInput.value = activeDate;
    loadDay(activeDate);
    renderExercises();
    renderRoutinePage();
    refreshProgress();
    renderProgressTimeline();
    fillProgressDraft(progressDateInput?.value || activeDate);
    renderCustomFoodLibrary();
  } finally {
    window.__fitnessApplyingRemote = false;
  }
}

window.__fitnessApplyingRemote = false;
window.fitnessApp = {
  getCloudPayload,
  applyCloudPayload,
  initializeProgressStorage,
  createEmptyRoutines,
  normalizeRoutineState,
  getCurrentDate: () => state.date,
  isDriveConfigured: isDriveCloudConfigured
};

function init() {
  loadSyncConfig();
  if (foodMealSelect) foodMealSelect.innerHTML = MEAL_GROUPS.map(([key, label]) => `<option value="${key}">${label}</option>`).join('');
  setActivePage(getPreferredPage(), { skipScroll: true });
  selectedRoutineDay = getStoredRoutineDay();
  selectedDashboardPeriod = getStoredDashboardPeriod();
  selectedDashboardPeriodValue = getStoredDashboardPeriodValue(selectedDashboardPeriod);
  selectedDashboardWeek = getStoredDashboardWeek();
  selectedVisitGranularity = getStoredVisitGranularity();
  const today = todayISO();
  dateInput.value = today;
  loadDay(today);
  setSelectedDashboardPeriod(selectedDashboardPeriod, selectedDashboardPeriodValue, { skipRefresh: true, skipPersist: true });
  setSelectedVisitGranularity(selectedVisitGranularity, { skipRefresh: true, skipPersist: true });
  loadVisionSettingsIntoForm();
  fillProgressDraft(today);
  renderExercises();
  renderRoutinePage();
  renderProgressTimeline();
  initializeProgressStorage().then(() => {
    renderProgressTimeline();
    if (!progressDraftImage) fillProgressDraft(progressDateInput?.value || state.date);
  }).catch(error => setVisionStatus(`Lokale foto-opslag niet beschikbaar: ${error.message}`));
  refreshProgress();
  maybeAutoPull('init');
  if (!syncState.autoPullIntervalId) {
    syncState.autoPullIntervalId = setInterval(() => {
      maybeAutoPull('interval');
    }, AUTO_PULL_INTERVAL_MS);
  }
  window.addEventListener('focus', () => maybeAutoPull('focus'));
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) maybeAutoPull('visibility');
  });
}

init();







