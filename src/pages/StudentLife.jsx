import PageBanner from '../components/PageBanner';
import SectionHeading from '../components/SectionHeading';
import { schoolImages } from '../data/schoolData';

const clubs = [
  { name: 'Science & Robotics Club', desc: 'Working models, coding basics, and STEM exhibitions.' },
  { name: 'Literary & Debate Club', desc: 'Public speaking, creative writing, quizzes, and drama.' },
  { name: 'Eco & Nature Club', desc: 'Campus gardening, recycling drives, and conservation awareness.' },
  { name: 'Music & Dance Club', desc: 'Vocal training, instrumental practice, and stage performances.' },
  { name: 'Art & Craft Club', desc: 'Drawing, painting, pottery, and school decor projects.' },
  { name: 'Sports Academy', desc: 'After-school training in football, basketball, cricket, and athletics.' },
];

const dailyLife = [
  {
    title: 'Morning Assembly',
    text: 'Begins each day with prayer, thought for the day, news headlines, and student presentations.',
  },
  {
    title: 'Interactive Learning',
    text: 'Lessons mix explanation, lab experiments, group discussion, and short reflection activities.',
  },
  {
    title: 'Student Support & Counselling',
    text: 'Mentors and a school counsellor help students with study habits, friendships, and confidence.',
  },
  {
    title: 'School Experiences',
    text: 'Educational trips, house competitions, community service, and annual fests build lasting memories.',
  },
];

function StudentLife() {
  return (
    <div>
      <PageBanner
        title="Student Life"
        subtitle="A welcoming campus where students learn, play, make friends, and discover new passions."
        accent="orange"
      />

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              align="left"
              label="Campus Routine"
              title="Balanced Daily School Activities"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {dailyLife.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <h3 className="font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-xl shadow-md">
            <img
              src={schoolImages.sports}
              alt="Students enjoying outdoor sports"
              className="h-80 w-full object-cover sm:h-96"
            />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Co-Curricular"
            title="Student Clubs"
            subtitle="Every student from Primary upwards chooses a club to explore each term."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {clubs.map((club) => (
              <div
                key={club.name}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <h3 className="font-bold text-[#6A0DAD]">{club.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{club.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default StudentLife;
