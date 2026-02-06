import React, { useState } from "react";
import dynamic from "next/dynamic";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Header from "@/components/Header";

function HomeComponent() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <Header title="Microfrontend Remoto" subtitle="Esta página completa viene del proyecto remoto (puerto 3001)" />

      <div className="max-w-4xl mx-auto mt-8 space-y-6">
        <Card title="Contador Interactivo" description="Este componente demuestra que el estado funciona correctamente">
          <div className="flex items-center gap-4">
            <span className="text-2xl font-bold">{count}</span>
            <Button label="Incrementar" onClick={() => setCount((c) => c + 1)} />
            <Button label="Decrementar" onClick={() => setCount((c) => c - 1)} variant="secondary" />
            <Button label="Reset" onClick={() => setCount(0)} variant="danger" />
          </div>
        </Card>

        <Card title="Información del Microfrontend">
          <ul className="space-y-2 text-gray-600">
            <li>✅ Cargado dinámicamente via Module Federation</li>
            <li>✅ Estado local funcional (React hooks)</li>
            <li>✅ Estilos con Tailwind CSS</li>
            <li>✅ TypeScript</li>
          </ul>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card title="Componente 1" description="Card reutilizable" />
          <Card title="Componente 2" description="Desde el remoto" />
          <Card title="Componente 3" description="Module Federation" />
        </div>
      </div>
    </div>
  );
}

// Exportar con SSR deshabilitado para evitar problemas con hooks en el servidor
export default dynamic(() => Promise.resolve(HomeComponent), {
  ssr: false,
});
