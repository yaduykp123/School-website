import PageBanner from '../components/PageBanner';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { schoolImages } from '../data/schoolData';

const coreValues = [
  { title: 'Integrity', text: 'Being honest, fair, and responsible in every situation.' },
  { title: 'Respect', text: 'Valuing teachers, peers, families, and diverse cultures.' },
  { title: 'Curiosity', text: 'Encouraging students to ask thoughtful questions and explore.' },
  { title: 'Excellence', text: 'Giving consistent effort in academics, sports, and arts.' },
  { title: 'Compassion', text: 'Caring for others and contributing positively to the community.' },
  { title: 'Teamwork', text: 'Learning how to listen, collaborate, and lead with humility.' },
];

const managementTeam = [
  {
    name: 'Mr. Vikram Raynott',
    role: 'Founder & Chairman',
    note: 'Leads long-term vision, governance, and campus expansion.',
  },
  {
    name: 'Mrs. Kavitha Raynott',
    role: 'Director',
    note: 'Oversees student welfare, school culture, and parent partnerships.',
  },
  {
    name: 'Dr. Meera Nair',
    role: 'Principal',
    note: 'Guides curriculum quality, faculty mentoring, and student outcomes.',
  },
  {
    name: 'Mr. Arun Kulkarni',
    role: 'Vice Principal',
    note: 'Coordinates daily academic operations, assessments, and student discipline.',
  },
];

const schoolAchievements = [
  'Consistent 99%+ pass results in Grade 10 and Grade 12 board examinations.',
  'First place winner at the Regional Inter-School Robotics & STEM Challenge.',
  'Recognised for Green Campus practices including solar lighting and rainwater harvesting.',
  'District champions in Under-16 Athletics and Basketball.',
];

function About() {
  return (
    <div>
      <PageBanner
        title="About Us"
        subtitle="Learn about our story, values, leadership, and commitment to every child."
        accent="violet"
      />

      {/* Introduction & History */}
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading align="left" label="School Introduction" title="Who We Are" />
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              RAYNOTT INTERNATIONAL SCHOOL is a co-educational institution serving students from
              Nursery to Grade 12. We combine strong foundational academics with modern teaching
              tools, sports, and arts so students grow with confidence and character.
            </p>
            <h3 className="mt-6 text-lg font-bold text-slate-900">Our History</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Established with a vision to deliver thoughtful, student-centred education, Raynott
              began with a small group of dedicated educators and has grown into a vibrant campus
              supported by modern laboratories, digital classrooms, libraries, and expansive play
              areas.
            </p>
          </div>
          <div className="overflow-hidden rounded-xl shadow-md">
            <img
              src={schoolImages.campus}
              alt="Raynott International School building"
              className="h-80 w-full object-cover sm:h-96"
            />
          </div>
        </div>
      </section>

      {/* Vision, Mission & Philosophy */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <div className="rounded-xl border-t-4 border-[#FF8C00] bg-white p-6 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900">Our Vision</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              To inspire young minds into knowledgeable, compassionate, and responsible global
              citizens who contribute positively to society.
            </p>
          </div>
          <div className="rounded-xl border-t-4 border-[#6A0DAD] bg-white p-6 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900">Our Mission</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              To provide a safe, supportive, and stimulating learning environment where every child
              receives individual guidance and opportunities to discover their strengths.
            </p>
          </div>
          <div className="rounded-xl border-t-4 border-[#2563EB] bg-white p-6 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900">Our Philosophy</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              We believe children learn best when concepts are understood rather than memorised,
              mistakes are treated as steps to growth, and curiosity is welcomed daily.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Core Values"
            title="Values That Guide Us"
            subtitle="Practised every day inside classrooms, assemblies, and playgrounds."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5"
              >
                <h3 className="font-bold text-slate-900">{value.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Messages */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading label="Messages" title="Leadership Messages" />
          <div className="grid gap-6 lg:grid-cols-3">
            <article className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900">Chairman&apos;s Message</h3>
              <p className="text-xs font-semibold text-[#6A0DAD]">Mr. Vikram Raynott</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Our goal is to offer dependable, modern education rooted in strong Indian and
                global values. We remain committed to steady improvements in teaching and student
                support.
              </p>
            </article>
            <article className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900">Director&apos;s Message</h3>
              <p className="text-xs font-semibold text-[#FF8C00]">Mrs. Kavitha Raynott</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                A school feels like a second home when children feel heard and safe. We partner
                closely with parents so each student thrives academically and emotionally.
              </p>
            </article>
            <article className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900">Principal&apos;s Message</h3>
              <p className="text-xs font-semibold text-[#2563EB]">Dr. Meera Nair</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                We focus on clear concepts, active participation, and joyful exploration. Together,
                our teachers and students work toward meaningful progress every term.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Management Team */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading label="Administration" title="Management Team" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {managementTeam.map((member) => (
              <div
                key={member.name}
                className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#6A0DAD] to-[#2563EB] text-lg font-bold text-white">
                  {member.name
                    .split(' ')
                    .filter((part) => !part.includes('.'))
                    .slice(0, 2)
                    .map((n) => n[0])
                    .join('')}
                </div>
                <h3 className="font-bold text-slate-900">{member.name}</h3>
                <p className="text-xs font-semibold text-[#FF8C00]">{member.role}</p>
                <p className="mt-2 text-xs text-slate-600">{member.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements & Why Choose Us */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900">School Achievements</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {schoolAchievements.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FF8C00]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900">Why Choose Us?</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              We balance rigorous academics with genuine warmth, strong safety practices, active
              sports programmes, and open communication with families. Every student receives the
              attention needed to grow into a capable and confident individual.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/admissions#online-form" variant="primary">
                Apply for Admission
              </Button>
              <Button to="/contact" variant="outline">
                Visit Our Campus
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
