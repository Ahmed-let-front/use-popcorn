import { DEFAULT_BOX_POSTER_CLASS } from '../config';
import type { MoviePosterProps } from '../types';

export function MoviePoster({
  src,
  alt = '',
  label = 'No poster',
  decorative = true,
  fallbackAs = 'div',
  className = '',
  imageClassName = '',
  fallbackClassName = '',
}: MoviePosterProps) {
  const hasPoster = Boolean(src) && src !== 'N/A';
  const boxClass = `${DEFAULT_BOX_POSTER_CLASS} ${className}`.trim();

  if (hasPoster && src) {
    return (
      <img
        src={src}
        alt={decorative ? '' : alt}
        className={`${boxClass} object-cover ${imageClassName}`.trim()}
      />
    );
  }

  const FallbackTag = fallbackAs;

  return (
    <FallbackTag
      aria-hidden={decorative ? true : undefined}
      className={`${boxClass} p-1.5 leading-tight text-text-muted ${fallbackClassName}`.trim()}
      role={decorative ? undefined : 'alert'}
    >
      {fallbackAs === 'p' ? label : <p className="m-0">{label}</p>}
    </FallbackTag>
  );
}
