export const COLORS = [
  { name: 'КРАСНЫЙ', hex: '#e53935' },
  { name: 'СИНИЙ',   hex: '#1e88e5' },
  { name: 'ЗЕЛЁНЫЙ', hex: '#43a047' },
  { name: 'ЖЁЛТЫЙ',  hex: '#fdd835' },
  { name: 'ФИОЛЕТОВЫЙ', hex: '#8e24aa' }, 
  { name: 'ОРАНЖЕВЫЙ', hex: '#fb8c00' }, 
  { name: 'Гоубой', hex : '#00e0d5'}
];

export const DEFAULT_CONFIG = {
  colorsCount: 4,
  stimuliCount: 30,
  timeLimit: 0,
};

export const DIFFICULTY = {
    easy:   { label: 'Лёгкий',  colorsCount: 3, stimuliCount: 20, timeLimit: 0 },
    medium: { label: 'Средний', colorsCount: 4, stimuliCount: 30, timeLimit: 0 },
    hard:   { label: 'Сложный', colorsCount: 6, stimuliCount: 40, timeLimit: 2000 },
    custom: { label: 'Свой',    ...DEFAULT_CONFIG },
}

export const STORAGE_KEY = 'stroop_results';