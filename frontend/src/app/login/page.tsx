'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import api from '@/lib/api';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const [ni, setNi] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await api.post('/auth/login', { ni, password });
      localStorage.setItem('token', response.data.token);
      router.push('/declarations');
    } catch (error) {
      alert('Erreur de connexion');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <div className="flex justify-center mb-6">
          <Image src="/image/DGI_logo.png" alt="DGI Logo" width={100} height={100} />
        </div>
        <form onSubmit={handleLogin}>
          <div className="space-y-4">
            <div>
              <Label htmlFor="ni">Numéro d'Impôt (NI)</Label>
              <Input 
                id="ni"
                type="text" 
                value={ni} 
                onChange={(e) => setNi(e.target.value)} 
                placeholder="Entrez votre NI" 
              />
            </div>
            <div>
              <Label htmlFor="password">Mot de passe</Label>
              <Input 
                id="password"
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="••••••••" 
              />
            </div>
          </div>
          <Button type="submit" className="w-full mt-6 cursor-pointer">Se connecter</Button>
        </form>
      </div>
    </div>
  );
}
