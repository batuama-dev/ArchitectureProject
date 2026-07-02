'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/lib/auth';
import api from '@/lib/api';

export default function PaiementsPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [paiements, setPaiements] = useState([]);
  const router = useRouter();

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      router.push('/login');
    } else {
      setIsAuthenticated(true);
      api.get('/paiements')
        .then(res => setPaiements(res.data))
        .catch(err => console.error('Erreur récupération paiements', err));
    }
  }, [router]);

  if (!isAuthenticated) return null;

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-2xl font-bold mb-6 text-blue-900">Suivi des Paiements</h2>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th className="py-2">ID Déclaration</th>
            <th className="py-2">Montant</th>
            <th className="py-2">Référence</th>
            <th className="py-2">Date</th>
          </tr>
        </thead>
        <tbody>
          {paiements.map((p: any) => (
            <tr key={p.id} className="border-b">
              <td className="py-2">{p.declaration_id}</td>
              <td className="py-2">{p.montant}</td>
              <td className="py-2">{p.reference_transaction}</td>
              <td className="py-2">{new Date(p.date_paiement).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {paiements.length === 0 && (
        <div className="mt-4 text-sm text-gray-500">Aucun paiement trouvé.</div>
      )}
    </div>
  );
}
