import Resume from '../models/Resume.js';
import ATSReport from '../models/ATSReport.js';

// @desc    Get all user resumes
// @route   GET /api/resumes
// @access  Private
export const getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id }).sort({ updatedAt: -1 });
    res.json({
      success: true,
      count: resumes.length,
      data: resumes
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error retrieving resumes' });
  }
};

// @desc    Get dashboard resume stats
// @route   GET /api/resumes/stats
// @access  Private
export const getResumeStats = async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id });
    
    // Average ATS Score
    const resumeIds = resumes.map(r => r._id);
    const reports = await ATSReport.find({ resumeId: { $in: resumeIds } });
    
    let avgAtsScore = 0;
    if (reports.length > 0) {
      const sum = reports.reduce((acc, r) => acc + r.score, 0);
      avgAtsScore = Math.round(sum / reports.length);
    }

    // Profile Completion (mocked helper based on filled sections)
    let totalCompletion = 0;
    resumes.forEach(resume => {
      let fields = 0;
      let filled = 0;
      
      if (resume.personalInfo.fullName) filled++; fields++;
      if (resume.personalInfo.email) filled++; fields++;
      if (resume.personalInfo.phone) filled++; fields++;
      if (resume.summary) filled++; fields++;
      if (resume.skills && resume.skills.length > 0) filled++; fields++;
      if (resume.experience && resume.experience.length > 0) filled++; fields++;
      if (resume.education && resume.education.length > 0) filled++; fields++;
      if (resume.projects && resume.projects.length > 0) filled++; fields++;
      
      totalCompletion += fields > 0 ? (filled / fields) * 100 : 0;
    });
    
    const avgCompletion = resumes.length > 0 ? Math.round(totalCompletion / resumes.length) : 0;

    const templateIds = [
      'modern',
      'minimal',
      'corporate',
      'creative',
      'glassmorphism',
      'vibrant',
      'executive',
      'portfolio',
      'software',
      'ats',
      'elegant',
      'infographic',
      'twocolumn',
      'startup',
      'academic',
      'premium',
      'template1',
      'template2',
      'template3',
      'template4',
      'template5',
      'template6',
      'template7',
      'template8',
      'template9',
      'template10',
      'template11',
      'template12',
      'template13',
      'template14',
      'template15',
      'template16',
      'template17',
      'template18',
      'template19',
      'template20',
      'template21',
      'template22',
      'template23',
      'template24',
      'template25',
      'template26',
      'template27',
      'template28',
      'template29',
      'template30',
      'template31',
      'template32',
      'template33',
      'template34',
      'template35',
      'template36',
      'template37',
      'template38',
      'template39',
      'template40',
      'template41',
      'template42',
      'template43',
      'template44',
      'template45',
      'template46',
      'template47',
      'template48',
      'template49',
      'template50'
    ];

    const templatesCount = templateIds.reduce((acc, id) => {
      acc[id] = resumes.filter(r => r.templateId === id).length;
      return acc;
    }, {});

    res.json({
      success: true,
      data: {
        totalResumes: resumes.length,
        avgAtsScore,
        avgCompletion,
        templatesCount
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error retrieving stats' });
  }
};

// @desc    Get single resume by ID
// @route   GET /api/resumes/:id
// @access  Private
export const getResumeById = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    // Check ownership
    if (resume.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to view this resume' });
    }

    res.json({
      success: true,
      data: resume
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error retrieving resume' });
  }
};

// @desc    Create new resume
// @route   POST /api/resumes
// @access  Private
export const createResume = async (req, res) => {
  try {
    const defaultResume = {
      userId: req.user._id,
      title: req.body.title || 'My Resume',
      templateId: req.body.templateId || 'modern',
      personalInfo: {
        fullName: req.user.username || '',
        email: req.user.email || '',
        phone: '',
        location: '',
        title: '',
        website: '',
        github: '',
        linkedin: '',
        avatar: ''
      },
      summary: '',
      skills: [],
      experience: [],
      education: [],
      projects: [],
      certifications: [],
      languages: [],
      interests: [],
      socialLinks: [],
      sectionOrder: ['personalInfo', 'summary', 'experience', 'education', 'skills', 'projects', 'certifications', 'languages', 'interests', 'socialLinks']
    };

    const resume = await Resume.create(defaultResume);
    res.status(201).json({
      success: true,
      data: resume
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error creating resume' });
  }
};

// @desc    Update resume
// @route   PUT /api/resumes/:id
// @access  Private
export const updateResume = async (req, res) => {
  try {
    let resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    // Check ownership
    if (resume.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this resume' });
    }

    // Update
    resume = await Resume.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      data: resume
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error updating resume' });
  }
};

// @desc    Delete resume
// @route   DELETE /api/resumes/:id
// @access  Private
export const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    // Check ownership
    if (resume.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this resume' });
    }

    await resume.deleteOne();
    // Also delete any reports associated
    await ATSReport.deleteMany({ resumeId: req.params.id });

    res.json({
      success: true,
      message: 'Resume and associated reports successfully deleted'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error deleting resume' });
  }
};

// @desc    Duplicate resume
// @route   POST /api/resumes/:id/duplicate
// @access  Private
export const duplicateResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    // Check ownership
    if (resume.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to duplicate this resume' });
    }

    const cloneData = resume.toObject();
    delete cloneData._id;
    delete cloneData.createdAt;
    delete cloneData.updatedAt;
    
    cloneData.title = `${cloneData.title} (Copy)`;
    cloneData.userId = req.user._id;

    const clonedResume = await Resume.create(cloneData);
    res.status(201).json({
      success: true,
      data: clonedResume
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error duplicating resume' });
  }
};

// @desc    Get public resume (No auth required)
// @route   GET /api/resumes/public/:id
// @access  Public
export const getPublicResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    if (!resume.isPublic) {
      return res.status(403).json({ success: false, message: 'This resume has not been made public by the owner' });
    }

    res.json({
      success: true,
      data: resume
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error retrieving public resume' });
  }
};
