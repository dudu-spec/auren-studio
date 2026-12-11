import type { Project } from "@/lib/content";

export function ProjectArt({
  project,
  className = "",
  large = false,
}: {
  project: Project;
  className?: string;
  large?: boolean;
}) {
  const [dark, accent] = project.palette;
  const initial = project.name.charAt(0);

  return (
    <div
      className={`folio-thumb relative ${className}`}
      style={{
        background: `linear-gradient(145deg, ${dark} 0%, #0a0a0c 72%)`,
      }}
    >
      {/* colored wash */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(75% 75% at 78% 12%, ${accent}4d 0%, transparent 62%)`,
        }}
      />

      {/* concentric rings */}
      <div
        className="absolute left-1/2 top-1/2 aspect-square w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full border opacity-40 transition-transform duration-[1200ms] ease-out group-hover:scale-110"
        style={{ borderColor: `${accent}66` }}
      />
      <div
        className="absolute left-1/2 top-1/2 aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full border opacity-30 transition-transform duration-[1200ms] ease-out group-hover:scale-95"
        style={{ borderColor: `${accent}55` }}
      />

      {/* monogram */}
      <span
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display leading-none transition-transform duration-700 group-hover:scale-105 ${
          large ? "text-[11rem] sm:text-[15rem]" : "text-[7rem] sm:text-[9rem]"
        }`}
        style={{ color: `${accent}30` }}
      >
        {initial}
      </span>

      {/* labels */}
      <div className="absolute inset-x-0 top-0 z-[2] flex items-center justify-between p-5 text-[9px] uppercase tracking-[0.28em]">
        <span className="text-white/70">{project.name}</span>
        <span className="text-white/40">{project.year}</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 z-[2] flex items-end justify-between p-5">
        <span
          className="h-px w-10"
          style={{ backgroundColor: `${accent}aa` }}
        />
        <span className="text-right text-[9px] uppercase tracking-[0.24em] text-white/50">
          {project.type}
        </span>
      </div>
    </div>
  );
}
