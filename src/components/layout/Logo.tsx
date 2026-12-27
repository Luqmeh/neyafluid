const LOGO_SRC = "/images/branding/neyafluid-logo.svg";
const LOGO_RATIO = 494 / 136;

type LogoProps = {
  alt: string;
  height?: number;
  priority?: boolean;
  className?: string;
};

export function Logo({ alt, height = 48, priority = false, className }: LogoProps) {
  const width = Math.round(LOGO_RATIO * height);

  return (
    // SVG stays sharp at every display size; the image optimizer would rasterize it.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={LOGO_SRC}
      alt={alt}
      width={width}
      height={height}
      className={className}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}
