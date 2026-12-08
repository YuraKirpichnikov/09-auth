'use client';

import { useEffect, useState } from 'react';
import { checkSession, getMe } from '@/lib/api/clientApi';
import { useAuthStore } from '@/lib/store/authStore';

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(true);
  const setUser = useAuthStore((s) => s.setUser);
  const clear = useAuthStore((s) => s.clearIsAuthenticated);

  useEffect(() => {
    async function load() {
      try {
        if (await checkSession()) setUser(await getMe());
        else clear();
      } catch {
        clear();
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, [setUser, clear]);

  return isLoading ? <p>Loading...</p> : children;
}
