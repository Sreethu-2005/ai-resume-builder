import { useState, useEffect } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import api from '../services/api';
import {
  MessageSquare,
  Mail,
  Phone,
  Building,
  Briefcase,
  DollarSign,
  Trash2,
  Eye,
  EyeOff,
  Search,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  Send,
  Loader2,
  Globe,
  Copy,
  Check,
  X,
  User
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ResponsesPage = () => {
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  
  // Search & filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // all, unread, read, archived
  
  // Details Drawer States
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const res = await api.get('/responses');
      if (res.data.success) {
        setResponses(res.data.data);
      } else {
        setErrorMsg('Failed to load inquiries.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(err.response?.data?.message || 'Server error loading recruiter inquiries.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleUpdateStatus = async (id, newStatus, e) => {
    if (e) e.stopPropagation();
    setActionLoading(true);
    try {
      const res = await api.put(`/responses/${id}/status`, { status: newStatus });
      if (res.data.success) {
        setResponses((prev) =>
          prev.map((r) => (r._id === id ? { ...r, status: newStatus } : r))
        );
        if (selectedInquiry && selectedInquiry._id === id) {
          setSelectedInquiry((prev) => ({ ...prev, status: newStatus }));
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteInquiry = async (id, e) => {
    if (e) e.stopPropagation();
    if (!window.confirm('Are you sure you want to permanently delete this inquiry?')) return;

    setActionLoading(true);
    try {
      const res = await api.delete(`/responses/${id}`);
      if (res.data.success) {
        setResponses((prev) => prev.filter((r) => r._id !== id));
        if (selectedInquiry && selectedInquiry._id === id) {
          setDrawerOpen(false);
          setSelectedInquiry(null);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  const handleCopyField = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  // Safe compensation parser helper
  const parseCompensation = (salaryStr) => {
    if (!salaryStr) return null;
    const cleanStr = salaryStr.toLowerCase().replace(/,/g, '');
    const numberMatches = cleanStr.match(/\d+/g);
    if (!numberMatches) return null;
    
    const isHourly = cleanStr.includes('hr') || cleanStr.includes('hour') || parseInt(numberMatches[0]) < 1000;
    
    let value;
    if (numberMatches.length >= 2) {
      const num1 = parseFloat(numberMatches[0]);
      const num2 = parseFloat(numberMatches[1]);
      value = (num1 + num2) / 2;
    } else {
      value = parseFloat(numberMatches[0]);
    }
    
    if (cleanStr.includes('k')) {
      value *= 1000;
    } else if (isHourly) {
      // Annualize hourly rate: hourly * 2000 hours/yr
      value *= 2000;
    }
    
    return value;
  };

  // Metrics calculations
  const totalCount = responses.length;
  const unreadCount = responses.filter((r) => r.status === 'unread').length;

  // Top company lookup
  const companyCounts = responses.reduce((acc, r) => {
    acc[r.company] = (acc[r.company] || 0) + 1;
    return acc;
  }, {});
  let topCompany = 'None';
  let maxCount = 0;
  Object.entries(companyCounts).forEach(([company, count]) => {
    if (count > maxCount) {
      maxCount = count;
      topCompany = company;
    }
  });

  // Average Salary calculation
  const salaries = responses
    .map((r) => parseCompensation(r.salary))
    .filter((s) => s !== null);
  const avgSalaryVal = salaries.length > 0 
    ? Math.round(salaries.reduce((a, b) => a + b, 0) / salaries.length) 
    : 0;

  const formattedAvgSalary = avgSalaryVal > 0 
    ? `$${avgSalaryVal.toLocaleString()}/yr` 
    : 'N/A';

  // Filters and search logic on clientside for performance
  const filteredResponses = responses.filter((r) => {
    // Status filter
    if (statusFilter !== 'all' && r.status !== statusFilter) {
      return false;
    }
    
    // Search queries
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const recruiterName = r.recruiterName?.toLowerCase() || '';
      const company = r.company?.toLowerCase() || '';
      const email = r.email?.toLowerCase() || '';
      const jobTitle = r.jobTitle?.toLowerCase() || '';
      const message = r.message?.toLowerCase() || '';
      
      return (
        recruiterName.includes(query) ||
        company.includes(query) ||
        email.includes(query) ||
        jobTitle.includes(query) ||
        message.includes(query)
      );
    }
    
    return true;
  });

  const getQuickMailLink = (inquiry) => {
    if (!inquiry) return '';
    const subject = encodeURIComponent(`Re: Target position: ${inquiry.jobTitle} at ${inquiry.company}`);
    const body = encodeURIComponent(
      `Hi ${inquiry.recruiterName},\n\nThank you for reaching out regarding the ${inquiry.jobTitle} opportunity at ${inquiry.company}. I reviewed the details and would love to schedule a time to discuss further.\n\nLet me know your availability for a brief call next week.\n\nBest regards,\n[Your Name]`
    );
    return `mailto:${inquiry.email}?subject=${subject}&body=${body}`;
  };

  const metricCards = [
    { name: 'Total Opportunities', value: totalCount, icon: MessageSquare, color: 'text-primary bg-primary/10 border-primary/20' },
    { name: 'Unread Messages', value: unreadCount, icon: Mail, color: unreadCount > 0 ? 'text-rose-500 bg-rose-500/10 border-rose-500/30 animate-pulse' : 'text-slate-400 bg-slate-100 dark:bg-white/5 border-white/5' },
    { name: 'Top Contact Company', value: topCompany, icon: Building, color: 'text-accent bg-accent/10 border-accent/20' },
    { name: 'Avg. Estimated Value', value: formattedAvgSalary, icon: DollarSign, color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        
        {/* Top welcome banner */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="font-headings font-extrabold text-2xl sm:text-3xl text-gradient">Recruiter Inquiries</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Track and manage candidate offers, messages, and hire opportunities directly.</p>
          </div>
          
          <div className="text-xs text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-white/5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/5 flex items-center gap-2">
            <Globe className="h-3.5 w-3.5 text-emerald-500" />
            <span>Recruiters submit forms via public resume links.</span>
          </div>
        </div>

        {errorMsg && (
          <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-center gap-3 animate-shake">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metricCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.name}
                className={`p-6 rounded-2xl border bg-white dark:bg-slate-900 shadow-sm flex items-center justify-between transition-all duration-300 hover:shadow-md ${card.color}`}
              >
                <div className="min-w-0 flex-1 pr-3">
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400 uppercase tracking-widest block mb-1.5 truncate">{card.name}</span>
                  <span className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white truncate block">{loading ? <Loader2 className="h-5 w-5 animate-spin text-slate-400" /> : card.value}</span>
                </div>
                <div className="p-3.5 rounded-xl shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Control Bar */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between p-4 bg-white dark:bg-slate-900/60 rounded-3xl border border-slate-200 dark:border-white/5 backdrop-blur-md">
          {/* Search */}
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by recruiter, company, message, target role..."
              className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-sm focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white placeholder-slate-400"
            />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1.5 sm:pb-0 scrollbar-thin">
            {[
              { id: 'all', label: 'All' },
              { id: 'unread', label: 'Unread' },
              { id: 'read', label: 'Read' },
              { id: 'archived', label: 'Archived' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setStatusFilter(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  statusFilter === tab.id
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-md'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Inquiries Stream/List */}
        <div className="space-y-4">
          {loading ? (
            <div className="p-16 text-center">
              <Loader2 className="h-10 w-10 animate-spin text-primary mx-auto mb-4" />
              <p className="text-sm text-slate-400">Loading recruiter inquiry database...</p>
            </div>
          ) : filteredResponses.length === 0 ? (
            /* Empty State Container */
            <div className="p-16 text-center border-2 border-dashed border-slate-200 dark:border-white/10 rounded-3xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-md">
              <div className="p-5 bg-gradient-to-tr from-primary to-secondary text-white rounded-full inline-block mb-4 shadow-lg">
                <MessageSquare className="h-8 w-8" />
              </div>
              <h4 className="font-headings font-extrabold text-xl mb-2 text-slate-800 dark:text-white">No inquiries found</h4>
              <p className="text-sm text-slate-400 max-w-md mx-auto mb-6 leading-relaxed">
                {searchQuery || statusFilter !== 'all'
                  ? "We couldn't find any inquiries matching your filters. Try clearing your search search queries."
                  : "You haven't received recruiter inquiries yet. Put your portfolio out there! Set your resume target settings to 'Public' and share the URLs with recruiters."}
              </p>
              
              {!searchQuery && statusFilter === 'all' ? (
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 btn-gradient px-6 py-3.5 rounded-xl text-sm font-bold shadow-md hover:scale-[1.02] active:scale-[0.98] transition-transform"
                >
                  <Globe className="h-4 w-4" /> View Shared Resumes
                </Link>
              ) : (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setStatusFilter('all');
                  }}
                  className="px-5 py-2.5 bg-slate-200 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/15 rounded-xl text-xs font-bold transition-all"
                >
                  Reset Filters
                </button>
              )}
            </div>
          ) : (
            /* Feed list */
            <div className="grid grid-cols-1 gap-4">
              {filteredResponses.map((item) => {
                const isUnread = item.status === 'unread';
                const createdDate = new Date(item.createdAt).toLocaleDateString();
                const createdTime = new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                
                return (
                  <div
                    key={item._id}
                    onClick={() => {
                      setSelectedInquiry(item);
                      setDrawerOpen(true);
                      if (item.status === 'unread') {
                        handleUpdateStatus(item._id, 'read');
                      }
                    }}
                    className={`p-5 rounded-2xl border bg-white dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer relative group transition-all duration-300 hover:shadow-lg ${
                      isUnread
                        ? 'border-primary/40 dark:border-primary/40 bg-primary/5 dark:bg-primary/5 shadow-sm'
                        : 'border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10'
                    }`}
                  >
                    {/* Read Status Dot indicator */}
                    {isUnread && (
                      <div className="absolute top-5 left-5 sm:left-auto sm:right-6 sm:top-5 h-2.5 w-2.5 rounded-full bg-gradient-to-r from-primary to-secondary animate-ping" />
                    )}

                    {/* LHS Info block */}
                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        {/* Company & Recruiter Name */}
                        <h4 className="font-headings font-bold text-base text-slate-900 dark:text-white flex items-center gap-1.5 truncate">
                          {item.recruiterName} 
                          <span className="text-slate-400 font-normal">at</span> 
                          <span className="text-primary dark:text-accent font-semibold">{item.company}</span>
                        </h4>

                        {/* Resume Target Name Badge */}
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 text-[9px] font-bold text-slate-400 truncate max-w-[150px]" title="Target Resume Portfolio">
                          Target: {item.resumeId?.title || 'Main Resume'}
                        </span>
                      </div>

                      {/* Job Title details */}
                      <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                        <Briefcase className="h-3.5 w-3.5 text-slate-450 shrink-0" />
                        <span>Offering: {item.jobTitle}</span>
                        {item.salary && (
                          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 font-bold text-[9px]">
                            {item.salary}
                          </span>
                        )}
                      </p>

                      {/* Snippet message */}
                      <p className="text-xs text-slate-400 dark:text-slate-400 line-clamp-1 leading-relaxed">
                        "{item.message}"
                      </p>
                    </div>

                    {/* RHS Status/Date & actions */}
                    <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 border-slate-100 dark:border-white/5 pt-3.5 sm:pt-0 shrink-0">
                      {/* Date details */}
                      <div className="text-left sm:text-right">
                        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">{createdDate}</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block">{createdTime}</span>
                      </div>

                      {/* Actions Segment */}
                      <div className="flex items-center gap-2 z-10" onClick={(e) => e.stopPropagation()}>
                        {/* Toggle status icon */}
                        <button
                          onClick={() => handleUpdateStatus(item._id, isUnread ? 'read' : 'unread')}
                          className={`p-2 rounded-xl border transition-all ${
                            isUnread
                              ? 'border-primary/20 bg-primary/10 text-primary hover:bg-primary/20'
                              : 'border-slate-200 dark:border-white/10 text-slate-400 hover:text-white'
                          }`}
                          title={isUnread ? 'Mark as Read' : 'Mark as Unread'}
                        >
                          {isUnread ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>

                        {/* Delete icon */}
                        <button
                          onClick={() => handleDeleteInquiry(item._id)}
                          className="p-2 rounded-xl border border-rose-500/20 hover:bg-rose-500/10 text-rose-500 transition-colors"
                          title="Delete Inquiry"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>

                        {/* Details link */}
                        <ChevronRight className="h-5 w-5 text-slate-450 dark:text-slate-600 shrink-0 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>

      {/* Details Slide-out Drawer Panel overlay */}
      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm transition-opacity"
        />
      )}

      {/* Details Slide-out Drawer Panel */}
      <aside
        className={`fixed inset-y-0 right-0 z-50 w-full sm:max-w-xl bg-slate-900 border-l border-white/10 text-white shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          drawerOpen && selectedInquiry ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {selectedInquiry && (
          <>
            {/* Drawer Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between bg-slate-950/40">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-primary" />
                <h3 className="font-headings font-bold text-lg">Opportunity Dossier</h3>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded font-bold text-[9px] tracking-widest uppercase ${
                  selectedInquiry.status === 'unread' 
                    ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' 
                    : selectedInquiry.status === 'archived'
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                }`}>
                  {selectedInquiry.status}
                </span>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="p-1.5 rounded-lg border border-white/10 hover:bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Target Resume details pill */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Recruiter Target Target</span>
                  <span className="text-sm font-semibold truncate block text-slate-350">{selectedInquiry.resumeId?.title || 'Unknown Portfolio'}</span>
                </div>
                
                {selectedInquiry.resumeId?._id && (
                  <a
                    href={`/share/${selectedInquiry.resumeId._id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/15 text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 text-xs font-medium"
                  >
                    <span>View Public Page</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              {/* Recruiter Profile details Card */}
              <div className="space-y-4">
                <h4 className="font-headings font-bold text-sm text-slate-400 uppercase tracking-widest">Recruiter Details</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Recruiter Name */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
                    <User className="h-5 w-5 text-primary shrink-0" />
                    <div className="min-w-0">
                      <span className="text-[9px] text-slate-500 uppercase font-bold block">Contact Person</span>
                      <span className="text-sm font-semibold truncate block text-white">{selectedInquiry.recruiterName}</span>
                    </div>
                  </div>

                  {/* Company */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
                    <Building className="h-5 w-5 text-accent shrink-0" />
                    <div className="min-w-0">
                      <span className="text-[9px] text-slate-500 uppercase font-bold block">Hiring Agency / Entity</span>
                      <span className="text-sm font-semibold truncate block text-white">{selectedInquiry.company}</span>
                    </div>
                  </div>

                  {/* Work Email */}
                  <div 
                    onClick={() => handleCopyField(selectedInquiry.email, 'email')}
                    className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors flex items-center justify-between gap-3 cursor-pointer group"
                    title="Click to copy email"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Mail className="h-5 w-5 text-indigo-400 shrink-0" />
                      <div className="min-w-0">
                        <span className="text-[9px] text-slate-500 uppercase font-bold block">Email Address</span>
                        <span className="text-sm font-semibold truncate block text-white group-hover:text-primary transition-colors">{selectedInquiry.email}</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-slate-500 shrink-0 group-hover:text-slate-300">
                      {copiedField === 'email' ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                    </span>
                  </div>

                  {/* Phone */}
                  <div 
                    onClick={() => selectedInquiry.phone && handleCopyField(selectedInquiry.phone, 'phone')}
                    className={`p-4 rounded-xl bg-white/5 border border-white/5 transition-colors flex items-center justify-between gap-3 ${selectedInquiry.phone ? 'hover:bg-white/10 cursor-pointer group' : 'opacity-50'}`}
                    title={selectedInquiry.phone ? 'Click to copy phone' : 'No phone provided'}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Phone className="h-5 w-5 text-teal-400 shrink-0" />
                      <div className="min-w-0">
                        <span className="text-[9px] text-slate-500 uppercase font-bold block">Phone Contact</span>
                        <span className="text-sm font-semibold truncate block text-white">{selectedInquiry.phone || 'Not Provided'}</span>
                      </div>
                    </div>
                    {selectedInquiry.phone && (
                      <span className="text-[10px] text-slate-500 shrink-0 group-hover:text-slate-300">
                        {copiedField === 'phone' ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                      </span>
                    )}
                  </div>

                  {/* Target jobTitle */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3 sm:col-span-2">
                    <Briefcase className="h-5 w-5 text-emerald-450 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <span className="text-[9px] text-slate-500 uppercase font-bold block">Job Opening / Role Title</span>
                      <span className="text-sm font-semibold block text-white">{selectedInquiry.jobTitle}</span>
                    </div>
                    {selectedInquiry.salary && (
                      <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold flex items-center gap-1 shrink-0">
                        <DollarSign className="h-3.5 w-3.5" />
                        <span>{selectedInquiry.salary}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Recruiter Letter Message */}
              <div className="space-y-3">
                <h4 className="font-headings font-bold text-sm text-slate-400 uppercase tracking-widest">Inquiry Message / Letter</h4>
                <div className="p-6 bg-slate-950/50 rounded-2xl border border-white/5 text-slate-200 text-sm leading-relaxed whitespace-pre-wrap font-mono max-h-[300px] overflow-y-auto">
                  {selectedInquiry.message}
                </div>
              </div>

              {/* Created metadata details */}
              <p className="text-[11px] text-slate-500 text-right">
                Received on {new Date(selectedInquiry.createdAt).toLocaleDateString()} at {new Date(selectedInquiry.createdAt).toLocaleTimeString()}
              </p>

            </div>

            {/* Drawer Footer Actions */}
            <div className="p-6 border-t border-white/10 bg-slate-950/80 backdrop-blur-md flex flex-col sm:flex-row gap-3 z-10">
              
              {/* Quick Email Back */}
              <a
                href={getQuickMailLink(selectedInquiry)}
                className="flex-1 py-3 btn-gradient rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-md text-white text-center cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>Send Quick Email Reply</span>
              </a>

              {/* Actions row */}
              <div className="flex gap-2 sm:w-auto">
                <button
                  onClick={() => handleUpdateStatus(
                    selectedInquiry._id, 
                    selectedInquiry.status === 'unread' ? 'read' : 'unread'
                  )}
                  disabled={actionLoading}
                  className="flex-1 sm:flex-none p-3.5 rounded-xl border border-white/10 hover:bg-white/5 text-slate-450 hover:text-white transition-all cursor-pointer"
                  title={selectedInquiry.status === 'unread' ? 'Mark as Read' : 'Mark as Unread'}
                >
                  {selectedInquiry.status === 'unread' ? <Eye className="h-4.5 w-4.5" /> : <EyeOff className="h-4.5 w-4.5" />}
                </button>

                <button
                  onClick={() => handleDeleteInquiry(selectedInquiry._id)}
                  disabled={actionLoading}
                  className="flex-1 sm:flex-none p-3.5 rounded-xl border border-rose-500/25 hover:bg-rose-500/15 text-rose-400 transition-all cursor-pointer"
                  title="Delete Inquiry"
                >
                  <Trash2 className="h-4.5 w-4.5" />
                </button>
              </div>

            </div>
          </>
        )}
      </aside>

    </DashboardLayout>
  );
};

export default ResponsesPage;
