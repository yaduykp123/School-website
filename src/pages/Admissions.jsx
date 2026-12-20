import { useState } from 'react';
import { CheckCircle2, FileText, Phone, Mail, HelpCircle, Calendar } from 'lucide-react';
import api from '../services/api';
import { classOptions } from '../data/schoolData';
import PageBanner from '../components/PageBanner';
import SectionHeading from '../components/SectionHeading';
import EnquiryForm from '../components/EnquiryForm';
import Button from '../components/Button';

const procedureSteps = [
  { step: '1', title: 'Enquiry or Campus Visit', text: 'Submit an enquiry online or visit our campus helpdesk.' },
  { step: '2', title: 'Online Application', text: 'Fill in the online admission form and upload required documents.' },
  { step: '3', title: 'Interaction Session', text: 'Informal student and parent interaction with our academic coordinator.' },
  { step: '4', title: 'Confirmation & Fee Payment', text: 'Receive admission approval and complete enrolment formalities.' },
];

const ageCriteria = [
  { grade: 'Nursery', age: '3+ Years as of June 1' },
  { grade: 'LKG', age: '4+ Years as of June 1' },
  { grade: 'UKG', age: '5+ Years as of June 1' },
  { grade: 'Grade 1', age: '6+ Years as of June 1' },
  { grade: 'Grades 2 to 12', age: 'Corresponding previous class completion' },
];

const documentsList = [
  'Birth certificate copy of the student',
  'Passport-size photographs of student and parents',
  'Previous school progress report card (Grades 1 and above)',
  'Transfer Certificate (TC) from previous school (when applicable)',
  'Address proof and identity proof of parents',
  'Medical/immunisation summary for Pre-Primary applicants',
];

const feeRows = [
  { level: 'Pre-Primary (Nursery - UKG)', annual: 'Rs. 48,000', admission: 'Rs. 15,000' },
  { level: 'Primary (Grades 1 - 5)', annual: 'Rs. 60,000', admission: 'Rs. 18,000' },
  { level: 'Middle School (Grades 6 - 8)', annual: 'Rs. 68,000', admission: 'Rs. 20,000' },
  { level: 'Secondary (Grades 9 - 10)', annual: 'Rs. 76,000', admission: 'Rs. 22,000' },
  { level: 'Senior Secondary (Grades 11 - 12)', annual: 'Rs. 85,000', admission: 'Rs. 25,000' },
];

const faqs = [
  {
    q: 'When do admissions open?',
    a: 'Admissions for Academic Year 2027-28 are currently open for Nursery to Grade 12, subject to seat availability.',
  },
  {
    q: 'Can we visit the school before applying?',
    a: 'Yes. Parents can book a campus visit Monday to Saturday between 9:00 AM and 3:00 PM using the appointment form below.',
  },
  {
    q: 'Is school transport available?',
    a: 'Yes. GPS-enabled buses cover major routes around the school. Route details are shared at the admissions office.',
  },
  {
    q: 'What documents are needed for online submission?',
    a: 'You can attach a PDF or clear photo of the birth certificate or previous report card while submitting the online form.',
  },
];

const initialForm = {
  studentName: '',
  dob: '',
  gender: 'Male',
  applyingClass: '',
  previousSchool: '',
  fatherName: '',
  motherName: '',
  contactNumber: '',
  email: '',
  address: '',
};

