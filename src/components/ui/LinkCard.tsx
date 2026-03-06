import { Link } from "react-router-dom";

interface LinkCardProps {
  title: string;
  description: string;
  link: string;
  accent: string;
}

export function LinkCard({ title, description, link, accent }: LinkCardProps) {
  return (
    <Link
      to={link}
      className={`
        group relative block rounded-2xl border p-6 overflow-hidden
        transition-all duration-300
        hover:-translate-y-1 hover:scale-[1.02]
        hover:shadow-2xl
        ${accent}
      `}
    >
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/30 via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-transparent group-hover:ring-primary/40 transition duration-300" />

      <div className="relative z-10">
        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>

        <p className="text-sm text-muted">{description}</p>

        <span className="inline-flex items-center gap-2 mt-4 text-sm text-primary translate-x-0 group-hover:translate-x-1 transition-transform">
          Explore →
        </span>
      </div>
    </Link>
  );
}
