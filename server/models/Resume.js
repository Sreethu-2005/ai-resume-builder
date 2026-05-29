import mongoose from 'mongoose';

const personalInfoSchema = new mongoose.Schema({
  fullName: { type: String, default: '' },
  title: { type: String, default: '' },
  email: { type: String, default: '' },
  phone: { type: String, default: '' },
  location: { type: String, default: '' },
  website: { type: String, default: '' },
  github: { type: String, default: '' },
  linkedin: { type: String, default: '' },
  avatar: { type: String, default: '' }
}, { _id: false });

const experienceSchema = new mongoose.Schema({
  company: { type: String, default: '' },
  position: { type: String, default: '' },
  location: { type: String, default: '' },
  startDate: { type: String, default: '' },
  endDate: { type: String, default: '' },
  current: { type: Boolean, default: false },
  description: { type: String, default: '' }
});

const educationSchema = new mongoose.Schema({
  school: { type: String, default: '' },
  degree: { type: String, default: '' },
  fieldOfStudy: { type: String, default: '' },
  location: { type: String, default: '' },
  startDate: { type: String, default: '' },
  endDate: { type: String, default: '' },
  grade: { type: String, default: '' }
});

const projectSchema = new mongoose.Schema({
  name: { type: String, default: '' },
  description: { type: String, default: '' },
  technologies: { type: [String], default: [] },
  url: { type: String, default: '' }
});

const skillSchema = new mongoose.Schema({
  name: { type: String, default: '' },
  level: { type: String, default: 'Intermediate' } // e.g. Beginner, Intermediate, Expert, Advanced
});

const certificationSchema = new mongoose.Schema({
  name: { type: String, default: '' },
  issuer: { type: String, default: '' },
  date: { type: String, default: '' },
  url: { type: String, default: '' }
});

const languageSchema = new mongoose.Schema({
  name: { type: String, default: '' },
  proficiency: { type: String, default: 'Professional' } // e.g. Native, Professional, Conversational
});

const socialLinkSchema = new mongoose.Schema({
  platform: { type: String, default: '' },
  url: { type: String, default: '' }
});

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    title: {
      type: String,
      default: 'My Resume'
    },
    templateId: {
      type: String,
      enum: [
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
      ],
      default: 'modern'
    },
    isPublic: {
      type: Boolean,
      default: false
    },
    personalInfo: {
      type: personalInfoSchema,
      default: () => ({})
    },
    summary: {
      type: String,
      default: ''
    },
    skills: {
      type: [skillSchema],
      default: []
    },
    experience: {
      type: [experienceSchema],
      default: []
    },
    education: {
      type: [educationSchema],
      default: []
    },
    projects: {
      type: [projectSchema],
      default: []
    },
    certifications: {
      type: [certificationSchema],
      default: []
    },
    languages: {
      type: [languageSchema],
      default: []
    },
    interests: {
      type: [String],
      default: []
    },
    socialLinks: {
      type: [socialLinkSchema],
      default: []
    },
    sectionOrder: {
      type: [String],
      default: ['personalInfo', 'summary', 'experience', 'education', 'skills', 'projects', 'certifications', 'languages', 'socialLinks']
    }
  },
  {
    timestamps: true
  }
);

const Resume = mongoose.model('Resume', resumeSchema);
export default Resume;
