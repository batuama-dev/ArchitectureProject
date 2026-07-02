'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/lib/auth';
import api from '@/lib/api';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function BilansPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [bilans, setBilans] = useState([]);
  const [annee, setAnnee] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      router.push('/login');
    } else {
      setIsAuthenticated(true);
      fetchBilans();
    }
  }, [router]);

  const fetchBilans = () => {
    api.get('/bilans')
      .then(res => setBilans(res.data))
      .catch(err => console.error('Erreur récupération bilans', err));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return alert('Veuillez sélectionner un fichier');

    try {
      // Simulation dépôt (en réalité, il faudrait uploader le fichier d'abord)
      await api.post('/bilans', { 
        contribuable_id: 1, 
        annee: parseInt(annee), 
        chemin_fichier: file.name 
      });
      alert('Bilan déposé avec succès');
      setAnnee('');
      setFile(null);
      fetchBilans();
    } catch (error) {
      console.error(error);
      alert('Erreur lors du dépôt');
    }
  };

  if (!isAuthenticated) return null;

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-2xl font-bold mb-6 text-blue-900">Déposer un Bilan</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Date du bilan</Label>
            <Input type="date" value={annee} onChange={(e) => setAnnee(e.target.value)} className="w-full p-2 border rounded cursor-pointer" required />
          </div>
          <div>
            <Label>Bilan comptable (PDF)</Label>
            <Input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} required />
          </div>
          <Button type="submit">Déposer</Button>
        </form>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-2xl font-bold mb-6 text-blue-900">Mes Bilans déposés</h2>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Année</th>
              <th className="py-2">Fichier</th>
              <th className="py-2">Date de dépôt</th>
            </tr>
          </thead>
          <tbody>
            {bilans.map((b: any) => (
              <tr key={b.id} className="border-b">
                <td className="py-2">{b.annee}</td>
                <td className="py-2">{b.chemin_fichier}</td>
                <td className="py-2">{new Date(b.date_depot).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
