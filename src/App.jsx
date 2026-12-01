
import { useState } from 'react';

export default function App() {
  const [screen, setScreen] = useState('start');

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      {/* Здесь мы будем показывать разные экраны в зависимости от состояния */}
      
      {screen === 'start' && (
        <div>
          <h1>Stroop-тест</h1>
          <p>Нажмите кнопку "Начать", чтобы проверить свою внимательность.</p>
          <button onClick={() => setScreen('difficulty')}>Начать</button>
        </div>
      )}

      {screen === 'difficulty' && (
        <div>
          <h1>Выбор сложности</h1>
          <p>сложность</p>
          <div>
          <input type="radio" id="dif1" name="difficulty_game" value="easy" />
          <label for="dif1">Лёгкий</label>
          <input type="radio" id="dif2" name="difficulty_game" value="medium" />
          <label for="dif2">Средний</label>
          <input type="radio" id="dif3" name="difficulty_game" value="hard" />
          <label for="dif3">Сложный</label>
          <input type="radio" id="difcustom" name="difficulty_game" value="custom" />
          <label for="difcustom">Кастомный</label>
          </div>
          <button onClick={() => setScreen('game')}>Вернуться на главную</button>
        </div>
      )}

      {screen === 'game' && (
        <div>
          <h1>Игра началась!</h1>
          <button onClick={() => setScreen('results')}>Завершить</button>
        </div>
      )}

      {screen === 'results' && (
        <div>
          <h1>Результаты</h1>
          <p>Здесь будет статистика.</p>
          <button onClick={() => setScreen('start')}>Вернуться на главную</button>
        </div>
      )}

      

    </div>
  );
}