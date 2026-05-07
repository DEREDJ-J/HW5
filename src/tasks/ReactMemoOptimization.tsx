import React, { useState, useCallback } from 'react';

// Дочерний компонент, обернутый в React.memo
const MemoChild = React.memo(({ title, onClick }: { title: string; onClick?: () => void }) => {
  console.log(`Rendered: ${title}`);
  return (
    <div style={{ border: '1px solid green', padding: '10px', margin: '10px 0' }}>
      <p>Я мемоизированный компонент: <strong>{title}</strong></p>
      {onClick && <button onClick={onClick}>Нажми меня (Callback)</button>}
    </div>
  );
});

const ReactMemoOptimization: React.FC = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  // 1. Обычная функция - при каждом рендере родителя создается новая ссылка.
  // Это приведет к ре-рендеру MemoChild, несмотря на React.memo.
  const handleWithoutCallback = () => {
    console.log('Button without useCallback clicked');
  };

  // 2. Мемоизированная функция - ссылка сохраняется между рендерами.
  // MemoChild НЕ будет ре-рендериться при изменении count, если получает эту функцию.
  const handleWithCallback = useCallback(() => {
    console.log('Button with useCallback clicked');
  }, []);

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', marginTop: '20px' }}>
      <h2>Задание 1.6: React.memo — Оптимизация рендеринга</h2>

      <p>Счетчик в родителе: {count}</p>
      <button onClick={() => setCount(count + 1)}>Увеличить счетчик</button>

      <div style={{ marginTop: '10px' }}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Меняйте текст..."
        />
      </div>

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f9f9f9' }}>
        <h4>Демонстрация:</h4>

        {/* Этот компонент рендерится только при изменении своих пропсов (text) */}
        <MemoChild title={`Текст из инпута: ${text}`} />

        {/* Этот компонент БУДЕТ ре-рендериться при изменении count,
            потому что handleWithoutCallback создается заново */}
        <MemoChild
          title="Я рендерюсь всегда (нет useCallback)"
          onClick={handleWithoutCallback}
        />

        {/* Этот компонент НЕ БУДЕТ ре-рендериться при изменении count,
            потому что handleWithCallback мемоизирован */}
        <MemoChild
          title="Я НЕ рендерюсь лишний раз (есть useCallback)"
          onClick={handleWithCallback}
        />
      </div>

      <p style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
        <b>Объяснение:</b> React.memo делает поверхностное сравнение пропсов.
        Без useCallback функция в родителе пересоздается при каждом рендере,
        меняя ссылку, что заставляет React.memo считать пропсы изменившимися.
      </p>
    </div>
  );
};

export default ReactMemoOptimization;
