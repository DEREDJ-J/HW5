import React from 'react';
import { useFormik } from 'formik';
import { schema } from './schema';

const FormikForm: React.FC = () => {
  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: '',
      agree: false,
    },
    // Ручная валидация через Zod, чтобы не устанавливать дополнительные адаптеры
    validate: (values) => {
      const result = schema.safeParse(values);
      if (result.success) return {};

      const errors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path.length > 0) {
          errors[err.path[0] as string] = err.message;
        }
      });
      return errors;
    },
    onSubmit: async (values) => {
      await new Promise((r) => setTimeout(r, 1500));
      console.log('Formik Submit:', values);
      alert('Форма (Formik) успешно отправлена!');
      formik.resetForm();
    },
  });

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', marginTop: '20px' }}>
      <h2>Задание 2.3: Formik Form</h2>
      <form onSubmit={formik.handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>

        <div style={{ display: 'flex', gap: '10px' }}>
          <div style={{ flex: 1 }}>
            <label htmlFor="firstName">Имя</label>
            <input
              id="firstName"
              name="firstName"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.firstName}
              style={{ width: '100%', padding: '8px', border: formik.touched.firstName && formik.errors.firstName ? '1px solid red' : '1px solid #ccc' }}
            />
            {formik.touched.firstName && formik.errors.firstName && (
              <div style={{ color: 'red', fontSize: '12px' }}>{formik.errors.firstName}</div>
            )}
          </div>

          <div style={{ flex: 1 }}>
            <label htmlFor="lastName">Фамилия</label>
            <input
              id="lastName"
              name="lastName"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.lastName}
              style={{ width: '100%', padding: '8px', border: formik.touched.lastName && formik.errors.lastName ? '1px solid red' : '1px solid #ccc' }}
            />
            {formik.touched.lastName && formik.errors.lastName && (
              <div style={{ color: 'red', fontSize: '12px' }}>{formik.errors.lastName}</div>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
            aria-invalid={!!(formik.touched.email && formik.errors.email)}
            style={{ width: '100%', padding: '8px', border: formik.touched.email && formik.errors.email ? '1px solid red' : '1px solid #ccc' }}
          />
          {formik.touched.email && formik.errors.email && (
            <span role="alert" style={{ color: 'red', fontSize: '12px' }}>{formik.errors.email}</span>
          )}
        </div>

        <div>
          <label htmlFor="password">Пароль</label>
          <input
            id="password"
            name="password"
            type="password"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.password}
            style={{ width: '100%', padding: '8px', border: formik.touched.password && formik.errors.password ? '1px solid red' : '1px solid #ccc' }}
          />
          {formik.touched.password && formik.errors.password && (
            <div style={{ color: 'red', fontSize: '12px' }}>{formik.errors.password}</div>
          )}
        </div>

        <div>
          <label htmlFor="confirmPassword">Подтвердите пароль</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.confirmPassword}
            style={{ width: '100%', padding: '8px', border: formik.touched.confirmPassword && formik.errors.confirmPassword ? '1px solid red' : '1px solid #ccc' }}
          />
          {formik.touched.confirmPassword && formik.errors.confirmPassword && (
            <div style={{ color: 'red', fontSize: '12px' }}>{formik.errors.confirmPassword}</div>
          )}
        </div>

        <div>
          <label htmlFor="role">Роль</label>
          <select
            id="role"
            name="role"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.role}
            style={{ width: '100%', padding: '8px', border: formik.touched.role && formik.errors.role ? '1px solid red' : '1px solid #ccc' }}
          >
            <option value="">Выберите роль...</option>
            <option value="user">Пользователь</option>
            <option value="admin">Администратор</option>
          </select>
          {formik.touched.role && formik.errors.role && (
            <div style={{ color: 'red', fontSize: '12px' }}>{formik.errors.role}</div>
          )}
        </div>

        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input
              id="agree"
              name="agree"
              type="checkbox"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              checked={formik.values.agree}
            />
            Я согласен с условиями
          </label>
          {formik.touched.agree && formik.errors.agree && (
            <div style={{ color: 'red', fontSize: '12px' }}>{formik.errors.agree}</div>
          )}
        </div>

        <button
          type="submit"
          disabled={formik.isSubmitting}
          style={{
            padding: '10px',
            backgroundColor: formik.isSubmitting ? '#999' : '#4caf50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: formik.isSubmitting ? 'not-allowed' : 'pointer'
          }}
        >
          {formik.isSubmitting ? 'Отправка...' : 'Отправить (Formik)'}
        </button>
      </form>

    </div>
  );
};

export default FormikForm;
