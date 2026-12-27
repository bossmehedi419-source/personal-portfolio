"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Award, BookOpen, BriefcaseBusiness,
  GraduationCap, Mail, Menu, Moon, Sun, X, ExternalLink,
  FlaskConical, HeartHandshake, Globe, Users, MapPin, Mail as MailIcon,
} from "lucide-react";
import { SiGithub, SiFacebook, SiX } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
const research = [
  {
    title: "Artificial Intelligence, Financial Inclusion, and Economic Development: Evidence from a Global Panel of 151 Countries",
    role: "Corresponding author",
    journal: "Journal of Economic and Business Studies · 2026",
    summary: "A 151-country panel study examining links between AI readiness, financial inclusion, and economic development; reports a 2.6% increase in GDP per capita associated with AI readiness.",
    metric: "151 countries · +2.6% GDP per capita",
    href: "https://www.pubtexto.com/journals/journal-of-economic-and-business-studies/fulltext/artificial-intelligence-financial-inclusion-and-economic-development-evidence-from-a-global-panel-of-151-countries",
  },
  {
    title: "Federated Learning with Explainable AI for Privacy-Preserving Skin Cancer Detection: A Multi-Institutional Study",
    role: "Second author",
    journal: "Global Journal of Clinical and Cosmetic Dermatology · 2026",
    summary: "FedXAI-Skin explores explainable federated learning for privacy-preserving skin cancer detection across institutions.",
    metric: "94.71% accuracy · 96.2% melanoma sensitivity",
    href: "https://www.pubtexto.com/journals/global-journal-of-clinical-and-cosmetic-dermatology/fulltext/federated-learning-with-explainable-artificial-intelligence-for-privacypreserving-skin-cancer-detection-a-multiinstitutional-study",
  },
  {
    title: "A Reproducible and Explainable Machine Learning Framework for Post-2023 Dengue Early Warning in Bangladesh",
    role: "Corresponding author",
    journal: "International Journal of Epidemiology and Health Sciences · 2026",
    summary: "A dengue forecasting framework using XGBoost and SHAP to support explainable early-warning analysis in Bangladesh.",
    metric: "XGBoost R² = 0.912",
    href: "https://www.ijehs.com/article_735508.html",
  },
  {
    title: "Explainable AI-Based Financial Fraud Detection Using Big Data Analytics: A Transparent and Adaptive Machine Learning Framework",
    role: "Corresponding author",
    journal: "Corpus Scientific Journal of Multidisciplinary and Innovation · 2026",
    summary: "An explainable fraud-detection framework using 120,000 synthetic transactions and drift-aware retraining.",
    metric: "PR-AUC improved from 0.263 to 0.361",
    href: "https://cspublisher.com/article/Explainable-AI-Based-Financial-Fraud-Detection-Using-Big-Data-Analytics-A-Transparent-and-Adaptive-Machine-Learning-Framework",
  },
];

