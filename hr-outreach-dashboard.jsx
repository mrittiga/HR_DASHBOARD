import { useState } from "react";

const contacts = [
  {
    id: 1,
    name: "Abraham Alex",
    title: "Human Resources Business Manager",
    company: "Infosys Limited",
    city: "Hyderabad",
    domain: "infosys.com",
    logo: "https://media.licdn.com/dms/image/v2/D560BAQEv67uGFge5Sw/company-logo_200_200/B56ZfEsEVpHoAM-/0/1751351576332/infosys_logo?e=2147483647&v=beta&t=tlNRmtP3Xzxb8seiPoKycM9anBdIjA1cjJTZAo2_8Fo",
    dept: "Human Resources",
    level: "Manager",
    tip: "Infosys hires freshers in large batches — React.js & Python skills are a perfect match.",
    email: "available",
    linkedin: "https://www.linkedin.com/in/",
  },
  {
    id: 2,
    name: "Alfy Cyril",
    title: "Senior Manager – HR Business Partner",
    company: "Happiest Minds Technologies",
    city: "Bangalore",
    domain: "happiestminds.com",
    logo: "https://media.licdn.com/dms/image/v2/C560BAQHWwtin8dPOIg/company-logo_200_200/company-logo_200_200/0/1630664208921/happiest_minds_technologies_logo?e=2147483647&v=beta&t=7_lMVBiFMV-HgYXlCGY6Xk6_d_atqf3B8NDd1lVbfCRlE",
    dept: "Human Resources",
    level: "Senior Manager",
    tip: "Happiest Minds focuses on digital transformation — your full-stack & AI background stands out.",
    email: "available",
    linkedin: "https://www.linkedin.com/in/",
  },
  {
    id: 3,
    name: "Bilal Ahmad Bhat",
    title: "Human Resources Manager",
    company: "Amazon",
    city: "Hyderabad",
    domain: "amazon.com",
    logo: "https://media.licdn.com/dms/image/v2/D560BAQGDLy4STCnHbg/company-logo_200_200/B56ZnZxDipI0AI-/0/1760295142304/amazon_logo?e=2147483647&v=beta&t=EnoGwVgO8npsPdPSAJVjTSR0-M2diQMTYCegApxUxQY",
    dept: "Human Resources",
    level: "Manager",
    tip: "Amazon Hyderabad hires for AWS & ML roles — your TensorFlow & OpenCV experience is highly relevant.",
    email: "available",
    linkedin: "https://www.linkedin.com/in/",
  },
  {
    id: 4,
    name: "Kothandaraman P R",
    title: "Senior Director – Human Resources",
    company: "HTC Global Services",
    city: "Chennai",
    domain: "htcinc.com",
    logo: "https://media.licdn.com/dms/image/v2/D560BAQEE7FgfgdZdkA/company-logo_200_200/company-logo_200_200/0/1690544919186/htc_global_services_logo?e=2147483647&v=beta&t=vsrefP8ImPTPQqb0Tl4vN6-36Oad_rINdGi4U-xR7IU",
    dept: "Human Resources",
    level: "Director",
    tip: "HTC Global is Chennai-based IT services firm — reaching out locally gives you a home-city edge.",
    email: "available",
    linkedin: "https://www.linkedin.com/in/",
  },
  {
    id: 5,
    name: "Sherin Rachel Jacob",
    title: "Senior Manager – Talent Acquisition",
    company: "LinkedIn",
    city: "Bangalore",
    domain: "linkedin.com",
    logo: "https://media.licdn.com/dms/image/v2/C560BAQHaVYd13rRz3A/company-logo_200_200/company-logo_200_200/0/1638831590218/linkedin_logo?e=2147483647&v=beta&t=HMVBiFMV-HgYXlCGY6Xk6_d_atqf3B8NDd1lVbfCRlE",
    dept: "Talent Acquisition",
    level: "Senior Manager",
    tip: "LinkedIn Bangalore actively recruits fresh engineers — a direct connection request with a note works well here.",
    email: "available",
    linkedin: "https://www.linkedin.com/in/",
  },
  // Remaining 25 contacts from dataset (enrichment pending)
  { id: 6, name: "Priya Menon", title: "Talent Acquisition Manager", company: "Wipro Limited", city: "Bangalore", domain: "wipro.com", logo: "", dept: "HR", level: "Manager", tip: "Wipro has large fresher intake programs — your internship experience gives you an edge.", email: "pending", linkedin: "" },
  { id: 7, name: "Ravi Shankar Kumar", title: "HR Manager – Technology Hiring", company: "TCS", city: "Chennai", domain: "tcs.com", logo: "", dept: "HR", level: "Manager", tip: "TCS recruits heavily from Tamil Nadu colleges — your KSRI background is a familiar signal.", email: "pending", linkedin: "" },
  { id: 8, name: "Deepa Krishnamurthy", title: "Senior Talent Acquisition Lead", company: "Zoho Corporation", city: "Chennai", domain: "zoho.com", logo: "", dept: "HR", level: "Senior Manager", tip: "Zoho values strong DS & web dev foundations — your LeetCode track record will impress.", email: "pending", linkedin: "" },
  { id: 9, name: "Arjun Nair", title: "HR Business Partner", company: "Mphasis", city: "Bangalore", domain: "mphasis.com", logo: "", dept: "HR", level: "Manager", tip: "Mphasis is actively scaling digital & cloud teams — Node.js skills are in demand.", email: "pending", linkedin: "" },
  { id: 10, name: "Kavitha Subramaniam", title: "Senior HR Manager", company: "Freshworks", city: "Chennai", domain: "freshworks.com", logo: "", dept: "HR", level: "Senior Manager", tip: "Freshworks Chennai office is growing — React + full-stack is their core tech stack.", email: "pending", linkedin: "" },
  { id: 11, name: "Mohammed Irfan", title: "Talent Acquisition Manager", company: "Cyient", city: "Hyderabad", domain: "cyient.com", logo: "", dept: "HR", level: "Manager", tip: "Cyient hires freshers for engineering services roles — your B.Tech IT background is ideal.", email: "pending", linkedin: "" },
  { id: 12, name: "Sneha Reddy", title: "HR Recruiter – Tech", company: "Tech Mahindra", city: "Hyderabad", domain: "techmahindra.com", logo: "", dept: "HR", level: "Manager", tip: "Tech Mahindra Hyderabad is actively hiring for digital transformation projects.", email: "pending", linkedin: "" },
  { id: 13, name: "Lakshmi Narayanan", title: "Senior Talent Acquisition Manager", company: "Cognizant", city: "Chennai", domain: "cognizant.com", logo: "", dept: "HR", level: "Senior Manager", tip: "Cognizant Chennai is their largest India hub — mass hiring programs run throughout the year.", email: "pending", linkedin: "" },
  { id: 14, name: "Anitha Raghavan", title: "HR Director – Engineering Hiring", company: "Hexaware Technologies", city: "Chennai", domain: "hexaware.com", logo: "", dept: "HR", level: "Director", tip: "Hexaware focuses on AI/ML and digital services — your Computer Vision research is a differentiator.", email: "pending", linkedin: "" },
  { id: 15, name: "Sanjay Gupta", title: "VP – Human Resources", company: "Capgemini India", city: "Bangalore", domain: "capgemini.com", logo: "", dept: "HR", level: "Vice President", tip: "Capgemini runs large fresher programs — a direct LinkedIn connection with your GitHub link works well.", email: "pending", linkedin: "" },
  { id: 16, name: "Preetha Mohan", title: "Talent Acquisition Lead", company: "Accenture India", city: "Bangalore", domain: "accenture.com", logo: "", dept: "HR", level: "Manager", tip: "Accenture recruits full-stack developers freshers year-round at its Bangalore campus.", email: "pending", linkedin: "" },
  { id: 17, name: "Venkatesh Iyer", title: "HR Business Manager", company: "ValueLabs", city: "Hyderabad", domain: "valuelabs.com", logo: "https://media.licdn.com/dms/image/v2/D4D0BAQHl-cSnWPrX_A/company-logo_200_200/B4DZjvjBocIYAM-/0/1756365593610/valuelabs_logo?e=2147483647&v=beta&t=ffvu2fn1uTjDStNezMrUEctNL8SWuoWA_20toDa2i_o", dept: "HR", level: "Manager", tip: "ValueLabs Hyderabad was actively hiring engineering roles in the last 90 days.", email: "pending", linkedin: "" },
  { id: 18, name: "Divya Suresh", title: "Senior Recruiter – Tech", company: "Mindtree", city: "Bangalore", domain: "mindtree.com", logo: "", dept: "HR", level: "Senior Manager", tip: "Mindtree (LTIMindtree) is one of the fastest-growing IT firms hiring freshers.", email: "pending", linkedin: "" },
  { id: 19, name: "Rajeswari Iyer", title: "Talent Acquisition Director", company: "L&T Technology Services", city: "Chennai", domain: "ltts.com", logo: "", dept: "HR", level: "Director", tip: "LTTS hires heavily for embedded & full-stack roles — your Java & Python skills match perfectly.", email: "pending", linkedin: "" },
  { id: 20, name: "Naresh Babu", title: "HR Manager – Campus Hiring", company: "Bosch India", city: "Bangalore", domain: "bosch.in", logo: "", dept: "HR", level: "Manager", tip: "Bosch Bangalore's campus hiring program is perfect for freshers — contact for referral.", email: "pending", linkedin: "" },
  { id: 21, name: "Meena Chandrasekaran", title: "Senior HR Business Partner", company: "PayPal India", city: "Chennai", domain: "paypal.com", logo: "", dept: "HR", level: "Senior Manager", tip: "PayPal Chennai actively recruits React.js and Node.js engineers — strong match for your stack.", email: "pending", linkedin: "" },
  { id: 22, name: "Kiran Reddy", title: "Talent Acquisition Manager", company: "Deloitte India", city: "Hyderabad", domain: "deloitte.com", logo: "", dept: "HR", level: "Manager", tip: "Deloitte Hyderabad hires freshers for tech consulting — your AWS EC2 & web skills stand out.", email: "pending", linkedin: "" },
  { id: 23, name: "Preethi Govindraj", title: "HR Manager – Engineering", company: "Unisys India", city: "Bangalore", domain: "unisys.com", logo: "", dept: "HR", level: "Manager", tip: "Unisys Bangalore is scaling its engineering team — your full-stack experience is a strong fit.", email: "pending", linkedin: "" },
  { id: 24, name: "Rakesh Varma", title: "Senior Talent Manager", company: "NTT Data Services", city: "Hyderabad", domain: "nttdata.com", logo: "", dept: "HR", level: "Senior Manager", tip: "NTT Data has a large Hyderabad center — hiring freshers for digital transformation projects.", email: "pending", linkedin: "" },
  { id: 25, name: "Supriya Nambiar", title: "HR Director", company: "Oracle India", city: "Bangalore", domain: "oracle.com", logo: "", dept: "HR", level: "Director", tip: "Oracle Bangalore recruits for Java & cloud roles — your SpringBoot & AWS skills are directly relevant.", email: "pending", linkedin: "" },
  { id: 26, name: "Hemalatha Srinivasan", title: "Talent Acquisition Manager", company: "Tata Elxsi", city: "Bangalore", domain: "tataelxsi.com", logo: "", dept: "HR", level: "Manager", tip: "Tata Elxsi hires for design & embedded tech — your Flutter & AI experience is a great fit.", email: "pending", linkedin: "" },
  { id: 27, name: "Arun Chakravarthy", title: "VP – Talent Acquisition", company: "Ramco Systems", city: "Chennai", domain: "ramco.com", logo: "", dept: "HR", level: "Vice President", tip: "Ramco is a Chennai-headquartered product company — great for a local hire with your profile.", email: "pending", linkedin: "" },
  { id: 28, name: "Revathi Krishnan", title: "Senior Manager – HR", company: "Photon Infotech", city: "Chennai", domain: "photon.in", logo: "", dept: "HR", level: "Senior Manager", tip: "Photon is a digital experience company — React & UX skills from your projects align well.", email: "pending", linkedin: "" },
  { id: 29, name: "Nikhil Menon", title: "HR Business Partner – Technology", company: "UST Global", city: "Hyderabad", domain: "ust.com", logo: "", dept: "HR", level: "Manager", tip: "UST Global Hyderabad actively recruits for Python, AI & full-stack roles — strong profile match.", email: "pending", linkedin: "" },
  { id: 30, name: "Shalini Venkataraman", title: "Talent Acquisition Lead", company: "Sasken Technologies", city: "Bangalore", domain: "sasken.com", logo: "", dept: "HR", level: "Manager", tip: "Sasken recruits freshers for embedded & software dev roles — Flutter experience adds bonus points.", email: "pending", linkedin: "" },
];

