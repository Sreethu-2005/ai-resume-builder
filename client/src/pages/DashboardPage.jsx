import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import { useResume } from '../context/ResumeContext';
import api from '../services/api';
import {
  FileText,
  Plus,
  Copy,
  Trash2,
  ExternalLink,
  Target,
  Sparkles,
  BarChart3,
  TrendingUp,
  Share2,
  Loader2,
  Check,
  Globe,
  Lock
} from 'lucide-react';

const DashboardPage = () => {
  const {
    resumes,
    loadResumes,
    createResume,
    deleteResume,
    duplicateResume,
    updateResumeData
  } = useResume();
  
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalResumes: 0,
    avgAtsScore: 0,
    avgCompletion: 0,
  });
  const [statsLoading, setStatsLoading] = useState(true);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTemplate, setNewTemplate] = useState('modern');
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    loadResumes();
    fetchStats();
  }, [loadResumes]);

  const fetchStats = async () => {
    setStatsLoading(true);
    try {
      const res = await api.get('/resumes/stats');
      if (res.data.success) {
        setStats(res.data.data);
      }
    } catch (err) {
      console.warn('Failed to load dashboard metrics stats:', err.message);
    } finally {
      setStatsLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const created = await createResume(newTitle.trim(), newTemplate);
    if (created) {
      setCreateModalOpen(false);
      setNewTitle('');
      navigate(`/builder/${created._id}`);
    }
  };

  const handleDuplicate = async (id, e) => {
    e.stopPropagation();
    const cloned = await duplicateResume(id);
    if (cloned) {
      fetchStats();
    }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to permanently delete this resume?')) {
      const success = await deleteResume(id);
      if (success) {
        fetchStats();
      }
    }
  };

  const togglePublic = async (resumeObj, e) => {
    e.stopPropagation();
    try {
      const updated = { ...resumeObj, isPublic: !resumeObj.isPublic };
      await api.put(`/resumes/${resumeObj._id}`, updated);
      loadResumes();
    } catch (err) {
      console.error('Failed to toggle public state:', err.message);
    }
  };

  const copyShareLink = (id, e) => {
    e.stopPropagation();
    const domain = window.location.origin;
    const link = `${domain}/share/${id}`;
    navigator.clipboard.writeText(link);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const statCards = [
    { name: 'Total Resumes', value: stats.totalResumes, icon: FileText, color: 'text-primary bg-primary/10' },
    { name: 'Average ATS Score', value: `${stats.avgAtsScore}%`, icon: Target, color: 'text-accent bg-accent/10' },
    { name: 'Avg. Completion', value: `${stats.avgCompletion}%`, icon: TrendingUp, color: 'text-emerald-500 bg-emerald-500/10' }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        
        {/* Top welcome banner */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="font-headings font-extrabold text-2xl sm:text-3xl text-gradient">Your Workspace</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Design, optimize, and share your industry portfolios.</p>
          </div>
          
          <button
            onClick={() => setCreateModalOpen(true)}
            className="btn-gradient px-5 py-3 rounded-xl text-sm font-semibold flex items-center gap-2 transform active:scale-95 duration-200"
          >
            <Plus className="h-4 w-4" /> Create New Resume
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.name}
                className="p-6 rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-slate-900 shadow-sm flex items-center justify-between"
              >
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">{card.name}</span>
                  <span className="text-2xl font-extrabold">{statsLoading ? <Loader2 className="h-5 w-5 animate-spin text-slate-400" /> : card.value}</span>
                </div>
                <div className={`p-3.5 rounded-xl ${card.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Resume Cards Section */}
        <div className="space-y-4">
          <h3 className="font-headings font-bold text-lg">My Resumes</h3>
          
          {resumes.length === 0 ? (
            <div className="p-12 text-center border-2 border-dashed border-slate-200 dark:border-white/10 rounded-3xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-md">
              <div className="p-4 bg-primary/10 text-primary rounded-full inline-block mb-4">
                <FileText className="h-8 w-8" />
              </div>
              <h4 className="font-bold text-lg mb-1">No resumes yet</h4>
              <p className="text-sm text-slate-400 max-w-sm mx-auto mb-6">Create your first resume framework to start using ATS scanners and AI rewrites.</p>
              <button
                onClick={() => setCreateModalOpen(true)}
                className="btn-gradient px-5 py-3 rounded-xl text-sm font-semibold"
              >
                Build Resume Now
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resumes.map((item) => (
                <div
                  key={item._id}
                  onClick={() => navigate(`/builder/${item._id}`)}
                  className="rounded-3xl border border-slate-200 dark:border-white/5 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between min-h-[220px] cursor-pointer hover:border-primary/20 dark:hover:border-primary/20 hover:shadow-lg transition-all duration-300 relative group"
                >
                  {/* Top card segment */}
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <span className="px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-white/5 text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                        {item.templateId} Theme
                      </span>
                      <div className="flex items-center gap-1.5 z-10">
                        {/* Toggle public link */}
                        <button
                          onClick={(e) => togglePublic(item, e)}
                          title={item.isPublic ? 'Make Private' : 'Make Public/Shareable'}
                          className={`p-1.5 rounded-lg border transition-all ${
                            item.isPublic
                              ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-500'
                              : 'border-slate-200 dark:border-white/10 text-slate-400 hover:text-white'
                          }`}
                        >
                          {item.isPublic ? <Globe className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                        </button>
                      </div>
                    </div>

                    <h4 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-primary transition-colors leading-tight mb-2 truncate">
                      {item.title}
                    </h4>
                    
                    <p className="text-xs text-slate-400">
                      Last edited: {new Date(item.updatedAt).toLocaleDateString()} at {new Date(item.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>

                  {/* Bottom card segment / actions */}
                  <div className="flex items-center justify-between border-t border-slate-150 dark:border-white/5 pt-4 mt-6 z-10">
                    <div className="flex gap-2">
                      {item.isPublic && (
                        <button
                          onClick={(e) => copyShareLink(item._id, e)}
                          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 dark:text-slate-300"
                          title="Copy Public Link"
                        >
                          {copiedId === item._id ? <Check className="h-3 w-3 text-emerald-500" /> : <Share2 className="h-3 w-3" />}
                          {copiedId === item._id ? 'Copied' : 'Share'}
                        </button>
                      )}
                      
                      {item.isPublic && (
                        <a
                          href={`/share/${item._id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>

                    <div className="flex gap-1.5">
                      <button
                        onClick={(e) => handleDuplicate(item._id, e)}
                        className="p-1.5 rounded-lg border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400"
                        title="Duplicate Resume"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={(e) => handleDelete(item._id, e)}
                        className="p-1.5 rounded-lg border border-rose-500/20 hover:bg-rose-500/10 text-rose-500"
                        title="Delete Resume"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Creation Modal overlay */}
      {createModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-8 shadow-2xl relative">
            <h4 className="font-headings font-extrabold text-xl mb-2">Build New Resume</h4>
            <p className="text-xs text-slate-400 mb-6">Choose your layout framework and name your portfolio.</p>

            <form onSubmit={handleCreate} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Resume Name / Job Target</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-sm focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                  placeholder="e.g. John Doe - Full-Stack Engineer"
                  autoFocus
                />
              </div>

              {/* Template selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Starting Template</label>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { id: 'modern', name: 'Modern Professional' },
                    { id: 'minimal', name: 'Minimalist' },
                    { id: 'creative', name: 'Creative Designer' },
                    { id: 'corporate', name: 'Corporate Executive' },
                    { id: 'software', name: 'Software Developer' },
                    { id: 'vibrant', name: 'Student/Fresher' },
                    { id: 'ats', name: 'ATS-Friendly' },
                    { id: 'glassmorphism', name: 'Dark Theme' },
                    { id: 'elegant', name: 'Elegant Classic' },
                    { id: 'infographic', name: 'Infographic Style' },
                    { id: 'twocolumn', name: 'Two-Column Layout' },
                    { id: 'startup', name: 'Startup Theme' },
                    { id: 'portfolio', name: 'Tech Portfolio' },
                    { id: 'academic', name: 'Academic Resume' },
                    { id: 'executive', name: 'Premium Luxury' }
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setNewTemplate(t.id)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold text-center border transition-all ${
                        newTemplate === t.id
                          ? 'border-primary bg-primary/10 text-primary dark:text-accent font-bold'
                          : 'border-slate-200 dark:border-white/5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'
                      }`}
                    >
                      {t.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-white/5 mt-6">
                <button
                  type="button"
                  onClick={() => setCreateModalOpen(false)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 dark:border-white/10 text-sm font-semibold text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5 text-center"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 btn-gradient rounded-xl text-sm font-bold text-center"
                >
                  Create
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default DashboardPage;
