import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import api from '../services/api';
import { classOptions } from '../data/schoolData';
import Button from './Button';

function EnquiryForm({
  type = 'Admission',
  title = 'Admission Enquiry',
  subtitle = 'Share your details and our admissions team will reach out to you.',
  showClassField = false,
  showPositionField = false,
  showDateField = false,
}) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    studentClass: '',
    position: '',
    preferredDate: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const res = await api.post('/enquiries', { ...form, type });
      setSuccess(res.data.message || 'Thank you! Your enquiry has been submitted.');
      setForm({
        name: '',
        email: '',
        phone: '',
        studentClass: '',
        position: '',
        preferredDate: '',
        message: '',
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Could not submit right now. Make sure the backend server is running.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      {title && <h3 className="text-xl font-bold text-slate-900">{title}</h3>}
      {subtitle && <p className="mt-1 text-sm text-slate-600">{subtitle}</p>}

      {success && (
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label-text" htmlFor={`name-${type}`}>
              Full Name *
            </label>
            <input
              id={`name-${type}`}
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Enter your name"
              className="input-field"
            />
          </div>
          <div>
            <label className="label-text" htmlFor={`phone-${type}`}>
              Phone Number *
            </label>
            <input
              id={`phone-${type}`}
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              placeholder="+91 98450 00000"
              className="input-field"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label-text" htmlFor={`email-${type}`}>
              Email Address *
            </label>
            <input
              id={`email-${type}`}
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="name@example.com"
              className="input-field"
            />
          </div>

          {showClassField && (
            <div>
              <label className="label-text" htmlFor={`class-${type}`}>
                Applying Class
              </label>
              <select
                id={`class-${type}`}
                name="studentClass"
                value={form.studentClass}
                onChange={handleChange}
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
          )}

          {showPositionField && (
            <div>
              <label className="label-text" htmlFor={`position-${type}`}>
                Position Applying For
              </label>
              <input
                id={`position-${type}`}
                name="position"
                value={form.position}
                onChange={handleChange}
                placeholder="e.g. Science Teacher"
                className="input-field"
              />
            </div>
          )}

          {showDateField && (
            <div>
              <label className="label-text" htmlFor={`date-${type}`}>
                Preferred Visit Date
              </label>
              <input
                id={`date-${type}`}
                type="date"
                name="preferredDate"
                value={form.preferredDate}
                onChange={handleChange}
                className="input-field"
              />
            </div>
          )}
        </div>

        <div>
          <label className="label-text" htmlFor={`message-${type}`}>
            Message *
          </label>
          <textarea
            id={`message-${type}`}
            name="message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            required
            placeholder="Write your question or message here..."
            className="input-field"
          />
        </div>

        <Button type="submit" variant="primary" disabled={loading} className="w-full sm:w-auto">
          {loading ? 'Submitting...' : 'Submit Enquiry'}
        </Button>
      </form>
    </div>
  );
}

export default EnquiryForm;
