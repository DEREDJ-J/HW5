import React, { useState, useRef, useEffect } from 'react';

const UseRefFocus: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const prevValueRef = useRef('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    prevValueRef.current = inputValue;
  }, [inputValue]);

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', marginTop: '20px' }}>
      <h2>Задание 1.4: useRef — Фокус и предыдущее значение</h2>
      <div style={{ marginBottom: '10px' }}>
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Введите текст..."
        />
        <button onClick={handleFocus} style={{ marginLeft: '10px' }}>
          Установить фокус
        </button>
      </div>
      <p>Текущее значение: <strong>{inputValue}</strong></p>
      <p>Предыдущее значение: <strong>{prevValueRef.current}</strong></p>
    </div>
  );
};

export default UseRefFocus;
