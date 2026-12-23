import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ImageOff } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { getAccentTextColor } from '../utils/accent';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { theme } = useTheme();
  const [imgFailed, setImgFailed] = useState(false);
  const accentText = getAccentTextColor(project.accent, theme);

  return (
    <Link
      to={`/portfolio/${project.slug}`}
      className="group flex flex-col h-full rounded-3xl overflow-hidden bg-rgp-card border border-rgp-line hover:border-rgp-line-strong transition-all duration-200 hover:-translate-y-1 shadow-sm dark:shadow-none"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#EEF4FF] border-b border-rgp-line">
        {!imgFailed ? (
          <img
            src={project.thumbnail}
            alt={project.alt}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-slate-600 bg-[#EFF6FF]">
            <ImageOff className="w-8 h-8 opacity-60" aria-hidden="true" />
            <span className="text-xs font-medium">Preview image unavailable</span>
          </div>
        )}
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-rgp-subtle">
            <span className="font-semibold" style={{ color: accentText }}>{project.serviceName}</span>
          </div>
          <h3 className="font-display text-lg font-bold text-rgp-primary group-hover:text-rgp-lime-ink transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-rgp-subtle line-clamp-2">{project.subtitle}</p>
        </div>

        <div className="flex items-center justify-between text-xs font-semibold text-rgp-secondary group-hover:text-rgp-primary pt-3 border-t border-rgp-line">
          <span>View Project</span>
          <ArrowUpRight className="w-4 h-4 text-rgp-lime-ink transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
}