const experience = [
  { role: "Founder & Academic Mentor", org: "Digonto Pathsala & Friendly Computer", type: "Work · Education", period: "Grades 10–12, Post-HS", text: "Founded a local coaching and computer-training platform; teach 200+ students, supervise five teachers, and mentor learners in Chemistry, Mathematics, and computing.", link: "https://www.facebook.com/dpandfctc", label: "Facebook" },
  { role: "Project Lead & AI System Architect", org: "EdiSmart — AI Traffic Counting & Monitoring", type: "Technology project", period: "Grades 11–12", text: "Developed a YOLO-based computer-vision workflow using 16,000+ Bangladeshi road images for vehicle classification, traffic counting, and class-wise IN/OUT analytics.", link: "https://drive.google.com/file/d/1if7Zr6x4w3TvqQpBnMgcA5fYyk6FpLNW/view?usp=drive_link", label: "Watch demo" },
  { role: "Independent AI/ML Researcher", org: "Peer-reviewed journals", type: "Research", period: "Post-HS", text: "Published four AI/ML papers across healthcare, finance, economics, and public-health forecasting; three as corresponding author and one as second author.", link: "#research", label: "View research" },
  { role: "Founder & President", org: "Science & Programming Clubs · APBN Public School & College", type: "Leadership", period: "Grades 11–12", text: "Founded the school's first programming and physics clubs, recruited 250+ members, hosted university professors, and captained a team placing in the national Physics Competition's top 10%.", link: "https://www.4apbnpsc.edu.bd/science-club", label: "Club website" },
  { role: "Founder & Content Director", org: "Learn & Teach", type: "Education media", period: "Grades 8–12, Post-HS", text: "Built an online educational platform producing English-learning videos and academic resources, reaching 25M+ views and a 55K+ Facebook community.", link: "https://www.facebook.com/profile.php?id=100083063512569", label: "Facebook" },
  { role: "Student Research Assistant", org: "Pundra University of Science & Technology · CSE", type: "Research experience", period: "Grade 12", text: "Worked on Bengali healthcare NLP models, mapping 9,165 patient symptom records to 65 disease diagnoses under Lecturer Sahela Rahman." },
  { role: "Founder & Chief Executive Director", org: "Speed Spark", type: "Community service", period: "Grades 9–12, Post-HS", text: "Lead a youth wellbeing initiative with 30 volunteers and 135 school ambassadors, reaching 4,000+ students through wellbeing activities and programs.", link: "https://www.facebook.com/profile.php?id=61580711261928", label: "Facebook" },
  { role: "Finance & Operations Intern", org: "BRAC Microfinance", type: "Internship", period: "Grades 10–11", text: "Supported borrower-record analysis, repayment monitoring, financial dashboards, and portfolio reporting across microfinance operations." },
  { role: "Co-Founder & Chief Financial Officer", org: "Manab Kallyan Cooperative Society", type: "Community development", period: "Grades 11–12, Post-HS", text: "Co-founded a lending cooperative and contributed to its two-branch operations, financial management, lending-risk monitoring, and borrower services." },
  { role: "Lead Organizer", org: "Zero Olympiad", type: "Event leadership", period: "Grade 12, Post-HS", text: "Led 75 volunteers, secured corporate sponsorships, and brought 500+ students together for workshops and academic competitions." },
];

const awards = [
  ["Special Honor", "Qualification Round · International Computer Science Competition", "International"],
  ["Bronze Award", "Queen's Commonwealth Essay Competition · Royal Commonwealth Society", "International"],
  ["National Champion & Top Scorer", "ICT Olympiad Bangladesh · Top 0.04% among 2,500+ participants", "National"],
  ["Third Place", "Senior Project · 47th National Science & Technology Fair, District Level", "Regional"],
  ["Full Scholarship Recipient", "Global Health Leaders Conference · Johns Hopkins University", "International"],
  ["Second Best Speaker & Finalist", "Regional Parliamentary Debate Championship · 120+ debaters", "Regional"],
  ["Best Event Organizer of the Year", "Principal's Student Leadership & Service Award", "School"],
];

const training = [
  { name: "CS50x: Introduction to Computer Science", org: "Harvard University", href: "https://certificates.cs50.io/326a5364-5556-472b-a3a4-9a408144325e.pdf?size=letter" },
  { name: "Introduction to Prompt Engineering", org: "edX · AI0131EN", href: "https://courses.edx.org/certificates/9974616849fb4d989546be7515655fd7" },
  { name: "Waste Management and Critical Raw Materials", org: "edX · WMCRM1x", href: "https://courses.edx.org/certificates/fb35946aac484bc7905c60b12490b74f" },
  { name: "AI and Cybersecurity Essentials", org: "National Cyber Security Agency · Score 100", image: "/mehedi/cybersecurity-certificate.webp" },
  { name: "Aspire Leaders Program", org: "Aspire Institute · Global Cohort 3, 2026" },
  { name: "Code in Place", org: "Stanford University · Selected participant" },
  { name: "The Knowledge Society", org: "Global innovation program · Participant" },
  { name: "NASA GLOBE Program", org: "Citizen Science participation" },
  { name: "World Invention Competition & Exhibition 2026", org: "Shortlisted Campus Ambassador · Bangladesh National Round" },
  { name: "ICT Olympiad Bangladesh", org: "Campus Ambassador" },
  { name: "International MUN", org: "Campus Ambassador Internship · Batch MV" },
];

