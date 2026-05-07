import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { schema, type FormData } from './schema';

const HookFormZod: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
  });

  const onSubmit = async (data: FormData) => {
    // Имитация задержки сервера
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Успешная регистрация:', data);
    alert('Форма успешно отправлена!');
    reset();
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', marginTop: '20px' }}>
      <h2>Задание 2.2: React Hook Form + Zod</h2>
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>

        <div style={{ display: 'flex', gap: '10px' }}>
          <div style={{ flex: 1 }}>
            <label>Имя</label>
            <input
              {...register('firstName')}
              placeholder="Иван"
              style={{ width: '100%', padding: '8px', border: errors.firstName ? '1px solid red' : '1px solid #ccc' }}
            />
            {errors.firstName && <p style={{ color: 'red', fontSize: '12px' }}>{errors.firstName.message}</p>}
          </div>

          <div style={{ flex: 1 }}>
            <label>Фамилия</label>
            <input
              {...register('lastName')}
              placeholder="Иванов"
              style={{ width: '100%', padding: '8px', border: errors.lastName ? '1px solid red' : '1px solid #ccc' }}
            />
            {errors.lastName && <p style={{ color: 'red', fontSize: '12px' }}>{errors.lastName.message}</p>}
          </div>
        </div>

        <div>
          <label>Email</label>
          <input
            {...register('email')}
            placeholder="example@mail.com"
            style={{ width: '100%', padding: '8px', border: errors.email ? '1px solid red' : '1px solid #ccc' }}
          />
          {errors.email && <p style={{ color: 'red', fontSize: '12px' }}>{errors.email.message}</p>}
        </div>

        <div>
          <label>Пароль</label>
          <input
            {...register('password')}
            type="password"
            placeholder="********"
            style={{ width: '100%', padding: '8px', border: errors.password ? '1px solid red' : '1px solid #ccc' }}
          />
          {errors.password && <p style={{ color: 'red', fontSize: '12px' }}>{errors.password.message}</p>}
        </div>

        <div>
          <label>Подтвердите пароль</label>
          <input
            {...register('confirmPassword')}
            type="password"
            placeholder="********"
            style={{ width: '100%', padding: '8px', border: errors.confirmPassword ? '1px solid red' : '1px solid #ccc' }}
          />
          {errors.confirmPassword && <p style={{ color: 'red', fontSize: '12px' }}>{errors.confirmPassword.message}</p>}
        </div>

        <div>
          <label>Роль</label>
          <select
            {...register('role')}
            style={{ width: '100%', padding: '8px', border: errors.role ? '1px solid red' : '1px solid #ccc' }}
          >
            <option value="">Выберите роль...</option>
            <option value="user">Пользователь</option>
            <option value="admin">Администратор</option>
          </select>
          {errors.role && <p style={{ color: 'red', fontSize: '12px' }}>{errors.role.message}</p>}
        </div>

        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input type="checkbox" {...register('agree')} />
            Я согласен с условиями
          </label>
          {errors.agree && <p style={{ color: 'red', fontSize: '12px' }}>{errors.agree.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            padding: '10px',
            backgroundColor: isSubmitting ? '#999' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: isSubmitting ? 'not-allowed' : 'pointer'
          }}
        >
          {isSubmitting ? 'Загрузка...' : 'Зарегистрироваться'}
        </button>
      </form>
    </div>
  );
};

export default HookFormZod;
