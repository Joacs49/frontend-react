export default function ConfiguracionCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-blue-950/60 border border-blue-900 rounded-xl p-6 
                    shadow-md shadow-blue-950/40 backdrop-blur-sm">
      <h2 className="text-xl font-bold text-sky-400 mb-1">{title}</h2>
      <p className="text-blue-300/70 text-sm mb-5">{subtitle}</p>
      {children}
    </div>
  );
}
