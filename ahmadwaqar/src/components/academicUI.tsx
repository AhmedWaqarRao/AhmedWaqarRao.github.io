import { CheckCircle2, ExternalLink, LucideIcon } from "lucide-react";
import "./academic.css";

export function AcademicHeader({ title, eyebrow, icon: Icon }: {
  title: string;
  eyebrow: string;
  icon: LucideIcon;
}) {
  return (
    <header className="academic-header">
      <div className="academic-header-icon"><Icon size={24} aria-hidden="true" /></div>
      <div>
        <p className="academic-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
      </div>
    </header>
  );
}

export function AcceptedBadge({ children }: { children: React.ReactNode }) {
  return <span className="academic-status"><CheckCircle2 size={16} aria-hidden="true" />{children}</span>;
}

export function DocumentPreview({ src, label, width, height }: {
  src: string;
  label: string;
  width: number;
  height: number;
}) {
  return (
    <figure className="academic-document">
      <a href={src} target="_blank" rel="noopener noreferrer">
        <div className="academic-document-image">
          <img src={src} alt={`LLaMA-BiCMHS — ${label}`} width={width} height={height} loading="lazy" />
        </div>
        <figcaption>
          <span>{label}<span className="academic-document-hint">View full size</span></span>
          <ExternalLink size={16} aria-hidden="true" />
        </figcaption>
      </a>
    </figure>
  );
}
