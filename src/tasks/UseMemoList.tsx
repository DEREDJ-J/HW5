import React, { useState, useMemo } from 'react';

const UseMemoList: React.FC = () => {
  const [numbers, setNumbers] = useState<number[]>([1, 2, 3, 4, 5]);
  const [count, setCount] = useState(0);

  const generateNumbers = () => {
    const newNumbers = Array.from({ length: 5 }, () => Math.floor(Math.random() * 100));
    setNumbers(newNumbers);
  };

  // Вычисляем сумму только при изменении массива numbers
  const sum = useMemo(() => {
    console.log('Calculating sum...');
    return numbers.reduce((acc, curr) => acc + curr, 0);
  }, [numbers]);

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', marginTop: '20px' }}>
      <h2>Задание 1.3: useMemo — Оптимизация вычислений</h2>
      <p>Список чисел: {numbers.join(', ')}</p>
      <p><strong>Сумма: {sum}</strong></p>

      <button onClick={generateNumbers}>Сгенерировать новые числа</button>

      <div style={{ marginTop: '10px' }}>
        <button onClick={() => setCount(count + 1)}>
          Увеличить счетчик (не вызывает пересчет суммы): {count}
        </button>
      </div>
      <p style={{ fontSize: '12px', color: '#666' }}>
        Откройте консоль, чтобы увидеть, когда происходит расчет суммы.
      </p>
    </div>
  );
};

export default UseMemoList;
