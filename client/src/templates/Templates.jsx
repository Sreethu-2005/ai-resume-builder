import React from 'react';
import { CorporateHeader } from './CorporateHeader';

// Common Helpers
const BulletList = ({ text }) => {
  if (!text) return null;
  const bullets = text.split('\n').filter(b => b.trim());
  return (
    <ul className="list-disc list-outside ml-5 space-y-1 text-inherit">
      {bullets.map((b, i) => (
        <li key={i} className="text-inherit leading-relaxed">
          {b.replace(/^•\s*/, '')}
        </li>
      ))}
    </ul>
  );
};

// ==========================================
// 1. MODERN SANS TEMPLATE
// ==========================================
export const ModernTemplate = ({ data }) => {
  const { personalInfo = {}, summary = '', skills = [], experience = [], education = [], projects = [], certifications = [], languages = [], socialLinks = [] } = data;

  return (
    <div className="bg-white text-gray-800 p-10 min-h-full font-sans shadow-lg border-l-4 border-blue-600 flex flex-col md:flex-row gap-10">
      {/* Sidebar (Left) */}
      <div className="w-full md:w-1/3 space-y-6 md:border-r-2 md:border-gray-200 md:pr-8 text-gray-700 bg-gray-50/50 md:bg-transparent p-6 md:p-0 rounded-lg md:rounded-none">
        
        {/* Name Title on Sidebar if mobile, otherwise on top */}
        <div className="space-y-3">
          <h2 className="text-3xl font-black text-blue-700 tracking-tight leading-tight uppercase">{personalInfo.fullName || 'Candidate Name'}</h2>
          <span className="text-sm font-bold text-blue-500 block tracking-wider uppercase">{personalInfo.title || 'Job Title'}</span>
        </div>

        {/* Contact Block */}
        <div className="space-y-3 text-xs pt-4 border-t-2 border-gray-300">
          <h4 className="font-extrabold uppercase text-blue-600 tracking-wider">Contact</h4>
          {personalInfo.email && <p className="truncate"><span className="text-blue-500 font-semibold block text-[11px] uppercase mb-0.5">Email:</span><a href={`mailto:${personalInfo.email}`} className="text-gray-700 hover:text-blue-600 break-all">{personalInfo.email}</a></p>}
          {personalInfo.phone && <p><span className="text-blue-500 font-semibold block text-[11px] uppercase mb-0.5">Phone:</span>{personalInfo.phone}</p>}
          {personalInfo.location && <p><span className="text-blue-500 font-semibold block text-[11px] uppercase mb-0.5">Location:</span>{personalInfo.location}</p>}
          {personalInfo.website && <p className="truncate"><span className="text-blue-500 font-semibold block text-[11px] uppercase mb-0.5">Website:</span><a href={personalInfo.website} className="text-blue-600 hover:underline">{personalInfo.website}</a></p>}
          {personalInfo.github && <p className="truncate"><span className="text-blue-500 font-semibold block text-[11px] uppercase mb-0.5">GitHub:</span><a href={personalInfo.github} className="text-blue-600 hover:underline">{personalInfo.github}</a></p>}
          {personalInfo.linkedin && <p className="truncate"><span className="text-blue-500 font-semibold block text-[11px] uppercase mb-0.5">LinkedIn:</span><a href={personalInfo.linkedin} className="text-blue-600 hover:underline">{personalInfo.linkedin}</a></p>}
        </div>

        {/* Skills Block */}
        {skills.length > 0 && (
          <div className="space-y-3 pt-4 border-t-2 border-gray-300">
            <h4 className="font-extrabold uppercase text-blue-600 tracking-wider text-xs">Core Skills</h4>
            <div className="space-y-2.5">
              {skills.map((s, i) => (
                <div key={i} className="flex justify-between items-center gap-2 text-xs group">
                  <span className="font-semibold text-gray-800 break-words min-w-0">{s.name}</span>
                  <span className="text-[11px] bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full text-center font-bold whitespace-nowrap group-hover:bg-blue-200 transition shrink-0">{s.level}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Languages Block */}
        {languages.length > 0 && (
          <div className="space-y-3 pt-4 border-t-2 border-gray-300">
            <h4 className="font-extrabold uppercase text-blue-600 tracking-wider text-xs">Languages</h4>
            <div className="space-y-2 text-xs">
              {languages.map((l, i) => (
                <p key={i} className="flex justify-between items-center gap-2">
                  <span className="font-semibold text-gray-800 break-words min-w-0">{l.name}</span>
                  <span className="text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full font-semibold text-[11px] shrink-0">{l.proficiency}</span>
                </p>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Panel (Right) */}
      <div className="flex-1 space-y-7">
        
        {/* Executive Summary */}
        {summary && (
          <div className="space-y-2">
            <h3 className="text-xs font-black uppercase text-blue-700 tracking-widest border-b-2 border-blue-400 pb-2">Professional Summary</h3>
            <p className="text-xs sm:text-sm leading-relaxed text-gray-700 font-normal">{summary}</p>
          </div>
        )}

        {/* Work Experience */}
        {experience.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xs font-black uppercase text-blue-700 tracking-widest border-b-2 border-blue-400 pb-2">Experience</h3>
            <div className="space-y-5">
              {experience.map((exp, i) => (
                <div key={i} className="space-y-1.5 pb-3 border-b border-gray-200 last:border-b-0">
                  <div className="flex justify-between items-baseline text-xs sm:text-sm gap-2">
                    <h4 className="font-black text-gray-900">{exp.position}</h4>
                    <span className="text-xs text-gray-500 font-bold whitespace-nowrap">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
                  <span className="text-blue-600 font-bold text-xs block">{exp.company}</span>
                  <span className="text-[11px] text-gray-500 block font-medium">{exp.location}</span>
                  <div className="text-xs text-gray-700 mt-2">
                    <BulletList text={exp.description} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xs font-black uppercase text-blue-700 tracking-widest border-b-2 border-blue-400 pb-2">Projects</h3>
            <div className="space-y-5">
              {projects.map((proj, i) => (
                <div key={i} className="space-y-1.5 pb-3 border-b border-gray-200 last:border-b-0">
                  <div className="flex justify-between items-baseline gap-2">
                    <h4 className="font-black text-gray-900 text-xs sm:text-sm">{proj.name}</h4>
                    {proj.url && <a href={proj.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 font-bold text-[10px] hover:underline">{proj.url}</a>}
                  </div>
                  {proj.technologies && proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 py-1">
                      {proj.technologies.map((t, idx) => (
                        <span key={idx} className="bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full text-[10px] font-bold">{t}</span>
                      ))}
                    </div>
                  )}
                  <div className="text-xs text-gray-700 mt-1.5">
                    <BulletList text={proj.description} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xs font-black uppercase text-blue-700 tracking-widest border-b-2 border-blue-400 pb-2">Education</h3>
            <div className="space-y-3">
              {education.map((edu, i) => (
                <div key={i} className="flex justify-between items-start text-xs gap-3 pb-3 border-b border-gray-200 last:border-b-0">
                  <div className="flex-1">
                    <h4 className="font-black text-gray-900">{edu.degree} in {edu.fieldOfStudy}</h4>
                    <span className="text-gray-700 block text-xs mt-0.5">{edu.school}</span>
                    {edu.location && <span className="text-gray-500 text-[10px]">{edu.location}</span>}
                  </div>
                  <div className="text-right whitespace-nowrap">
                    <span className="text-gray-600 font-bold block text-xs">{edu.startDate} – {edu.endDate}</span>
                    {edu.grade && <span className="text-[10px] text-blue-600 font-bold block uppercase mt-0.5">GPA: {edu.grade}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xs font-black uppercase text-blue-700 tracking-widest border-b-2 border-blue-400 pb-2">Certifications</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {certifications.map((c, i) => (
                <div key={i} className="flex justify-between items-start bg-blue-50 border border-blue-200 p-3 rounded-lg">
                  <div>
                    <h5 className="font-black text-gray-900">{c.name}</h5>
                    <span className="text-gray-600 block text-[10px] mt-0.5">{c.issuer}</span>
                  </div>
                  <span className="text-blue-600 font-bold text-[10px] whitespace-nowrap ml-2">{c.date}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 2. MINIMAL CLASSIC TEMPLATE
// ==========================================
export const MinimalTemplate = ({ data }) => {
  const { personalInfo = {}, summary = '', skills = [], experience = [], education = [], projects = [], certifications = [], languages = [] } = data;

  return (
    <div className="bg-white text-gray-900 p-12 min-h-full font-sans shadow-lg border-t-4 border-emerald-600 space-y-8">
      
      {/* Centered Header */}
      <div className="text-center space-y-3 border-b-2 border-gray-300 pb-8">
        <h2 className="text-4xl font-black tracking-tight text-gray-900">{personalInfo.fullName || 'Candidate Name'}</h2>
        <span className="text-xs uppercase tracking-wider text-emerald-600 block font-bold">{personalInfo.title || 'Job Title'}</span>
        
        {/* Contact Links Grid */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-1.5 text-xs text-gray-600 font-medium pt-3">
          {personalInfo.email && <a href={`mailto:${personalInfo.email}`} className="hover:text-emerald-600">{personalInfo.email}</a>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.website && <a href={personalInfo.website} className="text-emerald-600 underline hover:text-emerald-700">{personalInfo.website}</a>}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="space-y-2 text-center">
          <p className="text-xs sm:text-sm text-center leading-relaxed text-gray-700 font-light">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="space-y-5 pt-2">
          <h3 className="font-sans font-black text-xs uppercase tracking-widest text-emerald-600 border-b-2 border-emerald-300 pb-2">Experience</h3>
          <div className="space-y-5">
            {experience.map((exp, i) => (
              <div key={i} className="space-y-1.5 pb-3 border-b border-gray-200 last:border-b-0">
                <div className="flex justify-between items-baseline gap-2 text-xs">
                  <h4 className="font-black text-gray-900">{exp.position}</h4>
                  <span className="text-gray-500 font-semibold whitespace-nowrap">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                <span className="text-emerald-700 font-bold text-xs block">{exp.company}</span>
                <span className="text-[11px] text-gray-500 block font-medium uppercase tracking-wide">{exp.location}</span>
                <div className="text-xs text-gray-700 leading-relaxed pt-1.5">
                  <BulletList text={exp.description} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="space-y-5 pt-2">
          <h3 className="font-sans font-black text-xs uppercase tracking-widest text-emerald-600 border-b-2 border-emerald-300 pb-2">Projects</h3>
          <div className="space-y-5">
            {projects.map((proj, i) => (
              <div key={i} className="space-y-1.5 pb-3 border-b border-gray-200 last:border-b-0">
                <div className="flex justify-between items-baseline gap-2 text-xs">
                  <h4 className="font-black text-gray-900">{proj.name}</h4>
                  {proj.url && <a href={proj.url} target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline text-[10px]">{proj.url}</a>}
                </div>
                <div className="text-xs text-gray-700 leading-relaxed">
                  <BulletList text={proj.description} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="space-y-5 pt-2">
          <h3 className="font-sans font-black text-xs uppercase tracking-widest text-emerald-600 border-b-2 border-emerald-300 pb-2">Education</h3>
          <div className="space-y-4">
            {education.map((edu, i) => (
              <div key={i} className="flex justify-between items-start text-xs gap-3 pb-3 border-b border-gray-200 last:border-b-0">
                <div className="flex-1">
                  <h4 className="font-black text-gray-900">{edu.degree} in {edu.fieldOfStudy}</h4>
                  <span className="text-gray-700 font-medium text-xs mt-0.5">{edu.school}</span>
                  {edu.location && <span className="text-gray-500 text-[10px]">{edu.location}</span>}
                  {edu.grade && <span className="text-emerald-600 text-[10px] font-bold block uppercase mt-0.5">GPA: {edu.grade}</span>}
                </div>
                <span className="text-gray-600 font-bold whitespace-nowrap">{edu.startDate} – {edu.endDate}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="space-y-4 pt-2">
          <h3 className="font-sans font-black text-xs uppercase tracking-widest text-emerald-600 border-b-2 border-emerald-300 pb-2">Skills</h3>
          <div className="flex flex-wrap gap-2.5 text-xs">
            {skills.map((s, i) => (
              <span key={i} className="bg-emerald-50 border border-emerald-300 px-3.5 py-1.5 rounded-full text-gray-800 font-semibold hover:bg-emerald-100 transition">
                {s.name} <span className="text-emerald-600 font-bold">({s.level})</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ==========================================
// 3. CORPORATE TRADITIONAL TEMPLATE
// ==========================================
export const CorporateTemplate = ({ data }) => {
  const { personalInfo = {}, summary = '', skills = [], experience = [], education = [], projects = [] } = data;

  return (
    <div className="bg-white text-gray-900 p-10 min-h-full font-sans shadow-lg border-t-8 border-indigo-700 space-y-7">
      
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b-2 border-gray-300 pb-6">
        <div>
          <h2 className="text-3xl font-black text-indigo-900">{personalInfo.fullName || 'Candidate Name'}</h2>
          <span className="text-sm font-bold text-indigo-600 uppercase tracking-widest block">{personalInfo.title || 'Job Title'}</span>
        </div>
        <div className="text-xs text-right text-gray-600 space-y-0.5 mt-3 sm:mt-0">
          {personalInfo.email && <p><span className="text-indigo-700 font-bold">Email:</span> {personalInfo.email}</p>}
          {personalInfo.phone && <p><span className="text-indigo-700 font-bold">Phone:</span> {personalInfo.phone}</p>}
          {personalInfo.location && <p><span className="text-indigo-700 font-bold">Location:</span> {personalInfo.location}</p>}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="space-y-2">
          <h3 className="text-xs font-black uppercase tracking-widest text-indigo-900">Executive Summary</h3>
          <p className="text-xs sm:text-sm leading-relaxed text-gray-700">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase tracking-widest text-indigo-900">Professional Experience</h3>
          <div className="space-y-5">
            {experience.map((exp, i) => (
              <div key={i} className="space-y-1 border-l-4 border-indigo-400 pl-4 pb-3 border-b border-gray-200 last:border-b-0">
                <div className="flex justify-between items-baseline text-xs sm:text-sm gap-2">
                  <h4 className="font-black text-gray-900">{exp.position}</h4>
                  <span className="text-xs text-gray-500 font-semibold whitespace-nowrap">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                <div className="text-indigo-700 font-bold text-xs">{exp.company}</div>
                <div className="text-xs text-gray-700 mt-1.5">
                  <BulletList text={exp.description} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase tracking-widest text-indigo-900">Key Projects</h3>
          <div className="space-y-5">
            {projects.map((proj, i) => (
              <div key={i} className="space-y-1 text-xs border-l-4 border-indigo-400 pl-4 pb-3 border-b border-gray-200 last:border-b-0">
                <h4 className="font-black text-gray-900">{proj.name}</h4>
                <div className="text-gray-700 mt-1.5">
                  <BulletList text={proj.description} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase tracking-widest text-indigo-900">Educational Background</h3>
          <div className="space-y-3">
            {education.map((edu, i) => (
              <div key={i} className="flex justify-between items-baseline text-xs border-l-4 border-indigo-400 pl-4 pb-3 border-b border-gray-200 last:border-b-0">
                <div>
                  <h4 className="font-black text-gray-900">{edu.degree} in {edu.fieldOfStudy}</h4>
                  <span className="text-gray-600 block font-medium">{edu.school}</span>
                  {edu.location && <span className="text-gray-500 text-[10px]">{edu.location}</span>}
                  {edu.grade && <span className="text-indigo-600 font-bold text-[10px] block uppercase">GPA: {edu.grade}</span>}
                </div>
                <span className="text-gray-600 font-semibold whitespace-nowrap ml-2">{edu.startDate} – {edu.endDate}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-black uppercase tracking-widest text-indigo-900">Core Expertise</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {skills.map((s, i) => (
              <div key={i} className="bg-indigo-50 border border-indigo-200 p-3 rounded-lg text-center">
                <span className="font-bold text-gray-900 block">{s.name}</span>
                <span className="text-[10px] text-indigo-700 block uppercase font-black tracking-wide mt-1">{s.level}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ==========================================
// 4. CREATIVE GRADIENT TEMPLATE
// ==========================================
export const CreativeTemplate = ({ data }) => {
  const { personalInfo = {}, summary = '', skills = [], experience = [], education = [], projects = [] } = data;

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50 text-gray-900 min-h-full font-sans shadow-xl border-8 border-purple-500/10 rounded-3xl overflow-hidden p-10">
      
      {/* Top Banner with Gradient */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-rose-400 p-10 text-white rounded-2xl mb-8 shadow-lg">
        <h2 className="text-4xl font-black uppercase tracking-tight leading-tight">{personalInfo.fullName || 'Candidate Name'}</h2>
        <span className="text-sm font-bold tracking-widest uppercase opacity-90 block mt-2">{personalInfo.title || 'Job Title'}</span>
        
        {/* Contact Links Grid */}
        <div className="flex flex-wrap gap-4 text-xs mt-5 opacity-95 font-medium">
          {personalInfo.email && <span>📧 {personalInfo.email}</span>}
          {personalInfo.phone && <span>📱 {personalInfo.phone}</span>}
          {personalInfo.location && <span>📍 {personalInfo.location}</span>}
        </div>
      </div>

      <div className="space-y-8">
        {/* Summary */}
        {summary && (
          <div className="space-y-2 bg-purple-50 p-6 rounded-xl border-2 border-purple-200">
            <h3 className="text-xs font-black uppercase tracking-wider text-purple-700">About Me</h3>
            <p className="text-xs sm:text-sm leading-relaxed text-gray-800">{summary}</p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div className="space-y-5">
            <h3 className="text-xs font-black uppercase tracking-wider text-pink-700 border-b-3 border-pink-400 pb-2">Work Experience</h3>
            <div className="space-y-5">
              {experience.map((exp, i) => (
                <div key={i} className="bg-pink-50/50 border-2 border-pink-200 rounded-xl p-5 space-y-1.5">
                  <div className="flex justify-between items-baseline gap-2 text-xs sm:text-sm">
                    <h4 className="font-black text-gray-900">{exp.position}</h4>
                    <span className="text-xs text-gray-500 font-bold whitespace-nowrap">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
                  <div className="text-pink-700 font-bold text-xs">{exp.company}</div>
                  <div className="text-xs text-gray-800 mt-2">
                    <BulletList text={exp.description} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div className="space-y-5">
            <h3 className="text-xs font-black uppercase tracking-wider text-rose-700 border-b-3 border-rose-400 pb-2">Projects & Builds</h3>
            <div className="space-y-4">
              {projects.map((proj, i) => (
                <div key={i} className="bg-rose-50/50 border-2 border-rose-200 rounded-xl p-5 space-y-1.5 text-xs">
                  <h4 className="font-black text-gray-900">{proj.name}</h4>
                  <div className="text-gray-800 mt-2">
                    <BulletList text={proj.description} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills rendered as Badges */}
        {skills.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-purple-700 border-b-3 border-purple-400 pb-2">Skillset</h3>
            <div className="flex flex-wrap gap-2.5">
              {skills.map((s, i) => (
                <span
                  key={i}
                  className="px-4 py-2 rounded-full text-xs font-bold bg-gradient-to-r from-purple-100 to-pink-100 text-purple-900 border border-purple-300 hover:shadow-lg transition"
                >
                  {s.name} <span className="font-black text-pink-600">→ {s.level}</span>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 5. GLASSMORPHISM NEON TEMPLATE
// ==========================================
export const GlassmorphismTemplate = ({ data }) => {
  const { personalInfo = {}, summary = '', skills = [], experience = [], education = [], projects = [] } = data;

  return (
    <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-slate-100 min-h-full font-sans shadow-2xl p-10 rounded-3xl relative overflow-hidden">
      
      {/* Glowing neon blobs backdrops */}
      <div className="absolute top-[5%] left-[-5%] w-80 h-80 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[5%] right-[-5%] w-80 h-80 rounded-full bg-violet-500/5 blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full bg-blue-500/3 blur-3xl pointer-events-none transform -translate-x-1/2 -translate-y-1/2"></div>

      <div className="relative z-10 space-y-7">
        
        {/* Header card banner */}
        <div className="p-7 rounded-2xl border border-cyan-400/30 bg-white/[0.08] backdrop-blur-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-2xl hover:border-cyan-400/50 transition">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-white uppercase bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-cyan-200 to-blue-300">
              {personalInfo.fullName || 'Candidate Name'}
            </h2>
            <span className="text-xs font-black tracking-widest text-cyan-400 block uppercase mt-2">{personalInfo.title || 'Job Title'}</span>
          </div>
          <div className="text-xs text-slate-300 space-y-1">
            {personalInfo.email && <p><span className="text-cyan-300 font-bold">📧</span> {personalInfo.email}</p>}
            {personalInfo.phone && <p><span className="text-cyan-300 font-bold">📱</span> {personalInfo.phone}</p>}
            {personalInfo.location && <p><span className="text-cyan-300 font-bold">📍</span> {personalInfo.location}</p>}
          </div>
        </div>

        {/* Profile Summary */}
        {summary && (
          <div className="p-6 rounded-2xl border border-cyan-400/20 bg-white/[0.05] backdrop-blur-xl shadow-xl space-y-2 hover:border-cyan-400/40 transition">
            <h3 className="text-xs font-black uppercase text-cyan-300 tracking-wider">Profile</h3>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">{summary}</p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div className="p-6 rounded-2xl border border-cyan-400/20 bg-white/[0.05] backdrop-blur-xl shadow-xl space-y-4 hover:border-cyan-400/40 transition">
            <h3 className="text-xs font-black uppercase text-cyan-300 tracking-wider">Experience</h3>
            <div className="space-y-4">
              {experience.map((exp, i) => (
                <div key={i} className="space-y-1.5 border-l-3 border-cyan-500/40 pl-4 relative pb-3 border-b border-white/5 last:border-b-0">
                  <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_12px_#06B6D4]"></span>
                  <div className="flex justify-between items-baseline text-xs sm:text-sm gap-2">
                    <h4 className="font-black text-white">{exp.position}</h4>
                    <span className="text-xs text-slate-400 font-bold whitespace-nowrap">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
                  <div className="text-cyan-300 font-bold text-xs">{exp.company}</div>
                  <div className="text-xs text-slate-300 mt-1.5">
                    <BulletList text={exp.description} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills rendered in glass cards */}
        {skills.length > 0 && (
          <div className="p-6 rounded-2xl border border-cyan-400/20 bg-white/[0.05] backdrop-blur-xl shadow-xl space-y-4 hover:border-cyan-400/40 transition">
            <h3 className="text-xs font-black uppercase text-cyan-300 tracking-wider">Tech Stack</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              {skills.map((s, i) => (
                <div key={i} className="bg-white/[0.03] border border-cyan-400/30 p-3 rounded-xl text-center hover:border-cyan-400/60 hover:bg-white/[0.08] transition">
                  <span className="font-black text-white block truncate">{s.name}</span>
                  <span className="text-[9px] text-cyan-300 block uppercase font-black tracking-widest pt-1.5">{s.level}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

// ==========================================
// 6. VIBRANT FRESHER TEMPLATE
// ==========================================
export const VibrantTemplate = ({ data }) => {
  const { personalInfo = {}, summary = '', skills = [], experience = [], education = [], projects = [], certifications = [], languages = [] } = data;

  return (
    <div className="bg-white min-h-full font-sans shadow-xl rounded-2xl overflow-hidden relative">
      {/* Top accent bar */}
      <div className="h-1.5 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500"></div>
      
      <div className="p-10 space-y-8">
        {/* Header section with colored background */}
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border-2 border-purple-200">
          <h2 className="text-4xl font-black text-gray-900 mb-2">{personalInfo.fullName || 'Candidate Name'}</h2>
          <p className="text-lg font-bold text-purple-600 mb-4">{personalInfo.title || 'Job Title'}</p>
          
          {/* Contact info with icons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {personalInfo.email && <div className="flex items-center gap-2"><span className="text-lg">📧</span><a href={`mailto:${personalInfo.email}`} className="text-blue-600 hover:underline break-all">{personalInfo.email}</a></div>}
            {personalInfo.phone && <div className="flex items-center gap-2"><span className="text-lg">📱</span><span className="text-gray-700">{personalInfo.phone}</span></div>}
            {personalInfo.location && <div className="flex items-center gap-2"><span className="text-lg">📍</span><span className="text-gray-700">{personalInfo.location}</span></div>}
            {personalInfo.website && <div className="flex items-center gap-2"><span className="text-lg">🌐</span><a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{personalInfo.website}</a></div>}
          </div>
        </div>

        {/* Summary */}
        {summary && (
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 border-l-4 border-orange-400">
            <h3 className="text-xs font-black uppercase text-orange-700 tracking-widest mb-2">Professional Summary</h3>
            <p className="text-sm text-gray-800 leading-relaxed">{summary}</p>
          </div>
        )}

        {/* Skills Section */}
        {skills.length > 0 && (
          <div>
            <h3 className="text-xs font-black uppercase text-red-600 tracking-widest mb-4 pb-2 border-b-3 border-red-400">Skills & Abilities</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skills.map((s, i) => (
                <div key={i} className="bg-gradient-to-r from-red-50 to-red-100 rounded-lg p-4 border border-red-200">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-black text-gray-900">{s.name}</span>
                    <span className="text-xs font-bold bg-red-500 text-white px-3 py-1 rounded-full">{s.level}</span>
                  </div>
                  <div className="w-full bg-red-200 rounded-full h-2">
                    <div className={`bg-gradient-to-r from-red-500 to-orange-500 h-2 rounded-full ${s.level === 'Expert' ? 'w-full' : s.level === 'Intermediate' ? 'w-2/3' : 'w-1/3'}`}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div>
            <h3 className="text-xs font-black uppercase text-green-600 tracking-widest mb-4 pb-2 border-b-3 border-green-400">Experience</h3>
            <div className="space-y-4">
              {experience.map((exp, i) => (
                <div key={i} className="bg-green-50 rounded-lg p-5 border-l-4 border-green-500">
                  <div className="flex justify-between items-baseline mb-2 gap-3">
                    <h4 className="font-black text-gray-900 text-sm">{exp.position}</h4>
                    <span className="text-xs font-bold text-green-600 whitespace-nowrap">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
                  <p className="text-green-700 font-bold text-sm mb-1">{exp.company}</p>
                  <p className="text-xs text-gray-600 mb-2">{exp.location}</p>
                  <div className="text-xs text-gray-800">
                    <BulletList text={exp.description} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div>
            <h3 className="text-xs font-black uppercase text-blue-600 tracking-widest mb-4 pb-2 border-b-3 border-blue-400">Education</h3>
            <div className="space-y-4">
              {education.map((edu, i) => (
                <div key={i} className="bg-blue-50 rounded-lg p-5 border-2 border-blue-300">
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex-1">
                      <h4 className="font-black text-gray-900 mb-1">{edu.degree} in {edu.fieldOfStudy}</h4>
                      <p className="text-sm text-gray-700 font-medium">{edu.school}</p>
                      {edu.location && <p className="text-xs text-gray-600">{edu.location}</p>}
                      {edu.grade && <p className="text-xs font-bold text-blue-600 mt-1">📊 GPA: {edu.grade}</p>}
                    </div>
                    <span className="text-sm font-bold text-blue-600 whitespace-nowrap">{edu.startDate} – {edu.endDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div>
            <h3 className="text-xs font-black uppercase text-purple-600 tracking-widest mb-4 pb-2 border-b-3 border-purple-400">Projects</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {projects.map((proj, i) => (
                <div key={i} className="bg-purple-50 rounded-lg p-5 border-2 border-purple-300">
                  <h4 className="font-black text-gray-900 mb-2">{proj.name}</h4>
                  {proj.technologies && proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {proj.technologies.slice(0, 3).map((t, idx) => (
                        <span key={idx} className="text-xs bg-purple-200 text-purple-800 px-2.5 py-1 rounded-full font-bold">{t}</span>
                      ))}
                    </div>
                  )}
                  <div className="text-xs text-gray-800">
                    <BulletList text={proj.description} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <div>
              <h3 className="text-xs font-black uppercase text-pink-600 tracking-widest mb-4 pb-2 border-b-3 border-pink-400">Certifications</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {certifications.map((c, i) => (
                  <div key={i} className="bg-pink-50 rounded-lg p-4 border-2 border-pink-300">
                    <h5 className="font-black text-gray-900 text-sm mb-1">{c.name}</h5>
                    <p className="text-xs text-gray-700 mb-1">{c.issuer}</p>
                    <span className="text-xs font-bold text-pink-600">📅 {c.date}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <div>
              <h3 className="text-xs font-black uppercase text-indigo-600 tracking-widest mb-4 pb-2 border-b-3 border-indigo-400">Languages</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {languages.map((l, i) => (
                  <div key={i} className="bg-indigo-50 rounded-lg p-3 border border-indigo-200 text-center">
                    <p className="font-bold text-gray-900 text-sm">{l.name}</p>
                    <p className="text-xs text-indigo-600 font-semibold">{l.proficiency}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

// ==========================================
// 7. EXECUTIVE MONOCHROME TEMPLATE
// ==========================================
export const ExecutiveTemplate = ({ data }) => {
  const { personalInfo = {}, summary = '', skills = [], experience = [], education = [], projects = [], certifications = [], languages = [] } = data;

  return (
    <div className="bg-slate-950 text-slate-100 min-h-full font-sans p-10 rounded-3xl shadow-2xl overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.12),_transparent_28%)] pointer-events-none"></div>
      <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_0.95fr]">
        <aside className="space-y-6 bg-white/5 rounded-3xl border border-white/10 p-8">
          <div className="space-y-3">
            <h2 className="text-4xl font-black tracking-tight uppercase text-white">{personalInfo.fullName || 'Candidate Name'}</h2>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400 font-semibold">{personalInfo.title || 'Job Title'}</p>
          </div>
          <div className="space-y-3 text-sm text-slate-300">
            {personalInfo.email && <p><span className="font-bold text-slate-100">Email:</span> {personalInfo.email}</p>}
            {personalInfo.phone && <p><span className="font-bold text-slate-100">Phone:</span> {personalInfo.phone}</p>}
            {personalInfo.location && <p><span className="font-bold text-slate-100">Location:</span> {personalInfo.location}</p>}
            {personalInfo.website && <p><span className="font-bold text-slate-100">Website:</span> <a href={personalInfo.website} className="text-cyan-300 hover:text-cyan-200">{personalInfo.website}</a></p>}
          </div>

          {certifications.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.25em] text-cyan-300 font-black">Certifications</h3>
              <ul className="space-y-2 text-sm text-slate-300">
                {certifications.map((c, idx) => (
                  <li key={idx} className="rounded-2xl bg-white/5 p-3 border border-white/10">
                    <div className="font-semibold text-white">{c.name}</div>
                    <div className="text-[11px] text-slate-400">{c.issuer} · {c.date}</div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {skills.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.25em] text-cyan-300 font-black">Skills</h3>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                {skills.map((s, idx) => (
                  <span key={idx} className="bg-white/5 border border-white/10 rounded-2xl px-3 py-2 text-slate-100">{s.name}</span>
                ))}
              </div>
            </div>
          )}

          {languages.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.25em] text-cyan-300 font-black">Languages</h3>
              <div className="grid grid-cols-1 gap-2 text-sm text-slate-300">
                {languages.map((l, idx) => (
                  <div key={idx} className="rounded-2xl bg-white/5 p-3 border border-white/10">
                    <div className="font-semibold text-white">{l.name}</div>
                    <div className="text-[11px] text-slate-400 uppercase">{l.proficiency}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>

        <main className="space-y-8">
          {summary && (
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.3em] text-cyan-300 font-black">Executive Summary</h3>
              <p className="text-sm leading-relaxed text-slate-200">{summary}</p>
            </div>
          )}

          {experience.length > 0 && (
            <section className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.3em] text-white/80 font-black">Professional Experience</h3>
              <div className="space-y-5">
                {experience.map((exp, idx) => (
                  <div key={idx} className="rounded-3xl bg-white/5 p-6 border border-white/10">
                    <div className="flex justify-between gap-3 flex-wrap">
                      <h4 className="text-lg font-black text-white">{exp.position}</h4>
                      <span className="text-xs uppercase tracking-[0.25em] text-slate-400">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                    </div>
                    <div className="text-sm text-cyan-300 font-semibold mt-1">{exp.company}</div>
                    <div className="text-[12px] text-slate-400 mt-1">{exp.location}</div>
                    <div className="text-sm text-slate-200 mt-4"><BulletList text={exp.description} /></div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {projects.length > 0 && (
            <section className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.3em] text-white/80 font-black">Selected Projects</h3>
              <div className="grid gap-4">
                {projects.map((proj, idx) => (
                  <div key={idx} className="rounded-3xl bg-white/5 p-6 border border-white/10">
                    <div className="flex justify-between items-center gap-3 flex-wrap">
                      <h4 className="text-sm font-black text-white">{proj.name}</h4>
                      {proj.url && <a href={proj.url} target="_blank" rel="noopener noreferrer" className="text-cyan-300 text-xs hover:underline">{proj.url}</a>}
                    </div>
                    <div className="mt-3 text-sm text-slate-200 leading-relaxed"><BulletList text={proj.description} /></div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {education.length > 0 && (
            <section className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.3em] text-white/80 font-black">Education</h3>
              <div className="space-y-3">
                {education.map((edu, idx) => (
                  <div key={idx} className="rounded-3xl bg-white/5 p-6 border border-white/10">
                    <div className="flex justify-between items-start gap-3 flex-wrap">
                      <div>
                        <h4 className="text-sm font-black text-white">{edu.degree} in {edu.fieldOfStudy}</h4>
                        <p className="text-sm text-slate-300 mt-1">{edu.school}</p>
                      </div>
                      <span className="text-xs uppercase tracking-[0.25em] text-slate-400">{edu.startDate} – {edu.endDate}</span>
                    </div>
                    {edu.grade && <div className="text-xs text-cyan-300 uppercase mt-3">GPA: {edu.grade}</div>}
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
};

// ==========================================
// 8. PORTFOLIO FREELANCE TEMPLATE
// ==========================================
export const PortfolioTemplate = ({ data }) => {
  const { personalInfo = {}, summary = '', skills = [], experience = [], education = [], projects = [], certifications = [] } = data;

  return (
    <div className="bg-slate-900 text-slate-100 min-h-full font-sans p-10 rounded-3xl shadow-2xl">
      <div className="space-y-8">
        <header className="rounded-[2rem] bg-gradient-to-r from-slate-800 via-slate-900 to-cyan-900 p-10 border border-cyan-400/10 shadow-2xl">
          <div className="flex flex-col lg:flex-row justify-between gap-6">
            <div className="space-y-3">
              <h2 className="text-4xl font-black text-white">{personalInfo.fullName || 'Candidate Name'}</h2>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300 font-semibold">{personalInfo.title || 'Job Title'}</p>
            </div>
            <div className="grid gap-2 text-sm text-cyan-100">
              {personalInfo.email && <p><span className="font-semibold text-cyan-200">Email:</span> {personalInfo.email}</p>}
              {personalInfo.phone && <p><span className="font-semibold text-cyan-200">Phone:</span> {personalInfo.phone}</p>}
              {personalInfo.location && <p><span className="font-semibold text-cyan-200">Location:</span> {personalInfo.location}</p>}
              {personalInfo.website && <p><span className="font-semibold text-cyan-200">Website:</span> <a href={personalInfo.website} className="text-white hover:text-cyan-200">{personalInfo.website}</a></p>}
            </div>
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-[0.7fr_0.45fr]">
          <section className="space-y-6">
            {summary && (
              <div className="rounded-3xl bg-slate-800/90 border border-cyan-500/10 p-6">
                <h3 className="text-xs uppercase tracking-[0.3em] text-cyan-300 font-black mb-3">Summary</h3>
                <p className="text-sm text-slate-200 leading-relaxed">{summary}</p>
              </div>
            )}

            {experience.length > 0 && (
              <div className="rounded-3xl bg-slate-800/90 border border-cyan-500/10 p-6 space-y-4">
                <h3 className="text-xs uppercase tracking-[0.3em] text-cyan-300 font-black">Experience</h3>
                <div className="space-y-4">
                  {experience.map((exp, idx) => (
                    <div key={idx} className="rounded-2xl bg-slate-950/70 p-5 border border-white/10">
                      <div className="flex justify-between gap-3 flex-wrap">
                        <h4 className="text-sm font-black text-white">{exp.position}</h4>
                        <span className="text-[11px] uppercase tracking-[0.25em] text-slate-400">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                      </div>
                      <p className="text-cyan-300 font-semibold mt-1">{exp.company}</p>
                      <div className="text-sm text-slate-200 mt-3"><BulletList text={exp.description} /></div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {projects.length > 0 && (
              <div className="rounded-3xl bg-slate-800/90 border border-cyan-500/10 p-6 space-y-4">
                <h3 className="text-xs uppercase tracking-[0.3em] text-cyan-300 font-black">Projects</h3>
                <div className="grid gap-4">
                  {projects.map((proj, idx) => (
                    <div key={idx} className="rounded-2xl bg-slate-950/70 p-5 border border-white/10">
                      <div className="flex justify-between gap-3 flex-wrap">
                        <h4 className="text-sm font-black text-white">{proj.name}</h4>
                        {proj.url && <a href={proj.url} className="text-cyan-300 text-xs hover:underline">{proj.url}</a>}
                      </div>
                      <div className="text-sm text-slate-200 mt-3"><BulletList text={proj.description} /></div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          <aside className="space-y-6">
            {skills.length > 0 && (
              <div className="rounded-3xl bg-slate-800/90 border border-cyan-500/10 p-6">
                <h3 className="text-xs uppercase tracking-[0.3em] text-cyan-300 font-black mb-4">Skills</h3>
                <div className="grid gap-3">
                  {skills.map((s, idx) => (
                    <div key={idx} className="rounded-2xl bg-slate-950/75 p-4 border border-white/10">
                      <div className="flex justify-between items-center gap-2">
                        <span className="font-bold text-slate-100">{s.name}</span>
                        <span className="text-[11px] uppercase text-cyan-300">{s.level}</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-700 mt-3 overflow-hidden">
                        <div className={`h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 ${s.level === 'Expert' ? 'w-full' : s.level === 'Advanced' ? 'w-4/5' : s.level === 'Intermediate' ? 'w-3/5' : 'w-2/5'}`}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {education.length > 0 && (
              <div className="rounded-3xl bg-slate-800/90 border border-cyan-500/10 p-6">
                <h3 className="text-xs uppercase tracking-[0.3em] text-cyan-300 font-black mb-4">Education</h3>
                <div className="space-y-3">
                  {education.map((edu, idx) => (
                    <div key={idx} className="rounded-2xl bg-slate-950/75 p-4 border border-white/10">
                      <h4 className="text-sm font-bold text-white">{edu.degree}</h4>
                      <p className="text-sm text-slate-300">{edu.school}</p>
                      <span className="text-[11px] uppercase text-slate-400">{edu.startDate} – {edu.endDate}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {certifications.length > 0 && (
              <div className="rounded-3xl bg-slate-800/90 border border-cyan-500/10 p-6">
                <h3 className="text-xs uppercase tracking-[0.3em] text-cyan-300 font-black mb-4">Certifications</h3>
                <ul className="space-y-3 text-sm text-slate-200">
                  {certifications.map((c, idx) => (
                    <li key={idx} className="rounded-2xl bg-slate-950/75 p-4 border border-white/10">
                      <div className="font-semibold text-white">{c.name}</div>
                      <div className="text-[11px] text-slate-400">{c.issuer}</div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 9. SOFTWARE DEVELOPER TEMPLATE
// ==========================================
export const SoftwareTemplate = ({ data }) => {
  const { personalInfo = {}, summary = '', skills = [], experience = [], education = [], projects = [], certifications = [], languages = [], interests = [], socialLinks = [] } = data;

  return (
    <div className="bg-slate-950 text-slate-100 min-h-full font-sans p-10 rounded-3xl shadow-2xl overflow-hidden">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_0.7fr]">
        <aside className="space-y-6 rounded-3xl border border-cyan-500/10 bg-slate-900/90 p-8">
          <div className="space-y-3">
            <h2 className="text-4xl font-black tracking-tight text-white">{personalInfo.fullName || 'Candidate Name'}</h2>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300 font-bold">{personalInfo.title || 'Software Developer'}</p>
          </div>
          <div className="space-y-2 text-sm text-slate-300">
            {personalInfo.email && <p><span className="font-semibold text-cyan-200">Email:</span> {personalInfo.email}</p>}
            {personalInfo.phone && <p><span className="font-semibold text-cyan-200">Phone:</span> {personalInfo.phone}</p>}
            {personalInfo.location && <p><span className="font-semibold text-cyan-200">Location:</span> {personalInfo.location}</p>}
            {personalInfo.website && <p><span className="font-semibold text-cyan-200">Website:</span> <a href={personalInfo.website} className="text-white hover:text-cyan-200">{personalInfo.website}</a></p>}
            {personalInfo.github && <p><span className="font-semibold text-cyan-200">GitHub:</span> <a href={personalInfo.github} className="text-white hover:text-cyan-200">{personalInfo.github}</a></p>}
            {personalInfo.linkedin && <p><span className="font-semibold text-cyan-200">LinkedIn:</span> <a href={personalInfo.linkedin} className="text-white hover:text-cyan-200">{personalInfo.linkedin}</a></p>}
          </div>

          {skills.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.3em] text-cyan-300 font-black">Skills</h3>
              <div className="grid grid-cols-2 gap-2 text-sm text-slate-200">
                {skills.map((s, idx) => (
                  <span key={idx} className="rounded-2xl border border-cyan-500/20 bg-white/5 px-3 py-2">{s.name}</span>
                ))}
              </div>
            </div>
          )}

          {languages.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.3em] text-cyan-300 font-black">Languages</h3>
              <div className="space-y-2 text-sm text-slate-300">
                {languages.map((l, idx) => (
                  <div key={idx} className="flex justify-between gap-2 rounded-2xl bg-white/5 p-3 border border-cyan-500/10">
                    <span className="break-words min-w-0">{l.name}</span>
                    <span className="text-cyan-300 shrink-0">{l.proficiency}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {interests.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.3em] text-cyan-300 font-black">Interests</h3>
              <div className="grid gap-2 text-sm text-slate-200">
                {interests.map((interest, idx) => (
                  <span key={idx} className="block rounded-2xl bg-white/5 px-3 py-2 border border-cyan-500/10">{interest}</span>
                ))}
              </div>
            </div>
          )}

          {socialLinks.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.3em] text-cyan-300 font-black">Links</h3>
              <div className="space-y-2 text-sm text-slate-300">
                {socialLinks.map((link, idx) => (
                  <a key={idx} href={link.url} target="_blank" rel="noopener noreferrer" className="block text-cyan-200 hover:text-white">{link.platform}: {link.url}</a>
                ))}
              </div>
            </div>
          )}
        </aside>

        <main className="space-y-8">
          {summary && (
            <div className="rounded-3xl border border-cyan-500/10 bg-slate-900/80 p-6">
              <h3 className="text-xs uppercase tracking-[0.3em] text-cyan-300 font-black mb-3">Professional Summary</h3>
              <p className="text-sm leading-relaxed text-slate-200">{summary}</p>
            </div>
          )}

          {experience.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.3em] text-white/80 font-black">Experience</h3>
              <div className="space-y-4">
                {experience.map((exp, idx) => (
                  <div key={idx} className="rounded-3xl border border-cyan-500/10 bg-slate-900/80 p-6">
                    <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-start">
                      <div>
                        <h4 className="text-lg font-black text-white">{exp.position}</h4>
                        <p className="text-sm text-cyan-300 mt-1">{exp.company}</p>
                      </div>
                      <span className="text-xs uppercase tracking-[0.25em] text-slate-400">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                    </div>
                    <p className="mt-4 text-sm text-slate-300 leading-relaxed"><BulletList text={exp.description} /></p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {projects.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.3em] text-white/80 font-black">Projects</h3>
              <div className="grid gap-4">
                {projects.map((proj, idx) => (
                  <div key={idx} className="rounded-3xl border border-cyan-500/10 bg-slate-900/80 p-6">
                    <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center">
                      <h4 className="text-sm font-black text-white">{proj.name}</h4>
                      {proj.url && <a href={proj.url} target="_blank" rel="noopener noreferrer" className="text-cyan-300 text-xs hover:underline">{proj.url}</a>}
                    </div>
                    <p className="mt-3 text-sm text-slate-300 leading-relaxed"><BulletList text={proj.description} /></p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {education.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.3em] text-white/80 font-black">Education</h3>
              <div className="space-y-4">
                {education.map((edu, idx) => (
                  <div key={idx} className="rounded-3xl border border-cyan-500/10 bg-slate-900/80 p-6">
                    <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-start">
                      <div>
                        <h4 className="text-sm font-black text-white">{edu.degree} in {edu.fieldOfStudy}</h4>
                        <p className="text-slate-300 mt-1">{edu.school}</p>
                      </div>
                      <span className="text-xs uppercase tracking-[0.25em] text-slate-400">{edu.startDate} – {edu.endDate}</span>
                    </div>
                    {edu.grade && <p className="mt-3 text-xs uppercase text-cyan-300">GPA: {edu.grade}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {certifications.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.3em] text-white/80 font-black">Certifications</h3>
              <div className="grid gap-3">
                {certifications.map((c, idx) => (
                  <div key={idx} className="rounded-3xl border border-cyan-500/10 bg-slate-900/80 p-5">
                    <h4 className="text-sm font-bold text-white">{c.name}</h4>
                    <p className="text-xs text-slate-400 mt-1">{c.issuer}</p>
                    <span className="text-[11px] uppercase tracking-[0.25em] text-cyan-300">{c.date}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

// ==========================================
// 10. ATS-FRIENDLY TEMPLATE
// ==========================================
export const ATSFriendlyTemplate = ({ data }) => {
  const { personalInfo = {}, summary = '', skills = [], experience = [], education = [], projects = [], certifications = [], languages = [], interests = [] } = data;

  return (
    <div className="bg-white text-slate-900 min-h-full font-sans p-10 rounded-3xl shadow-sm">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="space-y-2 border-b border-slate-200 pb-6">
          <h2 className="text-4xl font-black tracking-tight">{personalInfo.fullName || 'Candidate Name'}</h2>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-500 font-bold">{personalInfo.title || 'Professional Title'}</p>
          <div className="flex flex-wrap gap-4 text-xs text-slate-600">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.location && <span>{personalInfo.location}</span>}
            {personalInfo.website && <span>{personalInfo.website}</span>}
          </div>
        </header>

        {summary && (
          <section className="space-y-3">
            <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black">Summary</h3>
            <p className="text-sm leading-relaxed text-slate-700">{summary}</p>
          </section>
        )}

        <section className="grid gap-8">
          {experience.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black">Experience</h3>
              <div className="space-y-4">
                {experience.map((exp, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-2">
                      <h4 className="text-base font-bold text-slate-900">{exp.position}</h4>
                      <span className="text-xs uppercase tracking-[0.25em] text-slate-500">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                    </div>
                    <p className="text-sm text-slate-700 font-semibold">{exp.company}</p>
                    <div className="text-sm text-slate-700 leading-relaxed"><BulletList text={exp.description} /></div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {education.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black">Education</h3>
              <div className="space-y-4">
                {education.map((edu, idx) => (
                  <div key={idx} className="space-y-1">
                    <h4 className="text-base font-bold text-slate-900">{edu.degree} | {edu.school}</h4>
                    <p className="text-sm text-slate-700">{edu.fieldOfStudy}</p>
                    <span className="text-xs uppercase tracking-[0.25em] text-slate-500">{edu.startDate} – {edu.endDate}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {skills.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black">Skills</h3>
              <div className="flex flex-wrap gap-2 text-sm text-slate-700">
                {skills.map((s, idx) => (
                  <span key={idx} className="rounded-full border border-slate-300 px-3 py-2">{s.name}</span>
                ))}
              </div>
            </div>
          )}

          {projects.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black">Projects</h3>
              <div className="space-y-3">
                {projects.map((proj, idx) => (
                  <div key={idx} className="space-y-2">
                    <h4 className="text-base font-bold text-slate-900">{proj.name}</h4>
                    <p className="text-sm text-slate-700 leading-relaxed"><BulletList text={proj.description} /></p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(languages.length > 0 || interests.length > 0 || certifications.length > 0) && (
            <div className="grid gap-4 sm:grid-cols-3">
              {languages.length > 0 && (
                <div className="space-y-3 rounded-3xl border border-slate-200 p-5">
                  <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black">Languages</h3>
                  <div className="space-y-2 text-sm text-slate-700">
                    {languages.map((l, idx) => (
                      <div key={idx} className="flex justify-between gap-2">
                        <span>{l.name}</span>
                        <span>{l.proficiency}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {interests.length > 0 && (
                <div className="space-y-3 rounded-3xl border border-slate-200 p-5">
                  <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black">Interests</h3>
                  <div className="space-y-2 text-sm text-slate-700">
                    {interests.map((interest, idx) => (
                      <div key={idx} className="rounded-lg bg-slate-100 p-2 text-slate-900">{interest}</div>
                    ))}
                  </div>
                </div>
              )}

              {certifications.length > 0 && (
                <div className="space-y-3 rounded-3xl border border-slate-200 p-5">
                  <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black">Certifications</h3>
                  <div className="space-y-2 text-sm text-slate-700">
                    {certifications.map((c, idx) => (
                      <div key={idx}>
                        <p className="font-semibold">{c.name}</p>
                        <p className="text-xs text-slate-500">{c.issuer} · {c.date}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

// ==========================================
// 11. ELEGANT CLASSIC TEMPLATE
// ==========================================
export const ElegantTemplate = ({ data }) => {
  const { personalInfo = {}, summary = '', skills = [], experience = [], education = [], projects = [], certifications = [], languages = [], interests = [] } = data;

  return (
    <div className="bg-amber-50 text-slate-900 min-h-full font-serif p-12 rounded-3xl shadow-xl border border-amber-200 overflow-hidden">
      <div className="max-w-5xl mx-auto space-y-10">
        <header className="space-y-2 border-b border-amber-200 pb-6">
          <h2 className="text-5xl font-black tracking-tight">{personalInfo.fullName || 'Candidate Name'}</h2>
          <p className="text-sm uppercase tracking-[0.4em] text-amber-600 font-semibold">{personalInfo.title || 'Professional Title'}</p>
        </header>

        <div className="grid gap-10 lg:grid-cols-[0.8fr_0.45fr]">
          <main className="space-y-8">
            {summary && (
              <section className="space-y-3">
                <h3 className="text-xs uppercase tracking-[0.35em] text-amber-600 font-black">Summary</h3>
                <p className="text-sm leading-relaxed text-slate-700">{summary}</p>
              </section>
            )}

            {experience.length > 0 && (
              <section className="space-y-4">
                <h3 className="text-xs uppercase tracking-[0.35em] text-amber-600 font-black">Experience</h3>
                <div className="space-y-4">
                  {experience.map((exp, idx) => (
                    <div key={idx} className="rounded-3xl bg-white/80 border border-amber-200 p-6">
                      <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-baseline">
                        <h4 className="text-lg font-black">{exp.position}</h4>
                        <span className="text-xs uppercase tracking-[0.25em] text-slate-500">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                      </div>
                      <p className="text-sm text-amber-700 font-semibold mt-1">{exp.company}</p>
                      <div className="mt-4 text-sm leading-relaxed text-slate-700"><BulletList text={exp.description} /></div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {education.length > 0 && (
              <section className="space-y-4">
                <h3 className="text-xs uppercase tracking-[0.35em] text-amber-600 font-black">Education</h3>
                <div className="space-y-4">
                  {education.map((edu, idx) => (
                    <div key={idx} className="rounded-3xl bg-white/80 border border-amber-200 p-6">
                      <h4 className="text-base font-black">{edu.school}</h4>
                      <p className="text-sm text-slate-700 mt-1">{edu.degree} in {edu.fieldOfStudy}</p>
                      <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-500 mt-3">
                        <span>{edu.startDate} – {edu.endDate}</span>
                        {edu.location && <span>{edu.location}</span>}
                      </div>
                      {edu.grade && <p className="text-xs text-amber-700 mt-3">GPA: {edu.grade}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {projects.length > 0 && (
              <section className="space-y-4">
                <h3 className="text-xs uppercase tracking-[0.35em] text-amber-600 font-black">Projects</h3>
                <div className="space-y-4">
                  {projects.map((proj, idx) => (
                    <div key={idx} className="rounded-3xl bg-white/80 border border-amber-200 p-6">
                      <h4 className="text-base font-black">{proj.name}</h4>
                      <div className="text-sm leading-relaxed text-slate-700 mt-3"><BulletList text={proj.description} /></div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </main>

          <aside className="space-y-6">
            <div className="rounded-3xl bg-white/80 border border-amber-200 p-6 space-y-4">
              <h3 className="text-xs uppercase tracking-[0.35em] text-amber-600 font-black">Contact</h3>
              <div className="space-y-2 text-sm text-slate-700">
                {personalInfo.email && <p>Email: {personalInfo.email}</p>}
                {personalInfo.phone && <p>Phone: {personalInfo.phone}</p>}
                {personalInfo.location && <p>Location: {personalInfo.location}</p>}
                {personalInfo.website && <p>Website: {personalInfo.website}</p>}
              </div>
            </div>

            {skills.length > 0 && (
              <div className="rounded-3xl bg-white/80 border border-amber-200 p-6">
                <h3 className="text-xs uppercase tracking-[0.35em] text-amber-600 font-black mb-4">Skills</h3>
                <div className="grid gap-2 text-sm text-slate-700">
                  {skills.map((s, idx) => (
                    <div key={idx} className="rounded-2xl bg-amber-100 p-3">{s.name}</div>
                  ))}
                </div>
              </div>
            )}

            {(languages.length > 0 || interests.length > 0 || certifications.length > 0) && (
              <div className="space-y-4 rounded-3xl bg-white/80 border border-amber-200 p-6">
                {languages.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-xs uppercase tracking-[0.35em] text-amber-600 font-black">Languages</h3>
                    <div className="text-sm text-slate-700 space-y-2">
                      {languages.map((l, idx) => (
                        <p key={idx}>{l.name} — {l.proficiency}</p>
                      ))}
                    </div>
                  </div>
                )}

                {interests.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-xs uppercase tracking-[0.35em] text-amber-600 font-black">Interests</h3>
                    <div className="space-y-2 text-sm text-slate-700">
                      {interests.map((interest, idx) => (
                        <p key={idx}>• {interest}</p>
                      ))}
                    </div>
                  </div>
                )}

                {certifications.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-xs uppercase tracking-[0.35em] text-amber-600 font-black">Certifications</h3>
                    <div className="text-sm text-slate-700 space-y-2">
                      {certifications.map((c, idx) => (
                        <p key={idx}>{c.name} · {c.issuer}</p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 12. INFOGRAPHIC STYLE TEMPLATE
// ==========================================
export const InfographicTemplate = ({ data }) => {
  const { personalInfo = {}, summary = '', skills = [], experience = [], education = [], projects = [], certifications = [], languages = [], interests = [] } = data;

  return (
    <div className="bg-slate-950 text-slate-100 min-h-full font-sans p-10 rounded-3xl shadow-2xl overflow-hidden">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_0.55fr]">
        <aside className="space-y-8 rounded-3xl border border-cyan-500/10 bg-slate-900/80 p-8">
          <div className="space-y-3">
            <h2 className="text-4xl font-black text-white">{personalInfo.fullName || 'Candidate Name'}</h2>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300 font-bold">{personalInfo.title || 'Resume Title'}</p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-[0.35em] text-cyan-300 font-black">Core Skills</h3>
            <div className="space-y-3">
              {skills.map((s, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between text-sm text-slate-100">
                    <span>{s.name}</span>
                    <span className="text-xs uppercase text-cyan-200">{s.level}</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div className={`h-full rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 ${s.level === 'Expert' ? 'w-full' : s.level === 'Advanced' ? 'w-4/5' : s.level === 'Intermediate' ? 'w-3/5' : 'w-2/5'}`}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {languages.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.35em] text-cyan-300 font-black">Languages</h3>
              <div className="grid gap-3 text-sm text-slate-100">
                {languages.map((l, idx) => (
                  <div key={idx} className="rounded-3xl bg-white/5 p-4 border border-cyan-500/10">
                    <p className="font-semibold">{l.name}</p>
                    <p className="text-xs text-slate-400">{l.proficiency}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {interests.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.35em] text-cyan-300 font-black">Interests</h3>
              <ul className="space-y-2 text-sm text-slate-100">
                {interests.map((interest, idx) => (
                  <li key={idx} className="rounded-3xl bg-white/5 p-3 border border-cyan-500/10">{interest}</li>
                ))}
              </ul>
            </div>
          )}

          {personalInfo.email && (
            <div className="space-y-2 rounded-3xl bg-white/5 p-4 border border-cyan-500/10 text-sm text-slate-200">
              <h3 className="text-xs uppercase tracking-[0.35em] text-cyan-300 font-black">Contact</h3>
              <p>{personalInfo.email}</p>
              {personalInfo.phone && <p>{personalInfo.phone}</p>}
            </div>
          )}
        </aside>

        <main className="space-y-8">
          {summary && (
            <section className="rounded-3xl bg-slate-900/80 border border-cyan-500/10 p-8">
              <h3 className="text-xs uppercase tracking-[0.35em] text-cyan-300 font-black mb-3">Summary</h3>
              <p className="text-sm leading-relaxed text-slate-100">{summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.35em] text-white/80 font-black">Experience Timeline</h3>
              <div className="space-y-4">
                {experience.map((exp, idx) => (
                  <div key={idx} className="rounded-3xl border border-cyan-500/10 bg-slate-900/80 p-6">
                    <div className="flex justify-between gap-3 flex-wrap">
                      <h4 className="text-base font-bold text-white">{exp.position}</h4>
                      <span className="text-xs uppercase tracking-[0.25em] text-slate-400">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                    </div>
                    <p className="mt-2 text-xs uppercase tracking-[0.25em] text-cyan-300 font-semibold">{exp.company}</p>
                    <div className="text-sm text-slate-200 mt-3 leading-relaxed"><BulletList text={exp.description} /></div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {projects.length > 0 && (
            <section className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.35em] text-white/80 font-black">Project Highlights</h3>
              <div className="grid gap-4">
                {projects.map((proj, idx) => (
                  <div key={idx} className="rounded-3xl border border-cyan-500/10 bg-slate-900/80 p-6">
                    <div className="flex justify-between gap-3 flex-wrap">
                      <h4 className="text-base font-bold text-white">{proj.name}</h4>
                      {proj.technologies && proj.technologies.length > 0 && (
                        <span className="text-xs uppercase tracking-[0.25em] text-cyan-300">{proj.technologies.join(', ')}</span>
                      )}
                    </div>
                    <div className="mt-3 text-sm text-slate-200 leading-relaxed"><BulletList text={proj.description} /></div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {education.length > 0 && (
            <section className="rounded-3xl border border-cyan-500/10 bg-slate-900/80 p-8">
              <h3 className="text-xs uppercase tracking-[0.35em] text-white/80 font-black mb-4">Education</h3>
              <div className="space-y-4">
                {education.map((edu, idx) => (
                  <div key={idx} className="rounded-3xl bg-slate-950/70 p-5 border border-cyan-500/10">
                    <h4 className="text-sm font-bold text-white">{edu.school}</h4>
                    <p className="text-sm text-slate-300 mt-1">{edu.degree} in {edu.fieldOfStudy}</p>
                    <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.25em] text-slate-400 mt-3">
                      <span>{edu.startDate} – {edu.endDate}</span>
                      {edu.location && <span>{edu.location}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
};

// ==========================================
// 13. TWO-COLUMN LAYOUT TEMPLATE
// ==========================================
export const TwoColumnTemplate = ({ data }) => {
  const { personalInfo = {}, summary = '', skills = [], experience = [], education = [], projects = [], certifications = [], languages = [], interests = [] } = data;

  return (
    <div className="bg-white text-slate-900 min-h-full font-sans p-10 rounded-3xl shadow-xl">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_0.6fr]">
        <main className="space-y-8">
          <header className="space-y-3 border-b border-slate-200 pb-6">
            <h2 className="text-4xl font-black tracking-tight">{personalInfo.fullName || 'Candidate Name'}</h2>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500 font-bold">{personalInfo.title || 'Job Title'}</p>
            <div className="flex flex-wrap gap-4 text-sm text-slate-600">
              {personalInfo.email && <span>{personalInfo.email}</span>}
              {personalInfo.phone && <span>{personalInfo.phone}</span>}
              {personalInfo.location && <span>{personalInfo.location}</span>}
            </div>
          </header>

          {summary && (
            <section className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black">Summary</h3>
              <p className="text-sm leading-relaxed text-slate-700">{summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black">Experience</h3>
              <div className="space-y-4">
                {experience.map((exp, idx) => (
                  <div key={idx} className="rounded-3xl border border-slate-200 p-6">
                    <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-baseline">
                      <h4 className="text-lg font-black">{exp.position}</h4>
                      <span className="text-xs uppercase tracking-[0.25em] text-slate-500">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                    </div>
                    <p className="text-sm text-slate-700 font-semibold mt-1">{exp.company}</p>
                    <div className="mt-4 text-sm text-slate-700 leading-relaxed"><BulletList text={exp.description} /></div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {projects.length > 0 && (
            <section className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black">Projects</h3>
              <div className="space-y-4">
                {projects.map((proj, idx) => (
                  <div key={idx} className="rounded-3xl border border-slate-200 p-6">
                    <h4 className="text-base font-black text-slate-900">{proj.name}</h4>
                    <p className="text-sm text-slate-700 mt-3 leading-relaxed"><BulletList text={proj.description} /></p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>

        <aside className="space-y-8">
          {skills.length > 0 && (
            <div className="rounded-3xl border border-slate-200 p-6 bg-slate-50">
              <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black mb-4">Skills</h3>
              <div className="grid gap-2 text-sm text-slate-700">
                {skills.map((s, idx) => (
                  <span key={idx} className="block rounded-2xl bg-white px-3 py-2">{s.name}</span>
                ))}
              </div>
            </div>
          )}

          {education.length > 0 && (
            <div className="rounded-3xl border border-slate-200 p-6 bg-slate-50 space-y-4">
              <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black">Education</h3>
              <div className="space-y-3">
                {education.map((edu, idx) => (
                  <div key={idx}>
                    <p className="font-semibold">{edu.school}</p>
                    <p className="text-sm text-slate-700">{edu.degree} in {edu.fieldOfStudy}</p>
                    <span className="text-xs uppercase tracking-[0.2em] text-slate-500">{edu.startDate} – {edu.endDate}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {languages.length > 0 && (
            <div className="rounded-3xl border border-slate-200 p-6 bg-slate-50 space-y-3">
              <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black">Languages</h3>
              <div className="space-y-2 text-sm text-slate-700">
                {languages.map((l, idx) => (
                  <p key={idx}>{l.name} • {l.proficiency}</p>
                ))}
              </div>
            </div>
          )}

          {interests.length > 0 && (
            <div className="rounded-3xl border border-slate-200 p-6 bg-slate-50 space-y-3">
              <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black">Interests</h3>
              <div className="space-y-2 text-sm text-slate-700">
                {interests.map((interest, idx) => (
                  <p key={idx}>• {interest}</p>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};

// ==========================================
// 14. STARTUP THEME TEMPLATE
// ==========================================
export const StartupTemplate = ({ data }) => {
  const { personalInfo = {}, summary = '', skills = [], experience = [], education = [], projects = [], certifications = [], languages = [], interests = [] } = data;

  return (
    <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-white min-h-full font-sans p-10 rounded-3xl shadow-2xl overflow-hidden">
      <div className="space-y-10">
        <header className="rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-xl">
          <h2 className="text-4xl font-black tracking-tight">{personalInfo.fullName || 'Candidate Name'}</h2>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300 font-semibold mt-2">{personalInfo.title || 'Startup Founder'}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 text-sm text-slate-200">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.location && <span>{personalInfo.location}</span>}
            {personalInfo.website && <span>{personalInfo.website}</span>}
          </div>
        </header>

        {summary && (
          <section className="rounded-3xl border border-cyan-500/20 bg-slate-900/80 p-8">
            <h3 className="text-xs uppercase tracking-[0.35em] text-cyan-300 font-black mb-3">Vision</h3>
            <p className="text-sm leading-relaxed text-slate-200">{summary}</p>
          </section>
        )}

        <div className="grid gap-8 lg:grid-cols-[0.75fr_0.4fr]">
          <main className="space-y-8">
            {experience.length > 0 && (
              <section className="space-y-4">
                <h3 className="text-xs uppercase tracking-[0.35em] text-cyan-300 font-black">Experience</h3>
                <div className="space-y-4">
                  {experience.map((exp, idx) => (
                    <div key={idx} className="rounded-3xl border border-cyan-500/20 bg-slate-900/80 p-6">
                      <div className="flex justify-between flex-wrap gap-3">
                        <h4 className="text-lg font-black text-white">{exp.position}</h4>
                        <span className="text-xs uppercase tracking-[0.25em] text-slate-400">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                      </div>
                      <p className="text-cyan-300 font-semibold mt-2">{exp.company}</p>
                      <div className="mt-4 text-sm text-slate-200 leading-relaxed"><BulletList text={exp.description} /></div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {projects.length > 0 && (
              <section className="space-y-4">
                <h3 className="text-xs uppercase tracking-[0.35em] text-cyan-300 font-black">Featured Projects</h3>
                <div className="grid gap-4">
                  {projects.map((proj, idx) => (
                    <div key={idx} className="rounded-3xl border border-cyan-500/20 bg-slate-900/80 p-6">
                      <div className="flex justify-between items-center gap-3 flex-wrap">
                        <h4 className="text-base font-black text-white">{proj.name}</h4>
                        {proj.url && <a href={proj.url} target="_blank" rel="noopener noreferrer" className="text-cyan-300 text-xs hover:underline">View</a>}
                      </div>
                      <p className="mt-3 text-sm text-slate-200 leading-relaxed"><BulletList text={proj.description} /></p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </main>

          <aside className="space-y-6">
            {skills.length > 0 && (
              <div className="rounded-3xl border border-cyan-500/20 bg-slate-900/80 p-6">
                <h3 className="text-xs uppercase tracking-[0.35em] text-cyan-300 font-black mb-4">Skills</h3>
                <div className="grid gap-3 text-sm text-slate-100">
                  {skills.map((s, idx) => (
                    <div key={idx} className="rounded-2xl bg-white/5 p-3">{s.name}</div>
                  ))}
                </div>
              </div>
            )}

            {education.length > 0 && (
              <div className="rounded-3xl border border-cyan-500/20 bg-slate-900/80 p-6">
                <h3 className="text-xs uppercase tracking-[0.35em] text-cyan-300 font-black mb-4">Education</h3>
                <div className="space-y-4 text-sm text-slate-200">
                  {education.map((edu, idx) => (
                    <div key={idx}>
                      <p className="font-semibold">{edu.degree}, {edu.school}</p>
                      <span className="text-xs text-slate-400">{edu.startDate} – {edu.endDate}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {interests.length > 0 && (
              <div className="rounded-3xl border border-cyan-500/20 bg-slate-900/80 p-6">
                <h3 className="text-xs uppercase tracking-[0.35em] text-cyan-300 font-black mb-4">Interests</h3>
                <div className="space-y-2 text-sm text-slate-200">
                  {interests.map((interest, idx) => (
                    <p key={idx}>• {interest}</p>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 15. ACADEMIC RESUME TEMPLATE
// ==========================================
export const AcademicTemplate = ({ data }) => {
  const { personalInfo = {}, summary = '', skills = [], experience = [], education = [], projects = [], certifications = [], languages = [], interests = [] } = data;

  return (
    <div className="bg-white text-slate-900 min-h-full font-serif p-10 rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-10">
        <header className="space-y-2 border-b border-slate-200 pb-6">
          <h2 className="text-5xl font-black tracking-tight">{personalInfo.fullName || 'Candidate Name'}</h2>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-500 font-semibold">{personalInfo.title || 'Academic Professional'}</p>
        </header>

        <div className="grid gap-10 lg:grid-cols-[0.75fr_0.45fr]">
          <main className="space-y-8">
            {summary && (
              <section className="space-y-3">
                <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black">Research Summary</h3>
                <p className="text-sm leading-relaxed text-slate-700">{summary}</p>
              </section>
            )}

            {education.length > 0 && (
              <section className="space-y-4">
                <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black">Academic Qualifications</h3>
                <div className="space-y-4">
                  {education.map((edu, idx) => (
                    <div key={idx} className="rounded-3xl border border-slate-200 p-6">
                      <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-start">
                        <div>
                          <h4 className="text-lg font-black text-slate-900">{edu.degree} in {edu.fieldOfStudy}</h4>
                          <p className="text-sm text-slate-700 mt-1">{edu.school}</p>
                        </div>
                        <span className="text-xs uppercase tracking-[0.2em] text-slate-500">{edu.startDate} – {edu.endDate}</span>
                      </div>
                      {edu.grade && <p className="mt-3 text-sm text-slate-700">GPA: {edu.grade}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {experience.length > 0 && (
              <section className="space-y-4">
                <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black">Academic Experience</h3>
                <div className="space-y-4">
                  {experience.map((exp, idx) => (
                    <div key={idx} className="rounded-3xl border border-slate-200 p-6">
                      <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-baseline">
                        <h4 className="text-lg font-black text-slate-900">{exp.position}</h4>
                        <span className="text-xs uppercase tracking-[0.2em] text-slate-500">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                      </div>
                      <p className="text-sm text-slate-700 font-semibold mt-1">{exp.company}</p>
                      <div className="mt-4 text-sm leading-relaxed text-slate-700"><BulletList text={exp.description} /></div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {projects.length > 0 && (
              <section className="space-y-4">
                <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black">Academic Projects</h3>
                <div className="space-y-4">
                  {projects.map((proj, idx) => (
                    <div key={idx} className="rounded-3xl border border-slate-200 p-6">
                      <h4 className="text-base font-bold text-slate-900">{proj.name}</h4>
                      <p className="mt-3 text-sm text-slate-700 leading-relaxed"><BulletList text={proj.description} /></p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </main>

          <aside className="space-y-8">
            <div className="rounded-3xl border border-slate-200 p-6 bg-slate-50">
              <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black mb-4">Contact</h3>
              <div className="space-y-2 text-sm text-slate-700">
                {personalInfo.email && <p>Email: {personalInfo.email}</p>}
                {personalInfo.phone && <p>Phone: {personalInfo.phone}</p>}
                {personalInfo.location && <p>Location: {personalInfo.location}</p>}
                {personalInfo.website && <p>Website: {personalInfo.website}</p>}
              </div>
            </div>

            {skills.length > 0 && (
              <div className="rounded-3xl border border-slate-200 p-6 bg-slate-50">
                <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black mb-4">Skills</h3>
                <div className="grid gap-2 text-sm text-slate-700">
                  {skills.map((s, idx) => (
                    <div key={idx} className="rounded-2xl bg-white p-3">{s.name}</div>
                  ))}
                </div>
              </div>
            )}

            {interests.length > 0 && (
              <div className="rounded-3xl border border-slate-200 p-6 bg-slate-50">
                <h3 className="text-xs uppercase tracking-[0.35em] text-slate-500 font-black mb-4">Interests</h3>
                <div className="space-y-2 text-sm text-slate-700">
                  {interests.map((interest, idx) => (
                    <p key={idx}>• {interest}</p>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
};

  // Main Export Selector Map
  export const TemplateSelector = ({ templateId, data }) => {
    switch (templateId) {
      case 'modern':
        return <ModernTemplate data={data} />;
      case 'minimal':
        return <MinimalTemplate data={data} />;
      case 'corporate':
        return <CorporateTemplate data={data} />;
      case 'creative':
        return <CreativeTemplate data={data} />;
      case 'glassmorphism':
        return <GlassmorphismTemplate data={data} />;
      case 'vibrant':
        return <VibrantTemplate data={data} />;
      case 'executive':
        return <ExecutiveTemplate data={data} />;
      case 'software':
        return <SoftwareTemplate data={data} />;
      case 'ats':
        return <ATSFriendlyTemplate data={data} />;
      case 'elegant':
        return <ElegantTemplate data={data} />;
      case 'infographic':
        return <InfographicTemplate data={data} />;
      case 'twocolumn':
        return <TwoColumnTemplate data={data} />;
      case 'startup':
        return <StartupTemplate data={data} />;
      case 'portfolio':
        return <PortfolioTemplate data={data} />;
      case 'academic':
        return <AcademicTemplate data={data} />;
      default:
        return <ModernTemplate data={data} />;
    }
  };