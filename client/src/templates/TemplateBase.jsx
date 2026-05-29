
import React from 'react';

export const ProfileBlock = ({ personalInfo, showName = false }) => {
  const initials = personalInfo.fullName
    ? personalInfo.fullName
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'JD';

  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="relative w-24 h-24 rounded-full bg-slate-200 overflow-hidden border border-slate-300 flex items-center justify-center text-2xl font-black text-slate-700">
        {personalInfo.avatar ? (
          <img
            src={personalInfo.avatar}
            alt={personalInfo.fullName || 'Profile Photo'}
            className="w-full h-full object-cover"
          />
        ) : (
          <span>{initials}</span>
        )}
      </div>
      <div className="min-w-0">
        {showName && (
          <>
            <p className="text-3xl font-extrabold leading-tight text-slate-900">{personalInfo.fullName || 'Full Name'}</p>
            <p className="text-sm uppercase tracking-[0.35em] font-semibold text-slate-500">{personalInfo.title || 'Professional Title'}</p>
          </>
        )}
        <div className={`mt-3 text-sm text-slate-700 ${showName ? 'space-y-1' : ''}`}>
          {personalInfo.location && <p>{personalInfo.location}</p>}
          {personalInfo.website && (
            <p>
              <span className="font-semibold text-slate-900">Website:</span> {personalInfo.website}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export const SectionHeader = ({ title, accent = 'text-slate-900' }) => (
  <div className="mb-4">
    <p className={`text-sm uppercase tracking-[0.25em] font-semibold ${accent}`}>{title}</p>
  </div>
);

export const DataRow = ({ label, value }) =>
  value ? (
    <div className="flex justify-between gap-4 text-sm text-slate-700">
      <span className="font-semibold text-slate-900">{label}</span>
      <span>{value}</span>
    </div>
  ) : null;

export const ItemList = ({ items }) => (
  <ul className="space-y-2 text-sm leading-relaxed text-slate-700">
    {items?.map((item, index) => (
      <li key={index} className="list-disc list-inside">
        {item}
      </li>
    ))}
  </ul>
);

export const FeaturePill = ({ text, className = '' }) => (
  <span className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${className}`}>
    {text}
  </span>
);
