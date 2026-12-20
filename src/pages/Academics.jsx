import PageBanner from '../components/PageBanner';
import SectionHeading from '../components/SectionHeading';
import { academicLevels } from '../data/schoolData';

const academicInfo = [
  {
    title: 'Curriculum Details',
    text: 'Structured national-aligned curriculum strengthened with global reading, inquiry, and communication goals.',
  },
  {
    title: 'Class-wise Syllabus',
    text: 'Term-wise syllabus plans are shared with parents at the start of every academic year for clear tracking.',
  },
  {
    title: 'Subjects',
    text: 'Core languages, Mathematics, Science, Social Studies, Computer Science, Arts, Physical Education, and Life Skills.',
  },
  {
    title: 'Academic Calendar',
    text: 'Year runs from April to March across two balanced terms with scheduled holidays, exams, and school events.',
  },
  {
    title: 'Daily Timetable',
    text: '8:30 AM to 3:00 PM covering eight focused periods, morning assembly, lunch break, and sports/club slots.',
  },
  {
    title: 'Examination Details',
    text: 'Two unit assessments and two term examinations per year designed to test understanding rather than rote memory.',
  },
  {
    title: 'Assessment Methods',
    text: 'Combination of written exams, lab practicals, oral presentations, group projects, and classroom participation.',
  },
  {
    title: 'Homework & Assignments',
    text: 'Age-appropriate, meaningful assignments that reinforce classroom concepts without overloading students.',
  },
  {
    title: 'Digital Learning',
    text: 'Smart boards, computer labs, and guided research resources prepare students safely for the digital world.',
  },
  {
    title: 'Activity-based Learning',
    text: 'Role-play, models, experiments, and field observations make abstract topics clear and memorable.',
  },
  {
    title: 'Project-based Learning',
    text: 'Interdisciplinary term projects build planning, teamwork, problem-solving, and presentation skills.',
  },
  {
    title: 'Remedial Classes',
    text: 'Extra small-group support sessions help students strengthen fundamentals and gain steady confidence.',
  },
  {
    title: 'Advanced Learning Programmes',
    text: 'Olympiad coaching, coding workshops, and science challenges for learners ready to stretch further.',
  },
  {
    title: 'Language Development',
    text: 'Dedicated reading periods, phonics support, debate, and creative writing strengthen clear expression.',
  },
  {
    title: 'Academic Progress',
    text: 'Termly report cards and parent-teacher meetings keep families informed on strengths and next steps.',
  },
];

const timetableRows = [
  { time: '8:30 - 8:50 AM', activity: 'Morning Assembly & Homeroom' },
  { time: '8:50 - 10:10 AM', activity: 'Core Periods 1 & 2' },
  { time: '10:10 - 10:25 AM', activity: 'Short Snack Break' },
  { time: '10:25 - 12:25 PM', activity: 'Periods 3, 4 & 5 (Labs / Languages)' },
  { time: '12:25 - 1:00 PM', activity: 'Lunch Break' },
  { time: '1:00 - 2:20 PM', activity: 'Periods 6 & 7' },
  { time: '2:20 - 3:00 PM', activity: 'Sports, Clubs or Activity Hour' },
];

function Academics() {
  return (
    <div>
      <PageBanner
        title="Academics"
        subtitle="Structured learning pathways from Pre-Primary through Senior Secondary."
        accent="blue"
      />

      {/* Academic Levels */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Levels"
            title="Academic Levels"
            subtitle="Clear progression built around each child's stage of development."
          />
          <div className="space-y-5">
            {academicLevels.map((level) => (
              <div
                key={level.name}
                className="rounded-xl border border-slate-200 bg-slate-50 p-6 md:flex md:items-start md:justify-between md:gap-8"
              >
                <div className="md:w-2/3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className="rounded bg-[#2563EB]/10 px-2.5 py-0.5 text-[#2563EB]">
                      {level.grades}
                    </span>
                    <span className="rounded bg-[#FF8C00]/15 px-2.5 py-0.5 text-[#c2410c]">
                      Age: {level.age}
                    </span>
                  </div>
                  <h3 className="mt-2 text-xl font-bold text-slate-900">{level.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{level.summary}</p>
                </div>
                <div className="mt-4 md:mt-0 md:w-1/3">
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Key Subjects
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {level.subjects.map((sub) => (
                      <span
                        key={sub}
                        className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-700"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Information Grid */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Programme Details"
            title="Academic Information"
            subtitle="Everything parents and students need to know about how learning runs at Raynott."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {academicInfo.map((info) => (
              <div
                key={info.title}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <h3 className="font-bold text-slate-900">{info.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{info.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Daily Timetable */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Schedule"
            title="Sample Daily Timetable"
            subtitle="Typical school day timing for Primary to Secondary grades."
          />
          <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#2563EB] text-white">
                <tr>
                  <th className="px-5 py-3 font-semibold">Time</th>
                  <th className="px-5 py-3 font-semibold">Activity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {timetableRows.map((row) => (
                  <tr key={row.time} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-medium text-slate-900">{row.time}</td>
                    <td className="px-5 py-3 text-slate-600">{row.activity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Academics;
