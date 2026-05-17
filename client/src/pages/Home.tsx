import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Github, Linkedin, Mail, ExternalLink, Code2, Brain, Cloud, Zap, ChevronDown, Award, GraduationCap, Briefcase, ArrowUpRight, Terminal, MapPin } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.23, 1, 0.32, 1] }
  })
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: (i: number = 0) => ({
    opacity: 1, scale: 1,
    transition: { delay: i * 0.08, duration: 0.45, ease: [0.23, 1, 0.32, 1] }
  })
};

function Section({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section
      ref={ref}
      id={id}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.section>
  );
}

// Floating geometric shapes for hero
function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute top-20 left-[10%] w-32 h-32 border border-cyan-500/10 rounded-full"
        animate={{ y: [0, -20, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute top-40 right-[15%] w-20 h-20 border border-cyan-500/15 rotate-45"
        animate={{ y: [0, 15, 0], rotate: [45, 225, 405] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-32 left-[20%] w-16 h-16 bg-cyan-500/5 rounded-full"
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-[25%] w-24 h-24 border border-cyan-400/8 rounded-lg rotate-12"
        animate={{ y: [0, 10, 0], rotate: [12, -12, 12] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

// Typing animation for hero
function TypeWriter({ texts }: { texts: string[] }) {
  const [currentText, setCurrentText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(current.slice(0, charIndex + 1));
        setCharIndex(c => c + 1);
        if (charIndex + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setCurrentText(current.slice(0, charIndex - 1));
        setCharIndex(c => c - 1);
        if (charIndex <= 1) {
          setIsDeleting(false);
          setTextIndex(i => (i + 1) % texts.length);
        }
      }
    }, isDeleting ? 40 : 80);
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex, texts]);

  return (
    <span className="text-cyan-400">
      {currentText}<span className="animate-pulse">|</span>
    </span>
  );
}

// Project data
const projects = [
  {
    title: "MentorAI",
    subtitle: "AI Career Mentorship Platform",
    icon: Brain,
    description: "End-to-end RAG pipeline using FastAPI and LangGraph. Implements document chunking, HuggingFace embeddings, and FAISS vector indexing for multi-step LLM mentorship. Query response under 100ms with Docker containerization and WCAG-compliant React frontend supporting 5+ languages.",
    tech: ["Python", "FastAPI", "LangGraph", "FAISS", "Docker", "React"],
    github: "https://github.com/abinavmugundhan",
    color: "from-cyan-500/20 to-blue-600/20",
  },
  {
    title: "Intelligent Predictive Autoscaler",
    subtitle: "ML-Powered Infrastructure",
    icon: Zap,
    description: "PPO-based reinforcement learning autoscaler for Kubernetes predicting traffic spikes minutes ahead. Reduced infrastructure costs by 80% versus reactive threshold-based scaling. Tracked 50+ RL training runs with MLflow, provisioned via Terraform with Helm CI/CD.",
    tech: ["Python", "PPO", "Kubernetes", "AWS", "MLflow", "Terraform"],
    github: "https://github.com/abinavmugundhan",
    color: "from-purple-500/20 to-cyan-500/20",
  },
  {
    title: "OpenClear Finance Agent",
    subtitle: "Autonomous Trading System",
    icon: Code2,
    description: "Fully local autonomous trading agent using OpenClear engine with deterministic execution via YAML policy engine. Integrated Alpaca API for paper trading with real-time position tracking and audit logging. 1st Place winner at Perplexion Hackathon, SRMIST.",
    tech: ["Node.js", "TypeScript", "OpenClear", "Alpaca API", "Ollama", "MCP"],
    github: "https://github.com/abinavmugundhan",
    color: "from-emerald-500/20 to-cyan-500/20",
  },
  {
    title: "Full Stack Development",
    subtitle: "Twilight Private Limited",
    icon: Cloud,
    description: "Built RESTful API endpoints in Node.js/Express with React frontend integration. Implemented JWT authentication and role-based access control (RBAC) across multi-tenant applications. Optimized PostgreSQL queries reducing API response time by 35%.",
    tech: ["Node.js", "Express", "React", "PostgreSQL", "JWT", "Docker"],
    github: "https://github.com/abinavmugundhan",
    color: "from-orange-500/20 to-cyan-500/20",
  },
];

const skills = [
  { title: "AI Engineering", icon: Brain, items: ["Python, FastAPI (async/await)", "LLM APIs (OpenAI, Ollama)", "RAG Pipelines & Document Chunking", "FAISS Vector Indexing", "LangGraph Agent Orchestration", "Reinforcement Learning (PPO)"] },
  { title: "Backend & Infra", icon: Code2, items: ["Node.js, Express.js", "REST APIs, JWT Auth", "PostgreSQL, MySQL Optimization", "Docker, Kubernetes", "Terraform, CI/CD", "Helm Charts, AWS CLI"] },
  { title: "Cloud & Monitoring", icon: Cloud, items: ["AWS (EC2, S3, IAM, VPC, Lambda)", "CloudWatch, GCP", "Infrastructure as Code", "Monitoring & Logging", "Performance Optimization", "AWS Certified Practitioner"] },
  { title: "ML & Research", icon: Zap, items: ["PyTorch, scikit-learn", "HuggingFace Transformers", "MLflow Experiment Tracking", "Custom Gym Environments", "Model Optimization", "Experiment Management"] },
  { title: "Languages", icon: Terminal, items: ["Python, JavaScript, TypeScript", "Java, C++, SQL", "Bash / Linux", "Clean Code Practices", "DSA & Algorithms"] },
  { title: "Tools & Platforms", icon: GraduationCap, items: ["Git, GitHub, Jira", "Jupyter, VS Code", "Agile Sprint Workflow", "Linux, Docker", "Operating Systems, DBMS"] },
];

const awards = [
  { emoji: "🏆", title: "1st Place — Pentathon Hackathon", sub: "SRMIST | 2025" },
  { emoji: "🥈", title: "2nd Place — Aarush Club Hackathon", sub: "SRMIST | Jul 2025" },
  { emoji: "☁️", title: "AWS Certified AI Practitioner", sub: "Amazon Web Services | Oct 2025" },
  { emoji: "☁️", title: "AWS Certified Cloud Practitioner", sub: "Amazon Web Services | Mar 2026" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
        className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-white/5"
      >
        <div className="container py-4 flex justify-between items-center">
          <a href="#" className="text-xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              A.Mugundhan
            </span>
          </a>
          <div className="hidden sm:flex items-center gap-8">
            {["Experience", "Projects", "Skills", "Contact"].map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-muted-foreground hover:text-cyan-400 transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-cyan-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>
          <a href="mailto:abinavmugundhan011@gmail.com" className="hidden sm:block">
            <Button size="sm" className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold text-xs px-4">
              Hire Me
            </Button>
          </a>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <FloatingShapes />
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />

        <div className="container relative z-10 py-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-xs font-medium text-cyan-400">Open to opportunities</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 leading-[1.1] tracking-tight"
            >
              Hi, I'm <span className="text-cyan-400">Abinav</span>
              <br />
              <span className="text-3xl sm:text-4xl md:text-5xl text-muted-foreground">
                I build{" "}
                <TypeWriter texts={["AI systems", "scalable infra", "full-stack apps", "ML pipelines"]} />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="text-base sm:text-lg text-muted-foreground mb-4 max-w-2xl leading-relaxed"
            >
              AI Engineering Intern building production-grade RAG pipelines, autonomous trading agents, and RL-powered autoscalers. B.Tech CSE at SRMIST with AWS certifications.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-3 text-sm text-muted-foreground mb-8"
            >
              <MapPin className="w-4 h-4 text-cyan-400" />
              <span>Chennai, India</span>
              <span className="text-border">•</span>
              <GraduationCap className="w-4 h-4 text-cyan-400" />
              <span>SRMIST — B.Tech CSE</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex gap-3 flex-wrap"
            >
              <a href="#contact">
                <Button className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-6">
                  Get in Touch
                </Button>
              </a>
              <a href="https://github.com/abinavmugundhan" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="border-white/10 hover:border-cyan-500/40 hover:bg-cyan-500/5">
                  <Github className="w-4 h-4 mr-2" /> GitHub
                </Button>
              </a>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        </motion.div>
      </section>

      {/* Experience Section */}
      <Section id="experience" className="py-20 border-t border-white/5">
        <div className="container">
          <motion.div variants={fadeUp} custom={0} className="mb-12">
            <div className="flex items-center gap-3 mb-3">
              <Briefcase className="w-5 h-5 text-cyan-400" />
              <span className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">Experience</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">Where I've Worked</h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-cyan-500/20 to-transparent" />

            <motion.div variants={fadeUp} custom={1} className="relative pl-12 md:pl-20 pb-12">
              <div className="absolute left-2.5 md:left-6.5 top-1.5 w-3 h-3 rounded-full bg-cyan-400 ring-4 ring-cyan-400/20" />
              <div className="bg-card/50 border border-white/5 rounded-xl p-6 hover:border-cyan-500/20 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-bold">AI Engineering Intern</h3>
                    <p className="text-cyan-400 text-sm font-medium">Current Role</p>
                  </div>
                  <span className="text-xs text-muted-foreground px-3 py-1 rounded-full border border-white/10">Present</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Building production-grade LLM systems, RAG pipelines, and autonomous agents. Working at the intersection of AI research and scalable backend systems.
                </p>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} custom={2} className="relative pl-12 md:pl-20">
              <div className="absolute left-2.5 md:left-6.5 top-1.5 w-3 h-3 rounded-full bg-cyan-400/60 ring-4 ring-cyan-400/10" />
              <div className="bg-card/50 border border-white/5 rounded-xl p-6 hover:border-cyan-500/20 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-bold">Full Stack Developer Intern</h3>
                    <p className="text-cyan-400 text-sm font-medium">Twilight Private Limited</p>
                  </div>
                  <span className="text-xs text-muted-foreground px-3 py-1 rounded-full border border-white/10">2024</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Built RESTful APIs with Node.js/Express, implemented JWT auth and RBAC, optimized PostgreSQL queries reducing response time by 35%. Delivered across Agile sprints.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Projects Section */}
      <Section id="projects" className="py-20 border-t border-white/5">
        <div className="container">
          <motion.div variants={fadeUp} custom={0} className="mb-12">
            <div className="flex items-center gap-3 mb-3">
              <Code2 className="w-5 h-5 text-cyan-400" />
              <span className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">Projects</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">Featured Work</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-5">
            {projects.map((project, i) => (
              <motion.div key={project.title} variants={scaleIn} custom={i + 1}>
                <Card className="group bg-card/40 border-white/5 hover:border-cyan-500/30 transition-all duration-300 overflow-hidden h-full">
                  <div className={`h-1 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold mb-1 group-hover:text-cyan-400 transition-colors">{project.title}</h3>
                        <p className="text-sm text-cyan-400/80 font-medium">{project.subtitle}</p>
                      </div>
                      <project.icon className="w-5 h-5 text-cyan-400/40 group-hover:text-cyan-400 transition-colors" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech.map(t => (
                        <span key={t} className="text-[11px] px-2 py-0.5 rounded-full bg-white/5 text-cyan-300/80 border border-white/5">
                          {t}
                        </span>
                      ))}
                    </div>
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-cyan-400 transition-colors">
                      <Github className="w-4 h-4" /> View Source <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Skills Section */}
      <Section id="skills" className="py-20 border-t border-white/5 bg-card/20">
        <div className="container">
          <motion.div variants={fadeUp} custom={0} className="mb-12">
            <div className="flex items-center gap-3 mb-3">
              <Zap className="w-5 h-5 text-cyan-400" />
              <span className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">Skills</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">Technical Arsenal</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.title}
                variants={scaleIn}
                custom={i + 1}
                className="group p-5 rounded-xl border border-white/5 bg-background/50 hover:border-cyan-500/20 transition-all duration-300"
              >
                <h3 className="font-bold text-sm text-cyan-400 mb-3 flex items-center gap-2">
                  <skill.icon className="w-4 h-4" />
                  {skill.title}
                </h3>
                <div className="space-y-1.5">
                  {skill.items.map(item => (
                    <p key={item} className="text-sm text-muted-foreground">{item}</p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Awards Section */}
      <Section className="py-20 border-t border-white/5">
        <div className="container">
          <motion.div variants={fadeUp} custom={0} className="mb-12">
            <div className="flex items-center gap-3 mb-3">
              <Award className="w-5 h-5 text-cyan-400" />
              <span className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">Recognition</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">Awards & Certifications</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {awards.map((award, i) => (
              <motion.div key={award.title} variants={fadeUp} custom={i + 1}>
                <Card className="bg-card/40 border-white/5 hover:border-cyan-500/20 transition-all p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 text-lg">
                      {award.emoji}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm mb-0.5">{award.title}</h3>
                      <p className="text-xs text-muted-foreground">{award.sub}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contact" className="py-20 border-t border-white/5 bg-card/20">
        <div className="container">
          <motion.div variants={fadeUp} custom={0} className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
              <Mail className="w-3 h-3 text-cyan-400" />
              <span className="text-xs font-medium text-cyan-400">Get in Touch</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Build Something</h2>
            <p className="text-muted-foreground mb-8">
              Interested in AI systems, infrastructure, or full-stack engineering? I'd love to connect.
            </p>
            <div className="flex justify-center gap-3 flex-wrap">
              <a href="mailto:abinavmugundhan011@gmail.com">
                <Button className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-6">
                  <Mail className="w-4 h-4 mr-2" /> Email Me
                </Button>
              </a>
              <a href="https://github.com/abinavmugundhan" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="border-white/10 hover:border-cyan-500/30 hover:bg-cyan-500/5">
                  <Github className="w-4 h-4 mr-2" /> GitHub
                </Button>
              </a>
              <a href="https://linkedin.com/in/abinavmugundhan" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="border-white/10 hover:border-cyan-500/30 hover:bg-cyan-500/5">
                  <Linkedin className="w-4 h-4 mr-2" /> LinkedIn
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8">
        <div className="container flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Abinav Mugundhan</p>
          <div className="flex gap-4">
            <a href="https://github.com/abinavmugundhan" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors"><Github className="w-4 h-4" /></a>
            <a href="https://linkedin.com/in/abinavmugundhan" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors"><Linkedin className="w-4 h-4" /></a>
            <a href="mailto:abinavmugundhan011@gmail.com" className="hover:text-cyan-400 transition-colors"><Mail className="w-4 h-4" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
