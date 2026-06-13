import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Code2, 
  BookOpen, 
  Sparkles, 
  ArrowRight, 
  Loader2, 
  Terminal, 
  Info,
  Bug,
  Layout,
  Rabbit,
  Palette
} from "lucide-react";
import Markdown from "react-markdown";

type ThemeKey = "pink" | "purple" | "blue" | "green" | "peach" | "cookie" | "midnight";

const THEMES: Record<ThemeKey, {
  name: string;
  bg: string;
  headerBg: string;
  accent: string;
  accentHover: string;
  text: string;
  border: string;
  shadow: string;
  cardBg: string;
  cardShadow: string;
  badgeBg: string;
  badgeText: string;
  prose: string;
}> = {
  pink: {
    name: "Blush Pink",
    bg: "bg-[#FFF5F8]",
    headerBg: "bg-[#FFF5F8]/80",
    accent: "bg-pink-500",
    accentHover: "hover:bg-pink-600",
    text: "text-[#4A3B44]",
    border: "border-pink-200",
    shadow: "shadow-pink-100",
    cardBg: "bg-white",
    cardShadow: "shadow-pink-200",
    badgeBg: "bg-pink-100",
    badgeText: "text-pink-600",
    prose: "prose-pink",
  },
  purple: {
    name: "Lavender",
    bg: "bg-[#F8F5FF]",
    headerBg: "bg-[#F8F5FF]/80",
    accent: "bg-purple-500",
    accentHover: "hover:bg-purple-600",
    text: "text-[#3D3B4A]",
    border: "border-purple-200",
    shadow: "shadow-purple-100",
    cardBg: "bg-white",
    cardShadow: "shadow-purple-200",
    badgeBg: "bg-purple-100",
    badgeText: "text-purple-600",
    prose: "prose-purple",
  },
  blue: {
    name: "Sky Blue",
    bg: "bg-[#F5FAFF]",
    headerBg: "bg-[#F5FAFF]/80",
    accent: "bg-blue-500",
    accentHover: "hover:bg-blue-600",
    text: "text-[#3B414A]",
    border: "border-blue-200",
    shadow: "shadow-blue-100",
    cardBg: "bg-white",
    cardShadow: "shadow-blue-200",
    badgeBg: "bg-blue-100",
    badgeText: "text-blue-600",
    prose: "prose-blue",
  },
  green: {
    name: "Matcha",
    bg: "bg-[#F5FFF8]",
    headerBg: "bg-[#F5FFF8]/80",
    accent: "bg-emerald-500",
    accentHover: "hover:bg-emerald-600",
    text: "text-[#3B4A41]",
    border: "border-emerald-200",
    shadow: "shadow-emerald-100",
    cardBg: "bg-white",
    cardShadow: "shadow-emerald-200",
    badgeBg: "bg-emerald-100",
    badgeText: "text-emerald-600",
    prose: "prose-emerald",
  },
  peach: {
    name: "Peach",
    bg: "bg-[#FFF9F5]",
    headerBg: "bg-[#FFF9F5]/80",
    accent: "bg-orange-400",
    accentHover: "hover:bg-orange-500",
    text: "text-[#4A413B]",
    border: "border-orange-200",
    shadow: "shadow-orange-100",
    cardBg: "bg-white",
    cardShadow: "shadow-orange-200",
    badgeBg: "bg-orange-100",
    badgeText: "text-orange-600",
    prose: "prose-orange",
  },
  cookie: {
    name: "Cookie",
    bg: "bg-[#FAF7F2]",
    headerBg: "bg-[#FAF7F2]/80",
    accent: "bg-[#8B5E3C]",
    accentHover: "hover:bg-[#6F492F]",
    text: "text-[#4A3728]",
    border: "border-[#E8D9C5]",
    shadow: "shadow-[#F0E6D8]",
    cardBg: "bg-white",
    cardShadow: "shadow-[#E8D9C5]",
    badgeBg: "bg-[#F3E9DD]",
    badgeText: "text-[#8B5E3C]",
    prose: "prose-stone",
  },
  midnight: {
    name: "Midnight Pink",
    bg: "bg-[#1A1618]",
    headerBg: "bg-[#1A1618]/90",
    accent: "bg-pink-400",
    accentHover: "hover:bg-pink-300",
    text: "text-pink-50",
    border: "border-pink-900/50",
    shadow: "shadow-pink-900/20",
    cardBg: "bg-[#2D2429]",
    cardShadow: "shadow-pink-950",
    badgeBg: "bg-pink-900/30",
    badgeText: "text-pink-300",
    prose: "prose-invert prose-pink",
  }
};

