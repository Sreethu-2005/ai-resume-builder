import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { TemplateSelector, templateMeta } from '../templates';
import api from '../services/api';
import {
  Sparkles,
  User,
  FileText,
  Briefcase,
  GraduationCap,
  FolderGit2,
  Award,
  Globe,
  Plus,
  Trash2,
  Printer,
  ChevronRight,
  ChevronDown,
  Loader2,
  Target,
  ArrowLeft,
  ChevronLeft,
  ExternalLink,
  Bot,
  Copy,
  Check,
  Languages,
  Heart,
  Menu
} from 'lucide-react';

const BuilderPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    resume,
    loading,
    saving,
    loadSingleResume,
    updateResumeData,
    generateSummary,
    suggestSkills,
    generateExperienceDescription,
    generateProjectDescription,
    analyzeATS,
    generateCoverLetter,
    optimizeKeywords
  } = useResume();

  // Tabs / Steps management
  const [activeTab, setActiveTab] = useState('personal');
  const [previewScale, setPreviewScale] = useState(1);
  const [previewMobile, setPreviewMobile] = useState(false);

  // Auto-scaling logic for live A4 preview
  const previewContainerRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      if (!previewContainerRef.current) return;
      const parentWidth = previewContainerRef.current.clientWidth - 48; // account for p-6 padding
      const a4Width = 794; // A4 width in pixels
      
      if (previewMobile) {
        // Mobile View Scale
        const mobileTargetWidth = Math.min(340, parentWidth);
        setPreviewScale(mobileTargetWidth / a4Width);
      } else {
        // Desktop View Scale
        if (parentWidth < a4Width) {
          setPreviewScale(parentWidth / a4Width);
        } else {
          setPreviewScale(1);
        }
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [previewMobile, loading]);

  // AI Tool Overlays / Modals
  const [aiSummaryOpen, setAiSummaryOpen] = useState(false);
  const [aiSummaryLoading, setAiSummaryLoading] = useState(false);
  const [aiSummaryJob, setAiSummaryJob] = useState('');
  const [aiSummarySkills, setAiSummarySkills] = useState('');

  const [aiSkillsOpen, setAiSkillsOpen] = useState(false);
  const [aiSkillsLoading, setAiSkillsLoading] = useState(false);
  const [aiSkillsJob, setAiSkillsJob] = useState('');
  const [suggestedSkillsList, setSuggestedSkillsList] = useState([]);

  const [aiExpIdx, setAiExpIdx] = useState(null);
  const [aiExpLoading, setAiExpLoading] = useState(false);
  const [aiExpContext, setAiExpContext] = useState('');

  const [aiProjIdx, setAiProjIdx] = useState(null);
  const [aiProjLoading, setAiProjLoading] = useState(false);
  const [aiProjContext, setAiProjContext] = useState('');

  const [atsOpen, setAtsOpen] = useState(false);
  const [atsLoading, setAtsLoading] = useState(false);
  const [atsJobDesc, setAtsJobDesc] = useState('');
  const [atsReport, setAtsReport] = useState(null);

  const [coverOpen, setCoverOpen] = useState(false);
  const [coverLoading, setCoverLoading] = useState(false);
  const [coverCompany, setCoverCompany] = useState('');
  const [coverJobTitle, setCoverJobTitle] = useState('');
  const [coverJobDesc, setCoverJobDesc] = useState('');
  const [coverLetterText, setCoverLetterText] = useState('');
  const [coverCopied, setCoverCopied] = useState(false);

  const [kwOpen, setKwOpen] = useState(false);
  const [kwLoading, setKwLoading] = useState(false);
  const [kwJobDesc, setKwJobDesc] = useState('');
  const [kwSuggestions, setKwSuggestions] = useState([]);

  useEffect(() => {
    if (id) {
      loadSingleResume(id);
    }
  }, [id, loadSingleResume]);

  if (loading || !resume) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="text-slate-400 font-medium">Booting workspace...</p>
        </div>
      </div>
    );
  }

  // ==========================================
  // NESTED STATE UPDATE HANDLERS
  // ==========================================

  // Personal Info
  const handlePersonalUpdate = (key, value) => {
    updateResumeData({
      personalInfo: {
        ...resume.personalInfo,
        [key]: value
      }
    });
  };

  // Add Item to Array
  const handleAddArrayItem = (key, defaultObj) => {
    const arr = [...resume[key]];
    arr.push(defaultObj);
    updateResumeData({ [key]: arr });
  };

  // Remove Item from Array
  const handleRemoveArrayItem = (key, idx) => {
    const arr = [...resume[key]];
    arr.splice(idx, 1);
    updateResumeData({ [key]: arr });
  };

  // Update Array Item Key
  const handleUpdateArrayItem = (key, idx, itemKey, value) => {
    const arr = [...resume[key]];
    arr[idx] = {
      ...arr[idx],
      [itemKey]: value
    };
    updateResumeData({ [key]: arr });
  };

  // Reordering array helper (simulate simple Drag and Drop arrows)
  const handleMoveArrayItem = (key, idx, direction) => {
    const arr = [...resume[key]];
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= arr.length) return;
    
    // Swap
    const temp = arr[idx];
    arr[idx] = arr[targetIdx];
    arr[targetIdx] = temp;
    
    updateResumeData({ [key]: arr });
  };

  // ==========================================
  // GEMINI AI INTEGRATIONS IN ACTIONS
  // ==========================================

  // 1. AI Summary Writer
  const handleGenerateSummary = async (e) => {
    e.preventDefault();
    if (!aiSummaryJob.trim()) return;
    
    setAiSummaryLoading(true);
    try {
      const summaryText = await generateSummary(
        aiSummaryJob,
        aiSummarySkills,
        `${resume.experience?.length || 0} years experience`
      );
      updateResumeData({ summary: summaryText });
      setAiSummaryOpen(false);
      setAiSummaryJob('');
      setAiSummarySkills('');
    } catch (err) {
      alert(err.message || 'AI Summary gen failed.');
    } finally {
      setAiSummaryLoading(false);
    }
  };

  // 2. AI Skills Suggester
  const handleSuggestSkillsList = async (e) => {
    e.preventDefault();
    if (!aiSkillsJob.trim()) return;

    setAiSkillsLoading(true);
    try {
      const suggested = await suggestSkills(aiSkillsJob, 'Technology');
      setSuggestedSkillsList(suggested);
    } catch (err) {
      alert(err.message || 'AI Skills suggester failed.');
    } finally {
      setAiSkillsLoading(false);
    }
  };

  const addSuggestedSkills = () => {
    const currentSkills = [...resume.skills];
    // Avoid duplicates by skill name
    suggestedSkillsList.forEach((s) => {
      if (!currentSkills.some((cur) => cur.name.toLowerCase() === s.name.toLowerCase())) {
        currentSkills.push(s);
      }
    });
    updateResumeData({ skills: currentSkills });
    setAiSkillsOpen(false);
    setSuggestedSkillsList([]);
    setAiSkillsJob('');
  };

  // 3. AI Experience Bullet Writer
  const handleOptimizeExperience = async (idx) => {
    const exp = resume.experience[idx];
    if (!exp.company || !exp.position || !aiExpContext.trim()) return;

    setAiExpLoading(true);
    try {
      const optimizedBullets = await generateExperienceDescription(
        exp.company,
        exp.position,
        aiExpContext
      );
      handleUpdateArrayItem('experience', idx, 'description', optimizedBullets);
      setAiExpIdx(null);
      setAiExpContext('');
    } catch (err) {
      alert(err.message || 'AI Experience optimization failed.');
    } finally {
      setAiExpLoading(false);
    }
  };

  // 4. AI Project Bullet Writer
  const handleOptimizeProject = async (idx) => {
    const proj = resume.projects[idx];
    if (!proj.name || !aiProjContext.trim()) return;

    setAiProjLoading(true);
    try {
      const optimizedBullets = await generateProjectDescription(
        proj.name,
        proj.technologies.join(', '),
        aiProjContext
      );
      handleUpdateArrayItem('projects', idx, 'description', optimizedBullets);
      setAiProjIdx(null);
      setAiProjContext('');
    } catch (err) {
      alert(err.message || 'AI Project optimization failed.');
    } finally {
      setAiProjLoading(false);
    }
  };

  // 5. ATS Scanner Auditor
  const handleAnalyzeATS = async (e) => {
    e.preventDefault();
    if (!atsJobDesc.trim()) return;

    setAtsLoading(true);
    try {
      const report = await analyzeATS(resume._id, atsJobDesc);
      setAtsReport(report);
    } catch (err) {
      alert(err.message || 'ATS scanner analysis failed.');
    } finally {
      setAtsLoading(false);
    }
  };

  // 6. Cover Letter draft Writer
  const handleDraftCoverLetter = async (e) => {
    e.preventDefault();
    if (!coverJobTitle.trim() || !coverJobDesc.trim()) return;

    setCoverLoading(true);
    try {
      const letter = await generateCoverLetter(
        resume._id,
        coverCompany,
        coverJobTitle,
        coverJobDesc
      );
      setCoverLetterText(letter);
    } catch (err) {
      alert(err.message || 'Cover letter draft gen failed.');
    } finally {
      setCoverLoading(false);
    }
  };

  const copyCoverLetter = () => {
    navigator.clipboard.writeText(coverLetterText);
    setCoverCopied(true);
    setTimeout(() => setCoverCopied(false), 2000);
  };

  const tabs = [
    { id: 'personal', name: 'Personal Details', icon: User },
    { id: 'summary', name: 'Executive Summary', icon: FileText },
    { id: 'experience', name: 'Work History', icon: Briefcase },
    { id: 'projects', name: 'Projects List', icon: FolderGit2 },
    { id: 'education', name: 'Education History', icon: GraduationCap },
    { id: 'skills', name: 'Expert Skills', icon: Target },
    { id: 'certifications', name: 'Certifications', icon: Award },
    { id: 'languages', name: 'Languages tags', icon: Languages },
    { id: 'interests', name: 'Interests', icon: Heart },
    { id: 'styling', name: 'Themes Share', icon: Globe }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-300">
      
      {/* Editor top header (no-print) */}
      <header className="no-print h-16 sm:h-20 border-b border-slate-200 dark:border-white/5 bg-white dark:bg-slate-900 px-6 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <Link
            to="/dashboard"
            className="p-2 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 hover:text-slate-800 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="font-headings font-extrabold text-sm sm:text-base">{resume.title}</h1>
            {saving ? (
              <span className="text-[10px] text-primary dark:text-accent font-bold animate-pulse block">Autosaving cloud changes...</span>
            ) : (
              <span className="text-[10px] text-emerald-500 font-semibold block flex items-center gap-1"><Check className="h-3 w-3" /> Saved to cloud</span>
            )}
          </div>
        </div>

        {/* Dynamic actions */}
        <div className="flex items-center gap-3">
          
          {/* Quick theme selector tags */}
          <select
            value={resume.templateId}
            onChange={(e) => updateResumeData({ templateId: e.target.value })}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none text-slate-800 dark:text-white"
          >
            {templateMeta.map((template) => (
              <option key={template.id} value={template.id}>{template.name}</option>
            ))}
          </select>

          <button
            onClick={() => window.print()}
            className="btn-gradient px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2"
          >
            <Printer className="h-4 w-4" /> Print / Export PDF
          </button>
        </div>
      </header>

      {/* Main editor / preview split container */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative z-10">
        
        {/* Left Side: Accordion Tabs Form inputs (no-print) */}
        <section className="no-print w-full lg:w-1/2 flex flex-col border-r border-slate-250 dark:border-white/5 bg-white dark:bg-slate-900 overflow-hidden">
          
          {/* AI quick assistants buttons block */}
          <div className="p-4 border-b border-slate-150 dark:border-white/5 bg-slate-50 dark:bg-slate-900/50 flex flex-wrap gap-2 text-xs font-semibold">
            <button
              onClick={() => setAtsOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-accent/10 border border-accent/20 text-accent hover:bg-accent/15 transition-all text-xs"
            >
              <Target className="h-3.5 w-3.5" /> Scan ATS Match Score
            </button>
            <button
              onClick={() => setCoverOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary/10 border border-primary/20 text-primary dark:text-accent hover:bg-primary/15 transition-all text-xs"
            >
              <Bot className="h-3.5 w-3.5" /> Draft AI Cover Letter
            </button>
          </div>

          {/* Multistep tabs header list */}
          <div className="flex overflow-x-auto border-b border-slate-150 dark:border-white/5 scrollbar-none px-4 py-2 gap-1 bg-slate-50/50 dark:bg-slate-900/10">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-primary/15 to-secondary/15 text-primary dark:text-accent'
                      : 'text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" /> {tab.name}
                </button>
              );
            })}
          </div>

          {/* Tabs View Panels */}
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            
            {/* 1. Personal Information */}
            {activeTab === 'personal' && (
              <div className="space-y-4">
                <h3 className="font-headings font-extrabold text-sm uppercase tracking-widest text-slate-400 mb-4">Personal Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase block">Candidate Name</label>
                    <input
                      type="text"
                      value={resume.personalInfo?.fullName || ''}
                      onChange={(e) => handlePersonalUpdate('fullName', e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                      placeholder="e.g. John Doe"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase block">Target Job Title</label>
                    <input
                      type="text"
                      value={resume.personalInfo?.title || ''}
                      onChange={(e) => handlePersonalUpdate('title', e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                      placeholder="e.g. Lead Software Architect"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase block">Email Address</label>
                    <input
                      type="email"
                      value={resume.personalInfo?.email || ''}
                      onChange={(e) => handlePersonalUpdate('email', e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                      placeholder="e.g. dev@resumeai.com"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase block">Phone Number</label>
                    <input
                      type="text"
                      value={resume.personalInfo?.phone || ''}
                      onChange={(e) => handlePersonalUpdate('phone', e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                      placeholder="e.g. +1 555-0199"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase block">Location (City, Country)</label>
                    <input
                      type="text"
                      value={resume.personalInfo?.location || ''}
                      onChange={(e) => handlePersonalUpdate('location', e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                      placeholder="e.g. Austin, TX"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase block">Portfolio website</label>
                    <input
                      type="text"
                      value={resume.personalInfo?.website || ''}
                      onChange={(e) => handlePersonalUpdate('website', e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                      placeholder="e.g. sreethu.dev"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 2. Executive Summary */}
            {activeTab === 'summary' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-headings font-extrabold text-sm uppercase tracking-widest text-slate-400">Professional Summary</h3>
                  <button
                    onClick={() => setAiSummaryOpen(true)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary/15 border border-primary/20 text-primary dark:text-accent font-semibold text-xs active:scale-95 duration-200"
                  >
                    <Sparkles className="h-3 w-3" /> Draft with Gemini AI
                  </button>
                </div>
                
                <textarea
                  rows={6}
                  value={resume.summary || ''}
                  onChange={(e) => updateResumeData({ summary: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white leading-relaxed font-sans"
                  placeholder="Draft your professional elevator pitch here or use our Gemini assistant..."
                />
              </div>
            )}

            {/* 3. Work Experience */}
            {activeTab === 'experience' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-headings font-extrabold text-sm uppercase tracking-widest text-slate-400">Work Experience</h3>
                  <button
                    onClick={() => handleAddArrayItem('experience', { company: '', position: '', location: '', startDate: '', endDate: '', current: false, description: '' })}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-primary text-primary dark:text-accent font-semibold text-xs"
                  >
                    <Plus className="h-3 w-3" /> Add Experience
                  </button>
                </div>

                <div className="space-y-4">
                  {resume.experience?.map((exp, idx) => (
                    <div key={exp._id || idx} className="p-5 border border-slate-200 dark:border-white/5 rounded-2xl space-y-4 bg-slate-50/20 dark:bg-slate-950/20">
                      
                      {/* Accordion header with actions */}
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-slate-400">Experience #{idx + 1}</span>
                        <div className="flex gap-1.5">
                          <button
                            onClick={() => handleMoveArrayItem('experience', idx, 'up')}
                            disabled={idx === 0}
                            className="p-1 rounded bg-slate-100 dark:bg-white/5 disabled:opacity-30"
                          >
                            ▲
                          </button>
                          <button
                            onClick={() => handleMoveArrayItem('experience', idx, 'down')}
                            disabled={idx === resume.experience.length - 1}
                            className="p-1 rounded bg-slate-100 dark:bg-white/5 disabled:opacity-30"
                          >
                            ▼
                          </button>
                          <button
                            onClick={() => handleRemoveArrayItem('experience', idx)}
                            className="p-1.5 rounded bg-rose-500/10 text-rose-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) => handleUpdateArrayItem('experience', idx, 'company', e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                          placeholder="Company name"
                        />
                        <input
                          type="text"
                          value={exp.position}
                          onChange={(e) => handleUpdateArrayItem('experience', idx, 'position', e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                          placeholder="Job Position"
                        />
                        <input
                          type="text"
                          value={exp.startDate}
                          onChange={(e) => handleUpdateArrayItem('experience', idx, 'startDate', e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                          placeholder="Start Date (e.g. Jan 2024)"
                        />
                        <input
                          type="text"
                          value={exp.endDate}
                          disabled={exp.current}
                          onChange={(e) => handleUpdateArrayItem('experience', idx, 'endDate', e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white disabled:opacity-50"
                          placeholder="End Date (e.g. Present)"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id={`curr-${idx}`}
                          checked={exp.current}
                          onChange={(e) => handleUpdateArrayItem('experience', idx, 'current', e.target.checked)}
                          className="rounded text-primary border-slate-350 bg-slate-50 focus:ring-primary h-3.5 w-3.5"
                        />
                        <label htmlFor={`curr-${idx}`} className="text-xs text-slate-400">Currently work here</label>
                      </div>

                      {/* Description with AI Bullet writer trigger */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs">
                          <label className="font-bold text-slate-400 uppercase tracking-widest text-[9px]">Scope & Deliverables</label>
                          <button
                            type="button"
                            onClick={() => {
                              setAiExpIdx(idx);
                              setAiExpContext(exp.description || '');
                            }}
                            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/20 text-primary dark:text-accent font-semibold"
                          >
                            <Sparkles className="h-3 w-3" /> Optimize bullets
                          </button>
                        </div>
                        <textarea
                          rows={4}
                          value={exp.description}
                          onChange={(e) => handleUpdateArrayItem('experience', idx, 'description', e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white leading-relaxed font-mono"
                          placeholder="• Bullet points starting with a bullet character..."
                        />
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. Projects */}
            {activeTab === 'projects' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-headings font-extrabold text-sm uppercase tracking-widest text-slate-400">Personal & Client Projects</h3>
                  <button
                    onClick={() => handleAddArrayItem('projects', { name: '', description: '', technologies: [], url: '' })}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-primary text-primary dark:text-accent font-semibold text-xs"
                  >
                    <Plus className="h-3 w-3" /> Add Project
                  </button>
                </div>

                <div className="space-y-4">
                  {resume.projects?.map((proj, idx) => (
                    <div key={proj._id || idx} className="p-5 border border-slate-200 dark:border-white/5 rounded-2xl space-y-4 bg-slate-50/20 dark:bg-slate-950/20">
                      
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-slate-400">Project #{idx + 1}</span>
                        <button
                          onClick={() => handleRemoveArrayItem('projects', idx)}
                          className="p-1.5 rounded bg-rose-500/10 text-rose-500"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                          type="text"
                          value={proj.name}
                          onChange={(e) => handleUpdateArrayItem('projects', idx, 'name', e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                          placeholder="Project name"
                        />
                        <input
                          type="text"
                          value={proj.url}
                          onChange={(e) => handleUpdateArrayItem('projects', idx, 'url', e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                          placeholder="Project Link (e.g. GitHub)"
                        />
                      </div>

                      {/* Tech stack comma list */}
                      <input
                        type="text"
                        value={proj.technologies?.join(', ') || ''}
                        onChange={(e) => handleUpdateArrayItem('projects', idx, 'technologies', e.target.value.split(',').map(s => s.trim()))}
                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                        placeholder="Technologies (comma separated, e.g. React, Docker, AWS)"
                      />

                      {/* Description with AI Bullet writer trigger */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs">
                          <label className="font-bold text-slate-400 uppercase tracking-widest text-[9px]">Project context & bullets</label>
                          <button
                            type="button"
                            onClick={() => {
                              setAiProjIdx(idx);
                              setAiProjContext(proj.description || '');
                            }}
                            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/20 text-primary dark:text-accent font-semibold"
                          >
                            <Sparkles className="h-3 w-3" /> Optimize bullets
                          </button>
                        </div>
                        <textarea
                          rows={4}
                          value={proj.description}
                          onChange={(e) => handleUpdateArrayItem('projects', idx, 'description', e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white leading-relaxed font-mono"
                          placeholder="• Bullet points describing the deliverables..."
                        />
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. Education */}
            {activeTab === 'education' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-headings font-extrabold text-sm uppercase tracking-widest text-slate-400">Academic History</h3>
                  <button
                    onClick={() => handleAddArrayItem('education', { school: '', degree: '', fieldOfStudy: '', location: '', startDate: '', endDate: '', grade: '' })}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-primary text-primary dark:text-accent font-semibold text-xs"
                  >
                    <Plus className="h-3 w-3" /> Add Education
                  </button>
                </div>

                <div className="space-y-4">
                  {resume.education?.map((edu, idx) => (
                    <div key={edu._id || idx} className="p-5 border border-slate-200 dark:border-white/5 rounded-2xl space-y-4 bg-slate-50/20 dark:bg-slate-950/20">
                      
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-slate-400">Academic record #{idx + 1}</span>
                        <button
                          onClick={() => handleRemoveArrayItem('education', idx)}
                          className="p-1.5 rounded bg-rose-500/10 text-rose-500"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                          type="text"
                          value={edu.school}
                          onChange={(e) => handleUpdateArrayItem('education', idx, 'school', e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                          placeholder="School name"
                        />
                        <input
                          type="text"
                          value={edu.degree}
                          onChange={(e) => handleUpdateArrayItem('education', idx, 'degree', e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                          placeholder="Degree (e.g. Bachelor of Science)"
                        />
                        <input
                          type="text"
                          value={edu.fieldOfStudy}
                          onChange={(e) => handleUpdateArrayItem('education', idx, 'fieldOfStudy', e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                          placeholder="Field of Study (e.g. Computer Science)"
                        />
                        <input
                          type="text"
                          value={edu.grade}
                          onChange={(e) => handleUpdateArrayItem('education', idx, 'grade', e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                          placeholder="Grade / GPA (e.g. 3.9/4.0)"
                        />
                        <input
                          type="text"
                          value={edu.startDate}
                          onChange={(e) => handleUpdateArrayItem('education', idx, 'startDate', e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                          placeholder="Start Date"
                        />
                        <input
                          type="text"
                          value={edu.endDate}
                          onChange={(e) => handleUpdateArrayItem('education', idx, 'endDate', e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                          placeholder="End Date"
                        />
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. Skills */}
            {activeTab === 'skills' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-headings font-extrabold text-sm uppercase tracking-widest text-slate-400">Core Expertise</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setAiSkillsOpen(true)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary/15 border border-primary/20 text-primary dark:text-accent font-semibold text-xs active:scale-95 duration-200"
                    >
                      <Sparkles className="h-3 w-3" /> Auto skills
                    </button>
                    <button
                      onClick={() => handleAddArrayItem('skills', { name: '', level: 'Intermediate' })}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-primary text-primary dark:text-accent font-semibold text-xs"
                    >
                      <Plus className="h-3 w-3" /> Add Skill
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  {resume.skills?.map((s, idx) => (
                    <div key={idx} className="flex gap-3 items-center">
                      <input
                        type="text"
                        value={s.name}
                        onChange={(e) => handleUpdateArrayItem('skills', idx, 'name', e.target.value)}
                        className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                        placeholder="Skill name (e.g. JavaScript)"
                      />
                      <select
                        value={s.level}
                        onChange={(e) => handleUpdateArrayItem('skills', idx, 'level', e.target.value)}
                        className="px-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none text-slate-800 dark:text-white"
                      >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                        <option value="Expert">Expert</option>
                      </select>
                      <button
                        onClick={() => handleRemoveArrayItem('skills', idx)}
                        className="p-2.5 rounded bg-rose-500/10 text-rose-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 7. Certifications */}
            {activeTab === 'certifications' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-headings font-extrabold text-sm uppercase tracking-widest text-slate-400">Certifications</h3>
                  <button
                    onClick={() => handleAddArrayItem('certifications', { name: '', issuer: '', date: '', url: '' })}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-primary text-primary dark:text-accent font-semibold text-xs"
                  >
                    <Plus className="h-3 w-3" /> Add Certificate
                  </button>
                </div>

                <div className="space-y-4">
                  {resume.certifications?.map((c, idx) => (
                    <div key={idx} className="p-4 border border-slate-200 dark:border-white/5 rounded-2xl space-y-3 bg-slate-50/20 dark:bg-slate-950/20">
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={c.name}
                          onChange={(e) => handleUpdateArrayItem('certifications', idx, 'name', e.target.value)}
                          className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none text-slate-800 dark:text-white"
                          placeholder="Certificate name"
                        />
                        <input
                          type="text"
                          value={c.issuer}
                          onChange={(e) => handleUpdateArrayItem('certifications', idx, 'issuer', e.target.value)}
                          className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none text-slate-800 dark:text-white"
                          placeholder="Issuer"
                        />
                      </div>
                      <div className="flex gap-2 items-center">
                        <input
                          type="text"
                          value={c.date}
                          onChange={(e) => handleUpdateArrayItem('certifications', idx, 'date', e.target.value)}
                          className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none text-slate-800 dark:text-white"
                          placeholder="Date (e.g. 2024)"
                        />
                        <button
                          onClick={() => handleRemoveArrayItem('certifications', idx)}
                          className="p-2.5 rounded bg-rose-500/10 text-rose-500"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 8. Languages */}
            {activeTab === 'languages' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-headings font-extrabold text-sm uppercase tracking-widest text-slate-400">Languages</h3>
                  <button
                    onClick={() => handleAddArrayItem('languages', { name: '', proficiency: 'Professional' })}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-primary text-primary dark:text-accent font-semibold text-xs"
                  >
                    <Plus className="h-3 w-3" /> Add Language
                  </button>
                </div>

                <div className="space-y-2">
                  {resume.languages?.map((l, idx) => (
                    <div key={idx} className="flex gap-3 items-center">
                      <input
                        type="text"
                        value={l.name}
                        onChange={(e) => handleUpdateArrayItem('languages', idx, 'name', e.target.value)}
                        className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                        placeholder="Language (e.g. English)"
                      />
                      <select
                        value={l.proficiency}
                        onChange={(e) => handleUpdateArrayItem('languages', idx, 'proficiency', e.target.value)}
                        className="px-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none text-slate-800 dark:text-white"
                      >
                        <option value="Native">Native</option>
                        <option value="Professional">Professional</option>
                        <option value="Conversational">Conversational</option>
                        <option value="Basic">Basic</option>
                      </select>
                      <button
                        onClick={() => handleRemoveArrayItem('languages', idx)}
                        className="p-2.5 rounded bg-rose-500/10 text-rose-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'interests' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-headings font-extrabold text-sm uppercase tracking-widest text-slate-400">Interests & Hobbies</h3>
                  <button
                    onClick={() => handleAddArrayItem('interests', '')}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-primary text-primary dark:text-accent font-semibold text-xs"
                  >
                    <Plus className="h-3 w-3" /> Add Interest
                  </button>
                </div>

                <div className="space-y-3">
                  {resume.interests?.map((interest, idx) => (
                    <div key={idx} className="flex gap-3 items-center">
                      <input
                        type="text"
                        value={interest}
                        onChange={(e) => {
                          const updatedInterests = [...(resume.interests || [])];
                          updatedInterests[idx] = e.target.value;
                          updateResumeData({ interests: updatedInterests });
                        }}
                        className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                        placeholder="Your interest or hobby"
                      />
                      <button
                        onClick={() => handleRemoveArrayItem('interests', idx)}
                        className="p-2.5 rounded bg-rose-500/10 text-rose-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 9. Theme / Styles Settings */}
            {activeTab === 'styling' && (
              <div className="space-y-6">
                <h3 className="font-headings font-extrabold text-sm uppercase tracking-widest text-slate-400">Styling & Share Controls</h3>
                
                {/* Template framework selection */}
                <div className="space-y-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Active Layout style</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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
                      { id: 'twocolumn', name: 'Two-Column' },
                      { id: 'startup', name: 'Startup Theme' },
                      { id: 'portfolio', name: 'Tech Portfolio' },
                      { id: 'academic', name: 'Academic Resume' },
                      { id: 'executive', name: 'Premium Luxury' }
                    ].map((t) => (
                      <button
                        key={t.id}
                        onClick={() => updateResumeData({ templateId: t.id })}
                        className={`px-3 py-2.5 rounded-xl text-xs font-semibold text-center border transition-all ${
                          resume.templateId === t.id
                            ? 'border-primary bg-primary/10 text-primary dark:text-accent font-bold shadow-sm'
                            : 'border-slate-200 dark:border-white/5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'
                        }`}
                      >
                        {t.name}
                      </button>
                    ))}
                  </div>
                </div>

                <hr className="border-slate-200 dark:border-white/5" />

                {/* Public link share controls */}
                <div className="space-y-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Sharing Details</span>
                  <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/5">
                    <div>
                      <h5 className="text-xs font-bold">Public availability link</h5>
                      <span className="text-[10px] text-slate-400 block pt-0.5">Allows anyone to view or print your resume layout.</span>
                    </div>
                    <button
                      onClick={async () => {
                        const updated = { ...resume, isPublic: !resume.isPublic };
                        await api.put(`/resumes/${resume._id}`, updated);
                        loadSingleResume(resume._id);
                      }}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold ${
                        resume.isPublic
                          ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-500'
                          : 'border-slate-200 dark:border-white/10 text-slate-500 hover:text-white'
                      }`}
                    >
                      {resume.isPublic ? 'Public / Active' : 'Private / Locked'}
                    </button>
                  </div>

                  {resume.isPublic && (
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block">Shareable URL</span>
                      <div className="flex gap-2 items-center">
                        <input
                          type="text"
                          readOnly
                          value={`${window.location.origin}/share/${resume._id}`}
                          className="flex-1 px-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs text-slate-400 outline-none select-all"
                        />
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(`${window.location.origin}/share/${resume._id}`);
                            alert('Public link copied to clipboard!');
                          }}
                          className="p-2.5 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400"
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            )}

          </div>
        </section>

        {/* Right Side: Live preview (print-area holds resume) */}
        <section 
          ref={previewContainerRef}
          className="flex-1 bg-slate-200 dark:bg-slate-950/60 p-6 flex flex-col items-center justify-start overflow-y-auto relative z-10"
        >
          
          {/* Controls bar (no-print) */}
          <div className="no-print w-full max-w-4xl flex items-center justify-between pb-4 border-b border-slate-200 dark:border-white/5 mb-6 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 font-bold uppercase tracking-wider text-[10px]">A4 Canvas preview</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setPreviewMobile(false)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${!previewMobile ? 'bg-white dark:bg-white/10 text-slate-800 dark:text-white font-bold' : 'text-slate-400'}`}
              >
                Desktop Page
              </button>
              <button
                onClick={() => setPreviewMobile(true)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${previewMobile ? 'bg-white dark:bg-white/10 text-slate-800 dark:text-white font-bold' : 'text-slate-400'}`}
              >
                Mobile View
              </button>
            </div>
          </div>

          {/* Actual resume template viewport (has class print-area for @media print) */}
          <div
            className="w-full flex justify-center items-start overflow-hidden print:block print:w-full print:h-auto print:overflow-visible"
            style={{ height: `${1123 * previewScale}px` }}
          >
            <div
              className="preview-a4-page rounded-2xl overflow-hidden shadow-2xl print:shadow-none print:border-none print-area origin-top"
              style={{
                transform: `scale(${previewScale})`,
                transformOrigin: 'top center',
                width: '794px',
                minWidth: '794px',
                height: '1123px',
                minHeight: '1123px'
              }}
            >
              <TemplateSelector templateId={resume.templateId} data={resume} />
            </div>
          </div>

          <div className="h-6"></div>
        </section>

      </div>

      {/* ==========================================
          AI MODULE DRAWERS / OVERLAYS
      ========================================== */}

      {/* 1. AI Summary Modal */}
      {aiSummaryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-8 shadow-2xl relative">
            <h4 className="font-headings font-extrabold text-lg mb-2 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" /> AI Summary Writer
            </h4>
            <p className="text-xs text-slate-400 mb-6">Let Gemini compose a premium high-impact professional pitch for your title.</p>

            <form onSubmit={handleGenerateSummary} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Job Title / Focus</label>
                <input
                  type="text"
                  required
                  value={aiSummaryJob}
                  onChange={(e) => setAiSummaryJob(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs text-slate-800 dark:text-white"
                  placeholder="e.g. Lead React Developer"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Key stack tags (optional)</label>
                <input
                  type="text"
                  value={aiSummarySkills}
                  onChange={(e) => setAiSummarySkills(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs text-slate-800 dark:text-white"
                  placeholder="e.g. React.js, GraphQL, Node.js"
                />
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-white/5 mt-6">
                <button
                  type="button"
                  onClick={() => setAiSummaryOpen(false)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={aiSummaryLoading}
                  className="flex-1 py-3 btn-gradient rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  {aiSummaryLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Generate Pitch'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. AI Skill Auto injector */}
      {aiSkillsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-8 shadow-2xl relative">
            <h4 className="font-headings font-extrabold text-lg mb-2 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" /> AI Skills Generator
            </h4>
            <p className="text-xs text-slate-400 mb-6">Suggest 8-12 premium technical and soft skills for your focus.</p>

            <div className="space-y-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={aiSkillsJob}
                  onChange={(e) => setAiSkillsJob(e.target.value)}
                  className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs text-slate-800 dark:text-white"
                  placeholder="e.g. DevOps Engineer"
                />
                <button
                  onClick={handleSuggestSkillsList}
                  disabled={aiSkillsLoading}
                  className="px-4 py-2.5 btn-gradient rounded-xl text-xs font-semibold flex items-center gap-1"
                >
                  {aiSkillsLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : 'Scan'}
                </button>
              </div>

              {suggestedSkillsList.length > 0 && (
                <div className="space-y-3 pt-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Select skills to inject</span>
                  <div className="max-h-48 overflow-y-auto border border-slate-200 dark:border-white/5 rounded-xl p-3 bg-slate-50 dark:bg-slate-950 flex flex-wrap gap-1.5">
                    {suggestedSkillsList.map((s, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-primary/10 text-primary dark:text-accent border border-primary/20"
                      >
                        {s.name} ({s.level})
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={addSuggestedSkills}
                    className="w-full py-3 btn-gradient rounded-xl text-xs font-bold"
                  >
                    Inject Skills Into Resume
                  </button>
                </div>
              )}

              <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-white/5 mt-6">
                <button
                  type="button"
                  onClick={() => setAiSkillsOpen(false)}
                  className="w-full py-3 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-500 text-center"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. AI Experience Description Improver */}
      {aiExpIdx !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-8 shadow-2xl relative">
            <h4 className="font-headings font-extrabold text-lg mb-2 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" /> AI Experience Bullet Writer
            </h4>
            <p className="text-xs text-slate-400 mb-6">Convert raw work draft duties into high-impact STAR bullets using Gemini.</p>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Raw Task Duties Context / Key results</label>
                <textarea
                  rows={5}
                  value={aiExpContext}
                  onChange={(e) => setAiExpContext(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs text-slate-800 dark:text-white leading-relaxed font-mono"
                  placeholder="e.g. helped refactor database. sped up api response. collaborated in agile squad..."
                />
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-white/5 mt-6">
                <button
                  type="button"
                  onClick={() => setAiExpIdx(null)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-500"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleOptimizeExperience(aiExpIdx)}
                  disabled={aiExpLoading || !aiExpContext.trim()}
                  className="flex-1 py-3 btn-gradient rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  {aiExpLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Rewrite bullets'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. AI Project Description Improver */}
      {aiProjIdx !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-8 shadow-2xl relative">
            <h4 className="font-headings font-extrabold text-lg mb-2 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" /> AI Project Bullet Writer
            </h4>
            <p className="text-xs text-slate-400 mb-6">Synthesize raw project features into tech-focused action points.</p>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Raw Project descriptions / contextual scopes</label>
                <textarea
                  rows={5}
                  value={aiProjContext}
                  onChange={(e) => setAiProjContext(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs text-slate-800 dark:text-white leading-relaxed font-mono"
                  placeholder="e.g. built a budget app. used react. connected mongodb. had beautiful dashboards..."
                />
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-white/5 mt-6">
                <button
                  type="button"
                  onClick={() => setAiProjIdx(null)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-500"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleOptimizeProject(aiProjIdx)}
                  disabled={aiProjLoading || !aiProjContext.trim()}
                  className="flex-1 py-3 btn-gradient rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  {aiProjLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Rewrite bullets'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. ATS Scanner auditor panel overlay */}
      {atsOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-xl h-full rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-8 shadow-2xl relative overflow-y-auto space-y-6 flex flex-col justify-between">
            
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-3 border-b border-slate-200 dark:border-white/5">
                <h4 className="font-headings font-extrabold text-lg flex items-center gap-2">
                  <Target className="h-5 w-5 text-accent" /> ATS Compliance Auditor
                </h4>
                <button
                  onClick={() => {
                    setAtsOpen(false);
                    setAtsReport(null);
                    setAtsJobDesc('');
                  }}
                  className="p-1 rounded bg-slate-100 dark:bg-white/5 text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              {!atsReport ? (
                <form onSubmit={handleAnalyzeATS} className="space-y-4">
                  <p className="text-xs text-slate-400">Copy the complete target job description details to scan your resume alignment, keyword gaps, and formatting critique.</p>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Job Posting Description</label>
                    <textarea
                      rows={12}
                      required
                      value={atsJobDesc}
                      onChange={(e) => setAtsJobDesc(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs text-slate-800 dark:text-white leading-relaxed font-sans"
                      placeholder="Paste the target job listing details..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={atsLoading}
                    className="w-full py-4 btn-gradient rounded-xl text-sm font-bold flex items-center justify-center gap-2"
                  >
                    {atsLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <>Scan ATS Alignment <ChevronRight className="h-4 w-4" /></>}
                  </button>
                </form>
              ) : (
                <div className="space-y-6">
                  {/* Score block */}
                  <div className="flex items-center gap-6 p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5">
                    <div className="h-20 w-20 rounded-full border-4 border-accent text-accent flex items-center justify-center font-black text-2xl animate-pulse">
                      {atsReport.score}%
                    </div>
                    <div>
                      <h5 className="font-bold text-sm">ATS Alignment rating</h5>
                      <p className="text-xs text-slate-400 pt-0.5">Evaluated against target specifications.</p>
                    </div>
                  </div>

                  {/* Strengths list */}
                  {atsReport.analysis?.strengths?.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-emerald-500 uppercase block tracking-wider">Visual & Contextual Strengths</span>
                      <ul className="list-disc ml-5 space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                        {atsReport.analysis.strengths.map((str, i) => <li key={i}>{str}</li>)}
                      </ul>
                    </div>
                  )}

                  {/* Missing keywords list */}
                  {atsReport.analysis?.keywords?.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-amber-500 uppercase block tracking-wider">Detected Keyword Gaps</span>
                      <div className="flex flex-wrap gap-1.5">
                        {atsReport.analysis.keywords.map((kw, i) => (
                          <span key={i} className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-amber-500/10 border border-amber-500/20 text-amber-500">
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action items */}
                  {atsReport.analysis?.impact?.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-primary uppercase block tracking-wider">STAR Impact Corrections</span>
                      <ul className="list-disc ml-5 space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                        {atsReport.analysis.impact.map((imp, i) => <li key={i}>{imp}</li>)}
                      </ul>
                    </div>
                  )}

                  <button
                    onClick={() => setAtsReport(null)}
                    className="w-full py-3.5 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-500 text-center"
                  >
                    Scan Another Job Description
                  </button>
                </div>
              )}
            </div>

            <div className="pt-6 border-t border-slate-200 dark:border-white/5 text-center text-xs text-slate-400 font-semibold">
              Powered by Google Gemini generative AI engines
            </div>
          </div>
        </div>
      )}

      {/* 6. Cover Letter Drawer panel overlay */}
      {coverOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-xl h-full rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-8 shadow-2xl relative overflow-y-auto space-y-6 flex flex-col justify-between">
            
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-3 border-b border-slate-200 dark:border-white/5">
                <h4 className="font-headings font-extrabold text-lg flex items-center gap-2">
                  <Bot className="h-5 w-5 text-primary" /> Cover Letter Generator
                </h4>
                <button
                  onClick={() => {
                    setCoverOpen(false);
                    setCoverLetterText('');
                    setCoverCompany('');
                    setCoverJobTitle('');
                    setCoverJobDesc('');
                  }}
                  className="p-1 rounded bg-slate-100 dark:bg-white/5 text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              {!coverLetterText ? (
                <form onSubmit={handleDraftCoverLetter} className="space-y-4">
                  <p className="text-xs text-slate-400">Let Gemini analyze your active resume details and draft a highly-engaging cover letter customized for your target corporate role.</p>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Company Name</label>
                      <input
                        type="text"
                        required
                        value={coverCompany}
                        onChange={(e) => setCoverCompany(e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs text-slate-800 dark:text-white"
                        placeholder="e.g. Stripe"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Target Job Title</label>
                      <input
                        type="text"
                        required
                        value={coverJobTitle}
                        onChange={(e) => setCoverJobTitle(e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs text-slate-800 dark:text-white"
                        placeholder="e.g. Lead Architect"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Target Job description (for context matching)</label>
                    <textarea
                      rows={8}
                      required
                      value={coverJobDesc}
                      onChange={(e) => setCoverJobDesc(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs text-slate-800 dark:text-white leading-relaxed font-sans"
                      placeholder="Paste details of the role description here..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={coverLoading}
                    className="w-full py-4 btn-gradient rounded-xl text-sm font-bold flex items-center justify-center gap-2"
                  >
                    {coverLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <>Draft Cover Letter <ChevronRight className="h-4 w-4" /></>}
                  </button>
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Generated Draft Letter</span>
                    <button
                      onClick={copyCoverLetter}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 hover:text-white"
                    >
                      {coverCopied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                      {coverCopied ? 'Copied' : 'Copy Letter Text'}
                    </button>
                  </div>

                  <div className="p-5 rounded-2xl border border-white/5 bg-slate-50 dark:bg-slate-950 leading-relaxed font-mono text-xs text-slate-600 dark:text-slate-300 max-h-[450px] overflow-y-auto whitespace-pre-wrap">
                    {coverLetterText}
                  </div>

                  <button
                    onClick={() => setCoverLetterText('')}
                    className="w-full py-3.5 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-500 text-center"
                  >
                    Generate Another Cover Letter
                  </button>
                </div>
              )}

            </div>

            <div className="pt-6 border-t border-slate-200 dark:border-white/5 text-center text-xs text-slate-400 font-semibold">
              Powered by Google Gemini generative AI engines
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default BuilderPage;
