'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';

export default function RapportsPage() {
  const { role } = useAuth();
  const router = useRouter();
  const [rapports, setRapports] = useState([]);

  useEffect(() => {
    if (role !== 'inspecteur') {
      router.push('/dashboard');
      return;
    }

    api.get('/rapports')
      .then(res => setRapports(res.data))
      .catch(err => console.error('Erreur récupération rapports', err));
  }, [role, router]);

  if (role !== 'inspecteur') return null;

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-2xl font-bold mb-6 text-blue-900">Rapports Fiscaux</h2>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th className="py-2">Type Déclaration</th>
            <th className="py-2">Nombre</th>
            <th className="py-2">Total Collecté</th>
          </tr>
        </thead>
        <tbody>
          {rapports.map((r: any, index: number) => (
            <tr key={index} className="border-b">
              <td className="py-2">{r.type_declaration}</td>
              <td className="py-2">{r.count}</td>
              <td className="py-2">{r.total_collecte || 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
