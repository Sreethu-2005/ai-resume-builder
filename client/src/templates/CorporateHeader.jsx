import React from 'react';

export const CorporateHeader = ({ personalInfo = {} }) => {
  return (
    <header className="mb-6 print:mb-4">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{personalInfo.fullName || 'Full Name'}</h1>
          <p className="text-sm text-slate-600 mt-1">{personalInfo.title || 'Professional Title'}</p>
        </div>
        <div className="text-sm text-slate-600 flex flex-col sm:items-end">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </div>
    </header>
  );
};

export default CorporateHeader;
