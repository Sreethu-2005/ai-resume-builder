import React, { useState, useEffect } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import api from '../services/api';
import {
  Users,
  FileText,
  Target,
  LineChart,
  Trash2,
  Shield,
  Loader2,
  Calendar,
  Sparkles,
  Search
} from 'lucide-react';

const AdminPage = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usersLoading, setUsersLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchStats();
    fetchUsers();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/stats');
      if (res.data.success) {
        setStats(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load admin stats:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    setUsersLoading(true);
    try {
      const res = await api.get('/admin/users');
      if (res.data.success) {
        setUsers(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load users list:', err.message);
    } finally {
      setUsersLoading(false);
    }
  };

  const handleDeleteUser = async (id, name) => {
    if (window.confirm(`Are you absolutely sure you want to permanently delete user "${name}"? This will permanently delete their account, all of their resumes, and ATS scores!`)) {
      try {
        const res = await api.delete(`/admin/users/${id}`);
        if (res.data.success) {
          alert('User and associated data successfully purged.');
          fetchUsers();
          fetchStats();
        }
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete user.');
      }
    }
  };

  const filteredUsers = users.filter(user => 
    user.username.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-8">
        
        {/* Banner */}
        <div>
          <h2 className="font-headings font-extrabold text-2xl sm:text-3xl text-gradient">Admin Console</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Platform-wide statistics, active users database, and layouts tracking.</p>
        </div>

        {/* Loading Indicator */}
        {loading ? (
          <div className="flex h-48 items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          stats && (
            <>
              {/* Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
                
                {/* Total Users */}
                <div className="p-6 rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-slate-900 flex justify-between items-center">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Total Users</span>
                    <span className="text-2xl font-extrabold">{stats.totalUsers}</span>
                  </div>
                  <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl">
                    <Users className="h-5 w-5" />
                  </div>
                </div>

                {/* Total Resumes */}
                <div className="p-6 rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-slate-900 flex justify-between items-center">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Total Resumes</span>
                    <span className="text-2xl font-extrabold">{stats.totalResumes}</span>
                  </div>
                  <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl">
                    <FileText className="h-5 w-5" />
                  </div>
                </div>

                {/* Total ATS Scans */}
                <div className="p-6 rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-slate-900 flex justify-between items-center">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase block mb-1">ATS Score Checks</span>
                    <span className="text-2xl font-extrabold">{stats.totalReports}</span>
                  </div>
                  <div className="p-3 bg-cyan-500/10 text-cyan-500 rounded-xl">
                    <Target className="h-5 w-5" />
                  </div>
                </div>

                {/* Avg Resumes/User */}
                <div className="p-6 rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-slate-900 flex justify-between items-center">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Avg Resumes/User</span>
                    <span className="text-2xl font-extrabold">{stats.avgResumesPerUser}</span>
                  </div>
                  <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl">
                    <LineChart className="h-5 w-5" />
                  </div>
                </div>

              </div>

              {/* Layout splits & usage */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Templates stats Card */}
                <div className="p-6 rounded-3xl border border-slate-200 dark:border-white/5 bg-white dark:bg-slate-900 col-span-1">
                  <h4 className="font-headings font-bold text-sm mb-4 uppercase tracking-wider text-slate-400">Template split</h4>
                  <div className="space-y-4">
                    {[
                      { id: 'modern', name: 'Modern Professional', count: stats.templatesCount.modern, color: 'bg-primary' },
                      { id: 'minimal', name: 'Minimalist', count: stats.templatesCount.minimal, color: 'bg-slate-400' },
                      { id: 'creative', name: 'Creative Designer', count: stats.templatesCount.creative, color: 'bg-pink-500' },
                      { id: 'corporate', name: 'Corporate Executive', count: stats.templatesCount.corporate, color: 'bg-amber-500' },
                      { id: 'software', name: 'Software Developer', count: stats.templatesCount.software, color: 'bg-blue-500' },
                      { id: 'vibrant', name: 'Student/Fresher', count: stats.templatesCount.vibrant, color: 'bg-rose-500' },
                      { id: 'ats', name: 'ATS-Friendly', count: stats.templatesCount.ats, color: 'bg-emerald-500' },
                      { id: 'glassmorphism', name: 'Dark Theme', count: stats.templatesCount.glassmorphism, color: 'bg-cyan-500' },
                      { id: 'elegant', name: 'Elegant Classic', count: stats.templatesCount.elegant, color: 'bg-amber-400' },
                      { id: 'infographic', name: 'Infographic Style', count: stats.templatesCount.infographic, color: 'bg-violet-500' },
                      { id: 'twocolumn', name: 'Two-Column', count: stats.templatesCount.twocolumn, color: 'bg-slate-600' },
                      { id: 'startup', name: 'Startup Theme', count: stats.templatesCount.startup, color: 'bg-fuchsia-500' },
                      { id: 'portfolio', name: 'Tech Portfolio', count: stats.templatesCount.portfolio, color: 'bg-cyan-400' },
                      { id: 'academic', name: 'Academic Resume', count: stats.templatesCount.academic, color: 'bg-emerald-400' },
                      { id: 'executive', name: 'Premium Luxury', count: stats.templatesCount.executive, color: 'bg-slate-700' }
                    ].map((t) => {
                      const total = Object.values(stats.templatesCount).reduce((a, b) => a + b, 0) || 1;
                      const percentage = Math.round((t.count / total) * 100);
                      return (
                        <div key={t.id} className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold">
                            <span>{t.name}</span>
                            <span className="text-slate-400">{t.count} ({percentage}%)</span>
                          </div>
                          <div className="w-full bg-slate-100 dark:bg-white/5 h-2 rounded-full overflow-hidden">
                            <div className={`${t.color} h-full`} style={{ width: `${percentage}%` }}></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Users List Grid */}
                <div className="p-6 rounded-3xl border border-slate-200 dark:border-white/5 bg-white dark:bg-slate-900 col-span-2 space-y-6">
                  
                  {/* Table title + Search bar */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <h4 className="font-headings font-bold text-sm uppercase tracking-wider text-slate-400">Users Database</h4>
                    <div className="relative w-full sm:w-60">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                      <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl text-xs focus:outline-none focus:border-primary/50 text-slate-800 dark:text-white"
                        placeholder="Search username or email..."
                      />
                    </div>
                  </div>

                  {usersLoading ? (
                    <div className="flex h-32 items-center justify-center">
                      <Loader2 className="h-6 w-6 animate-spin text-primary" />
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-100 dark:border-white/5 text-slate-400 font-bold uppercase tracking-wider">
                            <th className="pb-3 font-semibold">User</th>
                            <th className="pb-3 font-semibold">Email</th>
                            <th className="pb-3 font-semibold">Role</th>
                            <th className="pb-3 font-semibold">Joined</th>
                            <th className="pb-3 text-right font-semibold">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                          {filteredUsers.map((user) => (
                            <tr key={user._id} className="group">
                              <td className="py-3 font-bold flex items-center gap-2">
                                <div className="h-7 w-7 rounded-lg bg-gradient-to-tr from-primary to-secondary text-white flex items-center justify-center font-bold text-[10px]">
                                  {user.username.substring(0, 2).toUpperCase()}
                                </div>
                                {user.username}
                              </td>
                              <td className="py-3 text-slate-500 dark:text-slate-400">{user.email}</td>
                              <td className="py-3">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                                  user.role === 'admin' ? 'bg-primary/20 text-primary dark:text-accent' : 'bg-slate-100 dark:bg-white/5 text-slate-400'
                                }`}>
                                  {user.role}
                                </span>
                              </td>
                              <td className="py-3 text-slate-400">{new Date(user.createdAt).toLocaleDateString()}</td>
                              <td className="py-3 text-right">
                                <button
                                  onClick={() => handleDeleteUser(user._id, user.username)}
                                  className="p-1.5 rounded-lg border border-rose-500/20 hover:bg-rose-500/10 text-rose-500 opacity-50 group-hover:opacity-100 transition-opacity"
                                  title="Purge User"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                </div>

              </div>
            </>
          )
        )}

      </div>
    </DashboardLayout>
  );
};

export default AdminPage;
