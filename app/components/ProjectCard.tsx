export type Project = {
  title: string;
  role: string;
  status: string;
  description: string;
  tags: string[];
  link?: string;
};

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="border-t border-rule py-7 sm:py-9">
      <div className="grid gap-4 sm:grid-cols-12 sm:gap-8">
        <div className="sm:col-span-2">
          <span className="font-mono text-xs tracking-[0.2em] text-green-muted">
            {number}
          </span>
        </div>

        <div className="sm:col-span-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <h3 className="flex items-center gap-3 text-2xl font-semibold leading-tight tracking-[-0.02em] sm:text-3xl">
              <span>{project.title}</span>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={project.title}
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-green/50 text-[13px] font-normal text-green transition-colors hover:border-green hover:bg-green hover:text-cream"
                >
                  <span aria-hidden>↗</span>
                </a>
              )}
            </h3>
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-green">
              {project.status}
            </span>
          </div>

          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-green-muted">
            {project.role}
          </p>

          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink/75 sm:text-base">
            {project.description}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="border border-green/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-green"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
