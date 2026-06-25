import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cloud,
  Database,
  Code2,
  Terminal,
  ArrowUpRight,
  Mail,
  Github,
  BookOpen,
  Cpu,
  Layers,
  Award,
  Network,
  Briefcase,
  Calendar,
  GraduationCap,
  Sun,
  Moon,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Play,
  CheckCircle2,
  Loader2,
  Check,
  Send,
  User,
  Activity,
  Server,
  CloudLightning,
  RefreshCw
} from 'lucide-react';
import { personalInfo, careerHistory, skills, projects } from './data';
// Skill Diagnostics descriptions mapped for interactive user clicks
const skillDiagnostics: Record<string, { type: string; info: string; level: string; status: string; barWidth: string }> = {
  "Java": {
    type: "Core Programming Language",
    info: "Used to develop robust, object-oriented server-side business logic. Handled the database connection pool, API controllers, and product filtering mechanism for the E-Commerce platform.",
    level: "Intermediate",
    status: "Active runtime engine",
    barWidth: "75%"
  },
  "HTML": {
    type: "HyperText Web Structure",
    info: "Crafting structured, semantic web layouts. Adhering to high standards of web accessibility, SEO configuration, and clean DOM nesting models.",
    level: "Advanced",
    status: "Core asset compiler",
    barWidth: "90%"
  },
  "CSS": {
    type: "Cascading Style Sheets",
    info: "Designing highly responsive, pixel-perfect user experiences. Skilled in CSS grids, flexboxes, custom transitions, animations, and Tailwind styling frameworks.",
    level: "Advanced",
    status: "Interface skin engine",
    barWidth: "85%"
  },
  "Cloud Computing": {
    type: "Infrastructure & Virtualization",
    info: "Learning containerization, virtualization mechanisms, private cloud architectures, serverless computing, and standard network routing setups.",
    level: "Learning Phase",
    status: "Provisioning knowledge nodes",
    barWidth: "60%"
  },
  "Big Data": {
    type: "High-Volume Distributed Systems",
    info: "Studying distributed database storage models, MapReduce frameworks, high-throughput queries, and data warehousing principles.",
    level: "Learning Phase",
    status: "Ingesting academic clusters",
    barWidth: "55%"
  },
  "Google Cloud Platform": {
    type: "Primary Cloud Destination",
    info: "Studying GCP console architecture, setting up Virtual Machines (Compute Engine), Serverless deploys (Cloud Run), and NoSQL database layers (Firestore).",
    level: "Aspiring Associate Engine",
    status: "Cert roadmap active",
    barWidth: "50%"
  }
};

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeSkill, setActiveSkill] = useState<string>("Java");
  const [deployState, setDeployState] = useState<'idle' | 'provisioning' | 'building' | 'configuring' | 'deployed'>('idle');
  const [deployProgress, setDeployProgress] = useState(0);
  const [activeConnections, setActiveConnections] = useState(0);
  const [requestsServed, setRequestsServed] = useState(1480);
  const [logs, setLogs] = useState<string[]>([]);
  const [selectedRoadmapPhase, setSelectedRoadmapPhase] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<string>('overview');

  // Unified hover props for glass cards to prevent repetition
  const cardHoverProps = {
    whileHover: { 
      y: -5, 
      scale: 1.015,
      boxShadow: "0 20px 30px rgba(6, 182, 212, 0.12)"
    },
    transition: { 
      type: "spring", 
      stiffness: 260, 
      damping: 20 
    }
  };

  // Message contact form simulation state
  const [messageForm, setMessageForm] = useState({ name: '', email: '', body: '' });
  const [isSendingMessage, setIsSendingMessage] = useState(false);
  const [messageStatus, setMessageStatus] = useState<'idle' | 'sent'>('idle');

  const logEndRef = useRef<HTMLDivElement>(null);

  // Toggle theme handler
  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // E-Commerce cloud deployment simulator
  const startDeployment = () => {
    if (deployState !== 'idle' && deployState !== 'deployed') return;
    setDeployState('provisioning');
    setDeployProgress(15);
    setLogs([
      '[SYSTEM] Initiating cloud sandbox deploy sequence...',
      '[SYSTEM] Detecting cluster target: Google Cloud Run (Asia-Southeast)',
      '[SYSTEM] Allocation status: 256MB RAM / 1 vCPU allocated'
    ]);
    
    setTimeout(() => {
      setDeployState('building');
      setDeployProgress(45);
      setLogs(prev => [
        ...prev,
        '[COMPILER] Loading Java SE Runtime Environment (v17)...',
        '[COMPILER] Resolving Maven dependencies...',
        '[COMPILER] Bundling html5/css3 responsive assets into index static router...',
        '[COMPILER] Compilation completed successfully. War file size: 45.2 MB'
      ]);
    }, 1500);

    setTimeout(() => {
      setDeployState('configuring');
      setDeployProgress(75);
      setLogs(prev => [
        ...prev,
        '[NETWORK] Generating dynamic SSL certification bindings...',
        '[NETWORK] Mapping inbound gateway traffic on port 3000...',
        '[DATABASE] Establishing JDBC transaction pool parameters with backend host...',
        '[SECURITY] Auto-scaling container instance minimum pods set to 1...'
      ]);
    }, 3000);

    setTimeout(() => {
      setDeployState('deployed');
      setDeployProgress(100);
      setActiveConnections(3);
      setLogs(prev => [
        ...prev,
        '[SUCCESS] Deploy sequence completed successfully!',
        '[ROUTING] Secure domain generated: https://pranav-ecommerce.cloud.run',
        '[SYSTEM] Core cluster active. Uptime monitoring: 100%'
      ]);
    }, 4500);
  };

  const resetDeployment = () => {
    setDeployState('idle');
    setDeployProgress(0);
    setLogs([]);
    setActiveConnections(0);
  };

  // Live request simulation on active deploy status
  useEffect(() => {
    if (deployState !== 'deployed') return;
    const interval = setInterval(() => {
      setActiveConnections(Math.floor(Math.random() * 6) + 1);
      setRequestsServed(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 2500);
    return () => clearInterval(interval);
  }, [deployState]);

  // Scroll to bottom of build logs
  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Contact form handler
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageForm.name || !messageForm.email || !messageForm.body) return;
    
    setIsSendingMessage(true);
    
    // Simulate telemetry dispersion
    setTimeout(() => {
      setIsSendingMessage(false);
      setMessageStatus('sent');
      // Save to mock storage
      const existingMessages = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
      existingMessages.push({ ...messageForm, timestamp: new Date().toISOString() });
      localStorage.setItem('portfolio_messages', JSON.stringify(existingMessages));
      setMessageForm({ name: '', email: '', body: '' });
      
      // Auto-reset success message after 5 seconds
      setTimeout(() => {
        setMessageStatus('idle');
      }, 5000);
    }, 1800);
  };

  // GCP roadmap phases
  const roadmapPhases = [
    {
      title: "Academic Launch",
      institution: "Vartak Polytechnic",
      degree: "Diploma in Cloud Computing & Big Data",
      year: "3rd Year (Active)",
      desc: "Acquiring theoretical frameworks in computer science, enterprise databases, network architectures, and virtualization structures.",
      skills: ["Java Programming", "Web Technologies", "Database Systems"],
      completed: true
    },
    {
      title: "Real-world Crucible",
      institution: "ELTE Forums",
      degree: "Engineering Intern",
      year: "Started 2026",
      desc: "Learning professional engineering pipelines, team collaboration protocols, software delivery systems, and real-time operational troubleshooting.",
      skills: ["Enterprise Collaboration", "Technical Agility", "Software Lifecycle"],
      completed: true
    },
    {
      title: "GCP Associate Cloud Engineer",
      institution: "Google Cloud Platform Certification",
      degree: "ACE Certified Node",
      year: "Target: Late 2026",
      desc: "Preparing for professional cloud administration. Deep diving into IAM protocols, cloud networks, pricing models, and App Engine configurations.",
      skills: ["IAM Configuration", "Compute Engine VMs", "Cloud Storage Management"],
      completed: false
    },
    {
      title: "GCP Professional Architect",
      institution: "Enterprise Career Vision",
      degree: "Professional Cloud Architect",
      year: "Target: 2027+",
      desc: "Architecting high-scale cloud-native topologies, designing security meshes, database load optimization, and full serverless cluster operations.",
      skills: ["Kubernetes (GKE)", "BigQuery & Big Data Ingestion", "Enterprise Migration Plans"],
      completed: false
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'experience', label: 'Academics & Career', icon: Briefcase },
    { id: 'skills', label: 'Skills Diagnostics', icon: Cpu },
    { id: 'projects', label: 'Sandbox Projects', icon: Terminal },
    { id: 'contact', label: 'Comms Portal', icon: Mail },
  ];

  const renderPage = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Immersive Hero Segment */}
            <section id="hero-section" className="relative">
              <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
                <div className="cloud-bg"></div>
                <div className="cloud-bg-2"></div>
              </div>
              <motion.div 
                className="relative overflow-hidden rounded-3xl glass-card p-8 md:p-12"
                {...cardHoverProps}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                  <div className="lg:col-span-7 space-y-6">
                    <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-50/50 text-cyan-600 dark:bg-cyan-950/40 dark:text-cyan-300 border border-cyan-100/30 dark:border-cyan-900/20 font-mono text-xs font-semibold uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>3rd Year • Cloud & Big Data</span>
                    </div>

                    <div className="space-y-3">
                      <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-none text-slate-900 dark:text-white glow-text">
                        Building the <br />
                        <span className="accent-gradient">Digital Horizon.</span>
                      </h1>
                      <p className="font-display text-lg sm:text-xl text-slate-700 dark:text-slate-300 font-medium">
                        Hi, I'm <span className="font-bold text-slate-900 dark:text-white">{personalInfo.name}</span>. Pursuing my Diploma at <span className="text-slate-900 dark:text-white font-semibold">{personalInfo.college}</span>.
                      </p>
                    </div>

                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base max-w-2xl">
                      Currently focused on mastering database engines, cloud orchestration protocols, and interactive application structures. Gaining operational team experience as an active intern at <strong className="text-sky-500 font-medium">ELTE Forums</strong>.
                    </p>

                    {/* Sub bento summaries of current role & main goal */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <motion.div className="glass-card p-5" {...cardHoverProps}>
                        <div className="text-[10px] text-sky-500 dark:text-sky-400 uppercase font-bold font-mono tracking-wider mb-2">Current Role</div>
                        <div className="text-lg font-bold text-slate-800 dark:text-slate-100">{careerHistory[0].company}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">{careerHistory[0].role} • {careerHistory[0].startDate}</div>
                      </motion.div>

                      <motion.div className="glass-card p-5" {...cardHoverProps}>
                        <div className="text-[10px] text-purple-500 dark:text-purple-400 uppercase font-bold font-mono tracking-wider mb-2">Primary Goal</div>
                        <div className="text-lg font-bold text-slate-800 dark:text-slate-100">{personalInfo.careerGoal}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">Certification Track</div>
                      </motion.div>
                    </div>

                    <div className="flex flex-wrap gap-4 pt-2">
                      <button
                        onClick={() => setActiveTab('contact')}
                        className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-600 text-white font-medium shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 hover:-translate-y-0.5 transition-all duration-300 flex items-center space-x-2 cursor-pointer"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Establish Connection</span>
                      </button>
                      <a
                        id="hero-github-button"
                        href={personalInfo.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-6 py-3 rounded-xl border border-sky-200/60 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 font-medium hover:bg-sky-100/30 dark:hover:bg-slate-800/80 hover:-translate-y-0.5 transition-all duration-300 flex items-center space-x-2"
                      >
                        <Github className="w-4 h-4" />
                        <span>View Repository</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Holographic Cloud core widget */}
                  <div className="lg:col-span-5 flex justify-center lg:justify-end">
                    <motion.div 
                      className="relative w-72 h-72 rounded-3xl border border-cyan-500/20 bg-slate-900/10 dark:bg-slate-900/40 flex items-center justify-center p-8 glow-cyan"
                      whileHover={{ scale: 1.03, rotate: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    >
                      <div className="absolute inset-4 rounded-2xl border border-dashed border-sky-400/30 animate-spin" style={{ animationDuration: '30s' }}></div>
                      <div className="absolute inset-10 rounded-full border border-cyan-400/20 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
                      
                      {/* Glowing core logo */}
                      <div className="relative flex flex-col items-center space-y-3 text-center z-10">
                        <div className="relative p-6 rounded-full bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 text-cyan-400 border border-cyan-400/30 animate-float">
                          <CloudLightning className="w-16 h-16 text-cyan-400 glow-text-cyan" />
                        </div>
                        <div>
                          <h3 className="font-mono text-sm tracking-widest uppercase font-bold text-cyan-400">GC_ENGINEER_ENV</h3>
                          <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400 uppercase">Status: Training Core Online</p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </section>

            {/* Quick Navigation Cards on Overview Page */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <motion.button 
                onClick={() => setActiveTab('experience')}
                className="glass-card p-6 text-left space-y-3 cursor-pointer"
                {...cardHoverProps}
              >
                <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 w-fit">
                  <Briefcase className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-800 dark:text-white">Academics & Career</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Explore my 3rd year cloud engineering curriculum and active internship milestones.
                </p>
                <span className="text-xs text-indigo-400 font-mono flex items-center gap-1 font-semibold pt-1">
                  Access Portal <ChevronRight className="w-3 h-3" />
                </span>
              </motion.button>

              <motion.button 
                onClick={() => setActiveTab('skills')}
                className="glass-card p-6 text-left space-y-3 cursor-pointer"
                {...cardHoverProps}
              >
                <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 w-fit">
                  <Cpu className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-800 dark:text-white">Stack Matrix Diagnostics</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Verify my technical runtime proficiency with real-time diagnostic reporting.
                </p>
                <span className="text-xs text-cyan-400 font-mono flex items-center gap-1 font-semibold pt-1">
                  Query Nodes <ChevronRight className="w-3 h-3" />
                </span>
              </motion.button>

              <motion.button 
                onClick={() => setActiveTab('projects')}
                className="glass-card p-6 text-left space-y-3 cursor-pointer"
                {...cardHoverProps}
              >
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 w-fit">
                  <Terminal className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-800 dark:text-white">Sandbox Projects</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Simulate dynamic container configurations and cluster telemetry on my e-commerce engine.
                </p>
                <span className="text-xs text-purple-400 font-mono flex items-center gap-1 font-semibold pt-1">
                  Launch Sandbox <ChevronRight className="w-3 h-3" />
                </span>
              </motion.button>
            </div>
          </div>
        );

      case 'experience':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Experience Card */}
            <motion.section id="career-card" className="lg:col-span-5 h-full w-full" {...cardHoverProps}>
              <div className="glass-card p-6 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center space-x-2">
                      <Briefcase className="w-5 h-5 text-indigo-500" />
                      <h2 className="font-display font-semibold text-lg tracking-tight text-slate-800 dark:text-white">Active Career Node</h2>
                    </div>
                    <span className="font-mono text-[10px] tracking-wider uppercase text-indigo-500 font-bold bg-indigo-500/10 px-2.5 py-1 rounded">
                      INTERNSHIP_OK
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div className="border-l-2 border-indigo-500 pl-4 py-1 relative">
                      <div className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-indigo-500"></div>
                      <div className="flex items-baseline justify-between flex-wrap gap-2">
                        <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100">
                          {careerHistory[0].role}
                        </h3>
                        <span className="font-mono text-xs text-slate-500 dark:text-slate-400 flex items-center space-x-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{careerHistory[0].startDate} - Present</span>
                        </span>
                      </div>
                      <p className="text-indigo-500 font-medium text-sm mt-0.5">{careerHistory[0].company}</p>
                      <p className="text-slate-600 dark:text-slate-400 text-sm mt-3 leading-relaxed">
                        {careerHistory[0].description}
                      </p>
                    </div>
                  </div>

                  {/* Simulated Uptime Metric to convey Cloud Professionalism */}
                  <div className="mt-6 p-4 rounded-xl bg-slate-500/5 border border-sky-100/10 dark:border-slate-800/30">
                    <div className="flex justify-between items-center mb-2.5">
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-indigo-500" />
                        <span>Professional Growth Progress</span>
                      </span>
                      <span className="font-mono text-xs text-indigo-500 font-bold">100% Uptime</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-indigo-500 h-full rounded-full w-full animate-pulse"></div>
                    </div>
                    <p className="font-mono text-[9px] text-slate-400 dark:text-slate-500 mt-2 text-right uppercase">
                      Status: continuous_improvement_enabled
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-sky-100/10 dark:border-slate-850/60">
                  <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                    "Exploring architectural best practices and deploying real-world microservices under seasoned mentors."
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Google Cloud Roadmap */}
            <motion.section id="roadmap-card" className="lg:col-span-7 h-full w-full" {...cardHoverProps}>
              <div className="glass-card p-6 h-full">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Award className="w-5 h-5 text-indigo-500" />
                    <h2 className="font-display font-semibold text-lg tracking-tight text-slate-800 dark:text-white">GCP Engineer Roadmap</h2>
                  </div>
                  <span className="font-mono text-[10px] tracking-wider uppercase text-indigo-500 font-bold bg-indigo-500/10 px-2.5 py-1 rounded">
                    GOALS_TRACK
                  </span>
                </div>

                <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">
                  Explore Pranav's operational milestone timeline designed to systematically scale up into a professional <strong>Google Cloud Engineer</strong>.
                </p>

                {/* Steps selection navigation */}
                <div className="relative mb-6">
                  {/* Horizontal guide path */}
                  <div className="absolute top-4 left-4 right-4 h-0.5 bg-slate-100 dark:bg-slate-800 -z-10"></div>
                  
                  <div className="flex justify-between">
                    {roadmapPhases.map((phase, i) => {
                      const isSelected = selectedRoadmapPhase === i;
                      return (
                        <button
                          key={i}
                          onClick={() => setSelectedRoadmapPhase(i)}
                          className="flex flex-col items-center group focus:outline-none cursor-pointer"
                        >
                          <div className={`w-8.5 h-8.5 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 border-2
                            ${isSelected
                              ? 'bg-gradient-to-r from-cyan-500 to-indigo-500 text-white border-cyan-500 shadow-md shadow-cyan-500/15'
                              : phase.completed
                                ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500'
                                : 'bg-white dark:bg-slate-900 text-slate-400 dark:text-slate-600 border-sky-100 dark:border-slate-800 hover:border-cyan-400'
                            }`}
                          >
                            {phase.completed ? <Check className="w-4 h-4" /> : <span>{i + 1}</span>}
                          </div>
                          <span className="font-mono text-[9px] mt-2 font-semibold uppercase text-slate-400 dark:text-slate-500 group-hover:text-cyan-500 transition-colors">
                            {phase.title.split(' ')[0]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selected Phase Details board */}
                <div className="p-5 rounded-xl border border-sky-100/10 dark:border-slate-800 bg-sky-500/5">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <span className="font-mono text-[9px] font-bold text-indigo-500 uppercase tracking-widest block mb-0.5">
                        {roadmapPhases[selectedRoadmapPhase].year}
                      </span>
                      <h4 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 tracking-tight">
                        {roadmapPhases[selectedRoadmapPhase].title}
                      </h4>
                      <p className="text-xs text-indigo-500 font-medium">
                        {roadmapPhases[selectedRoadmapPhase].institution}
                      </p>
                    </div>
                    <span className={`font-mono text-[9px] px-2 py-0.5 rounded uppercase font-semibold
                      ${roadmapPhases[selectedRoadmapPhase].completed 
                        ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' 
                        : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'}`}
                    >
                      {roadmapPhases[selectedRoadmapPhase].completed ? "Completed" : "Target"}
                    </span>
                  </div>

                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                    {roadmapPhases[selectedRoadmapPhase].desc}
                  </p>

                  <div className="space-y-2">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-slate-400 dark:text-slate-500 font-bold block">
                      Core Target Focus Items
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {roadmapPhases[selectedRoadmapPhase].skills.map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-1 rounded bg-slate-500/5 border border-sky-100/10 dark:border-slate-800/20 font-mono text-[10px] text-slate-600 dark:text-slate-400"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>
          </div>
        );

      case 'skills':
        return (
          <div className="w-full">
            {/* Interactive Skills Diagnostics */}
            <motion.section id="skills-card" className="w-full h-full" {...cardHoverProps}>
              <div className="glass-card p-6 md:p-8 h-full">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Cpu className="w-5 h-5 text-cyan-500" />
                    <h2 className="font-display font-semibold text-lg tracking-tight text-slate-850 dark:text-white">Stack Matrix Diagnostics</h2>
                  </div>
                  <span className="font-mono text-[10px] tracking-wider uppercase text-cyan-500 font-bold bg-cyan-500/10 px-2.5 py-1 rounded">
                    SKILLS_LOADED
                  </span>
                </div>

                <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">
                  Select any stack node below to query dynamic diagnostics and verify operational utility details.
                </p>

                {/* Skill chips container with custom design skill-pill classes */}
                <div className="flex flex-wrap gap-2.5 mb-8">
                  {skills.map((skill) => {
                    const isActive = activeSkill === skill.name;
                    return (
                      <button
                        key={skill.name}
                        onClick={() => setActiveSkill(skill.name)}
                        className={`skill-pill cursor-pointer ${isActive ? 'ring-2 ring-cyan-400 text-cyan-400 font-bold scale-105' : 'opacity-85'}`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                        <span>{skill.name}</span>
                        {skill.category === 'learning' && (
                          <span className="font-mono text-[9px] uppercase px-1 py-0.2 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded ml-1">
                            UPG
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Interactive Telemetry Details Board */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSkill}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.25 }}
                    className="p-6 rounded-2xl border border-cyan-500/15 bg-cyan-500/5 max-w-4xl mx-auto"
                  >
                    <div className="flex items-center justify-between flex-wrap gap-2 border-b border-cyan-500/10 pb-4 mb-4">
                      <div>
                        <span className="font-mono text-[10px] tracking-wider text-cyan-500 font-bold uppercase block mb-0.5">
                          {skillDiagnostics[activeSkill]?.type || "GENERIC_NODE"}
                        </span>
                        <h4 className="font-display font-bold text-2xl text-slate-805 dark:text-cyan-400 tracking-tight">
                          {activeSkill}
                        </h4>
                      </div>
                      <div className="text-right">
                        <span className="font-mono text-[10px] text-slate-450 dark:text-slate-500 block uppercase">Diagnostics</span>
                        <span className="font-mono text-sm font-bold text-emerald-500 uppercase">
                          {skillDiagnostics[activeSkill]?.status || "ACTIVE"}
                        </span>
                      </div>
                    </div>

                    <p className="text-slate-650 dark:text-slate-400 text-sm md:text-base leading-relaxed mb-6">
                      {skillDiagnostics[activeSkill]?.info || "Diagnostics information compiling..."}
                    </p>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 dark:text-slate-400 font-medium">Acquisition Level:</span>
                        <span className="font-mono font-semibold text-cyan-600 dark:text-cyan-400 bg-cyan-100/50 dark:bg-cyan-950/40 px-3 py-1 rounded">
                          {skillDiagnostics[activeSkill]?.level}
                        </span>
                      </div>
                      
                      {/* Simulated Skill Power Gauge */}
                      <div className="space-y-1.5 pt-2">
                        <div className="flex justify-between text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase">
                          <span>Cluster Capacity</span>
                          <span>{skillDiagnostics[activeSkill]?.barWidth}</span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-full rounded-full transition-all duration-500"
                            style={{ width: skillDiagnostics[activeSkill]?.barWidth || '0%' }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.section>
          </div>
        );

      case 'projects':
        return (
          <div className="w-full">
            {/* Featured Project Sandbox */}
            <motion.section id="project-card" className="w-full" {...cardHoverProps}>
              <div className="glass-card p-6 md:p-8">
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  
                  {/* Project details */}
                  <div className="lg:col-span-6 space-y-6">
                    <div className="flex items-center space-x-2">
                      <Database className="w-5 h-5 text-indigo-500" />
                      <h2 className="font-display font-semibold text-lg tracking-tight text-slate-850 dark:text-white">Featured Project</h2>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white flex items-center space-x-2">
                        <span className="accent-gradient">{projects[0].title}</span>
                        <span className="text-xs bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-2 py-0.5 rounded-full font-mono uppercase font-semibold">
                          Ready
                        </span>
                      </h3>
                      <p className="text-slate-650 dark:text-slate-400 text-sm md:text-base leading-relaxed">
                        {projects[0].description}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <span className="font-mono text-[10px] uppercase text-slate-400 dark:text-slate-500 block tracking-widest font-bold">
                        PROVEN_TECH_STACK
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {projects[0].tech.map((t) => (
                          <span
                            key={t}
                            className="px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 font-mono text-xs font-semibold"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-sky-100/10 dark:border-slate-800/40 flex items-center justify-between">
                      <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                        <ExternalLink className="w-4 h-4 text-sky-400" />
                        <span>Designed as an elegant Java servlet transaction framework with standard semantic web assets.</span>
                      </div>
                    </div>
                  </div>

                  {/* Simulated Interactive Deployment Control Console */}
                  <div className="lg:col-span-6 flex flex-col h-full justify-between">
                    <div className="rounded-xl border border-slate-800 bg-slate-950 text-slate-300 p-5 font-mono text-xs relative overflow-hidden flex-1 flex flex-col justify-between shadow-inner">
                      
                      {/* Header bar of simulated console */}
                      <div className="flex items-center justify-between border-b border-slate-850 pb-3 mb-3">
                        <div className="flex items-center space-x-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                          <span className="text-[10px] text-slate-500 uppercase tracking-widest ml-1">E_COMM_DEPLOY_STATION</span>
                        </div>
                        
                        {/* Live indicators */}
                        {deployState === 'deployed' && (
                          <div className="flex items-center space-x-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                            <span className="text-[9px] text-emerald-500 font-bold uppercase tracking-widest">STABLE</span>
                          </div>
                        )}
                      </div>

                      {/* Console Logs Log board */}
                      <div className="space-y-1.5 h-44 overflow-y-auto mb-4 scrollbar-thin scrollbar-thumb-slate-800 pr-2">
                        {logs.length === 0 ? (
                          <div className="text-slate-600 italic h-full flex items-center justify-center text-center">
                            Deployment Engine standby.<br />Deploy to run simulated cloud container nodes.
                          </div>
                        ) : (
                          logs.map((log, index) => {
                            const isSuccess = log.includes('[SUCCESS]');
                            const isSystem = log.includes('[SYSTEM]');
                            const isNetwork = log.includes('[NETWORK]');
                            
                            let colorClass = "text-slate-300";
                            if (isSuccess) colorClass = "text-emerald-400 font-bold";
                            else if (isSystem) colorClass = "text-cyan-400";
                            else if (isNetwork) colorClass = "text-indigo-400";
                            
                            return (
                              <div key={index} className={`leading-relaxed ${colorClass}`}>
                                {log}
                              </div>
                            );
                          })
                        )}
                        <div ref={logEndRef} />
                      </div>

                      {/* Live Deploy Stats Telemetry */}
                      {deployState === 'deployed' && (
                        <div className="grid grid-cols-2 gap-4 border-t border-slate-850 pt-3 mt-auto bg-slate-900/40 p-2.5 rounded-lg">
                          <div>
                            <span className="text-[10px] text-slate-500 block uppercase">Requests Served</span>
                            <span className="text-sm font-bold text-white tracking-wider">
                              {requestsServed} <span className="text-[9px] text-emerald-500 font-normal">Served</span>
                            </span>
                          </div>
                          <div>
                            <span className="text-[10px] text-slate-500 block uppercase">Live Cluster Nodes</span>
                            <span className="text-sm font-bold text-white tracking-wider flex items-center gap-1.5">
                              <Server className="w-3.5 h-3.5 text-cyan-400" />
                              <span>{activeConnections} Pods</span>
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Build Progress gauge */}
                      {(deployState === 'provisioning' || deployState === 'building' || deployState === 'configuring') && (
                        <div className="border-t border-slate-850 pt-3 mt-auto">
                          <div className="flex justify-between items-center text-[10px] text-slate-500 mb-1.5 uppercase">
                            <span>Build / Container Progress</span>
                            <span className="text-cyan-400 font-bold">{deployProgress}%</span>
                          </div>
                          <div className="w-full bg-slate-900 rounded-full h-1 overflow-hidden">
                            <div 
                              className="bg-cyan-400 h-full rounded-full transition-all duration-300"
                              style={{ width: `${deployProgress}%` }}
                            ></div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Actions to interact with sandbox deployment */}
                    <div className="mt-4 flex space-x-3">
                      {deployState === 'idle' || deployState === 'deployed' ? (
                        <button
                          id="deploy-simulation-button"
                          onClick={startDeployment}
                          disabled={deployState === 'deployed'}
                          className={`flex-1 py-3 px-4 rounded-xl font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all duration-300 cursor-pointer
                            ${deployState === 'deployed'
                              ? 'bg-slate-800 text-slate-550 border border-slate-700 cursor-not-allowed opacity-80'
                              : 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white shadow-md shadow-emerald-500/10 hover:shadow-emerald-500/20 hover:-translate-y-0.5'
                            }`}
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>Deploy Microservice</span>
                        </button>
                      ) : (
                        <div className="flex-1 py-3 px-4 rounded-xl font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center space-x-2 bg-slate-900 border border-slate-800 text-cyan-400">
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Compiling & Binding Clusters...</span>
                        </div>
                      )}

                      {deployState !== 'idle' && (
                        <button
                          id="deploy-reset-button"
                          onClick={resetDeployment}
                          className="p-3 rounded-xl border border-sky-100/10 dark:border-slate-800 bg-white/10 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:text-rose-500 dark:hover:text-rose-400 hover:border-rose-300 dark:hover:border-rose-900/30 transition-all duration-300 cursor-pointer"
                          title="Tear Down Cloud Deployments"
                        >
                          <RefreshCw className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                  </div>

                </div>

              </div>
            </motion.section>
          </div>
        );

      case 'contact':
        return (
          <div className="max-w-4xl mx-auto">
            {/* Comms Portal */}
            <motion.section id="contact-section" className="w-full h-full" {...cardHoverProps}>
              <div className="glass-card p-6 md:p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-2">
                      <Mail className="w-5 h-5 text-cyan-500" />
                      <h2 className="font-display font-semibold text-lg tracking-tight text-slate-850 dark:text-white">Secure Transmission Node</h2>
                    </div>
                    <span className="font-mono text-[10px] tracking-wider uppercase text-cyan-500 font-bold bg-cyan-500/10 px-2.5 py-1 rounded">
                      ENCRYPTED_PORT
                    </span>
                  </div>

                  {messageStatus === 'sent' ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-4 my-6"
                    >
                      <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
                      <h4 className="font-display font-bold text-xl text-emerald-500">Telemetry Dispatched!</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-md mx-auto">
                        Your transmission has been securely buffered in the local cluster catalog. Pranav will capture this dispatch soon.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-4 my-4 max-w-2xl mx-auto">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="font-mono text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold block mb-1">
                            Callsign (Name)
                          </label>
                          <input
                            type="text"
                            required
                            value={messageForm.name}
                            onChange={(e) => setMessageForm(prev => ({ ...prev, name: e.target.value }))}
                            placeholder="Operator Identity"
                            className="w-full px-3 py-2.5 rounded-xl bg-slate-500/5 border border-sky-100/10 dark:border-slate-800 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500/50 text-slate-800 dark:text-white"
                          />
                        </div>

                        <div>
                          <label className="font-mono text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold block mb-1">
                            Return Address (Email)
                          </label>
                          <input
                            type="email"
                            required
                            value={messageForm.email}
                            onChange={(e) => setMessageForm(prev => ({ ...prev, email: e.target.value }))}
                            placeholder="operator@domain.com"
                            className="w-full px-3 py-2.5 rounded-xl bg-slate-500/5 border border-sky-100/10 dark:border-slate-800 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500/50 text-slate-800 dark:text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="font-mono text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold block mb-1">
                          Message Payload
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={messageForm.body}
                          onChange={(e) => setMessageForm(prev => ({ ...prev, body: e.target.value }))}
                          placeholder="Type transmission notes here..."
                          className="w-full px-3 py-2.5 rounded-xl bg-slate-500/5 border border-sky-100/10 dark:border-slate-800 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500/50 resize-none text-slate-800 dark:text-white"
                        ></textarea>
                      </div>

                      <button
                        id="contact-submit-button"
                        type="submit"
                        disabled={isSendingMessage}
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 hover:from-cyan-400 hover:to-indigo-400 text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg shadow-cyan-500/10 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                      >
                        {isSendingMessage ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>Transmitting Telemetry...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>Transmit Secure Message</span>
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>

                {/* Direct links footer */}
                <div className="pt-6 border-t border-sky-100/10 dark:border-slate-800/40 space-y-3 mt-6">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-slate-400 dark:text-slate-500 font-bold block text-center">
                    Alternative Gateways
                  </span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
                    <a
                      id="direct-email-link"
                      href={`mailto:${personalInfo.email}`}
                      className="p-3 rounded-xl bg-slate-500/5 border border-sky-100/10 dark:border-slate-800/60 flex items-center justify-center space-x-2 text-sm hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"
                    >
                      <Mail className="w-4 h-4 text-cyan-500" />
                      <span className="font-mono">{personalInfo.email}</span>
                    </a>

                    <a
                      id="direct-github-link"
                      href={personalInfo.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-xl bg-slate-500/5 border border-sky-100/10 dark:border-slate-800/60 flex items-center justify-center space-x-2 text-sm hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"
                    >
                      <Github className="w-4 h-4 text-slate-800 dark:text-slate-200" />
                      <span className="font-mono">@{personalInfo.github}</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.section>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div id="portfolio-root" className={`${theme === 'dark' ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} min-h-screen transition-colors duration-500 font-sans relative overflow-x-hidden pb-28 lg:pb-16`}>
      
      {/* Background Neon Orbs and Immersive Cloud Highlights */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-5%] left-[-5%] w-[45%] h-[45%] rounded-full bg-cyan-500/15 dark:bg-cyan-500/5 blur-[100px] animate-pulse-slow"></div>
        <div className="absolute top-[40%] right-[-10%] w-[50%] h-[50%] rounded-full bg-sky-500/10 dark:bg-sky-500/5 blur-[120px] animate-pulse-slow" style={{ animationDelay: '3s' }}></div>
        <div className="absolute bottom-[-5%] left-[20%] w-[40%] h-[40%] rounded-full bg-purple-500/15 dark:bg-purple-500/5 blur-[120px] animate-pulse-slow" style={{ animationDelay: '6s' }}></div>
        
        {/* Modern Cyber Grid Mesh */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(56,189,248,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(56,189,248,0.025)_1px,transparent_1px)] bg-[size:24px_24px] dark:bg-[linear-gradient(to_right,rgba(6,182,212,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.02)_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-4">
        
        {/* Immersive Theme Header */}
        <header id="portfolio-header" className="flex items-center justify-between py-5 border-b border-sky-100/30 dark:border-slate-850/60 mb-8 backdrop-blur-md sticky top-0 z-50">
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setActiveTab('overview')}
              className="p-2 rounded-xl bg-gradient-to-br from-cyan-400 to-sky-600 text-white flex items-center justify-center shadow-lg shadow-cyan-500/20 dark:shadow-cyan-500/5 cursor-pointer"
            >
              <Cloud className="w-5 h-5 animate-bounce" style={{ animationDuration: '3s' }} />
            </button>
            <div>
              <span className="font-display font-extrabold text-xl tracking-wider text-slate-800 dark:text-white uppercase">
                PRANAV<span className="accent-gradient">.</span>
              </span>
              <div className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-500 font-semibold">CLOUD_STABLE</span>
              </div>
            </div>
          </div>

          {/* Immersive Navigation Bar Tabs (Desktop) */}
          <div className="hidden lg:flex items-center gap-4 text-xs font-bold uppercase tracking-widest">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-1.5 py-2 px-3.5 rounded-xl transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-cyan-500/10 text-cyan-500 border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.12)]'
                      : 'text-slate-500 dark:text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center space-x-4">
            {/* Quick Status Pill */}
            <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-sky-100/50 dark:bg-slate-900/80 border border-sky-200/40 dark:border-slate-800/80">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
              <span className="font-mono text-xs text-slate-600 dark:text-slate-400">Vartak Poly node 3</span>
            </div>

            {/* Dark + Light mode switcher */}
            <button
              id="theme-toggle-button"
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-sky-100 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 transition-all duration-300 shadow-sm hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] cursor-pointer"
              aria-label="Toggle Theme Mode"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Dynamic Page Rendering with AnimatePresence */}
        <main className="min-h-[60vh] relative z-10 pb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="w-full"
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Floating Bottom Nav for Mobile/Tablet Devices */}
        <div className="lg:hidden fixed bottom-4 left-4 right-4 z-50">
          <div className="glass-card bg-slate-950/85 dark:bg-slate-950/90 border-sky-200/10 dark:border-slate-800/80 p-2 rounded-2xl flex items-center justify-around shadow-2xl backdrop-blur-xl">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'text-cyan-400 scale-105'
                      : 'text-slate-400 dark:text-slate-500 hover:text-cyan-400'
                  }`}
                >
                  <Icon className="w-4.5 h-4.5" />
                  <span className="text-[9px] font-bold uppercase tracking-wider mt-1">{tab.label.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer info credentials matching Immersive style */}
        <footer id="portfolio-footer" className="mt-12 pt-8 border-t border-sky-100/10 dark:border-slate-850/65 text-center space-y-3">
          <p className="font-mono text-xs text-slate-400 dark:text-slate-500 uppercase tracking-widest">
            © 2026 PRANAV • PORTFOLIO V1.0 • Global Node Active
          </p>
          <p className="text-[10px] text-slate-450 dark:text-slate-600">
            Engineered using React 19, Tailwind CSS v4, and motion vectors. High-fidelity immersive backdrop dynamic.
          </p>
        </footer>

      </div>
    </div>
  );
}