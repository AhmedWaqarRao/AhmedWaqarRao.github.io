import { FC, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { BookOpen, FileText, Download, ArrowUpRight, Linkedin, Clock3, Files } from "lucide-react";
import { AcademicHeader, AcceptedBadge, DocumentPreview } from "../components/academicUI";

interface Publication {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  anchor?: string;
  authors?: string;
  journal?: string;
  issn?: string;
  acceptanceDate?: string;
  status?: string;
  acceptancePdf?: string;
  screenshots?: { src: string; label: string; width: number; height: number }[];
  linkedin?: string;
  journalUrl?: string;
}

const publications: Publication[] = [
  {
    id: 5,
    anchor: "llama-bicmhs",
    title:
      "LLaMA-BiCMHS: Bilingual, Privacy-Aware Large Language Model Framework for Contextualised Mental Health Support",
    subtitle: "",
    authors:
      "Ahmed Waqar Rao, Huzaifa Azam, Shahab Uddin, Puspanathan Doraisingam, Yeo Kim Teng, Amares Singh.",
    journal: "Interpersona: An International Journal",
    issn: "1981-6472",
    acceptanceDate: "30 November 2026",
    status: "Accepted for Publication",
    description:
      "This research presents LLaMA-BiCMHS, a bilingual, privacy-aware large language model framework designed for contextualised mental health support. The study explores the integration of artificial intelligence, bilingual communication and privacy-aware technologies, contributing to responsible AI research with meaningful societal applications.",
    tags: ["Artificial Intelligence", "Large Language Models", "Research"],
    acceptancePdf: "/publications/llama-bicmhs/acceptance-letter.pdf",
    screenshots: [
      {
        src: "/publications/llama-bicmhs/acceptance-letter.jpeg",
        label: "Acceptance letter screenshot",
        width: 852,
        height: 904,
      },
      {
        src: "/publications/llama-bicmhs/editorial-decision.jpeg",
        label: "Editorial decision email",
        width: 1125,
        height: 1347,
      },
    ],
    linkedin: "https://lnkd.in/p/gfJzd8i7",
    journalUrl: "https://ojs.interpersonajournal.com/index.php/ojs/index",
  },
  {
    id: 1,
    title:
      "🚀 Adaptive-Precision-Spraying-Tasks-on-Edge-Device-Using-Real-Time-Crop-Segmentation",
    subtitle:
      '"Adaptive Edge AI Deployment for Real-Time Crop Segmentation Using Scenario-Aware Dynamic Model Pruning"',
    description:
      "This work presents an advanced research implementation for real-time crop segmentation using YOLOv8L-Seg, optimized for edge AI deployment on Jetson Xavier with TensorRT acceleration and entropy-guided dynamic pruning (F2Zip).",
    tags: [
      "Edge AI",
      "YOLOv8-Seg",
      "Model Pruning",
      "TensorRT",
      "Smart Agriculture",
    ],
  },
  {
    id: 2,
    title:
      "Passive-Two-Phase-Flow-Regime-Identification-based-on-Wavelet-Transform-Scalogram-and-Deep-Learning",
    subtitle: "",
    description:
      "This research focuses on two-phase flow regime identification using wavelet transform scalograms combined with deep learning architectures for robust, accurate classification of complex flow patterns.",
    tags: ["Deep Learning", "Wavelet Transform", "Scalogram", "Flow Regimes"],
  },
  {
    id: 3,
    title:
      "Time Aware Deep Reinforcement Learning Framework for Dynamics Multi Agent Perception",
    subtitle: "",
    description:
      "This research introduces a time-aware deep reinforcement learning framework designed to enhance dynamic multi-agent perception, enabling improved decision-making and coordination among agents in complex environments.",
    tags: [
      "Deep Reinforcement Learning",
      "Multi-Agent Systems",
      "Time Awareness",
    ],
  },
  {
    id: 4,
    title:
      "Impact of Colormap Selection on Deep Learning Predictions using Wavelet Scalograms for Flow Regime Identification",
    subtitle: "",
    description:
      "This research investigates the effect of colormap selection on deep learning model predictions, specifically using wavelet scalograms for flow regime identification.",
    tags: [
      "Deep Learning",
      "Wavelet Transform",
      "Colormap Selection",
      "Flow Regimes",
    ],
  },
];


const Publications: FC = () => {
  const { hash } = useLocation();
  const featured = publications[0];

  useEffect(() => {
    if (hash === "#llama-bicmhs") {
      document.getElementById("llama-bicmhs")?.scrollIntoView();
    }
  }, [hash]);

  return (
    <div className="academic-page">
      <AcademicHeader title="Publications" eyebrow="Research & scholarship" icon={BookOpen} />

      <article id={featured.anchor} className="academic-feature" aria-labelledby="featured-publication-title">
        <div className="academic-feature-grid">
          <div className="academic-feature-copy">
            <div className="academic-feature-topline">
              <p className="academic-eyebrow">Research publication</p>
              <AcceptedBadge>{featured.status}</AcceptedBadge>
            </div>
            <h2 id="featured-publication-title">{featured.title}</h2>
            <p className="academic-authors"><span className="academic-field-label">Authors</span>{featured.authors}</p>
            <p className="academic-description">{featured.description}</p>
            <dl className="academic-facts">
              <div className="academic-fact-wide"><dt>Journal</dt><dd>{featured.journal}</dd></div>
              <div><dt>ISSN</dt><dd>{featured.issn}</dd></div>
              <div><dt>Acceptance Date</dt><dd>{featured.acceptanceDate}</dd></div>
            </dl>
            <p className="academic-note"><Clock3 size={15} aria-hidden="true" />Awaiting online publication.</p>
            <div className="academic-tags">{featured.tags.map(tag => <span key={tag} className="academic-tag">{tag}</span>)}</div>
          </div>

          <aside className="academic-evidence" aria-label="Publication acceptance documents">
            <p className="academic-evidence-title"><Files size={19} aria-hidden="true" />Acceptance documents</p>
            <p className="academic-evidence-subtitle">Open a preview to read the full-size document.</p>
            <div className="academic-documents">
              {featured.screenshots?.map(screenshot => <DocumentPreview key={screenshot.src} {...screenshot} />)}
            </div>
            <div className="academic-actions">
              <a href={featured.acceptancePdf} target="_blank" rel="noopener noreferrer" className="academic-button">
                <FileText size={17} aria-hidden="true" />Official acceptance letter (PDF)<ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href={featured.acceptancePdf} download className="academic-button academic-button-secondary">
                <Download size={17} aria-hidden="true" />Download acceptance PDF
              </a>
            </div>
            <div className="academic-references">
              <a href={featured.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={15} aria-hidden="true" />LinkedIn reference<ArrowUpRight size={14} aria-hidden="true" /></a>
              <a href={featured.journalUrl} target="_blank" rel="noopener noreferrer">Journal website<ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
          </aside>
        </div>
      </article>

      <p className="academic-section-label">Further research</p>
      <div className="academic-archive">
        {publications.slice(1).map(pub => (
          <article key={pub.id} className="academic-archive-card">
            <h2>{pub.title}</h2>
            {pub.subtitle && <p className="italic mt-2">{pub.subtitle}</p>}
            <p className="mt-4">{pub.description}</p>
            <div className="academic-tags">{pub.tags.map(tag => <span key={tag} className="academic-tag">{tag}</span>)}</div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Publications;
