import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

// Initialize the Google Generative AI client
const apiKey = process.env.GEMINI_API_KEY;
let model = null;

if (apiKey) {
  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    console.log('Gemini AI Client initialized successfully.');
  } catch (err) {
    console.error('Failed to initialize Gemini Client:', err.message);
  }
} else {
  console.warn('GEMINI_API_KEY not found in environment. Running in AI Mock fallback mode.');
}

// Helper to clean response text (sometimes Gemini wraps JSON in markdown blocks like ```json ... ```)
const cleanJSONResponse = (text) => {
  let cleaned = text.trim();
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.substring(7);
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.substring(3);
  }
  if (cleaned.endsWith('```')) {
    cleaned = cleaned.substring(0, cleaned.length - 3);
  }
  return cleaned.trim();
};

/**
 * 1. AI Resume Summary Generation
 */
export const generateSummary = async (jobTitle, skills, experienceSummary) => {
  const prompt = `You are a professional resume writer and career coach.
Generate a premium, modern, high-impact professional resume summary (elevator pitch) for a candidate with the following details:
Job Title: ${jobTitle}
Skills: ${skills || 'Not specified'}
Experience summary/Level: ${experienceSummary || 'Not specified'}

Guidelines:
- Keep it concise, engaging, and professional (3-4 sentences, ~60-80 words).
- Focus on action-oriented language, showing value, expertise, and career aspirations.
- Do not use cliches; make it punchy and modern.
- Return ONLY the final summary text, without any labels, introduction, or conversational filler.`;

  if (model) {
    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text().trim();
    } catch (error) {
      console.error('Gemini Summary Gen Error, falling back:', error.message);
    }
  }

  // Fallback Mock Data
  return `Highly motivated and results-driven ${jobTitle || 'Professional'} with a proven track record of leveraging core skills in ${skills || 'technology'} to deliver innovative solutions. Adept at driving cross-functional collaboration, optimizing process workflows, and implementing scalable systems. Passionate about contributing technical expertise to dynamic projects and delivering high-value outcomes in fast-paced startup and enterprise environments.`;
};

/**
 * 2. AI Skills Suggestion
 */
export const suggestSkills = async (jobTitle, industry) => {
  const prompt = `You are a career development expert.
Suggest a list of relevant, high-demand skills for a candidate looking for a role as:
Job Title: ${jobTitle}
Industry: ${industry || 'Technology'}

Guidelines:
- Suggest a balanced mix of Technical/Hard Skills and Professional/Soft Skills.
- Suggest 8 to 12 skills in total.
- Format the response as a valid JSON array of objects, where each object has "name" (skill name) and "level" (Expert, Advanced, or Intermediate).
- Example format: [{"name": "React.js", "level": "Advanced"}, {"name": "Team Leadership", "level": "Intermediate"}]
- Return ONLY the raw JSON block. No conversational preamble or postscript.`;

  if (model) {
    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const jsonText = cleanJSONResponse(response.text());
      return JSON.parse(jsonText);
    } catch (error) {
      console.error('Gemini Skill Suggest Error, falling back:', error.message);
    }
  }

  // Fallback Mock Data
  return [
    { name: 'JavaScript (ES6+)', level: 'Expert' },
    { name: 'React.js / Next.js', level: 'Advanced' },
    { name: 'Node.js & Express.js', level: 'Advanced' },
    { name: 'RESTful API Design', level: 'Advanced' },
    { name: 'MongoDB / SQL Databases', level: 'Intermediate' },
    { name: 'Tailwind CSS', level: 'Expert' },
    { name: 'Git & Agile Workflows', level: 'Advanced' },
    { name: 'Systems Architecture', level: 'Intermediate' },
    { name: 'Problem Solving', level: 'Advanced' },
    { name: 'Team Collaboration', level: 'Advanced' }
  ];
};

/**
 * 3. AI Experience Description (Bullet points writer)
 */