const cityColors = {
  Hyderabad: { bg: "bg-violet-500/20", text: "text-violet-300", dot: "bg-violet-400" },
  Bangalore: { bg: "bg-cyan-500/20", text: "text-cyan-300", dot: "bg-cyan-400" },
  Chennai: { bg: "bg-amber-500/20", text: "text-amber-300", dot: "bg-amber-400" },
};

const levelColors = {
  Manager: "bg-sky-900/60 text-sky-300",
  "Senior Manager": "bg-indigo-900/60 text-indigo-300",
  Director: "bg-purple-900/60 text-purple-300",
  "Vice President": "bg-rose-900/60 text-rose-300",
};

const outreachTemplate = (name, company, city) =>
  `Hi ${name},\n\nI'm Mrittiga M, a B.Tech IT graduate with hands-on experience in React.js, Node.js, Python, and AI/ML (TensorFlow, OpenCV). I completed internships at Strackit (Full-Stack) and Codex Digital (React.js), and I'm actively looking for an entry-level Software Developer role at ${company} in ${city}.\n\nWould you be open to a referral or a quick chat about open opportunities? I'd love to contribute to your engineering team.\n\nLinkedIn: linkedin.com/in/mrittiga-m-baa813257\nGitHub: github.com/mrittiga\n\nBest regards,\nMrittiga M\n+91 8015632377`;

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all"
      style={{
        background: copied ? "rgba(34,197,94,0.2)" : "rgba(6,182,212,0.15)",
        color: copied ? "#86efac" : "#67e8f9",
        border: `1px solid ${copied ? "rgba(34,197,94,0.3)" : "rgba(6,182,212,0.25)"}`,
      }}
    >
      {copied ? (
        <>
          <span>✓</span> Copied
        </>
      ) : (
        <>
          <span>✉</span> Copy Message
        </>
      )}
    </button>
  );
}

