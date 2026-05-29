import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import api from '../services/api';

const ResumeContext = createContext();

export const ResumeProvider = ({ children }) => {
  const [resumes, setResumes] = useState([]);
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [activeReport, setActiveReport] = useState(null);

  const saveTimeoutRef = useRef(null);

  // 1. Fetch user resumes
  const loadResumes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/resumes');
      if (res.data.success) {
        setResumes(res.data.data);
      }
    } catch (err) {
      console.error(err);
      setError('Failed to load resumes list');
    } finally {
      setLoading(false);
    }
  }, []);

  // 2. Fetch single resume
  const loadSingleResume = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(`/resumes/${id}`);
      if (res.data.success) {
        setResume(res.data.data);
        // Look up if there is an existing ATS Report for this resume
        try {
          // If we have an ATS report in database, we can check it
          const reportRes = await api.get(`/resumes/stats`); // we can fetch stats or reports
          // Or let's just query a separate endpoint if needed, but we will manage reports in state
        } catch (reportErr) {
          console.warn('No ATS report found during load');
        }
      }
    } catch (err) {
      console.error(err);
      setError('Failed to load resume details');
    } finally {
      setLoading(false);
    }
  }, []);

  // 3. Create resume
  const createResume = async (title, templateId = 'modern') => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.post('/resumes', { title, templateId });
      if (res.data.success) {
        setResumes(prev => [res.data.data, ...prev]);
        setResume(res.data.data);
        return res.data.data;
      }
    } catch (err) {
      console.error(err);
      setError('Failed to create new resume');
      return null;
    } finally {
      setLoading(false);
    }
  };

  // 4. Cloud sync database save function
  const saveResumeToCloud = async (resumeData) => {
    if (!resumeData || !resumeData._id) return;
    setSaving(true);
    try {
      await api.put(`/resumes/${resumeData._id}`, resumeData);
      setSaving(false);
    } catch (err) {
      console.error('Failed to autosave resume:', err.message);
      setError('Cloud sync failed, will retry on next change');
      setSaving(false);
    }
  };

  // Debounced auto-save triggers 1.5 seconds after user stops typing
  const triggerDebouncedSave = (updatedResume) => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    
    saveTimeoutRef.current = setTimeout(() => {
      saveResumeToCloud(updatedResume);
    }, 1500);
  };

  // 5. Update resume locally & trigger auto-save
  const updateResumeData = (updatedFields) => {
    if (!resume) return;
    
    // Merge new fields
    const updatedResume = { ...resume, ...updatedFields };
    setResume(updatedResume);
    
    // Update active resumes array
    setResumes(prev => prev.map(r => r._id === resume._id ? updatedResume : r));
    
    // Trigger autosave
    triggerDebouncedSave(updatedResume);
  };

  // 6. Delete resume
  const deleteResume = async (id) => {
    setError(null);
    try {
      const res = await api.delete(`/resumes/${id}`);
      if (res.data.success) {
        setResumes(prev => prev.filter(r => r._id !== id));
        if (resume && resume._id === id) {
          setResume(null);
        }
        return true;
      }
      return false;
    } catch (err) {
      console.error(err);
      setError('Failed to delete resume');
      return false;
    }
  };

  // 7. Duplicate resume
  const duplicateResume = async (id) => {
    setError(null);
    try {
      const res = await api.post(`/resumes/${id}/duplicate`);
      if (res.data.success) {
        setResumes(prev => [res.data.data, ...prev]);
        return res.data.data;
      }
      return null;
    } catch (err) {
      console.error(err);
      setError('Failed to duplicate resume');
      return null;
    }
  };

  // 8. Fetch public resume (no auth required)
  const getPublicResume = async (id) => {
    try {
      const res = await api.get(`/resumes/public/${id}`);
      if (res.data.success) {
        return res.data.data;
      }
      return null;
    } catch (err) {
      console.error('Failed to load public resume:', err.message);
      return null;
    }
  };

  // ==========================================
  // GEMINI AI INTEGRATIONS
  // ==========================================

  // Generate Professional Summary
  const generateSummary = async (jobTitle, skills, experienceSummary) => {
    try {
      const res = await api.post('/ai/summary', { jobTitle, skills, experienceSummary });
      return res.data.success ? res.data.data : '';
    } catch (err) {
      console.error('AI Summary Error:', err.message);
      throw new Error(err.response?.data?.message || 'AI summary generation failed');
    }
  };

  // Suggest Skills
  const suggestSkills = async (jobTitle, industry) => {
    try {
      const res = await api.post('/ai/skills', { jobTitle, industry });
      return res.data.success ? res.data.data : [];
    } catch (err) {
      console.error('AI Skills Error:', err.message);
      throw new Error(err.response?.data?.message || 'AI skills suggestions failed');
    }
  };

  // Generate Experience Description
  const generateExperienceDescription = async (company, position, rawDescription) => {
    try {
      const res = await api.post('/ai/experience', { company, position, rawDescription });
      return res.data.success ? res.data.data : '';
    } catch (err) {
      console.error('AI Experience Error:', err.message);
      throw new Error(err.response?.data?.message || 'AI experience generation failed');
    }
  };

  // Generate Project Description
  const generateProjectDescription = async (projectName, technologies, rawDescription) => {
    try {
      const res = await api.post('/ai/project', { projectName, technologies, rawDescription });
      return res.data.success ? res.data.data : '';
    } catch (err) {
      console.error('AI Project Error:', err.message);
      throw new Error(err.response?.data?.message || 'AI project description generation failed');
    }
  };

  // Perform ATS Check (Saves Report)
  const analyzeATS = async (resumeId, jobDescription) => {
    try {
      const res = await api.post('/ai/ats-check', { resumeId, jobDescription });
      if (res.data.success) {
        setActiveReport(res.data.data);
        return res.data.data;
      }
      return null;
    } catch (err) {
      console.error('AI ATS Error:', err.message);
      throw new Error(err.response?.data?.message || 'ATS analysis failed');
    }
  };

  // Generate Cover Letter
  const generateCoverLetter = async (resumeId, companyName, jobTitle, jobDescription) => {
    try {
      const res = await api.post('/ai/cover-letter', { resumeId, companyName, jobTitle, jobDescription });
      return res.data.success ? res.data.data : '';
    } catch (err) {
      console.error('AI Cover Letter Error:', err.message);
      throw new Error(err.response?.data?.message || 'Cover letter generation failed');
    }
  };

  // Optimize Keywords
  const optimizeKeywords = async (resumeId, jobDescription) => {
    try {
      const res = await api.post('/ai/keyword-opt', { resumeId, jobDescription });
      return res.data.success ? res.data.data : [];
    } catch (err) {
      console.error('AI Keyword Opt Error:', err.message);
      throw new Error(err.response?.data?.message || 'Keyword optimization suggestions failed');
    }
  };

  return (
    <ResumeContext.Provider
      value={{
        resumes,
        resume,
        loading,
        saving,
        error,
        activeReport,
        setActiveReport,
        loadResumes,
        loadSingleResume,
        createResume,
        updateResumeData,
        saveResumeToCloud,
        deleteResume,
        duplicateResume,
        getPublicResume,
        generateSummary,
        suggestSkills,
        generateExperienceDescription,
        generateProjectDescription,
        analyzeATS,
        generateCoverLetter,
        optimizeKeywords
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
};
