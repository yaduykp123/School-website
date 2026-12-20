import PageBanner from '../components/PageBanner';
import SectionHeading from '../components/SectionHeading';
import EnquiryForm from '../components/EnquiryForm';

const openings = [
  {
    role: 'Primary School Teacher (English & EVS)',
    type: 'Full-time',
    experience: '2+ years teaching experience',
    qualification: 'Graduate with B.Ed.',
  },
  {
    role: 'Secondary Mathematics Teacher',
    type: 'Full-time',
    experience: '3+ years teaching experience',
    qualification: 'B.Sc./M.Sc. Mathematics with B.Ed.',
  },
  {
    role: 'Computer Science & Robotics Trainer',
    type: 'Full-time',
    experience: '1+ year lab or teaching experience',
    qualification: 'BCA / B.Tech / MCA',
  },
  {
    role: 'Physical Education Coach',
    type: 'Full-time',
    experience: '2+ years school sports coaching',
    qualification: 'B.P.Ed. / M.P.Ed.',
  },
];

function Careers() {
  return (
    <div>
      <PageBanner
        title="Careers"
        subtitle="Join a supportive team of educators and staff shaping young learners."
        accent="blue"
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Work With Us"
            title="Current Job Openings"
            subtitle="Explore open teaching and campus roles at Raynott International School."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {openings.map((job) => (
              <div
                key={job.role}
                className="rounded-xl border border-slate-200 bg-slate-50 p-6"
              >
                <span className="inline-block rounded bg-[#2563EB]/10 px-2.5 py-0.5 text-xs font-semibold text-[#2563EB]">
                  {job.type}
                </span>
                <h3 className="mt-2 text-lg font-bold text-slate-900">{job.role}</h3>
                <p className="mt-2 text-sm text-slate-600">
                  <strong>Qualification:</strong> {job.qualification}
                </p>
                <p className="text-sm text-slate-600">
                  <strong>Experience:</strong> {job.experience}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <EnquiryForm
            type="Career"
            title="Apply for a Job / Career Enquiry"
            subtitle="Tell us about your background, qualification, and the role you are interested in."
            showPositionField
          />
        </div>
      </section>
    </div>
  );
}

export default Careers;