const skills = ["Python Programming", "C / C++", "Data Analysis", "Computer Vision (OpenCV)", "Statistical Analysis", "Data Visualization", "Data Preprocessing", "Git & GitHub", "Microsoft Excel", "Research Methodology"];

function SectionHeading({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{desc && <p>{desc}</p>}</div>;
}

export default function Home() {
  const [dark, setDark] = useState(true);
  const [menu, setMenu] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [activeCertificate, setActiveCertificate] = useState<null | { title: string; src: string }>(null);
  useEffect(() => { document.documentElement.dataset.theme = dark ? "dark" : "light"; }, [dark]);
  useEffect(() => {
    const timer = window.setTimeout(() => setShowIntro(false), 2500);
    return () => window.clearTimeout(timer);
  }, []);
  const nav = [["About", "about"], ["Research", "research"], ["Projects", "projects"], ["Experience", "experience"], ["Honors", "honors"], ["Training", "training"], ["Skills", "skills"], ["Contact", "contact"]];

  return (
    <main className="site-shell">
      <AnimatePresence>
        {showIntro && <motion.div className="intro-overlay" initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .7 }}>
          <motion.div className="intro-content" initial={{ opacity: 0, y: 24, scale: .94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .8, ease: "easeOut" }}>
            <div className="intro-photo"><Image src="/mehedi/profile-original.webp" alt="MD Mehedi Hasan" width={832} height={1216} priority /></div>
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35, duration: .6 }}>Hi, I’m <span>Mehedi</span></motion.p>
            <small>MD MEHEDI HASAN · AI RESEARCHER & BUILDER</small>
          </motion.div>
          <div className="intro-progress"><span /></div>
        </motion.div>}
      </AnimatePresence>
      <header className="topbar">
        <a className="brand" href="#home"><span className="brand-mark">MH</span><span>MD MEHEDI HASAN</span></a>
        <nav className={menu ? "nav-links open" : "nav-links"}>
          {nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>)}
        </nav>
        <div className="nav-actions">
          <button className="icon-button" aria-label="Toggle theme" onClick={() => setDark(!dark)}>{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
          <a className="resume-button" href="mailto:boss.mehedi419@gmail.com?subject=Resume%20request">Request CV <ArrowUpRight size={15} /></a>
          <button className="icon-button mobile-menu" aria-label="Toggle menu" onClick={() => setMenu(!menu)}>{menu ? <X size={19} /> : <Menu size={19} />}</button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="status-pill"><span /> AI Researcher <i>·</i> Aspiring Tech Entrepreneur</div>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>Curiosity into <span>impact.</span></motion.h1>
          <p className="hero-lead">I’m MD MEHEDI HASAN, a student researcher and builder exploring how AI, data, and technology can solve meaningful problems.</p>
          <div className="hero-cta"><a className="primary-button" href="#research">Explore my work <ArrowUpRight size={16} /></a><a className="secondary-button" href="#contact"><Mail size={16} /> Get in touch</a></div>
          <div className="hero-stats">
            <div><strong>04</strong><span>Research papers</span></div><div><strong>10+</strong><span>Leadership & work roles</span></div><div><strong>20+</strong><span>Honors &amp; Awards</span></div>
          </div>
        </div>
        <div className="hero-visual"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-glow" /><div className="photo-frame"><Image src="/mehedi/profile-original.webp" alt="MD Mehedi Hasan wearing a black suit" width={832} height={1216} priority /></div><div className="floating-note"><span className="note-dot" /> Based in Bogura, Bangladesh</div></div>
        <a className="scroll-cue" href="#about"><ArrowDown size={15} /> Scroll to explore</a>
      </section>

      <section className="about section-wrap" id="about">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Research-minded. Builder at heart." desc="My work sits at the intersection of artificial intelligence, applied research, education, and community-led initiatives." />
        <div className="about-grid">
          <div className="about-text">
            <p>I am a Bangladeshi student with a strong interest in computer science, AI, and data science. Alongside independent research, I have built technology projects and education initiatives that connect technical problem-solving with everyday needs.</p>
            <p>From experimenting with computer vision for traffic monitoring to supporting learners through community education, I enjoy turning ideas into practical work and learning through collaboration.</p>
            <div className="social-row">
              <a href="https://www.linkedin.com/in/md-mehedi-hasan-00b69a325/" target="_blank" rel="noreferrer"><FaLinkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a>
              <a href="https://github.com/bossmehedi419-source" target="_blank" rel="noreferrer"><SiGithub size={16} /> GitHub <ArrowUpRight size={13} /></a>
              <a href="https://orcid.org/0009-0000-2084-1235" target="_blank" rel="noreferrer"><Globe size={16} /> ORCID <ArrowUpRight size={13} /></a>
            </div>
          </div>
          <div className="education-card">
            <div className="card-icon"><GraduationCap size={20} /></div>
            <span className="eyebrow">EDUCATION · VIEW OFFICIAL CERTIFICATES</span>
            <button className="education-entry" onClick={() => setActiveCertificate({ title: "Higher Secondary Certificate (HSC) · 2025", src: "/certificates/HSC-Certificate.pdf" })}>
              <span className="education-entry-top"><strong>Higher Secondary Certificate</strong><span>VIEW CERTIFICATE ↗</span></span>
              <p>Armed Police Battalion Public School &amp; College, Bogura · Science</p>
              <span className="edu-meta"><span>HSC · 2025</span><strong>GPA 4.75 / 5.00</strong></span>
            </button>
            <div className="edu-divider" />
            <button className="education-entry" onClick={() => setActiveCertificate({ title: "Secondary School Certificate (SSC) · 2023", src: "/certificates/SSC-Certificate.pdf" })}>
              <span className="education-entry-top"><strong>Secondary School Certificate</strong><span>VIEW CERTIFICATE ↗</span></span>
              <p>Amtoli Model School · Science</p>
              <span className="edu-meta"><span>SSC · 2023</span><strong>GPA 5.00 / 5.00</strong></span>
            </button>
            <p className="course-note">Relevant subjects: Physics, Chemistry, Biology, Higher Mathematics, ICT, English, and Bangla.</p>
          </div>
        </div>
      </section>

      <section className="section-wrap research-section" id="research"><SectionHeading eyebrow="SELECTED PUBLICATIONS · 2026" title="Research & publications" desc="Four papers exploring applied AI across economic development, healthcare, public health, and financial security." /><div className="research-grid">{research.map((paper, i) => <article className="research-card" key={paper.title}><div className="card-topline"><span className="index">0{i + 1}</span><span className="paper-tag">{paper.role}</span></div><h3>{paper.title}</h3><p className="journal">{paper.journal}</p><p className="paper-summary">{paper.summary}</p><div className="metric-line"><FlaskConical size={15} />{paper.metric}</div><a className="text-link" href={paper.href} target="_blank" rel="noreferrer">Read publication <ArrowUpRight size={15} /></a></article>)}</div><div className="research-profiles"><a href="https://scholar.google.com/citations?user=ICoob_EAAAAJ&hl=en" target="_blank" rel="noreferrer"><BookOpen size={16} /> Google Scholar <ArrowUpRight size={14} /></a><a href="https://orcid.org/0009-0000-2084-1235" target="_blank" rel="noreferrer"><Globe size={16} /> ORCID <ArrowUpRight size={14} /></a></div></section>

      <section className="section-wrap projects-section" id="projects"><SectionHeading eyebrow="SELECTED WORK" title="Projects & initiatives" desc="A selection of technical and community projects built around practical problems." /><article className="featured-project"><div className="project-image"><Image src="/mehedi/edismart-demo.webp" alt="EdiSmart traffic counting interface showing detected vehicles and class-wise counts" width={1650} height={930} /><span className="image-label">SYSTEM DEMO · EDISMART</span></div><div className="project-content"><span className="eyebrow">01 / COMPUTER VISION</span><h3>EdiSmart Traffic Volume Count</h3><p>An AI-powered traffic counting and monitoring system for Bangladesh. The workflow uses YOLO-based computer vision to detect and classify road users, define counting zones, and generate class-wise IN/OUT traffic analytics.</p><div className="tag-list"><span>Python</span><span>YOLO</span><span>OpenCV</span><span>Computer Vision</span><span>Traffic Analytics</span></div><div className="project-links"><a href="https://drive.google.com/file/d/1if7Zr6x4w3TvqQpBnMgcA5fYyk6FpLNW/view?usp=drive_link" target="_blank" rel="noreferrer" className="primary-button">Watch demo <ArrowUpRight size={15} /></a><a href="https://github.com/bossmehedi419-source/edismart-ai-traffic-system" target="_blank" rel="noreferrer" className="secondary-button"><SiGithub size={15} /> Project repository</a></div></div></article>
        <div className="initiative-grid"><article className="initiative-card"><div className="initiative-photo"><Image src="/mehedi/digonto-pathsala.webp" alt="Students at Digonto Pathsala" width={1344} height={896} /></div><div className="initiative-body"><span className="eyebrow">EDUCATION · FOUNDER</span><h3>Digonto Pathsala & Friendly Computer</h3><p>Local coaching and computer-training platform supporting 200+ active students with a five-teacher team.</p><a className="text-link" href="https://dpandfctc.blogspot.com/" target="_blank" rel="noreferrer">Visit platform <ArrowUpRight size={14} /></a></div></article><article className="initiative-card"><div className="initiative-photo"><Image src="/mehedi/speed-spark.webp" alt="Speed Spark Meet and Greet 2026 group photo" width={1336} height={1000} /></div><div className="initiative-body"><span className="eyebrow">YOUTH WELLBEING · FOUNDER</span><h3>Speed Spark</h3><p>A youth wellbeing initiative built with volunteers and school ambassadors to encourage connection, awareness, and positive support.</p><a className="text-link" href="https://www.facebook.com/profile.php?id=61580711261928" target="_blank" rel="noreferrer">View initiative <ArrowUpRight size={14} /></a></div></article></div>
      </section>

      <section className="section-wrap experience-section" id="experience"><SectionHeading eyebrow="WHAT I HAVE BUILT & CONTRIBUTED TO" title="Experience & leadership" desc="Roles spanning education, research, technology, finance, and community development." /><div className="timeline">{experience.map((item, i) => <article className="timeline-item" key={item.org}><div className="timeline-marker">{String(i + 1).padStart(2, "0")}</div><div className="timeline-card"><div className="timeline-meta"><span>{item.type}</span><span>{item.period}</span></div><h3>{item.role}</h3><h4>{item.org}</h4><p>{item.text}</p>{item.link && <a className="text-link" href={item.link} target={item.link.startsWith("#") ? undefined : "_blank"} rel="noreferrer">{item.label} <ArrowUpRight size={14} /></a>}</div></article>)}</div></section>

      <section className="section-wrap honors-section" id="honors"><SectionHeading eyebrow="RECOGNITION" title="Honors & awards" desc="Selected academic, technical, writing, and leadership recognitions." /><div className="awards-grid">{awards.map(([title, detail, level], i) => <article className="award-card" key={title}><div className="award-icon"><Award size={19} /></div><span className="award-level">{level} · {String(i + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{detail}</p></article>)}</div></section>

      <section className="section-wrap training-section" id="training"><SectionHeading eyebrow="CONTINUOUS LEARNING" title="Training & certifications" desc="Courses, programs, and training experiences shared in my learning journey." /><div className="training-grid">{training.map((item) => <article className="training-card" key={item.name}><div className="training-icon"><BookOpen size={18} /></div><div><h3>{item.name}</h3><p>{item.org}</p>{item.href && <a className="text-link" href={item.href} target="_blank" rel="noreferrer">View credential <ExternalLink size={13} /></a>}{item.image && <a className="text-link" href={item.image} target="_blank">View certificate image <ExternalLink size={13} /></a>}</div></article>)}</div></section>

      <section className="section-wrap skills-section" id="skills"><SectionHeading eyebrow="TOOLS & METHODS" title="Technical skills" desc="A practical foundation developed through coursework, projects, and independent research." /><div className="skills-grid">{skills.map((skill, i) => <div className="skill-chip" key={skill}><span>{String(i + 1).padStart(2, "0")}</span>{skill}</div>)}</div></section>

      <section className="section-wrap additional-section"><SectionHeading eyebrow="BEYOND THE CLASSROOM" title="Community & communication" /><div className="additional-grid"><div><HeartHandshake size={20} /><h3>Blood Donation Bangladesh</h3><p>Founded and organized five major blood donation camps, coordinating 200+ donations with a volunteer team.</p></div><div><Users size={20} /><h3>High School Debating Society</h3><p>Assistant Secretary and junior debater; competed in eight regional debates and prepared technology and privacy briefs for junior members.</p></div><div><BriefcaseBusiness size={20} /><h3>Zero Olympiad</h3><p>Led event volunteers and helped bring 500+ students together for workshops and academic competitions.</p></div></div></section>

      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <span className="eyebrow">LET'S CONNECT</span>
          <h2>Get in Touch</h2>
          <p>Feel free to reach out about AI research, technology projects, education, or meaningful collaboration.</p>
          <div className="contact-grid">
            <a className="contact-card" href="https://maps.google.com/?q=Bogura+Bangladesh" target="_blank" rel="noreferrer"><span className="contact-icon"><MapPin size={19} /></span><span className="contact-copy"><small>LOCATION</small><strong>Bogura, Bangladesh</strong></span><ExternalLink size={15} className="contact-external" /></a>
            <a className="contact-card" href="mailto:boss.mehedi419@gmail.com"><span className="contact-icon email-icon"><MailIcon size={18} /></span><span className="contact-copy"><small>EMAIL</small><strong>boss.mehedi419@gmail.com</strong></span><ExternalLink size={15} className="contact-external" /></a>
            <a className="contact-card" href="https://www.linkedin.com/in/md-mehedi-hasan-00b69a325/" target="_blank" rel="noreferrer"><span className="contact-icon linkedin-icon"><FaLinkedin size={19} /></span><span className="contact-copy"><small>LINKEDIN</small><strong>in/md-mehedi-hasan-00b69a325</strong></span><ExternalLink size={15} className="contact-external" /></a>
            <a className="contact-card" href="https://github.com/bossmehedi419-source" target="_blank" rel="noreferrer"><span className="contact-icon"><SiGithub size={19} /></span><span className="contact-copy"><small>GITHUB</small><strong>bossmehedi419-source</strong></span><ExternalLink size={15} className="contact-external" /></a>
            <a className="contact-card" href="https://www.facebook.com/mehedimr777" target="_blank" rel="noreferrer"><span className="contact-icon facebook-icon"><SiFacebook size={19} /></span><span className="contact-copy"><small>FACEBOOK</small><strong>fb/mehedimr777</strong></span><ExternalLink size={15} className="contact-external" /></a>
            <a className="contact-card" href="https://x.com/mehedimr777777" target="_blank" rel="noreferrer"><span className="contact-icon"><SiX size={18} /></span><span className="contact-copy"><small>X (TWITTER)</small><strong>@mehedimr777777</strong></span><ExternalLink size={15} className="contact-external" /></a>
          </div>
        </div>
      </section>
      <AnimatePresence>
        {activeCertificate && <motion.div className="certificate-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveCertificate(null)}>
          <motion.div className="certificate-dialog" initial={{ y: 24, scale: .97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 18, scale: .98 }} onClick={(event) => event.stopPropagation()}>
            <div className="certificate-toolbar"><strong>{activeCertificate.title}</strong><div><a href={activeCertificate.src} target="_blank" rel="noreferrer">Open PDF ↗</a><button aria-label="Close certificate" onClick={() => setActiveCertificate(null)}><X size={18} /></button></div></div>
            <iframe src={activeCertificate.src} title={activeCertificate.title} />
          </motion.div>
        </motion.div>}
      </AnimatePresence>
      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">MH</span><span>MD MEHEDI HASAN</span></a><span>Designed to document ideas, research, and impact.</span><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}
