'use client';

import { useEffect } from 'react';

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const loadProfile = () => {
    // No profile loading needed.
    // Reserved for future authentication/profile initialization.
  };

  useEffect(() => {
    loadProfile();
  }, []);

  return <>{children}</>;
}