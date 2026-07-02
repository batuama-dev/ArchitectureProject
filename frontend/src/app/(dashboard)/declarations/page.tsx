'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/lib/auth';
import api from '@/lib/api';
import { Button } from "@/components/ui/button";

export default function DeclarationsPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [declarations, setDeclarations] = useState([]);
  const router = useRouter();

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      router.push('/login');
    } else {
      setIsAuthenticated(true);
      api.get('/declarations')
        .then(res => setDeclarations(res.data))
        .catch(err => console.error('Erreur récupération déclarations', err));
    }
  }, [router]);

  if (!isAuthenticated) return null;

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-blue-900">Mes Déclarations</h2>
        <Button asChild>
          <a href="/declarations/new">Ajouter une déclaration</a>
        </Button>
      </div>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th className="py-2">Type</th>
            <th className="py-2">Année</th>
            <th className="py-2">Statut</th>
          </tr>
        </thead>
        <tbody>
          {declarations.map((d: any) => (
            <tr key={d.id} className="border-b">
              <td className="py-2">{d.type_declaration}</td>
              <td className="py-2">{d.annee}</td>
              <td className="py-2">{d.statut}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {declarations.length === 0 && (
        <div className="mt-4 text-sm text-gray-500">Aucune déclaration trouvée.</div>
      )}
    </div>
  );
}
