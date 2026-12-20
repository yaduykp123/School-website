import PageBanner from '../components/PageBanner';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';

const resources = [
  {
    title: 'Parent-Teacher Meetings',
    text: 'Scheduled after each term assessment so parents can discuss progress directly with class and subject teachers.',
  },
  {
    title: 'Circulars & Notices',
    text: 'Holiday announcements, exam timetables, and event circulars are posted regularly on our News & Updates page.',
  },
  {
    title: 'Uniform & Timing Guidelines',
    text: 'School hours run 8:30 AM to 3:00 PM Monday to Friday, with half-day activities on selected Saturdays.',
  },
  {
    title: 'Transport & Safety Updates',
    text: 'Contact the school office for bus route changes, pick-up permissions, or emergency contact updates.',
  },
];

function ParentCorner() {
  return (
    <div>
      <PageBanner
        title="Parent Corner"
        subtitle="Helpful information, guidelines, and communication channels for Raynott families."
        accent="violet"
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="For Parents"
            title="Key Resources &amp; Support"
            subtitle="We believe strong home-school partnerships help every child flourish."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {resources.map((item) => (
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
            <Button to="/news" variant="blue">
              View School Notices
            </Button>
            <Button to="/login/parent" variant="violet">
              Parent Portal Login
            </Button>
            <Button to="/contact" variant="outline">
              Contact School Office
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ParentCorner;
