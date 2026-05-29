import React from 'react';

// Inline premium SVGs for icons to ensure zero external dependency errors
const EmailIcon = () => (
  <svg className="w-4 h-4 text-slate-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const PhoneIcon = () => (
  <svg className="w-4 h-4 text-slate-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const LocationIcon = () => (
  <svg className="w-4 h-4 text-slate-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const LinkIcon = () => (
  <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
  </svg>
);

export const Template2 = ({ data }) => {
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
  } = data || {};

  const initials = personalInfo.fullName
    ? personalInfo.fullName
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'JD';

  const getSkillWidth = (level) => {
    const lvl = level ? level.toLowerCase() : '';
    if (lvl.includes('expert') || lvl.includes('master')) return 'w-[95%]';
    if (lvl.includes('advanced') || lvl.includes('senior')) return 'w-[80%]';
    if (lvl.includes('intermediate') || lvl.includes('mid')) return 'w-[60%]';
    if (lvl.includes('beginner') || lvl.includes('entry')) return 'w-[40%]';
    return 'w-[75%]';
  };

  const getLangWidth = (proficiency) => {
    const prof = proficiency ? proficiency.toLowerCase() : '';
    if (prof.includes('native') || prof.includes('bilingual')) return 'w-[100%]';
    if (prof.includes('full') || prof.includes('fluent') || prof.includes('expert')) return 'w-[85%]';
    if (prof.includes('professional')) return 'w-[70%]';
    if (prof.includes('conversational') || prof.includes('intermediate')) return 'w-[50%]';
    if (prof.includes('elementary') || prof.includes('beginner')) return 'w-[30%]';
    return 'w-[75%]';
  };

  const renderBulletPoints = (text) => {
    if (!text) return null;
    const bullets = text.split('\n').filter(b => b.trim());
    return (
      <ul className="list-disc list-outside ml-4 mt-2 space-y-1 text-slate-600 text-sm leading-relaxed">
        {bullets.map((b, i) => (
          <li key={i} className="text-inherit">
            {b.replace(/^•\s*/, '')}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="bg-slate-100 min-h-screen text-slate-800 font-sans print:bg-white print:p-0">
      <div className="mx-auto max-w-6xl shadow-2xl bg-white min-h-screen print:shadow-none print:max-w-full flex flex-col md:flex-row">
        
        {/* Left Column - Dark Charcoal Sidebar */}
        <aside className="w-full md:w-[320px] bg-[#333538] text-slate-200 p-8 flex flex-col flex-shrink-0 md:min-h-screen print:bg-[#333538] print:text-slate-200">
          
          {/* Avatar Section */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative w-36 h-36 rounded-full overflow-hidden border-4 border-slate-600/50 shadow-lg flex items-center justify-center bg-slate-700 text-4xl font-extrabold text-white">
              {personalInfo.avatar ? (
                <img
                  src={personalInfo.avatar}
                  alt={personalInfo.fullName || 'Profile avatar'}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span>{initials}</span>
              )}
            </div>
          </div>

          {/* Sidebar Sections */}
          <div className="space-y-8 flex-1">
            
            {/* About Me Section */}
            {summary && (
              <section className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white border-b border-slate-600 pb-2">
                  About Me
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  {summary}
                </p>
              </section>
            )}

            {/* Links Section */}
            {(personalInfo.website || personalInfo.github || personalInfo.linkedin || personalInfo.twitter) && (
              <section className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white border-b border-slate-600 pb-2">
                  Links
                </h3>
                <div className="space-y-2 text-xs">
                  {personalInfo.linkedin && (
                    <div className="flex items-center gap-2">
                      <LinkIcon />
                      <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white truncate transition">
                        {personalInfo.linkedin.replace(/^https?:\/\/(www\.)?/, '')}
                      </a>
                    </div>
                  )}
                  {personalInfo.github && (
                    <div className="flex items-center gap-2">
                      <LinkIcon />
                      <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white truncate transition">
                        {personalInfo.github.replace(/^https?:\/\/(www\.)?/, '')}
                      </a>
                    </div>
                  )}
                  {personalInfo.website && (
                    <div className="flex items-center gap-2">
                      <LinkIcon />
                      <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white truncate transition">
                        {personalInfo.website.replace(/^https?:\/\/(www\.)?/, '')}
                      </a>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Certifications Section */}
            {certifications.length > 0 && (
              <section className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white border-b border-slate-600 pb-2">
                  Certifications
                </h3>
                <div className="space-y-3 text-xs">
                  {certifications.map((c, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <p className="font-semibold text-white">{c.name}</p>
                      <p className="text-slate-400">{c.issuer} {c.date && `• ${c.date}`}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Achievements Section */}
            {achievements.length > 0 && (
              <section className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white border-b border-slate-600 pb-2">
                  Achievements
                </h3>
                <ul className="list-disc pl-4 space-y-2 text-xs text-slate-300 leading-relaxed">
                  {achievements.map((item, idx) => (
                    <li key={idx} className="marker:text-slate-500">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* References Section */}
            {references.length > 0 && (
              <section className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white border-b border-slate-600 pb-2">
                  References
                </h3>
                <div className="space-y-3 text-xs">
                  {references.map((r, idx) => (
                    <div key={idx} className="space-y-0.5 text-slate-300">
                      <p className="font-semibold text-white">{r.name}</p>
                      <p className="text-slate-400">{r.role} • {r.company}</p>
                      {r.contact && <p className="text-slate-400 truncate">{r.contact}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Hobbies Section */}
            {interests.length > 0 && (
              <section className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white border-b border-slate-600 pb-2">
                  Hobbies
                </h3>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {interests.map((item, idx) => (
                    <span key={idx} className="bg-slate-700/50 border border-slate-600/30 text-slate-200 px-2.5 py-1 rounded text-[11px] font-semibold uppercase tracking-wider">
                      {item}
                    </span>
                  ))}
                </div>
              </section>
            )}

          </div>
        </aside>

        {/* Right Column - Main Content Area */}
        <main className="flex-1 bg-white p-8 md:p-10 space-y-8 flex flex-col justify-between">
          <div className="space-y-8">
            
            {/* Header Section */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b-2 border-slate-200">
              <div className="space-y-1">
                <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 uppercase">
                  {personalInfo.fullName || 'Candidate Name'}
                </h1>
                <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#333538]">
                  {personalInfo.title || 'Professional Title'}
                </p>
              </div>

              {/* Contact Information block */}
              <div className="flex flex-col gap-2.5 text-xs text-slate-700 font-semibold w-full md:w-auto">
                {personalInfo.email && (
                  <div className="flex items-center gap-2.5 justify-start md:justify-end">
                    <span className="p-1 rounded-full bg-slate-100 flex items-center justify-center"><EmailIcon /></span>
                    <a href={`mailto:${personalInfo.email}`} className="hover:text-slate-900 truncate">{personalInfo.email}</a>
                  </div>
                )}
                {personalInfo.phone && (
                  <div className="flex items-center gap-2.5 justify-start md:justify-end">
                    <span className="p-1 rounded-full bg-slate-100 flex items-center justify-center"><PhoneIcon /></span>
                    <span>{personalInfo.phone}</span>
                  </div>
                )}
                {personalInfo.location && (
                  <div className="flex items-center gap-2.5 justify-start md:justify-end">
                    <span className="p-1 rounded-full bg-slate-100 flex items-center justify-center"><LocationIcon /></span>
                    <span>{personalInfo.location}</span>
                  </div>
                )}
              </div>
            </header>

            {/* Experience Section */}
            {experience.length > 0 && (
              <section className="space-y-5">
                <h2 className="text-sm font-extrabold uppercase tracking-[0.25em] text-slate-900 border-b-2 border-slate-200 pb-2">
                  Work Experience
                </h2>
                
                {/* Timeline Grid layout */}
                <div className="space-y-6">
                  {experience.map((item, idx) => (
                    <div key={idx} className="grid grid-cols-[150px_1fr] gap-6 relative pl-4 border-l-2 border-slate-200">
                      
                      {/* Timeline node dot */}
                      <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-[#333538] border-2 border-white shadow-sm"></span>
                      
                      {/* Left Column: Organization & Date */}
                      <div className="space-y-1">
                        <p className="text-xs uppercase tracking-wider font-extrabold text-slate-800 truncate">
                          {item.company}
                        </p>
                        <p className="text-[11px] text-slate-500 font-bold">
                          {item.location}
                        </p>
                        <p className="text-[11px] text-slate-500 font-bold whitespace-nowrap">
                          {item.startDate} – {item.current ? 'Present' : item.endDate}
                        </p>
                      </div>

                      {/* Right Column: Title & Description */}
                      <div className="space-y-1">
                        <h4 className="font-extrabold text-slate-950 text-sm">
                          {item.position}
                        </h4>
                        {item.description && renderBulletPoints(item.description)}
                      </div>

                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Education Section */}
            {education.length > 0 && (
              <section className="space-y-5">
                <h2 className="text-sm font-extrabold uppercase tracking-[0.25em] text-slate-900 border-b-2 border-slate-200 pb-2">
                  Education
                </h2>
                <div className="space-y-6">
                  {education.map((item, idx) => (
                    <div key={idx} className="grid grid-cols-[150px_1fr] gap-6 relative pl-4 border-l-2 border-slate-200">
                      
                      {/* Timeline node dot */}
                      <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-[#333538] border-2 border-white shadow-sm"></span>

                      {/* Left Column: School & Dates */}
                      <div className="space-y-1">
                        <p className="text-xs uppercase tracking-wider font-extrabold text-slate-800 truncate">
                          {item.school}
                        </p>
                        <p className="text-[11px] text-slate-500 font-bold">
                          {item.location}
                        </p>
                        <p className="text-[11px] text-slate-500 font-bold whitespace-nowrap">
                          {item.startDate} – {item.endDate}
                        </p>
                      </div>

                      {/* Right Column: Degree & Details */}
                      <div className="space-y-1">
                        <h4 className="font-extrabold text-slate-950 text-sm">
                          {item.degree} in {item.fieldOfStudy}
                        </h4>
                        {item.grade && (
                          <p className="text-xs font-semibold text-slate-600 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-full inline-block mt-1">
                            GPA / Grade: {item.grade}
                          </p>
                        )}
                        {item.description && renderBulletPoints(item.description)}
                      </div>

                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects Section */}
            {projects.length > 0 && (
              <section className="space-y-5">
                <h2 className="text-sm font-extrabold uppercase tracking-[0.25em] text-slate-900 border-b-2 border-slate-200 pb-2">
                  Projects
                </h2>
                <div className="space-y-6">
                  {projects.map((item, idx) => (
                    <div key={idx} className="grid grid-cols-[150px_1fr] gap-6 relative pl-4 border-l-2 border-slate-200">
                      
                      {/* Timeline node dot */}
                      <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-[#333538] border-2 border-white shadow-sm"></span>

                      {/* Left Column: Project Title & Tech */}
                      <div className="space-y-1">
                        <p className="text-xs uppercase tracking-wider font-extrabold text-slate-800 truncate">
                          {item.name}
                        </p>
                        {item.url && (
                          <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-[10px] text-slate-500 font-bold hover:underline truncate block">
                            Project Link
                          </a>
                        )}
                        {item.technologies && item.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {item.technologies.slice(0, 3).map((t, tIdx) => (
                              <span key={tIdx} className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded text-[9px] font-bold">
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Right Column: Description */}
                      <div className="space-y-1">
                        {item.description && renderBulletPoints(item.description)}
                      </div>

                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Skills with graphical rating indicator bars */}
            {skills.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-sm font-extrabold uppercase tracking-[0.25em] text-slate-900 border-b-2 border-slate-200 pb-2">
                  Skills
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  {skills.map((skill, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-slate-800">
                        <span>{skill.name}</span>
                        <span className="text-slate-500 font-semibold text-[10px]">{skill.level}</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div className={`bg-[#333538] h-full rounded-full ${getSkillWidth(skill.level)}`}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Languages with level indicator bars */}
            {languages.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-sm font-extrabold uppercase tracking-[0.25em] text-slate-900 border-b-2 border-slate-200 pb-2">
                  Languages
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  {languages.map((l, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-slate-800">
                        <span>{l.name}</span>
                        <span className="text-slate-500 font-semibold text-[10px]">{l.proficiency}</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div className={`bg-[#333538] h-full rounded-full ${getLangWidth(l.proficiency)}`}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

          </div>
        </main>

      </div>
    </div>
  );
};

export const sampleData = {
  personalInfo: {
    fullName: "Pam Beesly",
    title: "Corporate Receptionist",
    email: "pam.beesly@example.com",
    phone: "+1-202-555-0178",
    location: "Scranton, PA, USA",
    website: "dundermifflin.com/scr/pambeesly",
    github: "",
    linkedin: "linkedin.com/in/pambeesly",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80"
  },
  summary: "A dedicated and experienced receptionist with a proven track record in office administration and customer service. Adept at managing front desk operations and coordinating office activities. Excellent communication and problem-solving skills.",
  skills: [
    { name: "Customer Service", level: "Expert" },
    { name: "Office Administration", level: "Expert" },
    { name: "Microsoft Office", level: "Advanced" },
    { name: "Time Management", level: "Advanced" },
    { name: "Communication", level: "Expert" },
    { name: "Problem Solving", level: "Advanced" }
  ],
  experience: [
    {
      company: "Dunder Mifflin Paper Company",
      position: "Receptionist",
      location: "Scranton, PA",
      startDate: "Jun 2011",
      endDate: "May 2021",
      current: false,
      description: "• Managed front desk operations and provided customer service.\n• Coordinated office activities and operations.\n• Maintained office supplies inventory."
    },
    {
      company: "Dunder Mifflin Paper Company",
      position: "Office Assistant Intern",
      location: "Scranton, PA",
      startDate: "Jun 2010",
      endDate: "Dec 2010",
      current: false,
      description: "• Assisted in office administrative tasks.\n• Helped in organizing office events."
    }
  ],
  education: [
    {
      school: "Marywood University",
      degree: "Bachelor of Arts",
      fieldOfStudy: "Graphic Design",
      location: "Scranton, PA",
      startDate: "2006",
      endDate: "2010",
      grade: "3.8/4.0"
    }
  ],
  projects: [],
  certifications: [
    {
      name: "Microsoft Office Specialist (MOS)",
      issuer: "Microsoft",
      date: "2012"
    }
  ],
  achievements: [
    "Dunder Mifflin Office Coordinator of the Year (2018)",
    "Successfully digitized and archived 15 years of physical company logs"
  ],
  languages: [
    { name: "English", proficiency: "Native" },
    { name: "Spanish", proficiency: "Conversational" }
  ],
  interests: ["Painting", "Sketching", "Cooking", "Reading", "Traveling"],
  references: [
    {
      name: "Jim Halpert",
      role: "Sales Representative",
      company: "Dunder Mifflin Paper Company",
      contact: "jim.halpert@example.com"
    }
  ]
};