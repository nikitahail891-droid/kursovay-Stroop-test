import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateStimuli, calculateResults } from './logic.js';

test('generateStimuli создаёт нужное количество стимулов', () => {
  const stimuli = generateStimuli({ colorsCount: 4, stimuliCount: 30 });
  assert.equal(stimuli.length, 30);
});

test('generateStimuli использует только доступные цвета', () => {
  const stimuli = generateStimuli({ colorsCount: 3, stimuliCount: 100 });
  const words = new Set(stimuli.map((s) => s.word));
  const hexes = new Set(stimuli.map((s) => s.color));

  assert.ok(words.size <= 3);
  assert.ok(hexes.size <= 3);
});

test('generateStimuli создаёт и конгруэнтные, и неконгруэнтные стимулы', () => {
  const stimuli = generateStimuli({ colorsCount: 4, stimuliCount: 300 });
  const congruent = stimuli.filter((s) => s.isCongruent);
  const incongruent = stimuli.filter((s) => !s.isCongruent);

  assert.ok(congruent.length > 0);
  assert.ok(incongruent.length > 0);
});

test('calculateResults считает количество ошибок', () => {
  const trials = [
    { reactionTime: 500, isCorrect: true, isCongruent: true },
    { reactionTime: 600, isCorrect: false, isCongruent: false },
    { reactionTime: 700, isCorrect: true, isCongruent: true },
  ];

  const result = calculateResults(trials);

  assert.equal(result.total, 3);
  assert.equal(result.errors, 1);
});

test('calculateResults считает среднее время и индекс интерференции', () => {
  const trials = [
    { reactionTime: 400, isCorrect: true, isCongruent: true },
    { reactionTime: 800, isCorrect: true, isCongruent: false },
  ];

  const result = calculateResults(trials);

  assert.equal(result.averageTime, 600);
  assert.equal(result.congruentAvg, 400);
  assert.equal(result.incongruentAvg, 800);
  assert.equal(result.interferenceIndex, 400);
});

test('calculateResults обрабатывает пустой список', () => {
  const result = calculateResults([]);

  assert.equal(result.total, 0);
  assert.equal(result.errors, 0);
  assert.equal(result.averageTime, 0);
  assert.equal(result.interferenceIndex, 0);
});
