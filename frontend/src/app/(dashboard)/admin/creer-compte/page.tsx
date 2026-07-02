'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ProtectedRoute from '@/components/ProtectedRoute';

export default function CreerComptePage() {
  const [ni, setNi] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('contribuable');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/agents', { ni, password, role });
      alert('Compte créé avec succès');
      router.push('/agents');
    } catch (error) {
      console.error(error);
      alert('Erreur lors de la création du compte');
    }
  };

  return (
    <ProtectedRoute allowedRoles={['admin']}>
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 max-w-md mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-blue-900">Créer un nouveau compte</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>NI (Numéro d'Impôt ou identifiant)</Label>
            <Input value={ni} onChange={(e) => setNi(e.target.value)} required />
          </div>
          <div>
            <Label>Mot de passe</Label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <div>
            <Label>Rôle</Label>
            <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full p-2 border rounded" required>
              <option value="contribuable">Contribuable</option>
              <option value="inspecteur">Inspecteur</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <Button type="submit" className="w-full">Créer le compte</Button>
        </form>
      </div>
    </ProtectedRoute>
  );
}
