// src/pages/Experience.tsx
import { FC } from "react";
import { Briefcase, Calendar } from "lucide-react";

interface ExperienceItem {
  role: string;
  company: string;
  type?: string;
  location: string;
  start: string;
  end: string;
  description: string;
  skills?: string[];
  certificate?: string;
  anchor?: string;
  course?: string;
  certificateIssued?: string;
  certificateImage?: string;
}


const experiences: ExperienceItem[] = [
  {
    anchor: "student-assistant-iso-npu",
    role: "Student Assistant — International School Office (ISO)",
    company: "International School Office (ISO), Northwestern Polytechnical University",
    type: "Assistantship",
    location: "Xi'an, Shaanxi, China · On-site",
    start: "Aug 2025",
    end: "Aug 2026",
    description:
      "Awarded a Certificate of Assistantship by the International School Office (ISO) at Northwestern Polytechnical University for serving as a Student Assistant. Assisted ISO counselors in supporting the international student community and handling routine administrative and coordination tasks, strengthening administrative, organizational, teamwork, and cross-cultural communication skills.",
    skills: [
      "Administration",
      "Organization",
      "Teamwork",
      "Cross-Cultural Communication",
      "International Student Support",
    ],
    certificateImage: "/certifications/iso-student-assistant-npu.png",
  },
  {
    anchor: "teaching-assistant-npu",
    role: "Teaching Assistant — Northwestern Polytechnical University",
    company: "International College, Northwestern Polytechnical University",
    location: "China",
    start: "March 2026",
    end: "May 2026",
    course: "College Physics IV (Part 01)",
    certificateIssued: "1 July 2026",
    description: "Awarded a Teaching Assistant Certificate by the International College of Northwestern Polytechnical University for serving as a Teaching Assistant for College Physics IV (Part 01). Provided academic and instructional support to enhance course delivery, undergraduate student learning and classroom engagement.",
    skills: ["Teaching Assistance", "College Physics", "Academic Support"],
    certificateImage: "/certifications/teaching-assistant-npu-redacted.png",
  },
  {
    role: "Graduate Research Assistant",
    company: "Northwestern Polytechnical University",
    type: "Contract",
    location: "Xi'an, Shaanxi, China · On-site",
    start: "Sep 2023",
    end: "Present",
    description:
      "Currently engaged in research on an edge-based adaptive selection method for efficient UAV target detection. Focused on lightweight model edge computing, enhancing detection, and deploying quantitative models. Key areas: UAV technology, sensor group selection, embedded AI.",
    skills: [
      "Deep Learning",
      "Machine Learning",
      "Computer Vision",
      "YOLO",
      "Object Detection",
      "Feature Engineering",
      "Classification",
    ],
  },
  {
    role: "Co-Founder and CEO",
    company: "3Dim Engineering Solutions",
    type: "Self-employed",
    location: "Xi'an, Shaanxi, China · On-site",
    start: "Jan 2024",
    end: "Present",
    description:
      "Leading a versatile engineering team delivering innovative solutions. Managed 500+ projects with 100% client satisfaction. Focus on tailored solutions, technical expertise, and staying ahead of industry trends.",
    skills: [
      "Start-up Leadership",
      "Project Management",
      "Project Coordination",
      "Complex Projects",
    ],
  },
  {
    role: "Co-Founder and CEO",
    company: "Orhan Traders (Orhan International Trading Co., Ltd.)",
    type: "Self-employed",
    location: "Suzhou, China & Lahore, Pakistan",
    start: "Sep 2024",
    end: "Present",
    description:
      "China sourcing and international trade company helping overseas buyers source from China and move goods with confidence. Covers supplier discovery, negotiation, quality inspection, warehousing and consolidation, air, sea and road freight, customs clearance, and Amazon FBA prep. Serves buyers in Pakistan, the UAE, the UK, Europe, the US, and Australia.",
    skills: [
      "International Trade",
      "Business Development",
      "Supply Chain Management",
      "Sourcing & Procurement",
      "Logistics",
    ],
  },
  {
    role: "Co-Founder and CEO",
    company: "WebsDady",
    type: "Self-employed",
    location: "Xi'an, Shaanxi, China · On-site",
    start: "Jan 2024",
    end: "Present",
    description:
      "Digital transformation partner providing web development, e-commerce solutions, digital marketing, SEO, and innovation-driven strategies. Helped global businesses achieve strong online presence.",
    skills: [
      "Digital Marketing",
      "E-commerce",
      "SEO",
      "Web Development",
    ],
  },
  {
  role: "Project Manager",
  company: "Simplicity Concept Nigeria",
  type: "Contract",
  location: "Lagos State, Nigeria · Remote",
  start: "Sep 2021",
  end: "Feb 2024",
  description:
    "Oversaw the Oyato Shopping App development. Responsible for strategic planning, stakeholder communication, technical leadership, and ensuring alignment with organizational goals.",
  skills: [
    "Project Planning",
    "Software Project Management",
    "Operations Management",
    "Business Development",
  ],
  certificate: "/certifications/Simplicity.pdf", 
},
  {
  role: "Senior Data/Image Annotation Specialist",
  company: "DataVision",
  type: "Contract",
  location: "Lahore, Pakistan · Remote",
  start: "Jan 2023",
  end: "Jun 2023",
  description:
    "Created 2D/3D bounding boxes, semantic segmentation, categorization, and labeling using V7 Darwin. Ensured quality assurance and efficient data curation.",
  skills: [
    "Annotation",
    "Data Science",
    "Image Processing",
    "Quality Assurance",
  ],
  certificate: "/certifications/Datavision.pdf",
},
   {
    role: "Social Worker & Coordinator",
    company: "Sahara Humanitarian Trust & NUST CEME Initiatives",
    type: "Self-employed & Part-time",
    location: "Nust Ceme",
    start: "Nov 2018",
    end: "Jun 2023",
    description: "Led and participated in multiple humanitarian efforts over 4+ years. Key initiatives included organizing winter clothes drives for college staff and the community, managing blood donation drives for deserving members, and coordinating the collection and distribution of books and study materials for newcomers to aid their studies.",
    skills: [
      "Project Coordination",
      "Community Outreach",
      "Volunteer Management",
      "Event Planning",
    ],
  },
  {
    role: "Marketing Team Member",
    company: "Infaq Pakistan",
    type: "Part-time",
    location: "Nust Ceme",
    start: "Jun 2020",
    end: "Jun 2023",
    description: "Contributed to the marketing strategies and campaigns for a non-profit organization focused on charitable causes, helping to increase outreach and engagement.",
    skills: [
      "Marketing",
      "Non-profit",
      "Outreach",
    ],
  },
  {
  role: "Nestership Intern",
  company: "Nestlé",
  type: "Internship",
  location: "Lahore District, Punjab, Pakistan · Remote",
  start: "May 2023",
  end: "May 2023",
  description:
    "Awarded a certificate for Interview Success. Developed and shared expert tips for acing job interviews, including thorough company research, practicing common questions, and projecting confidence.",
  skills: ["Interview Preparation", "Professional Development", "Research"],
  certificate: "/certifications/Nestle.jpg",
},
  {
    role: "Event Volunteer & Coordinator",
    company: "NUST Volunteers Club & National Engineering Robotics Competition (NERC)",
    type: "Seasonal/Volunteer",
    location: "NUST CEME",
    start: "Oct 2020",
    end: "Aug 2022",
    description: "Took on multiple volunteer roles: as a member collecting clothes for seasonal drives and as a key member of the decoration and organizing team for major engineering events like NERC and the Aero Outdoor Tournament.",
    skills: [
      "Event Management",
      "Teamwork",
      "Logistics Coordination",
    ],
  },
  {
    role: "Research Intern",
    company: "Robot Maker Lab",
    type: "Internship",
    location: "Nust ceme",
    start: "Aug 2021",
    end: "Jun 2022",
    description: "Focused on the design and development of robotic and automatic machinery, contributing directly to final year project work in a research and development environment.",
    skills: [
      "Research & Development (R&D)",
      "Robotics",
      "Mechanical Design",
      "Project Design",
    ],
  },
];

