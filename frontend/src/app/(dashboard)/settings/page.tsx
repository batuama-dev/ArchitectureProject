'use client';

import { useAuth } from '@/context/AuthContext';

export default function SettingsPage() {
  const { user } = useAuth();

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-2xl font-bold mb-6 text-blue-900">Paramètres du profil</h2>
      {user ? (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Numéro d'Impôt (NI)</label>
            <p className="mt-1 p-2 bg-gray-50 rounded border border-gray-200">{user.ni}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Rôle</label>
            <p className="mt-1 p-2 bg-gray-50 rounded border border-gray-200 capitalize">{user.role}</p>
          </div>
        </div>
      ) : (
        <p>Chargement des informations utilisateur...</p>
      )}
    </div>
  );
}
