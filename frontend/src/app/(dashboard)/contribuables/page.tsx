'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function ContribuablesPage() {
  const [contribuables, setContribuables] = useState([]);

  useEffect(() => {
    api.get('/contribuables')
      .then(res => setContribuables(res.data))
      .catch(err => console.error('Erreur récupération contribuables', err));
  }, []);

  return (
    <ProtectedRoute allowedRoles={['inspecteur']}>
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-2xl font-bold mb-6 text-blue-900">Gestion des Contribuables</h2>
        {/* ... table ... */}
      </div>
    </ProtectedRoute>
  );
}
