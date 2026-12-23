import { useState } from 'react';
import {
  CLASS_TEACHERS,
  HOSTEL_WARDENS,
  RELIEF_SCHEDULE,
  TEACHER_SOP_SUMMARY,
} from '../../data/organization';

type TabKey = 'ganti' | 'kelas' | 'warden' | 'sop';

export function OperationsReference() {
  const [activeTab, setActiveTab] = useState<TabKey>('ganti');

  const tabs: Array<{ key: TabKey; label: string }> = [
    { key: 'ganti', label: 'Jadual Guru Ganti' },
    { key: 'kelas', label: 'Guru Kelas & Pembantu' },
    { key: 'warden', label: 'Warden Asrama' },
    { key: 'sop', label: 'SOP Pentadbiran Am' },
  ];

  return (
    <section id="operasi-guru" className="scroll-mt-20 border-t border-[#E4E8DC] bg-white py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-xs font-bold tracking-wider text-[#5B8F12] uppercase">
            Rujukan Pengurusan 2026
          </p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#182012]">
            Direktori Operasi &amp; Garis Panduan Guru
          </h2>
        </div>

        {/* Tab Bar */}
        <div role="tablist" aria-label="Kategori rujukan operasi guru" className="mb-6 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`min-h-[42px] rounded-xl px-4 text-xs font-bold transition-colors ${
                activeTab === tab.key
                  ? 'bg-[#3D4A12] text-white'
                  : 'border border-[#DCE2D2] bg-[#F9FAF5] text-[#2A350B] hover:bg-[#EDF2E2]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Kandungan Tab */}
        {activeTab === 'ganti' && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {RELIEF_SCHEDULE.map((item) => (
              <div
                key={item.day}
                className="rounded-2xl border border-[#DCE2D2] bg-[#F9FAF5] p-4"
              >
                <p className="text-xs font-extrabold tracking-wider text-[#5B8F12] uppercase">
                  {item.day}
                </p>
                <p className="mt-2 text-[11px] font-semibold text-[#556142]">Penyelia:</p>
                <p className="text-sm font-bold text-[#182012]">{item.supervisor}</p>
                <p className="mt-3 text-[11px] font-semibold text-[#556142]">AJK Guru Ganti:</p>
                <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-[#2F3A1E] marker:text-[#6DA617]">
                  {item.committee.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'kelas' && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {CLASS_TEACHERS.map((cls) => (
              <div
                key={cls.form}
                className="rounded-2xl border border-[#DCE2D2] bg-[#F9FAF5] p-4"
              >
                <span className="inline-block rounded-lg bg-[#3D4A12] px-2.5 py-0.5 text-xs font-extrabold text-white">
                  {cls.form}
                </span>
                <p className="mt-2.5 text-[11px] font-semibold text-[#556142]">Guru Kelas:</p>
                <p className="text-xs font-bold text-[#182012]">{cls.teacher}</p>
                <p className="mt-2 text-[11px] font-semibold text-[#556142]">Guru Pembantu:</p>
                <p className="text-xs font-medium text-[#2F3A1E]">{cls.assistant}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'warden' && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HOSTEL_WARDENS.map((w) => (
              <div
                key={w.name}
                className="rounded-2xl border border-[#DCE2D2] bg-[#F9FAF5] p-5"
              >
                <p className="text-xs font-bold text-[#5B8F12]">{w.role}</p>
                <h3 className="mt-1 text-sm font-extrabold text-[#182012]">{w.name}</h3>
                <p className="mt-2 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#34401C]">
                  Tugasan: {w.dorm}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'sop' && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {TEACHER_SOP_SUMMARY.map((sop) => (
              <div
                key={sop.title}
                className="rounded-2xl border border-[#DCE2D2] bg-[#F9FAF5] p-5"
              >
                <h3 className="text-sm font-extrabold text-[#182012]">{sop.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#455136]">{sop.detail}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
