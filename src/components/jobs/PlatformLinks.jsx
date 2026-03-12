import { ExternalLink } from "lucide-react";

const PLATFORMS = [
  {
    name: "LinkedIn",
    color: "hover:border-blue-500/50 hover:bg-blue-500/5",
    textColor: "group-hover:text-blue-400",
    emoji: "💼",
    getUrl: (q) =>
      `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(q)}`,
    desc: "Professional network",
  },
  {
    name: "Naukri",
    color: "hover:border-orange-500/50 hover:bg-orange-500/5",
    textColor: "group-hover:text-orange-400",
    emoji: "🇮🇳",
    getUrl: (q) =>
      `https://www.naukri.com/${q.toLowerCase().replace(/ /g, "-")}-jobs`,
    desc: "India's #1 job site",
  },
  {
    name: "Internshala",
    color: "hover:border-teal-500/50 hover:bg-teal-500/5",
    textColor: "group-hover:text-teal-400",
    emoji: "🎓",
    getUrl: (q) =>
      `https://internshala.com/internships/${q
        .toLowerCase()
        .replace(/ /g, "-")}-internship`,
    desc: "Best for internships",
  },
  {
    name: "Indeed",
    color: "hover:border-purple-500/50 hover:bg-purple-500/5",
    textColor: "group-hover:text-purple-400",
    emoji: "🔍",
    getUrl: (q) =>
      `https://in.indeed.com/jobs?q=${encodeURIComponent(q)}`,
    desc: "Millions of jobs",
  },
  {
    name: "Wellfound",
    color: "hover:border-pink-500/50 hover:bg-pink-500/5",
    textColor: "group-hover:text-pink-400",
    emoji: "🚀",
    getUrl: (q) =>
      `https://wellfound.com/jobs?q=${encodeURIComponent(q)}`,
    desc: "Startup jobs",
  },
  {
    name: "Remotive",
    color: "hover:border-green-500/50 hover:bg-green-500/5",
    textColor: "group-hover:text-green-400",
    emoji: "🌍",
    getUrl: (q) =>
      `https://remotive.com/remote-jobs?search=${encodeURIComponent(q)}`,
    desc: "Remote only jobs",
  },
  {
    name: "The Muse",
    color: "hover:border-yellow-500/50 hover:bg-yellow-500/5",
    textColor: "group-hover:text-yellow-400",
    emoji: "✨",
    getUrl: (q) =>
      `https://www.themuse.com/search?q=${encodeURIComponent(q)}`,
    desc: "Culture-first jobs",
  },
  {
    name: "Adzuna",
    color: "hover:border-red-500/50 hover:bg-red-500/5",
    textColor: "group-hover:text-red-400",
    emoji: "📊",
    getUrl: (q) =>
      `https://www.adzuna.in/search?q=${encodeURIComponent(q)}`,
    desc: "Salary insights",
  },
];

export default function PlatformLinks({ searchQuery }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {PLATFORMS.map((p) => (
        
          <a key={p.name}
          href={p.getUrl(searchQuery || "developer")}
          target="_blank"
          rel="noreferrer"
          className={`group bg-card border border-border rounded-xl
            p-4 transition-all hover:-translate-y-1 ${p.color}`}
        >
          <div className="text-2xl mb-2">{p.emoji}</div>
          <p className={`text-sm font-semibold transition-colors
            ${p.textColor}`}>
            {p.name}
          </p>
          <p className="text-xs text-muted mt-0.5">{p.desc}</p>
          <div className="flex items-center gap-1 mt-2
            text-xs text-muted opacity-0 group-hover:opacity-100
            transition-opacity">
            <ExternalLink size={10} /> Open
          </div>
        </a>
      ))}
    </div>
  );
}