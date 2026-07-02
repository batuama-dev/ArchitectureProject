'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';

export default function AidePage() {
  const [docs, setDocs] = useState([]);

  useEffect(() => {
    api.get('/aide')
      .then(res => setDocs(res.data))
      .catch(err => console.error('Erreur récupération aide', err));
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-blue-900">Aide et Documentation</h2>
      {docs.map((d: any) => (
        <div key={d.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-xl font-semibold mb-2">{d.titre}</h3>
          <p className="text-gray-700">{d.contenu}</p>
        </div>
      ))}
    </div>
  );
}
