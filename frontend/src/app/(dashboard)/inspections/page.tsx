'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';

export default function InspectionsPage() {
  const { role } = useAuth();
  const router = useRouter();
  const [inspections, setInspections] = useState([]);

  useEffect(() => {
    if (role !== 'inspecteur') {
      router.push('/dashboard');
      return;
    }

    api.get('/inspections')
      .then(res => setInspections(res.data))
      .catch(err => console.error('Erreur récupération inspections', err));
  }, [role, router]);

  if (role !== 'inspecteur') return null;

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-2xl font-bold mb-6 text-blue-900">Suivi des Inspections</h2>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th className="py-2">ID Contribuable</th>
            <th className="py-2">Date</th>
            <th className="py-2">Statut</th>
          </tr>
        </thead>
        <tbody>
          {inspections.map((i: any) => (
            <tr key={i.id} className="border-b">
              <td className="py-2">{i.contribuable_id}</td>
              <td className="py-2">{new Date(i.date_inspection).toLocaleDateString()}</td>
              <td className="py-2">{i.statut}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {inspections.length === 0 && (
        <div className="mt-4 text-sm text-gray-500">Aucune inspection trouvée.</div>
      )}
    </div>
  );
}
