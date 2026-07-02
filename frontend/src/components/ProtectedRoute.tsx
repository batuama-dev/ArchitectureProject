'use client';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode, allowedRoles: string[] }) {
  const { role } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (role && !allowedRoles.includes(role)) {
      router.push('/dashboard');
    }
  }, [role, allowedRoles, router]);

  if (!role || !allowedRoles.includes(role)) {
    return null; // Ou un composant de chargement/accès refusé
  }

  return <>{children}</>;
}
