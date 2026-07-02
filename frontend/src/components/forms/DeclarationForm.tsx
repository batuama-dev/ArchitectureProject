'use client';
import { useState } from 'react';
import api from '@/lib/api';
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function DeclarationForm() {
  const [type, setType] = useState('');
  const [annee, setAnnee] = useState('');
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return alert('Veuillez sélectionner un fichier');

    try {
      // 1. Soumettre la déclaration
      const declRes = await api.post('/declarations', { type_declaration: type, annee, contribuable_id: 1 });
      
      // 2. Uploader le document
      const formData = new FormData();
      formData.append('document', file);
      await api.post('/declarations/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      alert('Déclaration soumise avec succès');
    } catch (error) {
      alert('Erreur lors de la soumission');
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-xl font-bold mb-4 text-blue-900">Nouvelle Déclaration</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Type de déclaration" value={type} onChange={(e) => setType(e.target.value)} placeholder="ex: IBP, TVA" />
        <Input label="Année fiscale" type="number" value={annee} onChange={(e) => setAnnee(e.target.value)} placeholder="2026" />
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Pièce justificative (PDF)</label>
          <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} className="w-full border border-gray-300 rounded-md p-2" />
        </div>
        <Button type="submit">Soumettre la déclaration</Button>
      </form>
    </div>
  );
}
