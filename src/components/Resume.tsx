import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiDownload,
  FiExternalLink,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiX,
} from 'react-icons/fi';
import resumePDF from './resume/Resume.pdf';

interface ResumeProps {
  isOpen: boolean;
  onClose: () => void;
}

const Resume = ({ isOpen, onClose }: ResumeProps) => {
  const resumeRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (!resumeRef.current) return;

    setIsDownloading(true);

    try {
      const html2pdf = (await import('html2pdf.js')).default;

      const opt = {
        margin: 0,
        filename: 'Nagula_Vamshikrishna_Resume.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' as const },
      };

      await html2pdf().set(opt).from(resumeRef.current).save();
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      id="resume"
      role="dialog"
      aria-modal="true"
      aria-label="Nagula Vamshikrishna Resume"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-start justify-center p-3 sm:p-4 bg-[#060913]/85 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        className="relative w-full max-w-4xl my-4 sm:my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Controls */}
        <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={resumePDF}
              download="Nagula_Vamshikrishna_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold text-sm hover:brightness-110 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <FiDownload className="w-4 h-4 shrink-0" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={handleDownload}
              disabled={isDownloading}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl glass-panel border border-white/15 text-slate-100 font-semibold text-sm hover:border-sky-400/40 transition-all disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <FiDownload className={`w-4 h-4 shrink-0 ${isDownloading ? 'animate-pulse' : ''}`} />
              <span>{isDownloading ? 'Generating...' : 'Generate PDF'}</span>
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="min-w-[44px] min-h-[44px] p-2.5 glass-panel border border-white/15 rounded-xl text-slate-200 hover:text-white hover:border-sky-400/40 transition-colors flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Resume Content */}
        <div
          ref={resumeRef}
          className="bg-white text-gray-900 rounded-2xl overflow-hidden shadow-2xl"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white p-6 sm:p-8">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-2 tracking-tight">
              NAGULA VAMSHIKRISHNA
            </h1>
            <p className="text-center text-sky-300 text-xs sm:text-sm font-mono mb-4">
              Full-Stack Software Engineer • Java • Spring Boot • React • TypeScript • FastAPI
            </p>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 text-xs sm:text-sm text-slate-200">
              <a
                href="mailto:nagulavamshi1453@gmail.com"
                className="flex items-center gap-1 hover:text-sky-300 transition-colors"
              >
                <FiMail size={14} /> nagulavamshi1453@gmail.com
              </a>
              <a
                href="tel:+916305844568"
                className="flex items-center gap-1 hover:text-sky-300 transition-colors"
              >
                <FiPhone size={14} /> +91 6305844568
              </a>
              <span className="flex items-center gap-1">
                <FiMapPin size={14} /> Hyderabad, Telangana, India
              </span>
              <a
                href="https://github.com/Vamshikrishna0372"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-sky-300 transition-colors"
              >
                <FiGithub size={14} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/nagula-vamshikrishna"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-sky-300 transition-colors"
              >
                <FiLinkedin size={14} /> LinkedIn
              </a>
              <a
                href="https://nagulavamshikrishna.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-sky-300 transition-colors"
              >
                <FiExternalLink size={14} /> Portfolio
              </a>
            </div>
          </div>

          <div className="p-5 sm:p-8 space-y-6">
            {/* Summary */}
            <section>
              <h2 className="text-base font-bold text-slate-900 border-b-2 border-sky-600 pb-1 mb-2.5 uppercase tracking-wide">
                Summary
              </h2>
              <p className="text-gray-700 leading-relaxed text-sm">
                <strong>Full-Stack Software Engineer</strong> and B.Tech CSE undergraduate at Malla Reddy University (CGPA 8.83/10) with production experience across Java, Spring Boot, MERN, TypeScript, and FastAPI. Proven builder of 11+ full-stack, multi-tenant AI, and real-time computer vision platforms from schema design to cloud deployment.
              </p>
            </section>

            {/* Experience */}
            <section>
              <h2 className="text-base font-bold text-slate-900 border-b-2 border-sky-600 pb-1 mb-2.5 uppercase tracking-wide">
                Experience
              </h2>
              <div>
                <div className="flex flex-wrap justify-between items-start mb-1">
                  <h3 className="font-bold text-gray-900">Full Stack Developer — Student-Tech-Genesis</h3>
                  <span className="text-sm text-gray-600">Jan 2025 – Present</span>
                </div>
                <div className="text-sky-700 text-sm mb-2">
                  <a
                    href="https://student-tech-genesis.netlify.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline inline-flex items-center gap-1"
                  >
                    student-tech-genesis.netlify.app <FiExternalLink size={12} />
                  </a>
                </div>
                <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                  <li>Architected multi-user web platforms using React.js, Node.js, Express.js, and MongoDB for end-to-end workflows.</li>
                  <li>Engineered RESTful APIs with JWT authentication and Role-Based Access Control (RBAC) across user tiers.</li>
                  <li>Delivered responsive frontend interfaces and modular backend services across unit testing, Git workflows, and cloud deployment.</li>
                </ul>
              </div>
            </section>

            {/* Technical Skills */}
            <section>
              <h2 className="text-base font-bold text-slate-900 border-b-2 border-sky-600 pb-1 mb-2.5 uppercase tracking-wide">
                Technical Skills
              </h2>
              <div className="grid gap-1.5 text-sm">
                <div><strong className="text-gray-900">Languages:</strong> <span className="text-gray-700">Java (NPTEL Top 1% 100/100), TypeScript, JavaScript (ES6+), Python, SQL, C++</span></div>
                <div><strong className="text-gray-900">Backend &amp; APIs:</strong> <span className="text-gray-700">Spring Boot, Node.js, Express.js, FastAPI, RESTful APIs, JWT &amp; Google OAuth, RBAC</span></div>
                <div><strong className="text-gray-900">Frontend &amp; UI:</strong> <span className="text-gray-700">React.js, Next.js 14, Tailwind CSS, Framer Motion, HTML5 / CSS3, Responsive Design</span></div>
                <div><strong className="text-gray-900">Databases &amp; Cloud:</strong> <span className="text-gray-700">MongoDB, MySQL, AWS Cloud Essentials, Razorpay API, Vercel / Render, Git &amp; GitHub, Postman, Unit Testing</span></div>
                <div><strong className="text-gray-900">AI &amp; Computer Vision:</strong> <span className="text-gray-700">YOLOv8, OpenCV, ResNet50 / Grad-CAM, LLM Orchestration (Gemini / Groq), Scikit-learn, Pandas &amp; NumPy, Prompt Engineering</span></div>
              </div>
            </section>

            {/* Key Projects */}
            <section>
              <h2 className="text-base font-bold text-slate-900 border-b-2 border-sky-600 pb-1 mb-2.5 uppercase tracking-wide">
                Featured Projects
              </h2>
              <div className="space-y-3.5 text-sm">
                <div>
                  <div className="flex flex-wrap justify-between items-start">
                    <h3 className="font-bold text-gray-900">Nexvigil — Computer Vision Surveillance System</h3>
                    <a href="https://nexvigil.vercel.app" target="_blank" rel="noopener noreferrer" className="text-sky-700 hover:underline inline-flex items-center gap-1 text-xs">
                      nexvigil.vercel.app <FiExternalLink size={11} />
                    </a>
                  </div>
                  <div className="text-xs text-gray-500 mb-1">React | FastAPI | MongoDB | YOLOv8 | OpenCV</div>
                  <p className="text-gray-700">Real-time CCTV AI surveillance system integrating YOLOv8 + OpenCV object/incident detection with rule-based alerts, a FastAPI + MongoDB backend, and a live React alert monitoring dashboard.</p>
                </div>

                <div>
                  <div className="flex flex-wrap justify-between items-start">
                    <h3 className="font-bold text-gray-900">Eventra — Campus Event Discovery &amp; Ticketing Platform</h3>
                    <a href="https://eventra-iota-mocha.vercel.app" target="_blank" rel="noopener noreferrer" className="text-sky-700 hover:underline inline-flex items-center gap-1 text-xs">
                      eventra-iota-mocha.vercel.app <FiExternalLink size={11} />
                    </a>
                  </div>
                  <div className="text-xs text-gray-500 mb-1">React | TypeScript | FastAPI | MongoDB | Razorpay</div>
                  <p className="text-gray-700">Top 2 Campus Hackathon build with JWT + Google OAuth RBAC (students, coordinators, admins), Razorpay payments, real-time QR anti-duplicate check-in validation, and admin analytics.</p>
                </div>

                <div>
                  <div className="flex flex-wrap justify-between items-start">
                    <h3 className="font-bold text-gray-900">AI Business Strategy Copilot — Venture Capital Hackathon Top 5</h3>
                    <a href="https://ai-business-strategy-copilot.vercel.app" target="_blank" rel="noopener noreferrer" className="text-sky-700 hover:underline inline-flex items-center gap-1 text-xs">
                      ai-business-strategy-copilot.vercel.app <FiExternalLink size={11} />
                    </a>
                  </div>
                  <div className="text-xs text-gray-500 mb-1">React 19 | TypeScript | FastAPI | MongoDB | Gemini | Groq</div>
                  <p className="text-gray-700">9-module AI startup validation workspace featuring dual-LLM failover (Gemini primary + Groq Llama 3.3 70B fallback), live Tavily intelligence, and strict multi-tenant isolation.</p>
                </div>
              </div>
            </section>

            {/* Achievements */}
            <section>
              <h2 className="text-base font-bold text-slate-900 border-b-2 border-sky-600 pb-1 mb-2.5 uppercase tracking-wide">
                Achievements
              </h2>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-1.5">
                <li><strong>Top 1% National Rank (100/100)</strong> — NPTEL Programming in Java, IIT Kharagpur.</li>
                <li><strong>Top 5 Finalist</strong> — Venture Capital Hackathon, Malla Reddy University (AI Business Strategy Co-Pilot).</li>
                <li><strong>Top 2 Finalist</strong> — Campus Hackathon (Eventra Ticketing &amp; QR Check-In Platform).</li>
                <li><strong>3rd Place</strong> — 7-Hour Coding Challenge, Malla Reddy University.</li>
              </ul>
            </section>

            {/* Certifications */}
            <section>
              <h2 className="text-base font-bold text-slate-900 border-b-2 border-sky-600 pb-1 mb-2.5 uppercase tracking-wide">
                Certifications (9 Verified)
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs sm:text-sm text-gray-700">
                <li>• Programming in Java (Elite + Top 1%, 100/100) — NPTEL, IIT Kharagpur (2026)</li>
                <li>• Java Full Stack Developer Virtual Internship — EduSkills Academy / AICTE (Mar 2026)</li>
                <li>• Cloud Computing (Elite, 82%) — NPTEL (Oct 2026)</li>
                <li>• AWS Cloud Practitioner Essentials — AWS (Oct 2026)</li>
                <li>• Operating System Fundamentals — NPTEL (Aug–Oct 2025)</li>
                <li>• Data Structures in C++ — Scaler (Aug–Oct 2025)</li>
                <li>• Introduction to Modern AI — Cisco Networking Academy (2024–2026)</li>
                <li>• Introduction to Python — DataFlair (2024–2026)</li>
                <li>• Cambridge English: C1 Advanced (CEFR Level C1) — Cambridge Assessment (2025)</li>
              </ul>
            </section>

            {/* Education */}
            <section>
              <h2 className="text-base font-bold text-slate-900 border-b-2 border-sky-600 pb-1 mb-2.5 uppercase tracking-wide">
                Education
              </h2>
              <div className="space-y-2 text-sm">
                <div className="flex flex-wrap justify-between gap-2">
                  <div>
                    <strong className="text-gray-900">B.Tech in Computer Science and Engineering</strong> — Malla Reddy University, Hyderabad
                    <span className="text-gray-600 ml-2 font-medium">(CGPA: 8.83/10)</span>
                  </div>
                  <span className="text-gray-600">2024 – 2028</span>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <div>
                    <strong className="text-gray-900">Intermediate (MPC)</strong> — Sri Rama Krishna Jr. College, Kamareddy
                    <span className="text-gray-600 ml-2 font-medium">(94.3%)</span>
                  </div>
                  <span className="text-gray-600">2022 – 2024</span>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <div>
                    <strong className="text-gray-900">Secondary School Certificate (SSC)</strong> — Z.P.H.S Domakonda, Kamareddy
                    <span className="text-gray-600 ml-2 font-medium">(GPA: 9.2/10)</span>
                  </div>
                  <span className="text-gray-600">2022</span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Resume;
