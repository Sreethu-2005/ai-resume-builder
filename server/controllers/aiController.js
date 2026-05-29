import * as geminiService from '../services/geminiService.js';
import ATSReport from '../models/ATSReport.js';
import Resume from '../models/Resume.js';

// @desc    Generate professional resume summary
// @route   POST /api/ai/summary
// @access  Private
export const generateSummary = async (req, res) => {
  const { jobTitle, skills, experienceSummary } = req.body;

  if (!jobTitle) {
    return res.status(400).json({ success: false, message: 'Job title is required' });
  }

  try {
    const summary = await geminiService.generateSummary(jobTitle, skills, experienceSummary);
    res.json({ success: true, data: summary });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to generate summary' });
  }
};

// @desc    Suggest skills
// @route   POST /api/ai/skills
// @access  Private
export const suggestSkills = async (req, res) => {
  const { jobTitle, industry } = req.body;

  if (!jobTitle) {
    return res.status(400).json({ success: false, message: 'Job title is required' });
  }

  try {
    const skills = await geminiService.suggestSkills(jobTitle, industry);
    res.json({ success: true, data: skills });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to suggest skills' });
  }
};

// @desc    Generate action-verb-oriented experience descriptions
// @route   POST /api/ai/experience
// @access  Private
export const generateExperienceDescription = async (req, res) => {
  const { company, position, rawDescription } = req.body;

  if (!company || !position || !rawDescription) {
    return res.status(400).json({ success: false, message: 'Company, position, and raw description are required' });
  }

  try {
    const description = await geminiService.generateExperienceDescription(company, position, rawDescription);
    res.json({ success: true, data: description });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to generate experience bullet points' });
  }
};

// @desc    Generate project descriptions
// @route   POST /api/ai/project
// @access  Private
export const generateProjectDescription = async (req, res) => {
  const { projectName, technologies, rawDescription } = req.body;

  if (!projectName || !rawDescription) {
    return res.status(400).json({ success: false, message: 'Project name and raw description are required' });
  }

  try {
    const description = await geminiService.generateProjectDescription(projectName, technologies, rawDescription);
    res.json({ success: true, data: description });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to generate project descriptions' });
  }
};

// @desc    Perform ATS Score check and generate suggestions (creates/updates ATSReport)
// @route   POST /api/ai/ats-check
// @access  Private
export const analyzeATS = async (req, res) => {
  const { resumeId, jobDescription } = req.body;

  if (!resumeId || !jobDescription) {
    return res.status(400).json({ success: false, message: 'Resume ID and job description are required' });
  }

  try {
    // Retrieve latest resume contents
    const resume = await Resume.findById(resumeId);
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    // Verify ownership
    if (resume.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    // Run AI analysis
    const analysisResult = await geminiService.analyzeATS(resume, jobDescription);

    // Save report to database
    const reportData = {
      resumeId,
      score: analysisResult.score,
      targetRole: resume.personalInfo?.title || 'Target Role',
      analysis: {
        impact: analysisResult.impact,
        formatting: analysisResult.formatting,
        keywords: analysisResult.keywords,
        strengths: analysisResult.strengths
      }
    };

    // Update existing report or create a new one
    let report = await ATSReport.findOne({ resumeId });
    if (report) {
      report = await ATSReport.findOneAndUpdate({ resumeId }, reportData, { new: true });
    } else {
      report = await ATSReport.create(reportData);
    }

    res.json({
      success: true,
      data: report
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to complete ATS review' });
  }
};

// @desc    Generate custom Cover Letter matched to a resume
// @route   POST /api/ai/cover-letter
// @access  Private
export const generateCoverLetter = async (req, res) => {
  const { resumeId, companyName, jobTitle, jobDescription } = req.body;

  if (!resumeId || !jobTitle) {
    return res.status(400).json({ success: false, message: 'Resume ID and job title are required' });
  }

  try {
    const resume = await Resume.findById(resumeId);
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    const coverLetter = await geminiService.generateCoverLetter(
      resume,
      companyName,
      jobTitle,
      jobDescription
    );

    res.json({ success: true, data: coverLetter });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to generate cover letter' });
  }
};

// @desc    Optimize keywords against a job description
// @route   POST /api/ai/keyword-opt
// @access  Private
export const optimizeKeywords = async (req, res) => {
  const { resumeId, jobDescription } = req.body;

  if (!resumeId || !jobDescription) {
    return res.status(400).json({ success: false, message: 'Resume ID and job description are required' });
  }

  try {
    const resume = await Resume.findById(resumeId);
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    const suggestions = await geminiService.optimizeKeywords(resume, jobDescription);
    res.json({ success: true, data: suggestions });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to optimize keywords' });
  }
};
