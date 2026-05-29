import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { TemplateSelector } from '../templates';
import { Printer, Sparkles, AlertCircle, ArrowLeft, Loader2 } from 'lucide-react';

const ShareViewPage = () => {
  const { id } = useParams();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchPublicResume = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/resumes/public/${id}`);
        if (res.data.success) {
          setResume(res.data.data);
        } else {
          setErrorMsg(res.data.message || 'This resume could not be retrieved.');
        }
      } catch (err) {
        setErrorMsg(err.response?.data?.message || 'Resume not found, or it has been flagged private by the owner.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchPublicResume();
    }
  }, [id]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0F172A] text-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="text-slate-400 font-medium">Retrieving public portfolio...</p>
        </div>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="min-h-screen bg-[#0F172A] text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md p-8 rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-md shadow-2xl text-center space-y-6">
          <div className="p-4 bg-red-500/10 text-red-500 rounded-full inline-block">
            <AlertCircle className="h-8 w-8" />
          </div>
          <h3 className="font-headings font-extrabold text-xl">Access Denied</h3>
          <p className="text-sm text-slate-400 leading-relaxed">{errorMsg}</p>
          <div className="flex flex-col gap-2 pt-4">
            <Link
              to="/"
              className="py-3 btn-gradient rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
            >
              <Sparkles className="h-4 w-4" /> Create Your Resume
            </Link>
            <Link to="/login" className="text-xs text-slate-500 hover:text-white transition-colors">
              Sign in to your account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans pb-12 transition-colors duration-300">
      
      {/* Top Banner Control bar (hidden during print) */}
      <header className="no-print h-16 sm:h-20 border-b border-slate-200 dark:border-white/5 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30 shadow-sm">
        
        {/* Brand Link */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="p-1.5 bg-gradient-to-r from-primary to-secondary rounded-lg text-white">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="font-headings font-bold text-base hidden sm:inline">
            Resume<span className="text-primary dark:text-accent">AI</span>
          </span>
        </Link>

        {/* Dynamic Title */}
        <span className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest max-w-[200px] sm:max-w-md truncate">
          Viewing: {resume.personalInfo?.fullName || 'Resume'}
        </span>

        {/* Print controls */}
        <button
          onClick={handlePrint}
          className="btn-gradient px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2"
        >
          <Printer className="h-4 w-4" /> Download / Print PDF
        </button>

      </header>

      {/* Main Print Wrapper Container */}
      <main className="flex justify-center mt-8 sm:mt-12 print-area px-4">
        <div className="preview-a4-page rounded-2xl overflow-hidden shadow-2xl print:shadow-none print:border-none">
          <TemplateSelector templateId={resume.templateId} data={resume} />
        </div>
      </main>

    </div>
  );
};

export default ShareViewPage;
