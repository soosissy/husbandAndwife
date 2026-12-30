import { useState } from "react";

interface TaskImagesProps {
  images?: string[];
  title: string;
  className?: string;
}

export function EmbeddedTaskImage({
  source,
  alt,
}: {
  source: string;
  alt: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="my-4 flex min-h-32 items-center justify-center rounded-xl border border-destructive/30 bg-destructive/10 px-4 text-center text-xs text-destructive/80"
        role="img"
        aria-label={`Unable to load ${alt}`}
      >
        Unable to load this task image.
      </div>
    );
  }

  return (
    <img
      src={source}
      alt={alt}
      className="my-4 block max-h-[32rem] w-full rounded-xl border border-white/10 bg-black/20 object-contain"
      loading="eager"
      decoding="async"
      onError={() => setHasError(true)}
    />
  );
}

function TaskImage({
  source,
  title,
  index,
}: {
  source: string;
  title: string;
  index: number;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="flex min-h-32 items-center justify-center rounded-xl border border-destructive/30 bg-destructive/10 px-4 text-center text-xs text-destructive/80"
        role="img"
        aria-label={`Unable to load task image ${index + 1}`}
      >
        Unable to load this task image.
      </div>
    );
  }

  return (
    <img
      src={source}
      alt={`${title} — image ${index + 1}`}
      className="block max-h-[30rem] w-full rounded-xl border border-white/10 bg-black/20 object-contain"
      loading={index === 0 ? "eager" : "lazy"}
      decoding="async"
      onError={() => setHasError(true)}
    />
  );
}

export function TaskImages({ images, title, className = "" }: TaskImagesProps) {
  const sources = (images ?? []).filter((source) => source.trim().length > 0);

  if (sources.length === 0) return null;

  return (
    <aside
      className={`space-y-3 ${className}`}
      aria-label={`${title} images`}
      data-testid="task-images"
    >
      {sources.map((source, index) => (
        <figure key={`${source}-${index}`} className="space-y-1.5">
          <TaskImage source={source} title={title} index={index} />
          {sources.length > 1 && (
            <figcaption className="text-center text-[10px] uppercase tracking-widest text-muted-foreground">
              Image {index + 1} of {sources.length}
            </figcaption>
          )}
        </figure>
      ))}
    </aside>
  );
}