import { site } from "@/lib/site";

export function SiteAddress({ className }: { className?: string }) {
  return (
    <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className={className}>
      {site.addressLines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
      <span className="sr-only">, ouvre Google Maps dans un nouvel onglet</span>
    </a>
  );
}
