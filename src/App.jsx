import { useState } from 'react';
import Game from './game.jsx';
import { DIFFICULTY } from './constants.js';
import { calculateResults } from './logic.js';
import Button from './companent/button.jsx';
import './App.css';

function App() {
  const [screen, setScreen] = useState('menu'); // menu | game | result
  const [config, setConfig] = useState(DIFFICULTY.medium);
  const [report, setReport] = useState(null);

  function startGame(nextConfig) {
    setConfig(nextConfig);
    setScreen('game');
  }

  function finishGame(trials) {
    setReport(calculateResults(trials));
    setScreen('result');
  }

  function restart() {
    setReport(null);
    setScreen('menu');
  }

  if (screen === 'game') {
    return <Game config={config} onFinish={finishGame} />;
  }

  if (screen === 'result') {
    return <Result report={report} onRestart={restart} />;
  }

  return <Menu onStart={startGame} />;
}

function Menu({ onStart }) {
  const [custom, setCustom] = useState({
    colorsCount: 4,
    stimuliCount: 30,
    timeLimit: 0,
  });

  function startCustom() {
    onStart({
      colorsCount: Math.min(7, Math.max(2, custom.colorsCount)),
      stimuliCount: Math.max(30, custom.stimuliCount),
      timeLimit: Math.max(0, custom.timeLimit),
    });
  }

  return (
    <div className="screen">
      <h1 className="title">Струп-тест</h1>
      <p className="hint">
        Называйте <b>цвет шрифта</b>, а не слово. Чем быстрее и точнее — тем лучше.
      </p>

      <div className="difficulty">
        <Button className="diff-button" onClick={() => onStart(DIFFICULTY.easy)}>Лёгкий</Button>
        <Button className="diff-button" onClick={() => onStart(DIFFICULTY.medium)}>Средний</Button>
        <Button className="diff-button" onClick={() => onStart(DIFFICULTY.hard)}>Сложный</Button>
      </div>

      <div className="custom">
        <h3>Свой уровень</h3>
        <label>
          Цветов:
          <input
            type="number"
            min="2"
            max="7"
            value={custom.colorsCount}
            onChange={(e) => setCustom({ ...custom, colorsCount: Number(e.target.value) })}
          />
        </label>
        <label>
          Стимулов:
          <input
            type="number"
            min="30"
            value={custom.stimuliCount}
            onChange={(e) => setCustom({ ...custom, stimuliCount: Number(e.target.value) })}
          />
        </label>
        <label>
          Лимит времени (сек):
          <input
            type="number"
            min="0"
            value={custom.timeLimit}
            onChange={(e) => setCustom({ ...custom, timeLimit: Number(e.target.value) })}
          />
        </label>
        <Button className="start-button" onClick={startCustom}>Начать</Button>
      </div>
    </div>
  );
}

function Result({ report, onRestart }) {
  const BUCKETS = 8;
  const times = report.reactionTimes;
  const maxTime = Math.max(1, ...times);
  const counts = new Array(BUCKETS).fill(0);

  times.forEach((t) => {
    const b = Math.min(BUCKETS - 1, Math.floor((t / maxTime) * BUCKETS));
    counts[b] += 1;
  });

  const maxCount = Math.max(1, ...counts);

  return (
    <div className="screen">
      <h1 className="title">Результаты</h1>

      {report.total === 0 ? (
        <p className="hint">Нет данных — вы не успели ответить ни на один стимул.</p>
      ) : (
        <>
          <div className="report">
            <div className="report-row"><span>Стимулов</span><b>{report.total}</b></div>
            <div className="report-row"><span>Ошибок</span><b>{report.errors}</b></div>
            <div className="report-row"><span>Среднее время реакции</span><b>{report.averageTime} мс</b></div>
            <div className="report-row"><span>Конгруэнтные (в среднем)</span><b>{report.congruentAvg} мс</b></div>
            <div className="report-row"><span>Неконгруэнтные (в среднем)</span><b>{report.incongruentAvg} мс</b></div>
            <div className="report-row"><span>Индекс интерференции</span><b>{report.interferenceIndex} мс</b></div>
          </div>

          <h3>Распределение времени реакции</h3>
          <div className="histogram">
            {counts.map((count, i) => (
              <div
                key={i}
                className="histogram-bar"
                style={{ height: `${(count / maxCount) * 100}px` }}
              >
                <span>{count}</span>
              </div>
            ))}
          </div>
        </>
      )}

      <Button className="start-button" onClick={onRestart}>Играть снова</Button>
    </div>
  );
}

export default App;
