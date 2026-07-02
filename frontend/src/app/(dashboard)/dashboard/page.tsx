'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/lib/auth';
import api from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [stats, setStats] = useState({ total: 0, en_attente: 0, valide: 0, rejete: 0 });
  const router = useRouter();

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      router.push('/login');
    } else {
      setIsAuthenticated(true);
      api.get('/declarations/stats')
        .then(res => setStats(res.data))
        .catch(err => console.error('Erreur récupération statistiques', err));
    }
  }, [router]);

  if (!isAuthenticated) return null;

  return (
    <div className="p-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader><CardTitle>Total déclarations</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-bold">{stats.total}</p></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>En attente</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-bold">{stats.en_attente}</p></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Validées</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-bold">{stats.valide}</p></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Rejetées</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-bold">{stats.rejete}</p></CardContent>
        </Card>
      </div>
    </div>
  );
}