function Admissions({ contact }) {
  const [form, setForm] = useState(initialForm);
  const [documentFile, setDocumentFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setConfirmation(null);

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });
      if (documentFile) {
        formData.append('document', documentFile);
      }

      const res = await api.post('/admissions', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setConfirmation({
        message: res.data.message,
        id: res.data.applicationId,
        studentName: form.studentName,
      });
      setForm(initialForm);
      setDocumentFile(null);
      e.target.reset();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to submit application. Please check that the backend server and MongoDB are running.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <PageBanner
        title="Admissions Open 2027-28"
        subtitle="Simple, transparent admissions for Nursery through Grade 12."
        accent="orange"
      />

      {/* Procedure */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Admission Procedure"
            title="How to Apply"
            subtitle="Four simple steps to join Raynott International School."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {procedureSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-200 bg-slate-50 p-6"
              >
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FF8C00] text-sm font-bold text-white">
                  {item.step}
                </div>
                <h3 className="font-bold text-slate-900">{item.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility, Age Criteria & Documents */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900">Eligibility &amp; Age Criteria</h3>
            <p className="mt-2 text-sm text-slate-600">
              Admission is open to students of all backgrounds based on age eligibility and
              available seats in the applying class.
            </p>
            <table className="mt-4 w-full text-left text-sm">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  <th className="px-3 py-2 font-semibold">Class</th>
                  <th className="px-3 py-2 font-semibold">Age Criteria</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ageCriteria.map((row) => (
                  <tr key={row.grade}>
                    <td className="px-3 py-2 font-medium text-slate-900">{row.grade}</td>
                    <td className="px-3 py-2 text-slate-600">{row.age}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900">Required Documents</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              {documentsList.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5">
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-lg bg-[#6A0DAD]/5 p-4 text-sm text-slate-700">
              <strong>School Prospectus:</strong> Collect a printed prospectus at the admissions
              desk or request a PDF copy via{' '}
              <a
                href={`mailto:${contact?.admissionsEmail}`}
                className="font-medium text-[#6A0DAD] underline"
              >
                {contact?.admissionsEmail}
              </a>
              .
            </div>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Fees"
            title="Indicative Fee Structure"
            subtitle="Annual tuition fees may be paid in quarterly or term instalments. Transport and uniform are optional/separate."
          />
          <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead className="bg-[#6A0DAD] text-white">
                <tr>
                  <th className="px-5 py-3 font-semibold">Class-wise Level</th>
                  <th className="px-5 py-3 font-semibold">One-time Admission Fee</th>
                  <th className="px-5 py-3 font-semibold">Annual Tuition Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {feeRows.map((row) => (
                  <tr key={row.level} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-medium text-slate-900">{row.level}</td>
                    <td className="px-5 py-3 text-slate-600">{row.admission}</td>
                    <td className="px-5 py-3 font-medium text-[#2563EB]">{row.annual}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Online Admission Form */}
      <section id="online-form" className="bg-slate-50 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Apply Online"
            title="Online Admission Form"
            subtitle="Fill in student and parent details carefully. Applications are saved directly in our admissions database."
          />

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            {confirmation && (
              <div className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4 text-green-800">
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="h-5 w-5" />
                  {confirmation.message}
                </div>
                <p className="mt-1 text-sm">
                  Student: <strong>{confirmation.studentName}</strong> | Reference ID:{' '}
                  <code className="rounded bg-green-100 px-1.5 py-0.5 text-xs">
                    {confirmation.id}
                  </code>
                </p>
              </div>
            )}

            {error && (
              <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Student Details */}
              <div>
                <h3 className="mb-4 border-b border-slate-200 pb-2 text-lg font-bold text-[#2563EB]">
                  1. Student Details
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label-text" htmlFor="studentName">
                      Student Name *
                    </label>
                    <input
                      id="studentName"
                      name="studentName"
                      value={form.studentName}
                      onChange={handleChange}
                      required
                      placeholder="Full name of student"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="label-text" htmlFor="dob">
                      Date of Birth *
                    </label>
                    <input
                      id="dob"
                      type="date"
                      name="dob"
                      value={form.dob}
                      onChange={handleChange}
                      required
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="label-text" htmlFor="gender">
                      Gender *
                    </label>
                    <select
                      id="gender"
                      name="gender"
                      value={form.gender}
                      onChange={handleChange}
                      required
                      className="input-field"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="label-text" htmlFor="applyingClass">
                      Applying Class *
                    </label>
                    <select
                      id="applyingClass"
                      name="applyingClass"
                      value={form.applyingClass}
                      onChange={handleChange}
                      required
                      className="input-field"
                    >
                      <option value="">Select class</option>
                      {classOptions.map((cls) => (
                        <option key={cls} value={cls}>
                          {cls}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label-text" htmlFor="previousSchool">
                      Previous School (if applicable)
                    </label>
                    <input
                      id="previousSchool"
                      name="previousSchool"
                      value={form.previousSchool}
                      onChange={handleChange}
                      placeholder="Name of previous school"
                      className="input-field"
                    />
                  </div>
                </div>
              </div>

              {/* Parent Details */}
              <div>
                <h3 className="mb-4 border-b border-slate-200 pb-2 text-lg font-bold text-[#6A0DAD]">
                  2. Parent Details
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label-text" htmlFor="fatherName">
                      Father&apos;s Name *
                    </label>
                    <input
                      id="fatherName"
                      name="fatherName"
                      value={form.fatherName}
                      onChange={handleChange}
                      required
                      placeholder="Father's full name"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="label-text" htmlFor="motherName">
                      Mother&apos;s Name *
                    </label>
                    <input
                      id="motherName"
                      name="motherName"
                      value={form.motherName}
                      onChange={handleChange}
                      required
                      placeholder="Mother's full name"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="label-text" htmlFor="contactNumber">
                      Contact Number *
                    </label>
                    <input
                      id="contactNumber"
                      name="contactNumber"
                      value={form.contactNumber}
                      onChange={handleChange}
                      required
                      placeholder="+91 98450 00000"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="label-text" htmlFor="email">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="parent@example.com"
                      className="input-field"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label-text" htmlFor="address">
                      Residential Address *
                    </label>
                    <textarea
                      id="address"
                      name="address"
                      rows="3"
                      value={form.address}
                      onChange={handleChange}
                      required
                      placeholder="House no., street, area, city, pin code"
                      className="input-field"
                    />
                  </div>
                </div>
              </div>

              {/* Additional Details */}
              <div>
                <h3 className="mb-4 border-b border-slate-200 pb-2 text-lg font-bold text-[#FF8C00]">
                  3. Additional Details
                </h3>
                <div>
                  <label className="label-text" htmlFor="document">
                    Upload Required Document (Birth Certificate / Report Card — PDF, JPG, PNG, max 5MB)
                  </label>
                  <input
                    id="document"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,.webp"
                    onChange={(e) => setDocumentFile(e.target.files?.[0] || null)}
                    className="block w-full rounded-lg border border-slate-300 bg-slate-50 p-2 text-sm text-slate-600 file:mr-4 file:rounded file:border-0 file:bg-[#2563EB] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-[#1d4ed8]"
                  />
                </div>
              </div>

              <Button type="submit" variant="primary" disabled={submitting}>
                {submitting ? 'Submitting Application...' : 'Submit Application'}
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Campus Visit & Helpdesk */}
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <EnquiryForm
            type="Campus Visit"
            title="Book a Campus Visit / Appointment"
            subtitle="Choose a preferred date and our admissions helpdesk will confirm your tour."
            showDateField
            showClassField
          />

          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="flex items-center gap-2 text-xl font-bold text-slate-900">
                <Calendar className="h-5 w-5 text-[#FF8C00]" />
                Admission Helpdesk
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Need help with class-wise admission or document verification? Reach our helpdesk:
              </p>
              <div className="mt-4 space-y-2 text-sm text-slate-700">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[#2563EB]" />
                  <span>{contact?.admissionsPhone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#2563EB]" />
                  <span>{contact?.admissionsEmail}</span>
                </div>
                <p className="text-xs text-slate-500">{contact?.officeHours}</p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-slate-900">
                <HelpCircle className="h-5 w-5 text-[#6A0DAD]" />
                Admission FAQs
              </h3>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <div key={faq.q}>
                    <h4 className="text-sm font-semibold text-slate-900">{faq.q}</h4>
                    <p className="mt-1 text-sm text-slate-600">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Admissions;
