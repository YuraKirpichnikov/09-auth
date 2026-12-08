'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { logout } from '@/lib/api/clientApi';
import { useAuthStore } from '@/lib/store/authStore';
import css from './AuthNavigation.module.css';

export default function AuthNavigation() {
  const router = useRouter();
  const { user, isAuthenticated, clearIsAuthenticated } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    clearIsAuthenticated();
    router.push('/sign-in');
  };

  const link = (href: string, text: string) => (
    <li className={css.navigationItem}>
      <Link href={href} prefetch={false} className={css.navigationLink}>
        {text}
      </Link>
    </li>
  );

  return isAuthenticated ? (
    <>
      {link('/profile', 'Profile')}
      <li className={css.navigationItem}>
        <p className={css.userEmail}>{user?.email}</p>
        <button className={css.logoutButton} onClick={handleLogout}>
          Logout
        </button>
      </li>
    </>
  ) : (
    <>
      {link('/sign-in', 'Login')}
      {link('/sign-up', 'Register')}
    </>
  );
}