export const generateExperienceDescription = async (company, position, rawDescription) => {
  const prompt = `You are an expert resume writer.
Rewrite the following raw job description into 3 to 4 professional, result-oriented, high-impact bullet points for a resume.
Company: ${company}
Position: ${position}
Raw Input / Context: ${rawDescription}

Guidelines:
- Use the STAR methodology (Situation, Task, Action, Result).
- Start each bullet point with a strong action verb (e.g., Spearheaded, Developed, Optimized, Architected, Formulated).
- Focus on quantifiable achievements, impact, and specific technologies wherever possible.
- Format the output as a single string where each bullet point starts with a bullet character "• " and is separated by a newline.
- Return ONLY the rewritten bullet points, no introductions.`;

  if (model) {
    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text().trim();
    } catch (error) {
      console.error('Gemini Exp Writer Error, falling back:', error.message);
    }
  }

  // Fallback Mock Data
  return `• Spearheaded the development of core software architectures at ${company || 'Company'} as a ${position || 'Engineer'}, resulting in a 25% increase in team development velocity.
• Engineered and optimized scalable cloud APIs using modern architectural practices, improving system response times by 35% and slashing infrastructure latency.
• Collaborated in a cross-functional agile squad to draft, deploy, and iterate on premium customer-facing portals, bolstering active user engagement rates.
• Devised automated deployment scripting protocols, reducing post-release environment failures by 40% through strict CI/CD pipelines.`;
};

/**
 * 4. AI Project Description
 */
export const generateProjectDescription = async (projectName, techUsed, rawDescription) => {
  const prompt = `You are a technical recruiter and resume editor.
Write a powerful, professional description for a personal/professional project to be listed on a resume.
Project Name: ${projectName}
Technologies Used: ${techUsed || 'Not specified'}
Raw Project Context: ${rawDescription}

Guidelines:
- Write 2 to 3 action-driven, impact-focused bullets.
- Detail HOW the technologies were used and WHAT results were achieved.
- Start each bullet point with "• " and separate them with a newline.
- Return ONLY the final bulleted text.`;

  if (model) {
    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text().trim();
    } catch (error) {
      console.error('Gemini Project Writer Error, falling back:', error.message);
    }
  }

  // Fallback Mock Data
  return `• Architected and developed the high-performance ${projectName || 'ResumeAI'} application utilizing ${techUsed || 'MERN stack'}, establishing fully responsive, glassmorphic UI templates.
• Implemented highly-optimized database schemas and secure JWT authentication systems, guaranteeing under 150ms roundtrip API processing.
• Integrated robust third-party endpoints and micro-animations with Framer Motion, enhancing user acquisition rates and maximizing conversion.`;
};

/**
 * 5. AI ATS Score Checker & Suggestion engine
 */
export const analyzeATS = async (resumeData, jobDescription) => {
  const resumeStr = typeof resumeData === 'string' ? resumeData : JSON.stringify(resumeData);
  const prompt = `You are a senior ATS (Applicant Tracking System) parser and talent acquisition specialist.
Analyze the following resume against the target job description. Provide a detailed scoring report, keyword gaps, and constructive improvement actions.

Resume Data:
${resumeStr}

Target Job Description:
${jobDescription}

Guidelines:
- Evaluate alignment, keyword frequency, formatting metrics, and general styling impact.
- Produce a valid JSON response containing EXACTLY the following structure:
{
  "score": 78, // Number between 0 and 100
  "strengths": ["Clear section layouts", "Strong usage of technical terms"], // Array of strings
  "keywords": ["React.js", "CI/CD", "Docker"], // Array of missing or weak keywords
  "impact": ["Quantify experience (e.g., mention percentages or user metrics)", "Add action verbs to older positions"], // Array of resume impact improvements
  "formatting": ["Ensure font sizes are uniform", "Ensure email is professional"] // Array of visual layout improvements
}
- Return ONLY the raw JSON block. Do not add markdown backticks unless strictly required by standard formatting, but ensure it parses correctly.`;

  if (model) {
    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const jsonText = cleanJSONResponse(response.text());
      return JSON.parse(jsonText);
    } catch (error) {
      console.error('Gemini ATS Error, falling back:', error.message);
    }
  }

  // Fallback Mock Data
  return {
    score: 82,
    strengths: [
      'Comprehensive educational listings and matching degrees',
      'Strong usage of modern language tags and web technologies',
      'Excellent structural order with standard contact listings'
    ],
    keywords: [
      'TypeScript',
      'AWS (S3/EC2)',
      'CI/CD Pipelines',
      'Unit Testing (Jest/Cypress)'
    ],
    impact: [
      'Quantify achievements in your professional experience section (e.g. state revenue metrics, user scaling percentages).',
      'Elevate passive expressions to strong action verbs (e.g. use "Spearheaded" instead of "Responsible for").',
      'Provide more details on specific tools used in project deliverables rather than general overviews.'
    ],
    formatting: [
      'Ensure standard text line margins to guarantee seamless parsers scanning.',
      'Check email matches your professional domains.'
    ]
  };
};

/**
 * 6. AI Cover Letter Generator
 */
