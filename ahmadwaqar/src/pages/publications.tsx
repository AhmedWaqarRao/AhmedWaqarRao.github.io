import { FC, useEffect } from "react";
import { useLocation } from "react-router-dom";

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
  useEffect(() => {
    if (hash === "#llama-bicmhs") document.getElementById("llama-bicmhs")?.scrollIntoView();
  }, [hash]);
  return (
    <div className="p-6 md:p-12">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">📚 Publications</h1>

      <div className="grid gap-8 md:grid-cols-2">
        {publications.map((pub) => (
          <div
            key={pub.id}
            id={pub.anchor}
            className="group bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 flex flex-col"
          >
            <h2 className="text-xl font-semibold text-gray-800 group-hover:text-indigo-600 transition">
              {pub.title}
            </h2>

            {pub.subtitle && (
              <p className="text-sm text-gray-500 italic mt-1">{pub.subtitle}</p>
            )}

            {pub.authors && (
              <div className="mt-4 space-y-2 text-sm text-gray-600">
                <p><span className="font-medium">Authors:</span> {pub.authors}</p>
                <p><span className="font-medium">Journal:</span> {pub.journal}</p>
                <p><span className="font-medium">ISSN:</span> {pub.issn}</p>
                <p><span className="font-medium">Acceptance Date:</span> {pub.acceptanceDate}</p>
                <p>{pub.status}</p>
                <p>Awaiting online publication.</p>
              </div>
            )}
            <p className="text-gray-700 mt-4 flex-grow leading-relaxed">
              {pub.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {pub.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            {pub.acceptancePdf && (
              <div className="mt-4 flex justify-between items-center">
                <a href={pub.acceptancePdf} target="_blank" rel="noopener noreferrer" aria-label="Official acceptance letter (PDF)" className="w-20 h-20 md:w-24 md:h-24 bg-gray-200 rounded flex items-center justify-center overflow-hidden cursor-pointer">
                  <img src="/publications/llama-bicmhs/acceptance-letter.jpeg" alt="LLaMA-BiCMHS acceptance letter" width={852} height={904} loading="lazy" className="w-full h-full object-contain" />
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Publications;
