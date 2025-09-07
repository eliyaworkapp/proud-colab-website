'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  redirectTo?: string;
}

export function ProtectedRoute({ children, fallback, redirectTo }: ProtectedRouteProps) {
  const { currentUser, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !currentUser) {
      router.push(redirectTo || '/');
    }
  }, [currentUser, loading, router, redirectTo]);

  if (loading) {
    return fallback || <div>Loading...</div>;
  }

  if (!currentUser) {
    return fallback || <div>Authentication required</div>;
  }

  return <>{children}</>;
}
