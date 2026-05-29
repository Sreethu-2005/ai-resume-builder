import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 dark:border-white/5 bg-[#F8FAFC] dark:bg-[#080d1a] py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Pitch */}
          <div className="space-y-4 col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 bg-gradient-to-r from-primary to-secondary rounded-lg text-white">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="font-headings font-bold text-lg text-slate-900 dark:text-white">
                Resume<span className="text-primary dark:text-accent">AI</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
              Create industry-grade, ATS-optimized resumes in seconds using advanced Google Gemini generative artificial intelligence models. Elevate your job application today.
            </p>
          </div>

          {/* Feature List */}
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white text-sm tracking-wider uppercase mb-4">Features</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><a href="#features" className="hover:text-primary dark:hover:text-accent transition-colors">ATS Scoring Analyzer</a></li>
              <li><a href="#features" className="hover:text-primary dark:hover:text-accent transition-colors">AI Job Summary Generator</a></li>
              <li><a href="#features" className="hover:text-primary dark:hover:text-accent transition-colors">STAR bullet point optimizer</a></li>
              <li><a href="#features" className="hover:text-primary dark:hover:text-accent transition-colors">Cover Letter Generator</a></li>
            </ul>
          </div>

          {/* Legal / Contact */}
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white text-sm tracking-wider uppercase mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><a href="#" className="hover:text-primary dark:hover:text-accent transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary dark:hover:text-accent transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary dark:hover:text-accent transition-colors">Support Center</a></li>
              <li><a href="#" className="hover:text-primary dark:hover:text-accent transition-colors">Contact Sales</a></li>
            </ul>
          </div>

        </div>

        <hr className="my-8 border-slate-200 dark:border-white/5" />

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} ResumeAI Inc. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Engineered with <Heart className="h-3 w-3 text-rose-500 fill-rose-500" /> using the MERN Stack and Gemini AI
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