const Experience: FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-10 text-center">Experience</h1>
      <div className="space-y-8">
        {experiences.map((exp, idx) => (
          <div
            key={idx}
            id={exp.anchor}
            className="relative border-l-4 border-blue-500 pl-6 pb-8"
          >
            <div className="absolute -left-3 top-1 w-6 h-6 bg-blue-500 rounded-full"></div>
            <div className="bg-white shadow-md rounded-2xl p-6">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Briefcase size={20} />
                {exp.role}
              </h2>
              <p className="text-gray-600 font-medium">
                {exp.company}{exp.type && <> · {exp.type}</>}
              </p>
              <p className="text-gray-500 text-sm">{exp.location}</p>
              <p className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <Calendar size={16} />
                {exp.start} - {exp.end}
              </p>
              {exp.course && <p className="mt-3 text-sm text-gray-600"><span className="font-medium">Course:</span> {exp.course}</p>}
              {exp.certificateIssued && <p className="mt-1 text-sm text-gray-600"><span className="font-medium">Certificate Issued:</span> {exp.certificateIssued}</p>}
              <p className="mt-3 text-gray-700 leading-relaxed">
                {exp.description}
              </p>
              {exp.skills && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {exp.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
              {exp.certificateImage && (
                <div className="mt-4 flex justify-between items-center">
                  <a href={exp.certificateImage} target="_blank" rel="noopener noreferrer" aria-label={`${exp.role} Certificate`} className="w-20 h-20 md:w-24 md:h-24 bg-gray-200 rounded flex items-center justify-center overflow-hidden cursor-pointer">
                    <img src={exp.certificateImage} alt={`${exp.role} Certificate`} loading="lazy" className="w-full h-full object-cover" />
                  </a>
                </div>
              )}
              {exp.certificate && (
  <a
    href={exp.certificate}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block mt-3 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg shadow hover:bg-blue-700 transition"
  >
    View Certificate
  </a>
)}

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
