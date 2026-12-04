import { COLORS } from './constants.js';

// Случайный элемент массива
function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

// Генерирует список стимулов для одной сессии.
// Каждый стимул — это слово (название цвета) и цвет шрифта.
export function generateStimuli(config) {
  const colors = COLORS.slice(0, config.colorsCount);
  const stimuli = [];

  for (let i = 0; i < config.stimuliCount; i++) {
    const word = randomItem(colors);

    // примерно половина стимулов конгруэнтные (слово совпадает с цветом)
    let color = word;
    if (Math.random() < 0.5) {
      const other = colors.filter((c) => c.name !== word.name);
      color = other.length ? randomItem(other) : word;
    }

    stimuli.push({
      word: word.name,
      color: color.hex,
      isCongruent: word.name === color.name,
    });
  }

  return stimuli;
}

// Считает итоговые показатели по ответам пользователя.
// trials — массив объектов { reactionTime, isCorrect, isCongruent }.
export function calculateResults(trials) {
  const total = trials.length;
  const errors = trials.filter((t) => !t.isCorrect).length;

  const average = (list) => {
    if (list.length === 0) return 0;
    let sum = 0;
    for (const t of list) sum += t.reactionTime;
    return Math.round(sum / list.length);
  };

  const congruent = trials.filter((t) => t.isCongruent);
  const incongruent = trials.filter((t) => !t.isCongruent);

  const congruentAvg = average(congruent);
  const incongruentAvg = average(incongruent);

  return {
    total,
    errors,
    averageTime: average(trials),
    congruentAvg,
    incongruentAvg,
    interferenceIndex: Math.round(incongruentAvg - congruentAvg),
    reactionTimes: trials.map((t) => t.reactionTime),
  };
}