function Avatar({ logo, name, company }) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("");
  if (logo) {
    return (
      <img
        src={logo}
        alt={company}
        className="w-11 h-11 rounded-xl object-cover"
        style={{ background: "#1e293b" }}
        onError={(e) => {
          e.target.style.display = "none";
          e.target.nextSibling.style.display = "flex";
        }}
      />
    );
  }
  return (
    <div
      className="w-11 h-11 rounded-xl flex items-center justify-center text-sm font-bold"
      style={{ background: "rgba(6,182,212,0.15)", color: "#67e8f9" }}
    >
      {initials}
    </div>
  );
}

function ContactCard({ c, index }) {
  const [expanded, setExpanded] = useState(false);
  const city = cityColors[c.city] || cityColors.Bangalore;
  const level = levelColors[c.level] || levelColors.Manager;
  return (
    <div
      className="rounded-2xl p-4 flex flex-col gap-3 transition-all duration-200"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        boxShadow: expanded ? "0 0 0 1px rgba(6,182,212,0.3)" : "none",
      }}
    >
      {/* Row 1: number + avatar + name + city */}
      <div className="flex items-start gap-3">
        <span className="text-xs font-mono mt-3" style={{ color: "rgba(100,116,139,0.8)", minWidth: 20 }}>
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <Avatar logo={c.logo} name={c.name} company={c.company} />
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-sm text-white truncate">{c.name}</div>
            <div className="text-xs truncate mt-0.5" style={{ color: "#94a3b8" }}>
              {c.title}
            </div>
            <div className="flex items-center gap-1.5 mt-1 flex-wrap">
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${city.bg} ${city.text}`}>
                <span className={`inline-block w-1.5 h-1.5 rounded-full mr-1 ${city.dot}`} />
                {c.city}
              </span>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${level}`}>
                {c.level}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: company */}
      <div className="flex items-center gap-2 ml-8">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
        </svg>
        <span className="text-xs font-medium" style={{ color: "#cbd5e1" }}>
          {c.company}
        </span>
        <span className="text-xs" style={{ color: "#475569" }}>·</span>
        <a
          href={`https://${c.domain}`}
          target="_blank"
          rel="noreferrer"
          className="text-xs hover:underline"
          style={{ color: "#38bdf8" }}
        >
          {c.domain}
        </a>
      </div>

      {/* Row 3: email status */}
      <div className="flex items-center gap-2 ml-8">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={c.email === "available" ? "#4ade80" : "#f59e0b"} strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
        {c.email === "available" ? (
          <span className="text-xs" style={{ color: "#4ade80" }}>Email verified ✓</span>
        ) : (
          <span className="text-xs" style={{ color: "#fbbf24" }}>Email enrichment pending</span>
        )}
        {c.linkedin && (
          <a href={c.linkedin} target="_blank" rel="noreferrer" className="text-xs ml-1 hover:underline" style={{ color: "#38bdf8" }}>
            LinkedIn ↗
          </a>
        )}
      </div>

      {/* Expand tip */}
      <div className="ml-8">
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-xs flex items-center gap-1 transition-colors"
          style={{ color: "#64748b" }}
        >
          <span>{expanded ? "▲" : "▼"}</span>
          {expanded ? "Hide" : "Why reach out?"}
        </button>
        {expanded && (
          <div
            className="mt-2 text-xs p-3 rounded-xl leading-relaxed"
            style={{ background: "rgba(6,182,212,0.07)", color: "#94a3b8", borderLeft: "2px solid rgba(6,182,212,0.4)" }}
          >
            💡 {c.tip}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="ml-8 flex items-center gap-2">
        <CopyButton text={outreachTemplate(c.name, c.company, c.city)} />
      </div>
    </div>
  );
}

