'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';

export default function AgentsPage() {
  const { role } = useAuth();
  const router = useRouter();
  const [agents, setAgents] = useState([]);

  useEffect(() => {
    if (role !== 'admin') {
      router.push('/dashboard');
      return;
    }

    api.get('/agents')
      .then(res => setAgents(res.data))
      .catch(err => console.error('Erreur récupération agents', err));
  }, [role, router]);

  if (role !== 'admin') return null;

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-2xl font-bold mb-6 text-blue-900">Gestion des Agents</h2>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th className="py-2">NI</th>
            <th className="py-2">Rôle</th>
          </tr>
        </thead>
        <tbody>
          {agents.map((a: any) => (
            <tr key={a.id} className="border-b">
              <td className="py-2">{a.ni}</td>
              <td className="py-2">{a.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {agents.length === 0 && (
        <div className="mt-4 text-sm text-gray-500">Aucun agent trouvé.</div>
      )}
    </div>
  );
}