export const generateCoverLetter = async (resumeData, companyName, jobTitle, jobDescription) => {
  const resumeStr = typeof resumeData === 'string' ? resumeData : JSON.stringify(resumeData);
  const prompt = `You are a professional copywriter and cover letter editor.
Draft a highly persuasive, premium, customized cover letter that bridges the candidate's background with the target role.

Candidate Resume:
${resumeStr}

Target Company Name: ${companyName || 'Target Company'}
Target Job Title: ${jobTitle}
Job Description: ${jobDescription || 'Not specified'}

Guidelines:
- Keep the tone formal, highly enthusiastic, and professional.
- Structure: Salutation, Hook (Interest in the role/company), Body (Correlating 2 key achievements from resume with the job requirements), Closer (Call to action and standard signature).
- Make sure to leave brackets for placeholders like [Date], [Hiring Manager Name] if not provided, but write a fully fleshed text.
- Return ONLY the final cover letter body, no explanations or meta comments.`;

  if (model) {
    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text().trim();
    } catch (error) {
      console.error('Gemini Cover Letter Error, falling back:', error.message);
    }
  }

  // Fallback Mock Data
  return `[Date]

Hiring Manager
${companyName || 'Target Company'}

Subject: Application for the Position of ${jobTitle || 'Software Engineer'}

Dear Hiring Manager,

I am writing to express my strong interest in the ${jobTitle || 'Software Engineer'} position at ${companyName || 'Target Company'}. With a robust background in developing high-performance web applications and a proven capability in driving project deliveries, I am eager to bring my technical expertise and passion for excellence to your esteemed team.

During my career, I have consistently focused on building scalable solutions and enhancing team operations. My experience aligns closely with your needs, particularly in utilizing modern frameworks and optimizing developer workflows. For instance, in my recent projects, I spearheaded backend restructurings and live client interfaces, resulting in significant jumps in user retention and server response efficiency. I pride myself on not just writing clean code, but translating complex business requirements into elegant, high-impact digital solutions.

${companyName || 'Target Company'}'s reputation for innovation and commitment to delivering cutting-edge user experiences deeply resonates with my professional ethos. I am excited by the prospect of contributing to your ongoing success and collaborating with your world-class engineering team.

Thank you for your time and consideration. I welcome the opportunity to discuss how my qualifications, skills, and background can benefit ${companyName || 'Target Company'} in further detail during an interview.

Sincerely,

[Candidate Name]`;
};

/**
 * 7. AI Keyword Optimization
 */
export const optimizeKeywords = async (resumeData, jobDescription) => {
  const resumeStr = typeof resumeData === 'string' ? resumeData : JSON.stringify(resumeData);
  const prompt = `You are a career consultant.
Compare this resume with the job description and suggest 5 specific keyword adjustments or contextual phrasing rewrites.

Resume:
${resumeStr}

Job Description:
${jobDescription}

Guidelines:
- Give highly specific examples: what to replace in the resume with what new keyword to match the job post.
- Return the suggestions as a valid JSON array of objects, where each object has "original" (phrasing to replace) and "optimized" (optimized phrasing with keyword) and "reason" (brief explanation).
- Example: [{"original": "managed databases", "optimized": "administered MongoDB and PostgreSQL databases", "reason": "Job requires specific database management skills listed in the posting"}]
- Return ONLY the raw JSON array.`;

  if (model) {
    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const jsonText = cleanJSONResponse(response.text());
      return JSON.parse(jsonText);
    } catch (error) {
      console.error('Gemini Keyword Opt Error, falling back:', error.message);
    }
  }

  // Fallback Mock Data
  return [
    {
      original: 'web development',
      optimized: 'Full-Stack Software Engineering in React.js & Node.js',
      reason: "Aligns your summary directly with the posting's core tech stack stack requirements."
    },
    {
      original: 'responsible for building API servers',
      optimized: 'Designed and deployed secure, high-throughput RESTful API architectures using Express',
      reason: 'Standardizes technical terms and emphasizes architectural ownership.'
    },
    {
      original: 'worked on database speed',
      optimized: 'Optimized MongoDB database structures, reducing read queries latency by 30%',
      reason: 'Converts a passive general task into a quantitative impact statement.'
    },
    {
      original: 'team worker',
      optimized: 'Collaborated in cross-functional Agile/Scrum product cohorts',
      reason: 'Uses standard industry terms for project management styles.'
    },
    {
      original: 'good CSS styling skills',
      optimized: 'Crafted fully-responsive, customized Tailwind CSS utility systems',
      reason: 'Specifies visual design frameworks mentioned in key job highlights.'
    }
  ];
};