export default function App() {
  const [code, setCode] = useState("");
  const [explanation, setExplanation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentTheme, setCurrentTheme] = useState<ThemeKey>("pink");
  const resultRef = useRef<HTMLDivElement>(null);

  const t = THEMES[currentTheme];

  const handleExplain = async () => {
    if (!code.trim()) return;

    setIsLoading(true);
    setError("");
    setExplanation("");

    try {
      const response = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to get explanation. Please try again.");
      }

      const data = await response.json();
      setExplanation(data.explanation);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (explanation && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [explanation]);

  return (
    <div className={`min-h-screen ${t.bg} ${t.text} font-sans selection:bg-pink-100 transition-colors duration-500`}>
      {/* Decorative Background */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.05] bg-[radial-gradient(currentColor_1px,transparent_1px)] [background-size:30px_30px]" />

      <header className={`sticky top-0 z-50 ${t.headerBg} backdrop-blur-md border-b ${t.border} px-6 py-4`}>
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`${t.accent} p-2 rounded-2xl text-white shadow-lg ${t.shadow}`}>
              <Rabbit size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight">CodeBunny</h1>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 bg-white/50 p-1 rounded-full border border-black/5">
              {Object.keys(THEMES).map((key) => (
                <button
                  key={key}
                  onClick={() => setCurrentTheme(key as ThemeKey)}
                  className={`w-6 h-6 rounded-full transition-transform hover:scale-110 ${THEMES[key as ThemeKey].accent} ${currentTheme === key ? 'ring-2 ring-offset-2 ring-black/20 scale-110' : ''}`}
                  title={THEMES[key as ThemeKey].name}
                />
              ))}
            </div>
            <div className={`flex items-center gap-4 text-xs font-bold uppercase tracking-widest opacity-60`}>
              <span className="hidden sm:inline">Academic Tutor</span>
              <div className="w-1.5 h-1.5 bg-current rounded-full" />
              <span>AI Powered</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12 relative">
        <section className="mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className={`inline-flex items-center gap-2 px-4 py-1.5 ${t.badgeBg} ${t.badgeText} rounded-full text-xs font-bold uppercase tracking-widest mb-6 border ${t.border}`}>
              <Palette size={12} /> Theme Selection Available
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter">
              Professional Code Insights <br />
              <span className={t.badgeText}>Expressed with Clarity.</span>
            </h2>
            <p className="text-lg opacity-70 max-w-2xl mx-auto leading-relaxed">
              Submit your source code for a rigorous, student-focused breakdown. We provide technical overviews, logical analysis, and best practices.
            </p>
          </motion.div>
        </section>

        <section className="grid gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="group relative"
          >
            <div className={`${t.cardBg} border-4 ${t.border} rounded-[2.5rem] overflow-hidden shadow-xl ${t.shadow} transition-all`}>
              <div className={`${t.bg} px-6 py-4 flex items-center gap-2 border-b-4 ${t.border}`}>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-300" />
                  <div className="w-3 h-3 rounded-full bg-yellow-300" />
                  <div className="w-3 h-3 rounded-full bg-green-300" />
                </div>
                <span className="text-xs uppercase font-black tracking-widest ml-4 opacity-40">Source Input</span>
                <Terminal size={16} className="ml-auto opacity-30" />
              </div>
              
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter your code block here for professional analysis..."
                className={`w-full h-80 p-8 font-mono text-sm focus:outline-none resize-none ${t.cardBg} placeholder:opacity-20 text-current`}
              />

              <div className={`p-6 ${t.bg} opacity-80 flex flex-col sm:flex-row gap-6 items-center justify-between border-t-4 ${t.border}`}>
                <div className="flex flex-wrap justify-center gap-4 text-[10px] font-black uppercase tracking-widest">
                  <div className="flex items-center gap-2 opacity-60">
                    <Code2 size={12} /> Multi-Language
                  </div>
                  <div className="flex items-center gap-2 opacity-60">
                    <Layout size={12} /> Structural Analysis
                  </div>
                  <div className="flex items-center gap-2 opacity-60">
                    <Info size={12} /> Pedagogical Approach
                  </div>
                </div>

                <button
                  onClick={handleExplain}
                  disabled={isLoading || !code.trim()}
                  className={`w-full sm:w-auto px-10 py-4 ${t.accent} text-white rounded-[2rem] font-black flex items-center justify-center gap-3 ${t.accentHover} active:scale-95 transition-all shadow-lg ${t.shadow} disabled:opacity-30 disabled:pointer-events-none`}
                  id="explain_button"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      Analyzing Sequence...
                    </>
                  ) : (
                    <>
                      Generate Explanation
                      <ArrowRight size={20} />
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          <AnimatePresence>
            {(explanation || error) && (
              <motion.div
                ref={resultRef}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="mt-8 space-y-6"
              >
                {error ? (
                  <div className="bg-red-50 border-4 border-red-100 p-8 rounded-[2.5rem] flex items-start gap-5 text-red-700 shadow-xl">
                    <div className="bg-red-500 p-3 rounded-2xl text-white shadow-lg">
                      <Bug size={24} />
                    </div>
                    <div>
                      <h3 className="font-black text-xl mb-1 tracking-tight">System Notice</h3>
                      <p className="opacity-80 font-medium">{error}</p>
                    </div>
                  </div>
                ) : (
                  <div className="relative">
                    <div className={`absolute -left-6 -top-6 w-16 h-16 ${t.accent} rounded-full flex items-center justify-center text-white shadow-xl z-10 animate-bounce`}>
                      <Rabbit size={32} />
                    </div>

                    <div className={`${t.cardBg} border-4 ${t.border} rounded-[3rem] p-10 md:p-16 shadow-2xl ${t.cardShadow} select-text`}>
                      <div className={`prose ${t.prose} max-w-none 
                        prose-headings:font-black prose-headings:tracking-tighter prose-headings:text-current
                        prose-h1:text-4xl prose-h2:text-3xl prose-h3:text-2xl
                        prose-p:text-lg prose-p:leading-relaxed prose-p:opacity-80
                        prose-li:opacity-80 prose-li:my-2
                        prose-strong:text-current prose-strong:font-black
                        prose-code:bg-current/5 prose-code:text-current prose-code:px-2 prose-code:py-0.5 prose-code:rounded-lg prose-code:font-mono prose-code:text-sm prose-code:before:content-none prose-code:after:content-none
                        prose-pre:bg-[#2D2429] prose-pre:text-white prose-pre:p-8 prose-pre:rounded-[2rem] prose-pre:shadow-2xl
                        markdown-body`}
                      >
                        <Markdown>{explanation}</Markdown>
                      </div>

                      <div className={`mt-16 pt-10 border-t-2 ${t.border} flex flex-col md:flex-row items-center justify-between gap-8`}>
                        <div className="flex items-center gap-4">
                          <div className={`w-14 h-14 rounded-full ${t.badgeBg} flex items-center justify-center ${t.badgeText} shadow-inner`}>
                            <BookOpen size={28} />
                          </div>
                          <div>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Continuous Education</p>
                            <p className="text-base font-black">Was this explanation helpful?</p>
                          </div>
                        </div>
                        <div className="flex gap-4">
                          <button 
                            onClick={() => {
                              setCode("");
                              setExplanation("");
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className={`px-8 py-3 rounded-full border-2 ${t.border} text-current text-sm font-black hover:${t.accent} hover:text-white hover:${t.border} transition-all active:scale-95`}
                          >
                            New Session
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {!explanation && !isLoading && (
          <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-32 grid sm:grid-cols-3 gap-10"
          >
            {[
              { icon: Rabbit, title: "Structured Learning", text: "Complex subjects broken down into manageable pedagogical segments.", theme: "pink" },
              { icon: Layout, title: "Architectural Focus", text: "Analysis that highlights structural integrity and logic flow.", theme: "purple" },
              { icon: Sparkles, title: "Academic Rigor", text: "Professional explanations designed for academic comprehension.", theme: "blue" }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-4 p-8 group hover:scale-105 transition-transform">
                <div className={`p-4 rounded-3xl ${t.cardBg} border-2 border-black/5 shadow-lg opacity-80 group-hover:opacity-100 transition-all`}>
                  <feature.icon size={36} strokeWidth={1.5} />
                </div>
                <h3 className="font-black tracking-tight uppercase text-xs opacity-60">{feature.title}</h3>
                <p className="text-sm leading-relaxed opacity-40 italic">"{feature.text}"</p>
              </div>
            ))}
          </motion.section>
        )}
      </main>

      <footer className={`mt-32 border-t ${t.border} px-6 py-16 text-center`}>
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-6">
          <div className="flex gap-8 text-[11px] font-black uppercase tracking-[0.3em] opacity-30">
            <span>Code Analysis</span>
            <div className="w-2 h-2 bg-current rounded-full my-auto opacity-20" />
            <span>Academic Integrity</span>
            <div className="w-2 h-2 bg-current rounded-full my-auto opacity-20" />
            <span>Professional Growth</span>
          </div>
          <p className="text-xs font-bold opacity-20">© 2026 CodeBunny. Engineering Education with Heart.</p>
        </div>
      </footer>
    </div>
  );
}
