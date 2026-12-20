import PageBanner from '../components/PageBanner';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';

const highlights = [
  {
    title: 'Study Habits & Planning',
    text: 'Keep a simple weekly checklist for homework, revision, and upcoming project deadlines.',
  },
  {
    title: 'Library Reading List',
    text: 'Visit the central library during reading hour to borrow fiction, biographies, and science titles.',
  },
  {
    title: 'Clubs & Houses',
    text: 'Participate actively in your assigned house events, debate sessions, robotics, and sports practice.',
  },
  {
    title: 'Student Help & Wellbeing',
    text: 'Speak with your class teacher or school counsellor anytime you need academic or personal guidance.',
  },
];

function StudentCorner() {
  return (
    <div>
      <PageBanner
        title="Student Corner"
        subtitle="Quick resources, clubs, and guidance to make the most of every school day."
        accent="blue"
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="For Students"
            title="Learn, Participate &amp; Grow"
            subtitle="Everything you need to stay organised and involved at Raynott."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-slate-50 p-6"
              >
                <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button to="/events" variant="primary">
              Upcoming Events
            </Button>
            <Button to="/student-life" variant="blue">
              Explore Clubs
            </Button>
            <Button to="/login/student" variant="outline">
              Student Portal Login
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default StudentCorner;
