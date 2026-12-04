import { useEffect, useState } from 'react';
import { generateStimuli } from './logic.js';
import { COLORS } from './constants.js';
import Button from './companent/button.jsx';

function Game({ config, onFinish }) {
  const [stimuli] = useState(() => generateStimuli(config));
  const [index, setIndex] = useState(0);
  const [trials, setTrials] = useState([]);
  const [shownAt, setShownAt] = useState(() => Date.now());
  const [startedAt] = useState(() => Date.now());
  const [now, setNow] = useState(() => Date.now());

  const activeColors = COLORS.slice(0, config.colorsCount);
  const current = stimuli[index];

  // Обновляем время раз в секунду
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const elapsed = Math.floor((now - startedAt) / 1000);
  const timeLeft = config.timeLimit > 0 ? config.timeLimit - elapsed : null;

  // Время сессии закончилось
  useEffect(() => {
    if (timeLeft !== null && timeLeft <= 0) {
      onFinish(trials);
    }
  }, [timeLeft, trials, onFinish]);

  function handleAnswer(hex) {
    const reactionTime = Date.now() - shownAt;
    const nextTrials = [
      ...trials,
      {
        reactionTime,
        isCorrect: hex === current.color,
        isCongruent: current.isCongruent,
      },
    ];

    if (index + 1 >= stimuli.length) {
      onFinish(nextTrials);
      return;
    }

    setTrials(nextTrials);
    setIndex(index + 1);
    setShownAt(Date.now());
  }

  if (!current) return null;

  return (
    <div className="screen">
      <div className="game-info">
        <span>Стимул {index + 1} / {stimuli.length}</span>
        <span>Время: {elapsed} с</span>
        {timeLeft !== null && <span>Осталось: {timeLeft} с</span>}
      </div>

      <div className="stimulus" style={{ color: current.color }}>
        {current.word}
      </div>

      <div className="color-buttons">
        {activeColors.map((color) => (
          <Button
            key={color.hex}
            className="color-button"
            style={{ backgroundColor: color.hex }}
            onClick={() => handleAnswer(color.hex)}
          >
            {color.name}
          </Button>
        ))}
      </div>
    </div>
  );
}

export default Game;
