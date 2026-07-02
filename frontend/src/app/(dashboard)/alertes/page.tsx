'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';

export default function AlertesPage() {
  const [alertes, setAlertes] = useState([]);

  useEffect(() => {
    api.get('/alertes')
      .then(res => setAlertes(res.data))
      .catch(err => console.error('Erreur récupération alertes', err));
  }, []);

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-2xl font-bold mb-6 text-blue-900">Mes Alertes</h2>
      <ul className="space-y-4">
        {alertes.map((a: any) => (
          <li key={a.id} className="p-4 border-b border-gray-100">
            {a.message} - {new Date(a.date_alerte).toLocaleDateString()}
          </li>
        ))}
      </ul>
      {alertes.length === 0 && <p className="text-gray-500">Aucune alerte pour le moment.</p>}
    </div>
  );
}
