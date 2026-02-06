interface HeaderProps {
  title: string;
  subtitle?: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-8 px-6 rounded-lg">
      <h1 className="text-3xl font-bold">{title}</h1>
      {subtitle && (
        <p className="text-blue-100 mt-2">{subtitle}</p>
      )}
      <div className="mt-2 text-sm text-blue-200">
        🚀 Componente cargado desde Microfrontend Remoto
      </div>
    </header>
  );
}
