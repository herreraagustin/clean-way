import { Mail, Lock, Search } from "lucide-react";
import Button from "./components/ui/button";
import Input from "./components/ui/input";

function App() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <h1 className="text-4xl">CleanWay</h1>
      <p className="mt-2">Limpieza profunda para un hogar más fresco</p>

      <div className="mt-6 flex gap-4">
        <Button>Agregar al carrito</Button>
        <Button variant="secondary">Explorar catálogo</Button>
        <Button variant="ghost">Ajustes</Button>
        <Button disabled>Agotado</Button>
      </div>

      <div className="mt-8 flex max-w-sm flex-col gap-4">
        <Input
          label="Correo electrónico"
          type="email"
          placeholder="tu@correo.com"
          icon={<Mail size={16} />}
        />
        <Input
          label="Contraseña"
          type="password"
          placeholder="••••••••"
          icon={<Lock size={16} />}
        />
        <Input
          label="Nombre completo"
          placeholder="Ej. Sofía Mendoza"
          error="Este campo es obligatorio"
        />
        <Input placeholder="Buscar limpiadores..." icon={<Search size={16} />} />
      </div>
    </div>
  );
}

export default App;