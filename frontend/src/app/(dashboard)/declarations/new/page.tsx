'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function NewDeclarationPage() {
  const [type, setType] = useState('TVA');
  const [annee, setAnnee] = useState(new Date().getFullYear().toString());
  const [file, setFile] = useState<File | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return alert('Veuillez sélectionner un fichier');

    try {
      // 1. Création de la déclaration
      const res = await api.post('/declarations', { 
        contribuable_id: 1, // Assurez-vous que cette valeur est gérée dynamiquement plus tard
        type_declaration: type, 
        annee: parseInt(annee) 
      });

      // 2. Upload du document
      const formData = new FormData();
      formData.append('document', file);
      await api.post('/declarations/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      router.push('/declarations');
    } catch (error: any) {
      console.error(error);
      if (error.response && error.response.status === 403) {
        alert('Erreur: Accès refusé (403). Veuillez vous reconnecter.');
      } else {
        alert('Erreur lors de la soumission');
      }
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-2xl font-bold mb-6 text-blue-900">Nouvelle Déclaration</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label>Type de déclaration</Label>
          <select value={type} onChange={(e) => setType(e.target.value)} className="w-full p-2 border rounded" required>
            <option value="TVA">TVA</option>
            <option value="IBP">IBP</option>
          </select>
        </div>
        <div>
          <Label>Date de la déclaration</Label>
          <Input type="date" value={annee} onChange={(e) => setAnnee(e.target.value)} className="w-full p-2 border rounded cursor-pointer" required />
        </div>
        <div>
          <Label>Bilan comptable (PDF)</Label>
          <Input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} required />
        </div>
        <Button type="submit">Soumettre</Button>
      </form>
    </div>
  );
}
