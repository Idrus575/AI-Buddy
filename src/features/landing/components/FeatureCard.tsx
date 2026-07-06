type FeatureCardProps = {
  title: string;
  description: string;
  icon: string;
  accent: string;
};

export function FeatureCard({ title, description, icon, accent }: FeatureCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-transform duration-200 hover:-translate-y-1">
      <div
        className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl text-xl ${accent}`}
      >
        {icon}
      </div>
      <h3 className="mt-4 text-xl font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>
    </div>
  );
}
