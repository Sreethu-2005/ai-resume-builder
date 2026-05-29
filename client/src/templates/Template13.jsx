
import React from 'react';
import { ProfileBlock, SectionHeader, DataRow, ItemList, FeaturePill } from './TemplateBase';
import CorporateHeader from './CorporateHeader';

export const Template13 = ({ data }) => {
  const {
    personalInfo = {},
    summary = '',
    skills = [],
    experience = [],
    education = [],
    projects = [],
    certifications = [],
    achievements = [],
    languages = [],
    interests = [],
    references = []
  } = data;

  return (
    <div className="min-h-screen print:bg-white print:text-slate-900 bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl p-6 md:p-8 lg:p-10">
        <div className="rounded-3xl overflow-hidden">
          <div className="p-6 lg:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-start">
              <div className="space-y-2">
        <CorporateHeader personalInfo={personalInfo} />
              </div>
              <div className="flex flex-col gap-2 text-sm text-slate-600">
                {personalInfo.email && <span>Email: {personalInfo.email}</span>}
                {personalInfo.phone && <span>Phone: {personalInfo.phone}</span>}
                {personalInfo.location && <span>Location: {personalInfo.location}</span>}
              </div>
            </div>

<div className="grid gap-8 lg:grid-cols-[0.7fr_0.3fr]">
  <main className="space-y-8">
    {summary && (
      <section className="bg-slate-900/95 border border-slate-700 rounded-3xl shadow-sm print:border-slate-200 p-6">
        <SectionHeader title="Professional Summary" accent="text-emerald-300" />
        <p className="text-sm leading-relaxed text-slate-300">{summary}</p>
      </section>
    )}
    {experience.length > 0 && (
      <section className="bg-slate-900/95 border border-slate-700 rounded-3xl shadow-sm print:border-slate-200 p-6">
        <SectionHeader title="Work Experience" accent="text-emerald-300" />
        <div className="space-y-5">
          {experience.map((item, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-start">
                <div>
                  <h4 className="text-lg font-semibold text-slate-900">{item.position}</h4>
                  <p className="text-sm text-slate-600">{item.company}</p>
                </div>
                <span className="text-xs uppercase tracking-[0.2em] text-slate-500">{item.startDate} – {item.current ? 'Present' : item.endDate}</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-700">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    )}
    {projects.length > 0 && (
      <section className="bg-slate-900/95 border border-slate-700 rounded-3xl shadow-sm print:border-slate-200 p-6">
        <SectionHeader title="Selected Projects" accent="text-emerald-300" />
        <div className="space-y-4">
          {projects.map((project, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center">
                <h4 className="text-base font-semibold text-slate-900">{project.name}</h4>
                {project.url && (
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-600 hover:underline">View project</a>
                )}
              </div>
              <p className="text-sm leading-relaxed text-slate-700">{project.description}</p>
              {project.technologies && project.technologies.length > 0 && (
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Tech: {project.technologies.join(', ')}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    )}
  </main>

  <aside className="space-y-6">
    <section className="bg-slate-900/95 border border-slate-700 rounded-3xl shadow-sm print:border-slate-200 p-6">
      <SectionHeader title="Contact & Profile" accent="text-emerald-300" />
      <ProfileBlock personalInfo={personalInfo} />
    </section>
    {skills.length > 0 && (
      <section className="bg-slate-900/95 border border-slate-700 rounded-3xl shadow-sm print:border-slate-200 p-6">
        <SectionHeader title="Skills" accent="text-emerald-300" />
        <div className="grid grid-cols-2 gap-2">
          {skills.map((skill, idx) => (
            <span key={idx} className="rounded-full bg-slate-100 px-3 py-2 text-sm font-medium text-slate-800">{skill.name}</span>
          ))}
        </div>
      </section>
    )}
    {education.length > 0 && (
      <section className="bg-slate-900/95 border border-slate-700 rounded-3xl shadow-sm print:border-slate-200 p-6">
        <SectionHeader title="Education" accent="text-emerald-300" />
        <div className="space-y-4">
          {education.map((item, idx) => (
            <div key={idx}>
              <p className="font-semibold text-slate-900">{item.degree}, {item.school}</p>
              <p className="text-sm text-slate-600">{item.fieldOfStudy} | {item.startDate} – {item.endDate}</p>
            </div>
          ))}
        </div>
      </section>
    )}
  </aside>
</div>

            {languages.length > 0 && (
              <section className="bg-slate-900/95 border border-slate-700 rounded-3xl shadow-sm print:border-slate-200 p-6">
                <SectionHeader title="Languages" accent="text-emerald-300" />
                <div className="grid gap-2 text-sm text-slate-700">
                  {languages.map((language, idx) => (
                    <div key={idx} className="flex justify-between gap-4">
                      <span>{language.name}</span>
                      <span className="text-slate-500">{language.proficiency}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
            {interests.length > 0 && (
              <section className="bg-slate-900/95 border border-slate-700 rounded-3xl shadow-sm print:border-slate-200 p-6">
                <SectionHeader title="Interests" accent="text-emerald-300" />
                <div className="grid gap-2 text-sm text-slate-700">
                  {interests.map((interest, idx) => (
                    <span key={idx} className="rounded-2xl bg-slate-100 px-3 py-2 text-slate-900">{interest}</span>
                  ))}
                </div>
              </section>
            )}
            {references.length > 0 && (
              <section className="bg-slate-900/95 border border-slate-700 rounded-3xl shadow-sm print:border-slate-200 p-6">
                <SectionHeader title="References" accent="text-emerald-300" />
                <div className="space-y-3 text-sm text-slate-700">
                  {references.map((ref, idx) => (
                    <div key={idx}>
                      <p className="font-semibold text-slate-900">{ref.name}</p>
                      <p>{ref.role} at {ref.company}</p>
                      <p className="text-slate-500">{ref.contact}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const sampleData = {
    "personalInfo": {
      "fullName": "Ava Morgan",
      "title": "Senior Product Leader",
      "email": "ava.morgan@example.com",
      "phone": "(555) 984-2134",
      "location": "London, UK",
      "website": "avamorgan.dev",
      "github": "github.com/avamorgan",
      "linkedin": "linkedin.com/in/avamorgan",
      "avatar": "https://i.pravatar.cc/150?img=56"
    },
    "skills": [
      {
        "name": "Strategic Planning",
        "level": "Expert"
      },
      {
        "name": "Stakeholder Alignment",
        "level": "Advanced"
      },
      {
        "name": "Data Analysis",
        "level": "Expert"
      },
      {
        "name": "Product Roadmaps",
        "level": "Advanced"
      },
      {
        "name": "Cross-functional Leadership",
        "level": "Expert"
      }
    ],
    "experience": [
      {
        "company": "LumenTech Solutions",
        "position": "Head of Product",
        "startDate": "2022",
        "endDate": "Present",
        "current": true,
        "description": "Led a global product team to launch scalable SaaS platforms, increasing enterprise adoption by 46% and driving 22% YoY ARR growth."
      },
      {
        "company": "NexaAnalytics",
        "position": "Senior Business Analyst",
        "startDate": "2018",
        "endDate": "2022",
        "current": false,
        "description": "Delivered executive-ready analysis and operational improvements that cut process waste by 18% while raising customer retention."
      }
    ],
    "education": [
      {
        "school": "Imperial College London",
        "degree": "MSc Business Analytics",
        "fieldOfStudy": "Business Analytics",
        "startDate": "2016",
        "endDate": "2018",
        "grade": "Distinction",
        "location": "London, UK"
      },
      {
        "school": "University of Manchester",
        "degree": "BSc Management",
        "fieldOfStudy": "Management",
        "startDate": "2013",
        "endDate": "2016",
        "grade": "First Class Honours",
        "location": "Manchester, UK"
      }
    ],
    "projects": [
      {
        "name": "Global Talent Suite",
        "description": "Designed an enterprise HR analytics dashboard used by 12,000+ managers to make data-driven staffing decisions.",
        "technologies": [
          "React",
          "Node.js",
          "MongoDB"
        ],
        "url": "https://example.com/talent-suite"
      },
      {
        "name": "Revenue Intelligence Engine",
        "description": "Built a multi-source revenue tracker that improved forecast accuracy by 28% and reduced manual reporting time.",
        "technologies": [
          "Python",
          "AWS",
          "Tableau"
        ],
        "url": "https://example.com/revenue-engine"
      }
    ],
    "certifications": [
      {
        "name": "PMP Certification",
        "issuer": "PMI",
        "date": "2023"
      },
      {
        "name": "Certified Scrum Product Owner",
        "issuer": "Scrum Alliance",
        "date": "2021"
      }
    ],
    "achievements": [
      "Delivered a $12M digital transformation program under budget.",
      "Named \u201cTop 40 Under 40\u201d business leaders by Global Review.",
      "Reduced time-to-market by 32% through agile restructuring."
    ],
    "languages": [
      {
        "name": "English",
        "proficiency": "Native"
      },
      {
        "name": "Spanish",
        "proficiency": "Professional"
      },
      {
        "name": "French",
        "proficiency": "Conversational"
      }
    ],
    "interests": [
      "Leadership coaching",
      "Sustainable growth initiatives",
      "AI strategy",
      "Creative writing"
    ],
    "references": [
      {
        "name": "Marcus Allen",
        "role": "VP of Operations",
        "company": "LumenTech Solutions",
        "contact": "marcus.allen@example.com"
      },
      {
        "name": "Sophie Khan",
        "role": "Director of Strategy",
        "company": "NexaAnalytics",
        "contact": "sophie.khan@example.com"
      }
    ],
    "summary": "Technology-focused professional translating engineering strategy into reliable product outcomes through modern platforms."
  };