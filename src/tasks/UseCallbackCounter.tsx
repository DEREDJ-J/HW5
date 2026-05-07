import React, { useState, useCallback } from 'react';

// Дочерний компонент, обернутый в React.memo для предотвращения лишних рендеров
const ChildButton = React.memo(({ increment }: { increment: () => void }) => {
  console.log('ChildButton rendered');
  return (
    <button onClick={increment} style={{ marginTop: '10px' }}>
      Увеличить счетчик (Дочерний компонент)
    </button>
  );
});

const UseCallbackCounter: React.FC = () => {
  const [count, setCount] = useState(0);
  const [otherState, setOtherState] = useState(false);

  // Мемоизированная функция инкремента
  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', marginTop: '20px' }}>
      <h2>Задание 1.2: useCallback — Оптимизированный счетчик</h2>
      <p>Счетчик: <strong>{count}</strong></p>

      <ChildButton increment={increment} />

      <div style={{ marginTop: '10px' }}>
        <button onClick={() => setOtherState(!otherState)}>
          Изменить другое состояние (не должно вызывать рендер кнопки)
        </button>
        <p>Другое состояние: {otherState.toString()}</p>
      </div>
    </div>
  );
};

export default UseCallbackCounter;