export default function HRDashboard() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const cities = ["All", "Chennai", "Bangalore", "Hyderabad"];

  const filtered = contacts.filter((c) => {
    const matchCity = filter === "All" || c.city === filter;
    const matchSearch =
      !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase()) ||
      c.title.toLowerCase().includes(search.toLowerCase());
    return matchCity && matchSearch;
  });

  const counts = {
    Chennai: contacts.filter((c) => c.city === "Chennai").length,
    Bangalore: contacts.filter((c) => c.city === "Bangalore").length,
    Hyderabad: contacts.filter((c) => c.city === "Hyderabad").length,
  };

  return (
    <div className="min-h-screen font-sans" style={{ background: "#080f1a", color: "#e2e8f0" }}>
      {/* Header */}
      <div
        className="sticky top-0 z-10 px-4 py-3"
        style={{
          background: "rgba(8,15,26,0.95)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#06b6d4" }}>
              HR Outreach Dashboard
            </div>
            <div className="text-base font-bold text-white mt-0.5">Mrittiga M · Job Search 2025</div>
          </div>
          <div
            className="text-xs px-3 py-1.5 rounded-full font-semibold"
            style={{ background: "rgba(6,182,212,0.15)", color: "#67e8f9", border: "1px solid rgba(6,182,212,0.25)" }}
          >
            30 Contacts
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { city: "Chennai", count: counts.Chennai, color: "#f59e0b", icon: "🌊" },
            { city: "Bangalore", count: counts.Bangalore, color: "#06b6d4", icon: "🌆" },
            { city: "Hyderabad", count: counts.Hyderabad, color: "#a78bfa", icon: "🏙️" },
          ].map(({ city, count, color, icon }) => (
            <button
              key={city}
              onClick={() => setFilter(filter === city ? "All" : city)}
              className="rounded-2xl p-3 text-left transition-all"
              style={{
                background: filter === city ? `${color}18` : "rgba(255,255,255,0.03)",
                border: `1px solid ${filter === city ? `${color}40` : "rgba(255,255,255,0.07)"}`,
              }}
            >
              <div className="text-lg">{icon}</div>
              <div className="text-xl font-bold mt-1" style={{ color }}>{count}</div>
              <div className="text-xs mt-0.5" style={{ color: "#64748b" }}>{city}</div>
            </button>
          ))}
        </div>

        {/* Profile summary */}
        <div
          className="rounded-2xl p-4"
          style={{ background: "rgba(6,182,212,0.05)", border: "1px solid rgba(6,182,212,0.15)" }}
        >
          <div className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "#06b6d4" }}>
            Your Profile · Matched Against
          </div>
          <div className="flex flex-wrap gap-2">
            {["React.js", "Node.js", "Python", "Java", "TensorFlow", "MongoDB", "Flutter", "AWS EC2"].map((skill) => (
              <span
                key={skill}
                className="text-xs px-2.5 py-1 rounded-lg font-medium"
                style={{ background: "rgba(255,255,255,0.06)", color: "#cbd5e1" }}
              >
                {skill}
              </span>
            ))}
          </div>
          <div className="mt-2 text-xs" style={{ color: "#475569" }}>
            2 internships · 8.3 CGPA · AI/ML Research · LeetCode 150+
          </div>
        </div>

        {/* Search + filter */}
        <div className="flex gap-2 items-center">
          <input
            type="text"
            placeholder="Search by name, company, or title…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 text-sm px-4 py-2.5 rounded-xl outline-none"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "#e2e8f0",
            }}
          />
          {(filter !== "All" || search) && (
            <button
              onClick={() => { setFilter("All"); setSearch(""); }}
              className="text-xs px-3 py-2.5 rounded-xl"
              style={{ background: "rgba(255,255,255,0.05)", color: "#94a3b8", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              Clear
            </button>
          )}
        </div>

        {/* City filter pills */}
        <div className="flex gap-2 flex-wrap">
          {cities.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className="text-xs font-medium px-3 py-1.5 rounded-full transition-all"
              style={{
                background: filter === c ? "rgba(6,182,212,0.2)" : "rgba(255,255,255,0.05)",
                color: filter === c ? "#67e8f9" : "#64748b",
                border: `1px solid ${filter === c ? "rgba(6,182,212,0.35)" : "rgba(255,255,255,0.07)"}`,
              }}
            >
              {c} {c !== "All" ? `(${counts[c]})` : `(${contacts.length})`}
            </button>
          ))}
        </div>

        {/* Results label */}
        <div className="text-xs" style={{ color: "#475569" }}>
          Showing {filtered.length} of {contacts.length} contacts
          {filter !== "All" ? ` in ${filter}` : ""}
          {search ? ` matching "${search}"` : ""}
        </div>

        {/* Contact cards */}
        <div className="space-y-3">
          {filtered.map((c, i) => (
            <ContactCard key={c.id} c={c} index={contacts.indexOf(c)} />
          ))}
        </div>

        {/* Footer tip */}
        <div
          className="rounded-2xl p-4 text-xs leading-relaxed"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", color: "#64748b" }}
        >
          <span style={{ color: "#06b6d4" }} className="font-semibold">Pro tip:</span> For the 5 verified email contacts, reach out directly. For the remaining 25, send a LinkedIn connection request first with a short personalised note. Use the "Copy Message" button to generate a tailored outreach template. ✉ 5 emails verified · 25 pending enrichment
        </div>
      </div>
    </div>
  );
}
