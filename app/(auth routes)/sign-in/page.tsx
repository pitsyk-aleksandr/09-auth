// ==================================================================================
// /sign-in – для входу в існуючий акаунт (логін)
// ==================================================================================
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

// Імпорт функції реєстрації  з клієнтського API
import { login } from '@/lib/api/clientApi';

// Імпорт глобального стану аутентифікації користувача
import { useAuthStore } from '@/lib/store/authStore';

import { ApiError } from '@/app/api/api';

// Імпорт стилів з модуля стилів
import css from './SignInPage.module.css';

const SignInPage = () => {
  const router = useRouter();
  const [error, setError] = useState('');

  // Щоб після успішної авторизації глобальний стан відразу зберігав користувача, додаємо setUser
  // Отримуємо метод із стора для збереження даних користувача
  const setUser = useAuthStore(state => state.setUser);

  const handleSubmit = async (formData: FormData) => {
    try {
      // Типізуємо дані форми
      const email = formData.get('email') as string;
      const password = formData.get('password') as string;
      // Виконуємо запит на авторизацію користувача та отримуємо відповідь з даними користувача
      const res = await login({ email, password });

      // Виконуємо редірект або відображаємо помилку
      if (res) {
        // Записуємо користувача у глобальний стан
        setUser(res);
        // Після авторизації виконуємо навігацію на профіль користувача
        router.push('/profile');
      } else {
        setError('Invalid email or password');
      }
    } catch (error) {
      setError(
        (error as ApiError).response?.data?.error ??
          (error as ApiError).message ??
          'Oops... some error'
      );
    }
  };

  return (
    <main className={css.mainContent}>
      <form action={handleSubmit} className={css.form}>
        <h1 className={css.formTitle}>Sign in</h1>

        <div className={css.formGroup}>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" className={css.input} required />
        </div>

        <div className={css.formGroup}>
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" className={css.input} required />
        </div>

        <div className={css.actions}>
          <button type="submit" className={css.submitButton}>
            Log in
          </button>
        </div>

        {/* <p className={css.error}>{error}</p> */}
      </form>
    </main>
  );
};
export default SignInPage;
