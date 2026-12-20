import PageBanner from '../components/PageBanner';
import SectionHeading from '../components/SectionHeading';
import { schoolImages } from '../data/schoolData';

const spaces = [
  {
    title: 'Classrooms',
    image: schoolImages.classroom,
    description:
      'Spacious, well-ventilated classrooms with comfortable ergonomic furniture, natural lighting, and interactive smart boards.',
  },
  {
    title: 'Science Laboratories',
    image: schoolImages.scienceLab,
    description:
      'Dedicated Physics, Chemistry, and Biology laboratories equipped for hands-on experiments under trained supervision.',
  },
  {
    title: 'Library',
    image: schoolImages.library,
    description:
      'A peaceful central library holding storybooks, reference volumes, journals, newspapers, and digital study stations.',
  },
  {
    title: 'Computer Lab',
    image: schoolImages.classroom,
    description:
      'Modern computer lab with updated systems, structured internet safety rules, coding tools, and guided practical periods.',
  },
  {
    title: 'Playground',
    image: schoolImages.sports,
    description:
      'Expansive green sports ground with football field, athletics track, basketball court, and separate play area for young children.',
  },
  {
    title: 'School Building',
    image: schoolImages.campus,
    description:
      'Clean, thoughtfully planned academic blocks with wide corridors, drinking water stations, fire safety exits, and green lawns.',
  },
];

function Infrastructure() {
  return (
    <div>
      <PageBanner
        title="Infrastructure"
        subtitle="Safe, bright, and well-equipped learning spaces across our campus."
        accent="blue"
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Campus Spaces"
            title="Built for Focused Learning &amp; Play"
            subtitle="Explore the core facilities inside Raynott International School."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {spaces.map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-sm"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-52 w-full object-cover"
                />
                <div className="p-5">
                  <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Infrastructure;
