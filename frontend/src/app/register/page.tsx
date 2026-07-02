import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center text-blue-900">Inscription Contribuable</h1>
        <form className="space-y-4">
          <Input label="Nom complet" type="text" placeholder="Nom Prénom" />
          <Input label="Numéro d'Impôt (NI)" type="text" placeholder="Entrez votre NI" />
          <Input label="Email" type="email" placeholder="email@exemple.com" />
          <Input label="Mot de passe" type="password" placeholder="••••••••" />
          <Button className="w-full">S'inscrire</Button>
        </form>
      </div>
    </div>
  );
}
