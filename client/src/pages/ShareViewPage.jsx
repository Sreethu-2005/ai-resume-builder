import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { TemplateSelector } from '../templates';
import { 
  Printer, 
  Sparkles, 
  AlertCircle, 
  Loader2,
  MessageSquare,
  X,
  User,
  Building,
  Mail,
  Phone,
  Briefcase,
  DollarSign,
  Send,
  CheckCircle2
} from 'lucide-react';

const ShareViewPage = () => {
  const { id } = useParams();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // Contact Drawer States
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [formData, setFormData] = useState({
    recruiterName: '',
    company: '',
    email: '',
    phone: '',
    jobTitle: '',
    salary: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  // Auto-Scaling A4 Preview logic
  const [scale, setScale] = useState(1);
  const previewContainerRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      if (!previewContainerRef.current) return;
      const parentWidth = previewContainerRef.current.clientWidth - 32; // account for px-4 padding
      const a4Width = 794;
      if (parentWidth < a4Width) {
        setScale(parentWidth / a4Width);
      } else {
        setScale(1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [loading]); // recalculate when data loads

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmitInquiry = async (e) => {
    e.preventDefault();
    setFormError('');

    // Basic Validation
    if (!formData.recruiterName.trim()) return setFormError('Name is required');
    if (!formData.company.trim()) return setFormError('Company is required');
    if (!formData.email.trim()) return setFormError('Email is required');
    if (!formData.jobTitle.trim()) return setFormError('Job title is required');
    if (!formData.message.trim()) return setFormError('Please enter a message');

    setSubmitting(true);
    try {
      const res = await api.post(`/responses/public/${id}`, formData);
      if (res.data.success) {
        setSuccess(true);
        // Clear form
        setFormData({
          recruiterName: '',
          company: '',
          email: '',
          phone: '',
          jobTitle: '',
          salary: '',
          message: ''
        });
      } else {
        setFormError(res.data.message || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setFormError(err.response?.data?.message || 'Failed to send inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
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

  const candidateName = resume.personalInfo?.fullName || 'the Candidate';

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans pb-12 transition-colors duration-300 relative overflow-x-hidden">
      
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
          Viewing: {candidateName}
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
      <main 
        ref={previewContainerRef}
        className="flex justify-center mt-8 sm:mt-12 overflow-hidden print:block print:mt-0 print:px-0 px-4"
        style={{ height: `${1123 * scale}px` }}
      >
        <div 
          className="preview-a4-page rounded-2xl overflow-hidden shadow-2xl print:shadow-none print:border-none print-area origin-top"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'top center',
            width: '794px',
            minWidth: '794px',
            height: '1123px',
            minHeight: '1123px'
          }}
        >
          <TemplateSelector templateId={resume.templateId} data={resume} />
        </div>
      </main>

      {/* Floating Recruiter Inquiry FAB */}
      <div className="fixed bottom-6 right-6 z-40 no-print">
        <button
          onClick={() => {
            setDrawerOpen(true);
            setSuccess(false);
          }}
          className="btn-gradient p-4 rounded-full sm:rounded-2xl sm:px-6 sm:py-3.5 shadow-xl flex items-center justify-center gap-2.5 transition-all duration-300 hover:scale-105 active:scale-95 group text-white border border-white/10"
          aria-label="Connect with candidate"
        >
          <MessageSquare className="h-5 w-5 sm:h-4 sm:w-4 animate-pulse group-hover:rotate-12 transition-transform" />
          <span className="text-sm font-bold tracking-wide hidden sm:inline">Contact {resume.personalInfo?.fullName?.split(' ')[0] || 'Candidate'}</span>
        </button>
      </div>

      {/* Contact Drawer Backdrop */}
      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm transition-opacity no-print"
        />
      )}

      {/* Contact Drawer Sidebar */}
      <aside
        className={`fixed inset-y-0 right-0 z-50 w-full sm:max-w-[480px] bg-slate-900 border-l border-white/10 text-white shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col no-print ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-slate-950/30">
          <div className="flex items-center gap-2 text-primary dark:text-accent">
            <Sparkles className="h-5 w-5" />
            <h3 className="font-headings font-bold text-lg">Send Inquiry to {resume.personalInfo?.fullName?.split(' ')[0] || 'Candidate'}</h3>
          </div>
          <button
            onClick={() => setDrawerOpen(false)}
            className="p-1.5 rounded-lg border border-white/10 hover:bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 relative">
          {success ? (
            /* Premium Success Panel */
            <div className="absolute inset-0 bg-slate-900 p-8 flex flex-col items-center justify-center text-center space-y-6 animate-fadeIn">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />
                <div className="relative p-5 bg-gradient-to-tr from-primary to-secondary rounded-full inline-block shadow-lg border border-white/20">
                  <CheckCircle2 className="h-12 w-12 text-white animate-bounce" />
                </div>
              </div>
              <h4 className="font-headings font-extrabold text-2xl text-gradient">Inquiry Submitted!</h4>
              <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
                Your career opportunity details have been securely delivered. The candidate has been notified instantly via their dashboard responses feed.
              </p>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 w-full text-xs text-slate-400 space-y-2">
                <p><strong>Recruiter:</strong> {formData.recruiterName || 'Submitted'}</p>
                <p><strong>Company:</strong> {formData.company || 'Submitted'}</p>
                <p><strong>Target Role:</strong> {formData.jobTitle || 'Submitted'}</p>
              </div>
              <button
                onClick={() => setSuccess(false)}
                className="px-6 py-2.5 bg-white/10 hover:bg-white/15 rounded-xl text-xs font-semibold tracking-wider transition-all border border-white/10"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            /* Inquiry Form */
            <form onSubmit={handleSubmitInquiry} className="space-y-4">
              <p className="text-xs text-slate-400 leading-relaxed">
                Found a match? Leave your contact info and details about the job opening below. Your message goes straight to the candidate's dashboard responses screen.
              </p>

              {formError && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2 animate-shake">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Recruiter Name */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block">Your Name *</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-500" />
                  <input
                    type="text"
                    name="recruiterName"
                    value={formData.recruiterName}
                    onChange={handleInputChange}
                    placeholder="e.g. Sarah Jenkins"
                    required
                    className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all text-white placeholder-slate-500"
                  />
                </div>
              </div>

              {/* Company */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block">Company *</label>
                <div className="relative">
                  <Building className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-500" />
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="e.g. Stripe, Inc."
                    required
                    className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all text-white placeholder-slate-500"
                  />
                </div>
              </div>

              {/* Grid: Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block">Work Email *</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-500" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="sarah@stripe.com"
                      required
                      className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all text-white placeholder-slate-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-500" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 019-2834"
                      className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all text-white placeholder-slate-500"
                    />
                  </div>
                </div>
              </div>

              {/* Grid: Job Title & Est Compensation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block">Job Title *</label>
                  <div className="relative">
                    <Briefcase className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-500" />
                    <input
                      type="text"
                      name="jobTitle"
                      value={formData.jobTitle}
                      onChange={handleInputChange}
                      placeholder="e.g. Senior Frontend Engineer"
                      required
                      className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all text-white placeholder-slate-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block">Compensation (Est.)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-500" />
                    <input
                      type="text"
                      name="salary"
                      value={formData.salary}
                      onChange={handleInputChange}
                      placeholder="e.g. $140k - $160k"
                      className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all text-white placeholder-slate-500"
                    />
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder={`Hi ${resume.personalInfo?.fullName?.split(' ')[0] || 'there'}, I loved your background and experience...`}
                  required
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all text-white placeholder-slate-500 resize-none"
                />
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 btn-gradient rounded-xl font-bold text-sm tracking-wide flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 transition-all shadow-lg cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4.5 w-4.5 animate-spin" />
                      <span>Sending inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Direct Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </aside>

    </div>
  );
};

export default ShareViewPage;

