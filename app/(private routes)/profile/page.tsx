// ===========================================================================
// Сторінка профіля користувача - ProfilePage
// ===========================================================================

import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'User Profile',
  description: 'NoteHub - User Profile',
  openGraph: {
    title: `User Profile`,
    description: 'NoteHub - User Profile',
    siteName: 'NoteHub',
    images: [
      {
        url: 'notehub-og-meta.jpg',
        width: 1200,
        height: 630,
        alt: `NoteHub picture`,
      },
    ],
    type: 'website',
  },
};

// Імпорт компонента Link з Next.js - Для створення посилань
import Link from 'next/link';

// Імпорт компонента Image з Next.js - Для зображень
import Image from 'next/image';

// Імпорт стилів з модуля стилів
import css from './ProfilePage.module.css';

import { getMeServer } from '@/lib/api/serverApi';

// Імпорт глобального стану аутентифікації користувача
// import { useAuthStore } from '@/lib/store/authStore';

const ProfilePage = async () => {
  // Отримуємо дані користувача зі стора
  // const user = useAuthStore(state => state.user);

  // Виконуємо запит на сервер для отримання даних користувача
  const user = await getMeServer();

  return (
    <main className={css.mainContent}>
      <div className={css.profileCard}>
        <div className={css.header}>
          <h1 className={css.formTitle}>Profile Page</h1>
          <Link href="/profile/edit" className={css.editProfileButton}>
            Edit Profile
          </Link>
        </div>
        <div className={css.avatarWrapper}>
          <Image
            src={user?.avatar}
            alt="User Avatar"
            width={120}
            height={120}
            className={css.avatar}
          />
        </div>
        <div className={css.profileInfo}>
          <p>Username: {user?.username}</p>
          <p>Email: {user?.email}</p>
        </div>
      </div>
    </main>
  );
};
export default ProfilePage;
