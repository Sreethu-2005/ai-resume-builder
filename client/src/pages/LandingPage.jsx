import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Zap,
  Target,
  FileDown,
  ArrowRight,
  Shield,
  Palette,
  Layers,
  ChevronDown,
  ChevronUp,
  Star,
  Check
} from 'lucide-react';

const LandingPage = () => {
  const [typingText, setTypingText] = useState('');
  const [activeFAQ, setActiveFAQ] = useState(null);

  const fullText = "Full-Stack Software Engineer specializing in React, Node.js, and high-performance cloud databases. Spearheaded architecture optimization resulting in a 40% loading speed improvement across consumer facing portals...";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypingText((prev) => prev + fullText.charAt(index));
      index++;
      if (index >= fullText.length) {
        setTimeout(() => {
          setTypingText('');
          index = 0;
        }, 5000); // Wait 5s before resetting loop
      }
    }, 45);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      title: "ATS Optimization Scoring",
      desc: "Instantly scan your resume against any job description. Uncover missing keyword filters, visual formatting flaws, and receive actionable tips to secure interviews.",
      icon: Target,
      color: "from-[#06B6D4] to-[#3B82F6]"
    },
    {
      title: "Google Gemini AI Writer",
      desc: "Draft professional executive summaries, action-driven experience STAR bullets, and customized skills lists tailored to your target industry in one tap.",
      icon: Sparkles,
      color: "from-[#6C63FF] to-[#8B5CF6]"
    },
    {
      title: "5 Premium Styles",
      desc: "Switch between modern dual-column, clean classic, authoritative corporate, colorful creative, or neon glowing glassmorphism interfaces immediately.",
      icon: Palette,
      color: "from-[#EC4899] to-[#F43F5E]"
    },
    {
      title: "PDF Selectable Exports",
      desc: "Download high-fidelity selectable text resumes. Guaranteed to bypass machine screeners and render beautifully on recruiters' desks.",
      icon: FileDown,
      color: "from-[#10B981] to-[#059669]"
    }
  ];

  const templatesList = [
    { name: "Modern Professional", style: "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100", label: "Balanced professional layout with strong headers" },
    { name: "Minimalist", style: "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300", label: "Clean spacing, simple lines for readability" },
    { name: "Creative Designer", style: "bg-gradient-to-br from-fuchsia-600 via-purple-600 to-blue-500 text-white shadow-lg", label: "Bold visuals and creative section cards" },
    { name: "Corporate Executive", style: "bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white", label: "Executive layout with polished trust signals" },
    { name: "Software Developer", style: "bg-slate-950 text-cyan-100 border border-cyan-400/20 shadow-[0_0_20px_rgba(6,182,212,0.15)]", label: "Tech-driven styling with developer cues" },
    { name: "Student/Fresher", style: "bg-gradient-to-br from-yellow-50 via-orange-100 to-pink-100 text-slate-900 border border-orange-200", label: "Fresh candidate layout for early-career roles" },
    { name: "ATS-Friendly", style: "bg-white text-slate-900 border border-slate-200 shadow-sm", label: "Scanner-friendly sections with readable headings" },
    { name: "Dark Theme", style: "bg-slate-950 text-cyan-100 border border-cyan-500/20 shadow-[0_0_30px_rgba(14,165,233,0.15)]", label: "Moody, high-contrast resume design" },
    { name: "Elegant Classic", style: "bg-amber-50 text-slate-900 border border-amber-200 shadow-sm", label: "Sophisticated serif styling with refined spacing" },
    { name: "Infographic Style", style: "bg-slate-900 text-white border border-slate-700 shadow-lg", label: "Data bars, visual timelines, polished metrics" },
    { name: "Two-Column Layout", style: "bg-white text-slate-900 border border-slate-200 shadow-sm", label: "Balanced column layout for detailed resumes" },
    { name: "Startup Theme", style: "bg-indigo-950 text-white border border-indigo-500 shadow-lg", label: "Vibrant cards and modern brand-forward visuals" },
    { name: "Tech Portfolio", style: "bg-slate-950 text-cyan-100 border border-cyan-400/20 shadow-[0_0_20px_rgba(56,189,248,0.15)]", label: "Portfolio-friendly layout for engineering work" },
    { name: "Academic Resume", style: "bg-white text-slate-900 border border-slate-200 shadow-sm", label: "Education-first format with clear researcher focus" },
    { name: "Premium Luxury", style: "bg-slate-950 text-amber-100 border border-amber-300 shadow-2xl", label: "Luxury editorial styling for senior executive resumes" }
  ];

  const faqs = [
    {
      q: "Is the exported PDF compliant with Applicant Tracking Systems (ATS)?",
      a: "Absolutely. Rather than exporting your resume as a flat image (which automated scanners cannot parse), ResumeAI generates strict paginated CSS layers. This guarantees that all text sections remain highly selectable and searchable by HR databases."
    },
    {
      q: "How does the Google Gemini integration work?",
      a: "Our backend utilizes the official Google Gemini SDK. By supplying parameters like your target job title, core stack, or drafts of your history, our engineered prompt wrappers rewrite sentences, suggest modern keywords, and structure letters for optimal conversion."
    },
    {
      q: "Can I try the platform for free?",
      a: "Yes! Our Free tier allows you to create up to two resumes, switch styles, and generate AI suggestions with local fallbacks. Upgrading to our Pro plan unlocks unlimited saves, active cloud sync, and direct access to full cover letter drafts."
    },
    {
      q: "Where is my personal resume data stored?",
      a: "All personal information and resume structures are securely stored in our encrypted MongoDB Atlas cloud instance. You can toggle public sharing at any time or purge your history instantly."
    }
  ];

  return (
    <div className="min-h-screen bg-lightBg dark:bg-darkBg transition-colors duration-300 relative overflow-hidden">
      
      {/* Background Animated Neon Blobs */}
      <div className="neon-blob blob-purple top-[10%] left-[-10%]"></div>
      <div className="neon-blob blob-blue top-[60%] right-[-10%]"></div>

      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 relative z-10">
        
        {/* Left Copy */}
        <div className="flex-1 space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/5 text-xs font-semibold text-primary dark:text-accent shadow-sm">
            <Zap className="h-3 w-3 fill-current" /> Next-Generation SaaS Platform
          </div>
          
          <h1 className="font-headings font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none text-slate-900 dark:text-white">
            Build Premium Resumes <br className="hidden sm:inline" />
            <span className="text-gradient">Powered by Gemini AI</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
            Bypass keyword screeners, scan formatting against job posts, and design breathtaking portfolio-ready resumes immediately. Land your dream role.
          </p>

          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
            <Link
              to="/signup"
              className="px-8 py-4 rounded-2xl text-base font-semibold text-white bg-gradient-to-r from-primary via-secondary to-accent shadow-lg shadow-primary/20 hover:shadow-glass-hover active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              Get Started Free <ArrowRight className="h-5 w-5" />
            </Link>
            <a
              href="#features"
              className="px-8 py-4 rounded-2xl text-base font-semibold border border-slate-200 dark:border-white/10 bg-white/30 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors flex items-center justify-center text-slate-700 dark:text-slate-300"
            >
              See AI Features
            </a>
          </div>

          {/* Social Proof metrics */}
          <div className="pt-6 border-t border-slate-200 dark:border-white/5 flex flex-wrap justify-center lg:justify-start items-center gap-8 text-slate-500 dark:text-slate-400 text-sm">
            <div>
              <span className="block font-bold text-xl text-slate-900 dark:text-white">98%</span>
              ATS Success Score
            </div>
            <div>
              <span className="block font-bold text-xl text-slate-900 dark:text-white">100K+</span>
              Resumes Generated
            </div>
            <div className="flex items-center gap-1.5">
              <span className="block font-bold text-xl text-slate-900 dark:text-white">4.9/5</span>
              <div className="flex text-amber-400">
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Sandbox Typing Canvas */}
        <div className="flex-1 w-full max-w-xl">
          <div className="w-full rounded-3xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-[#0f172a]/60 backdrop-blur-md shadow-2xl p-6 relative overflow-hidden">
            
            {/* Header bar controls */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-white/5 mb-6 text-xs text-slate-400">
              <div className="flex items-center space-x-2">
                <span className="h-3 w-3 rounded-full bg-red-500/80"></span>
                <span className="h-3 w-3 rounded-full bg-yellow-500/80"></span>
                <span className="h-3 w-3 rounded-full bg-green-500/80"></span>
                <span className="font-semibold ml-2">Workspace: Active Preview</span>
              </div>
              <div className="flex gap-2">
                <span className="px-2 py-0.5 rounded bg-primary/20 text-primary dark:text-accent font-semibold">Gemini AI Engaged</span>
              </div>
            </div>

            {/* Sandbox Canvas */}
            <div className="space-y-6">
              <div className="flex gap-3 items-center">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-tr from-primary to-secondary text-white flex items-center justify-center font-bold text-lg shadow-md">
                  JD
                </div>
                <div>
                  <h4 className="font-bold text-sm">John Doe</h4>
                  <span className="text-xs text-slate-400">Full-Stack Engineer</span>
                </div>
              </div>

              {/* Typing Simulator */}
              <div className="space-y-2">
                <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold block">Professional Summary</span>
                <div className="min-h-32 text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-white/5 p-4 rounded-xl font-mono relative">
                  {typingText}
                  <span className="inline-block w-1.5 h-4 ml-0.5 bg-accent animate-pulse"></span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold block">ATS Align Rating</span>
                <div className="flex items-center gap-4">
                  <div className="flex-1 bg-slate-200 dark:bg-white/10 rounded-full h-3 overflow-hidden">
                    <div className="bg-gradient-to-r from-primary to-accent h-full animate-pulse" style={{ width: '85%' }}></div>
                  </div>
                  <span className="font-bold text-sm text-accent">85% Alignment</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 border-t border-slate-200 dark:border-white/5">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="font-headings font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Complete Suite of <span className="text-gradient">AI Assisted Resume Tools</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            Unleash professional resume algorithms to double your response velocity and land interviews with industry giants.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="p-8 rounded-3xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-[#0f172a]/60 backdrop-blur-md hover:border-primary/20 dark:hover:border-primary/20 transition-all duration-300 group hover:shadow-glass"
              >
                <div className={`p-4 bg-gradient-to-r ${feat.color} rounded-2xl text-white inline-block mb-6 shadow-lg group-hover:scale-105 transition-transform duration-300`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-headings font-bold text-xl mb-3 text-slate-900 dark:text-white">{feat.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Templates Showcase */}
      <section id="templates" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 border-t border-slate-200 dark:border-white/5">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="font-headings font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Curated <span className="text-gradient">Futuristic Layouts</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            Tailor-made resume frameworks designed for modern tech squads, traditional banks, or glowing portfolio shares.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {templatesList.map((item) => (
            <div
              key={item.name}
              className={`p-6 rounded-2xl flex flex-col justify-between min-h-[160px] shadow-sm transform hover:-translate-y-1 transition-all duration-300 ${item.style}`}
            >
              <div>
                <h4 className="font-bold text-sm uppercase tracking-wide opacity-90">{item.name}</h4>
                <p className="text-xs opacity-75 mt-2 leading-relaxed">{item.label}</p>
              </div>
              <span className="text-xs font-semibold block pt-4 opacity-80">Ready to Use</span>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 border-t border-slate-200 dark:border-white/5">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="font-headings font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white">
            What Candidates <span className="text-gradient">Are Saying</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Alex Rivera", role: "Software Architect at Stripe", text: "ResumeAI completely changed my job hunt. The ATS scorer correctly pointed out that I lacked AWS keywords, which I quickly fixed. I landed 4 big tech callbacks in 2 weeks!" },
            { name: "Sophia Martinez", role: "UI Designer at Netflix", text: "The Glassmorphism template looks stunning! Sharing the live link was such a unique way to pitch recruiters. It completely fits modern design workflows." },
            { name: "Devon Chen", role: "DevOps Engineer at Cloudflare", text: "Generating bullet points using the STAR format with Gemini saved me hours of head scratching. The output is highly detailed, active, and clean!" }
          ].map((item, index) => (
            <div
              key={index}
              className="p-8 rounded-3xl border border-slate-200 dark:border-white/10 bg-white/40 dark:bg-[#0f172a]/40 backdrop-blur-md shadow-sm"
            >
              <div className="flex text-amber-400 gap-0.5 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6 italic">"{item.text}"</p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-white/10 flex items-center justify-center font-bold text-sm">
                  {item.name.substring(0, 1)}
                </div>
                <div>
                  <h5 className="font-bold text-sm text-slate-900 dark:text-white">{item.name}</h5>
                  <span className="text-xs text-slate-400">{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Cards */}
      <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 border-t border-slate-200 dark:border-white/5">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="font-headings font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white">
            Transparent, <span className="text-gradient">Flexible Pricing</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            Kick off free and expand access only when you need full premium portfolios.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          
          {/* Free Tier */}
          <div className="p-8 rounded-3xl border border-slate-200 dark:border-white/10 bg-white/40 dark:bg-[#0f172a]/40 backdrop-blur-md flex flex-col justify-between">
            <div>
              <h4 className="font-bold text-lg text-slate-500">Free Tier</h4>
              <span className="block text-4xl font-extrabold text-slate-900 dark:text-white my-4">$0</span>
              <p className="text-xs text-slate-400 mb-6">Perfect to test layouts and build simple resumes.</p>
              <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400 mb-8">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> Create up to 2 Resumes</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> Basic AI prompts</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> 5 standard templates</li>
              </ul>
            </div>
            <Link
              to="/signup"
              className="w-full text-center py-3 rounded-xl border border-slate-200 dark:border-white/10 font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors block"
            >
              Register Free
            </Link>
          </div>

          {/* Pro Tier (Popular) */}
          <div className="p-8 rounded-3xl border-2 border-primary bg-slate-950/70 backdrop-blur-md flex flex-col justify-between relative shadow-xl shadow-primary/10">
            <span className="absolute top-0 right-8 transform -translate-y-1/2 bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Most Popular
            </span>
            <div>
              <h4 className="font-bold text-lg text-primary">Pro Level</h4>
              <span className="block text-4xl font-extrabold text-white my-4">$12<span className="text-sm font-normal text-slate-400">/mo</span></span>
              <p className="text-xs text-slate-400 mb-6">Built for active candidates looking to stand out.</p>
              <ul className="space-y-3 text-sm text-slate-300 mb-8">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> Unlimited Resumes</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> Direct Gemini API integrations</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> Cover Letter Generator</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> Complete ATS score scan</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> Public sharing links</li>
              </ul>
            </div>
            <Link
              to="/signup"
              className="w-full text-center py-3 rounded-xl font-semibold bg-gradient-to-r from-primary to-secondary text-white block shadow-lg hover:opacity-95 active:scale-[0.98] transition-all"
            >
              Get Pro Access
            </Link>
          </div>

          {/* Enterprise Tier */}
          <div className="p-8 rounded-3xl border border-slate-200 dark:border-white/10 bg-white/40 dark:bg-[#0f172a]/40 backdrop-blur-md flex flex-col justify-between">
            <div>
              <h4 className="font-bold text-lg text-slate-500">Corporate</h4>
              <span className="block text-4xl font-extrabold text-slate-900 dark:text-white my-4">$39<span className="text-sm font-normal text-slate-400">/mo</span></span>
              <p className="text-xs text-slate-400 mb-6">For universities, colleges, and placement squads.</p>
              <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400 mb-8">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> Custom branding domains</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> Admin bulk operations dashboard</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> Dedicated API lines support</li>
              </ul>
            </div>
            <Link
              to="/signup"
              className="w-full text-center py-3 rounded-xl border border-slate-200 dark:border-white/10 font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors block"
            >
              Contact Sales
            </Link>
          </div>

        </div>
      </section>

      {/* FAQ Accordions */}
      <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto relative z-10 border-t border-slate-200 dark:border-white/5">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-headings font-bold text-3xl text-slate-900 dark:text-white">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeFAQ === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white/40 dark:bg-[#0f172a]/40 backdrop-blur-md overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setActiveFAQ(isOpen ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left font-semibold text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp className="h-4 w-4 text-primary" /> : <ChevronDown className="h-4 w-4 text-primary" />}
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-200 dark:border-white/5">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <Footer />

    </div>
  );
};

export default LandingPage;
