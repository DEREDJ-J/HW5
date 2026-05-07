import React, { useReducer, useMemo, useCallback, useContext, createContext, useState } from 'react';

// 1. Context для темы
const BonusThemeContext = createContext({ theme: 'light' });

// 2. Reducer для списка пользователей
interface User {
  id: number;
  name: string;
  role: 'admin' | 'user';
}

type State = {
  users: User[];
};

type Action =
  | { type: 'ADD_USER'; payload: User }
  | { type: 'DELETE_USER'; payload: number };

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'ADD_USER':
      return { ...state, users: [...state.users, action.payload] };
    case 'DELETE_USER':
      return { ...state, users: state.users.filter(u => u.id !== action.payload) };
    default:
      return state;
  }
};

const UserItem = React.memo(({ user, onDelete }: { user: User; onDelete: (id: number) => void }) => {
  const { theme } = useContext(BonusThemeContext);
  console.log(`Render UserItem: ${user.name}`);

  return (
    <div style={{
      padding: '10px',
      borderBottom: '1px solid #eee',
      display: 'flex',
      justifyContent: 'space-between',
      backgroundColor: theme === 'dark' ? '#444' : '#fff',
      color: theme === 'dark' ? '#fff' : '#000'
    }}>
      <span>{user.name} ({user.role})</span>
      <button onClick={() => onDelete(user.id)}>Удалить</button>
    </div>
  );
});

const BonusHookApp: React.FC = () => {
  const [state, dispatch] = useReducer(reducer, {
    users: [
      { id: 1, name: 'Иван', role: 'admin' },
      { id: 2, name: 'Мария', role: 'user' },
      { id: 3, name: 'Петр', role: 'user' },
    ]
  });

  const [filter, setFilter] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // useMemo для фильтрации списка
  const filteredUsers = useMemo(() => {
    console.log('Filtering users...');
    return state.users.filter(u => u.name.toLowerCase().includes(filter.toLowerCase()));
  }, [state.users, filter]);

  // useCallback для передачи в дочерний компонент
  const handleDelete = useCallback((id: number) => {
    dispatch({ type: 'DELETE_USER', payload: id });
  }, []);

  const addUser = () => {
    const name = prompt('Введите имя');
    if (name) {
      dispatch({
        type: 'ADD_USER',
        payload: { id: Date.now(), name, role: 'user' }
      });
    }
  };

  return (
    <BonusThemeContext.Provider value={{ theme }}>
      <div style={{ padding: '20px', border: '2px solid blue', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Задание 1.7: Бонус — Комбинирование хуков</h2>

        <div style={{ marginBottom: '15px', display: 'flex', gap: '10px' }}>
          <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
            Сменить тему списка: {theme}
          </button>
          <button onClick={addUser}>Добавить пользователя</button>
        </div>

        <input
          type="text"
          placeholder="Поиск по имени..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
        />

        <div style={{ border: '1px solid #ccc' }}>
          {filteredUsers.map(user => (
            <UserItem key={user.id} user={user} onDelete={handleDelete} />
          ))}
          {filteredUsers.length === 0 && <p style={{ padding: '10px' }}>Никого не найдено</p>}
        </div>
      </div>
    </BonusThemeContext.Provider>
  );
};

export default BonusHookApp;
