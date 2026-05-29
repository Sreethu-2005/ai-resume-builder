
import React from 'react';

export const TemplatePreviewCard = ({ template, onSelect }) => {
  return (
    <div className="group rounded-3xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg print:hidden">
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500">{template.category}</p>
            <h3 className="text-xl font-bold text-slate-900">{template.name}</h3>
          </div>
          <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-700">
            {template.id}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-slate-600">{template.description}</p>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">Preview</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">Print Ready</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">Responsive</span>
        </div>
      </div>
      <div className="border-t border-slate-200 p-4">
        <button
          type="button"
          onClick={onSelect}
          className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Select template
        </button>
      </div>
    </div>
  );
};
