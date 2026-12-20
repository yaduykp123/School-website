import { Bus, Monitor, HeartPulse, BookOpen, ShieldCheck } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';

const facilities = [
  {
    icon: Bus,
    title: 'Transportation',
    points: [
      'Safe school buses covering major residential areas',
      'GPS tracking and trained drivers with route attendants',
      'Speed-governed vehicles maintained on regular schedules',
    ],
  },
  {
    icon: Monitor,
    title: 'Smart Classrooms',
    points: [
      'Interactive digital displays for visual explanations',
      'Audio-visual resources integrated across subjects',
      'Balanced screen time paired with notebook and lab work',
    ],
  },
  {
    icon: HeartPulse,
    title: 'Medical Support',
    points: [
      'Dedicated infirmary room with first-aid supplies',
      'Qualified nurse available throughout school hours',
      'Annual student health check-ups and emergency tie-up hospital',
    ],
  },
  {
    icon: BookOpen,
    title: 'Library Facilities',
    points: [
      'Grade-wise fiction, science, history, and reference collections',
      'Scheduled reading periods to build strong habits',
      'Borrowing facility for students across primary and senior wings',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Safety and Security',
    points: [
      'CCTV monitoring at gates, corridors, and common areas',
      'Visitor verification log at the main entrance',
      'Regular fire safety drills and child-safe campus protocols',
    ],
  },
];

function Facilities() {
  return (
    <div>
      <PageBanner
        title="Facilities"
        subtitle="Reliable everyday services supporting student comfort, health, and safety."
        accent="violet"
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Student Support"
            title="Key Campus Facilities"
            subtitle="Everything needed for a smooth, secure, and enriching school day."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {facilities.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#6A0DAD]/10 text-[#6A0DAD]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF8C00]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-12 rounded-xl bg-slate-100 p-8 text-center">
            <h3 className="text-xl font-bold text-slate-900">Want to See Our Facilities in Person?</h3>
            <p className="mt-2 text-sm text-slate-600">
              Schedule a guided campus tour with our admissions coordinator.
            </p>
            <div className="mt-5">
              <Button to="/admissions#online-form" variant="primary">
                Apply or Book a Visit
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Facilities;
