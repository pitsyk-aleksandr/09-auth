// ==================================================================================
// app/(private routes)/profile/edit/page.tsx
// маршрут для редагування профілю користувача
// ==================================================================================
// Відповідає за всю клієнтську логіку (отримання поточних даних користувача,
// роботу з формою тощо).
// ==================================================================================

'use client';

// Імпорт компонента Image з Next.js - Для зображень
import Image from 'next/image';

// Імпорт стилів з модуля стилів
import css from './EditProfilePage.module.css';

// Імпорт компонента useRouter з Next.js - Для навігації
import { useRouter } from 'next/navigation';

// import { getMeServer } from '@/lib/api/serverApi';

import { updateMe } from '@/lib/api/clientApi';

// Імпорт глобального стану аутентифікації користувача
import { useAuthStore } from '@/lib/store/authStore';

function EditProfilePage() {
  const router = useRouter();

  // Отримуємо дані користувача зі стора
  const user = useAuthStore(state => state.user);
  const setUser = useAuthStore(state => state.setUser);

  // Виконуємо запит на сервер для отримання даних користувача
  // const user = await getMeServer();

  const handleSubmit = async (formData: FormData) => {
    // Тут буде логіка для відправки оновлених даних користувача на сервер
    // Наприклад, виклик API для оновлення профілю
    const newUserName = formData.get('username') as string;
    const newEmail = user?.email as string;

    // Виконуємо запит на сервер для оновлення даних користувача
    const updatedUser = await updateMe({ username: newUserName, email: newEmail });
    // Після успішного оновлення - оновлюємо глобальний стан користувача
    setUser(updatedUser);
    // Виконуємо навігацію назад на профіль
    router.push('/profile');
  };

  // Обробник скасування редагування - повертає користувача назад на сторінку профілю
  const handleCancel = () => {
    // Виконуємо навігацію назад на профіль
    router.push('/profile');
  };

  // Рендеринг, якщо користувач є - відображаємо форму редагування,
  // інакше - повідомлення про відсутність користувача
  return user ? (
    <main className={css.mainContent}>
      <div className={css.profileCard}>
        <h1 className={css.formTitle}>Edit Profile</h1>

        <Image
          src={user.avatar}
          alt="User Avatar"
          width={120}
          height={120}
          className={css.avatar}
        />

        <form action={handleSubmit} className={css.profileInfo}>
          <div className={css.usernameWrapper}>
            <label htmlFor="username">Username:</label>
            <input
              id="username"
              name="username"
              type="text"
              className={css.input}
              defaultValue={user.username}
            />
          </div>

          <p>Email: {user.email}</p>

          <div className={css.actions}>
            <button type="submit" className={css.saveButton}>
              Save
            </button>
            <button onClick={handleCancel} type="button" className={css.cancelButton}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </main>
  ) : (
    <p>User not found</p>
  );
}

export default EditProfilePage;
