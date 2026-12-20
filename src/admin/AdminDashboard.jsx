import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  FileSpreadsheet,
  MessageSquare,
  Calendar,
  Newspaper,
  Images,
  Phone,
  LogOut,
  Trash2,
  ExternalLink,
} from 'lucide-react';
import api, { getImageUrl, SERVER_URL } from '../services/api';
import { formatDate, schoolImages } from '../data/schoolData';
import Button from '../components/Button';

const tabs = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'admissions', label: 'Admissions', icon: FileSpreadsheet },
  { id: 'enquiries', label: 'Enquiries', icon: MessageSquare },
  { id: 'events', label: 'Events', icon: Calendar },
  { id: 'news', label: 'News', icon: Newspaper },
  { id: 'gallery', label: 'Gallery', icon: Images },
  { id: 'contact', label: 'Contact Info', icon: Phone },
];

function AdminDashboard({ onContactUpdated }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [admin, setAdmin] = useState(null);
  const [stats, setStats] = useState({
    admissions: 0,
    pendingAdmissions: 0,
    enquiries: 0,
    newEnquiries: 0,
    events: 0,
    news: 0,
    gallery: 0,
  });
  const [admissions, setAdmissions] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [events, setEvents] = useState([]);
  const [news, setNews] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [contactForm, setContactForm] = useState({
    schoolName: '',
    address: '',
    phone: '',
    admissionsPhone: '',
    email: '',
    admissionsEmail: '',
    whatsappNumber: '',
    officeHours: '',
    mapEmbedUrl: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [eventForm, setEventForm] = useState({
    title: '',
    category: 'Academic',
    date: '',
    location: 'School Campus',
    description: '',
    imageUrl: '',
  });

  const [newsForm, setNewsForm] = useState({
    title: '',
    type: 'News',
    date: '',
    summary: '',
    details: '',
  });

  const [galleryForm, setGalleryForm] = useState({
    title: '',
    category: 'School',
    imageUrl: '',
  });
  const [galleryFile, setGalleryFile] = useState(null);

  function showNotice(text, isError = false) {
    if (isError) {
      setError(text);
      setMessage('');
    } else {
      setMessage(text);
      setError('');
    }
  }

  async function handleLogout() {
    try {
      await api.post('/auth/logout');
    } catch {
      // Redirect even if the logout call fails.
    }
    navigate('/admin/login');
  }

  async function loadAllData() {
    try {
      const [meRes, statsRes, admRes, enqRes, evRes, nwRes, galRes, contactRes] =
        await Promise.all([
          api.get('/auth/me'),
          api.get('/auth/stats'),
          api.get('/admissions'),
          api.get('/enquiries'),
          api.get('/events'),
          api.get('/news'),
          api.get('/gallery'),
          api.get('/contact'),
        ]);

      setAdmin(meRes.data);
      setStats(statsRes.data);
      setAdmissions(admRes.data);
      setEnquiries(enqRes.data);
      setEvents(evRes.data);
      setNews(nwRes.data);
      setGallery(galRes.data);
      setContactForm({
        schoolName: contactRes.data.schoolName || '',
        address: contactRes.data.address || '',
        phone: contactRes.data.phone || '',
        admissionsPhone: contactRes.data.admissionsPhone || '',
        email: contactRes.data.email || '',
        admissionsEmail: contactRes.data.admissionsEmail || '',
        whatsappNumber: contactRes.data.whatsappNumber || '',
        officeHours: contactRes.data.officeHours || '',
        mapEmbedUrl: contactRes.data.mapEmbedUrl || '',
      });
    } catch (err) {
      if (err.response?.status === 401) {
        handleLogout();
      } else {
        showNotice('Could not connect to the backend API.', true);
      }
    }
  }

  useEffect(() => {
    let active = true;
    Promise.all([
      api.get('/auth/me'),
      api.get('/auth/stats'),
      api.get('/admissions'),
      api.get('/enquiries'),
      api.get('/events'),
      api.get('/news'),
      api.get('/gallery'),
      api.get('/contact'),
    ])
      .then(([meRes, statsRes, admRes, enqRes, evRes, nwRes, galRes, contactRes]) => {
        if (!active) return;
        setAdmin(meRes.data);
        setStats(statsRes.data);
        setAdmissions(admRes.data);
        setEnquiries(enqRes.data);
        setEvents(evRes.data);
        setNews(nwRes.data);
        setGallery(galRes.data);
        setContactForm({
          schoolName: contactRes.data.schoolName || '',
          address: contactRes.data.address || '',
          phone: contactRes.data.phone || '',
          admissionsPhone: contactRes.data.admissionsPhone || '',
          email: contactRes.data.email || '',
          admissionsEmail: contactRes.data.admissionsEmail || '',
          whatsappNumber: contactRes.data.whatsappNumber || '',
          officeHours: contactRes.data.officeHours || '',
          mapEmbedUrl: contactRes.data.mapEmbedUrl || '',
        });
      })
      .catch((err) => {
        if (!active) return;
        if (err.response?.status === 401) {
          navigate('/admin/login');
        } else {
          setError('Could not connect to the backend API.');
        }
      });

    return () => {
      active = false;
    };
  }, [navigate]);

  async function updateAdmissionStatus(id, status) {
    try {
      await api.patch(`/admissions/${id}`, { status });
      showNotice('Admission status updated.');
      loadAllData();
    } catch {
      showNotice('Failed to update status.', true);
    }
  }

  async function deleteAdmission(id) {
    if (!window.confirm('Delete this admission application?')) return;
    try {
      await api.delete(`/admissions/${id}`);
      showNotice('Admission application deleted.');
      loadAllData();
    } catch {
      showNotice('Failed to delete application.', true);
    }
  }

  async function updateEnquiryStatus(id, status) {
    try {
      await api.patch(`/enquiries/${id}`, { status });
      showNotice('Enquiry status updated.');
      loadAllData();
    } catch {
      showNotice('Failed to update enquiry.', true);
    }
  }

  async function deleteEnquiry(id) {
    if (!window.confirm('Delete this enquiry?')) return;
    try {
      await api.delete(`/enquiries/${id}`);
      showNotice('Enquiry deleted.');
      loadAllData();
    } catch {
      showNotice('Failed to delete enquiry.', true);
    }
  }

  async function handleAddEvent(e) {
    e.preventDefault();
    try {
      const res = await api.post('/events', eventForm);
      setEvents((prev) =>
        [res.data, ...prev].sort((a, b) => new Date(b.date) - new Date(a.date))
      );
      setEventForm({
        title: '',
        category: 'Academic',
        date: '',
        location: 'School Campus',
        description: '',
        imageUrl: '',
      });
      showNotice('Event added.');
      loadAllData();
    } catch (err) {
      showNotice(err.response?.data?.message || 'Could not add event.', true);
    }
  }

  async function deleteEvent(id) {
    if (!window.confirm('Delete this event?')) return;
    try {
      await api.delete(`/events/${id}`);
      showNotice('Event deleted.');
      loadAllData();
    } catch {
      showNotice('Failed to delete event.', true);
    }
  }

  async function handleAddNews(e) {
    e.preventDefault();
    try {
      const res = await api.post('/news', newsForm);
      setNews((prev) => [res.data, ...prev]);
      setNewsForm({ title: '', type: 'News', date: '', summary: '', details: '' });
      showNotice('News item added.');
      loadAllData();
    } catch (err) {
      showNotice(err.response?.data?.message || 'Could not add news.', true);
    }
  }

  async function deleteNews(id) {
    if (!window.confirm('Delete this news item?')) return;
    try {
      await api.delete(`/news/${id}`);
      showNotice('News item deleted.');
      loadAllData();
    } catch {
      showNotice('Failed to delete news.', true);
    }
  }

  async function handleAddGallery(e) {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('title', galleryForm.title);
      formData.append('category', galleryForm.category);
      if (galleryFile) {
        formData.append('image', galleryFile);
      } else {
        formData.append('imageUrl', galleryForm.imageUrl);
      }

      const res = await api.post('/gallery', formData);
      setGallery((prev) => [res.data, ...prev]);
      setGalleryForm({ title: '', category: 'School', imageUrl: '' });
      setGalleryFile(null);
      e.target.reset();
      showNotice('Gallery image added.');
      loadAllData();
    } catch (err) {
      showNotice(err.response?.data?.message || 'Could not add image.', true);
    }
  }

  async function deleteGallery(id) {
    if (!window.confirm('Delete this gallery image?')) return;
    try {
      await api.delete(`/gallery/${id}`);
      showNotice('Gallery image deleted.');
      loadAllData();
    } catch {
      showNotice('Failed to delete image.', true);
    }
  }

  async function handleSaveContact(e) {
    e.preventDefault();
    try {
      const res = await api.put('/contact', contactForm);
      if (onContactUpdated && res.data.info) {
        onContactUpdated(res.data.info);
      }
      showNotice('Contact information updated.');
    } catch (err) {
      showNotice(
        err.response?.data?.message || 'Failed to save contact information.',
        true
      );
    }
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-[#6A0DAD] text-white shadow-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#FF8C00] text-lg font-extrabold">
              R
            </div>
            <div>
              <div className="text-sm font-bold">Raynott Admin Panel</div>
              <div className="text-xs text-white/80">
                {admin ? `Signed in as ${admin.email}` : 'Loading...'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/" className="text-xs font-medium text-white/90 hover:underline">
              View Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-md bg-white/15 px-3 py-1.5 text-xs font-semibold hover:bg-white/25 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setMessage('');
                  setError('');
                }}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#2563EB] text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {message && (
          <div className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
            {message}
          </div>
        )}
        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Dashboard Overview */}
        {activeTab === 'overview' && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { label: 'Admissions', value: stats.admissions, note: `${stats.pendingAdmissions} pending`, color: 'border-[#FF8C00]' },
              { label: 'Enquiries', value: stats.enquiries, note: `${stats.newEnquiries} new`, color: 'border-[#2563EB]' },
              { label: 'Events', value: stats.events, note: 'Published', color: 'border-[#6A0DAD]' },
              { label: 'News Updates', value: stats.news, note: 'Published', color: 'border-emerald-500' },
              { label: 'Gallery Photos', value: stats.gallery, note: 'Uploaded', color: 'border-sky-500' },
            ].map((card) => (
              <div
                key={card.label}
                className={`rounded-xl border-t-4 ${card.color} bg-white p-5 shadow-sm`}
              >
                <div className="text-sm text-slate-500">{card.label}</div>
                <div className="mt-1 text-3xl font-bold text-slate-900">{card.value}</div>
                <div className="mt-1 text-xs text-slate-500">{card.note}</div>
              </div>
            ))}
          </div>
        )}

        {/* Admissions */}
        {activeTab === 'admissions' && (
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="px-4 py-3 font-semibold">Student</th>
                  <th className="px-4 py-3 font-semibold">Class</th>
                  <th className="px-4 py-3 font-semibold">Parents</th>
                  <th className="px-4 py-3 font-semibold">Contact</th>
                  <th className="px-4 py-3 font-semibold">Document</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {admissions.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-4 py-8 text-center text-slate-500">
                      No admission applications yet.
                    </td>
                  </tr>
                ) : (
                  admissions.map((adm) => (
                    <tr key={adm._id} className="align-top hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <div className="font-semibold text-slate-900">{adm.studentName}</div>
                        <div className="text-xs text-slate-500">
                          {adm.gender} · DOB {formatDate(adm.dob)}
                        </div>
                      </td>
                      <td className="px-4 py-3">{adm.applyingClass}</td>
                      <td className="px-4 py-3 text-xs text-slate-600">
                        <div>F: {adm.fatherName}</div>
                        <div>M: {adm.motherName}</div>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600">
                        <div>{adm.contactNumber}</div>
                        <div>{adm.email}</div>
                      </td>
                      <td className="px-4 py-3">
                        {adm.documentPath ? (
                          <a
                            href={`${SERVER_URL}${adm.documentPath}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] hover:underline"
                          >
                            View <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : (
                          <span className="text-xs text-slate-400">None</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={adm.status}
                          onChange={(e) => updateAdmissionStatus(adm._id, e.target.value)}
                          className="rounded border border-slate-300 px-2 py-1 text-xs"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Reviewed">Reviewed</option>
                          <option value="Approved">Approved</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => deleteAdmission(adm._id)}
                          className="text-red-600 hover:text-red-800 cursor-pointer"
                          title="Delete application"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Enquiries */}
        {activeTab === 'enquiries' && (
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="px-4 py-3 font-semibold">Name</th>
                  <th className="px-4 py-3 font-semibold">Type</th>
                  <th className="px-4 py-3 font-semibold">Contact</th>
                  <th className="px-4 py-3 font-semibold">Message</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {enquiries.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-4 py-8 text-center text-slate-500">
                      No enquiries submitted yet.
                    </td>
                  </tr>
                ) : (
                  enquiries.map((enq) => (
                    <tr key={enq._id} className="align-top hover:bg-slate-50">
                      <td className="px-4 py-3 font-semibold text-slate-900">{enq.name}</td>
                      <td className="px-4 py-3 text-xs">{enq.type}</td>
                      <td className="px-4 py-3 text-xs text-slate-600">
                        <div>{enq.phone}</div>
                        <div>{enq.email}</div>
                      </td>
                      <td className="px-4 py-3 max-w-xs text-xs text-slate-600">
                        {enq.studentClass && <div><strong>Class:</strong> {enq.studentClass}</div>}
                        {enq.position && <div><strong>Role:</strong> {enq.position}</div>}
                        {enq.preferredDate && <div><strong>Visit:</strong> {enq.preferredDate}</div>}
                        <p>{enq.message}</p>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={enq.status}
                          onChange={(e) => updateEnquiryStatus(enq._id, e.target.value)}
                          className="rounded border border-slate-300 px-2 py-1 text-xs"
                        >
                          <option value="New">New</option>
                          <option value="Reviewed">Reviewed</option>
                          <option value="Resolved">Resolved</option>
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => deleteEnquiry(enq._id)}
                          className="text-red-600 hover:text-red-800 cursor-pointer"
                          title="Delete enquiry"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Events */}
        {activeTab === 'events' && (
          <div className="grid gap-6 lg:grid-cols-3">
            <form
              onSubmit={handleAddEvent}
              className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-lg font-bold text-slate-900">Add Event</h2>
              <input
                required
                placeholder="Event title"
                value={eventForm.title}
                onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                className="input-field"
              />
              <select
                value={eventForm.category}
                onChange={(e) => setEventForm({ ...eventForm, category: e.target.value })}
                className="input-field"
              >
                <option value="Academic">Academic</option>
                <option value="Sports">Sports</option>
                <option value="Cultural">Cultural</option>
                <option value="Competition">Competition</option>
                <option value="Celebration">Celebration</option>
              </select>
              <input
                required
                type="date"
                value={eventForm.date}
                onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                className="input-field"
              />
              <input
                placeholder="Location"
                value={eventForm.location}
                onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                className="input-field"
              />
              <input
                placeholder="Optional image URL"
                value={eventForm.imageUrl}
                onChange={(e) => setEventForm({ ...eventForm, imageUrl: e.target.value })}
                className="input-field"
              />
              <textarea
                required
                rows="3"
                placeholder="Short description"
                value={eventForm.description}
                onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                className="input-field"
              />
              <Button type="submit" variant="primary" className="w-full">
                Add Event
              </Button>
            </form>

            <div className="space-y-3 lg:col-span-2">
              {events.map((ev) => (
                <div
                  key={ev._id}
                  className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#FF8C00]">
                      {ev.category} · {formatDate(ev.date)}
                    </div>
                    <h3 className="font-bold text-slate-900">{ev.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{ev.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteEvent(ev._id)}
                    className="text-red-600 hover:text-red-800 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* News */}
        {activeTab === 'news' && (
          <div className="grid gap-6 lg:grid-cols-3">
            <form
              onSubmit={handleAddNews}
              className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-lg font-bold text-slate-900">Add News / Notice</h2>
              <input
                required
                placeholder="Headline"
                value={newsForm.title}
                onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                className="input-field"
              />
              <select
                value={newsForm.type}
                onChange={(e) => setNewsForm({ ...newsForm, type: e.target.value })}
                className="input-field"
              >
                <option value="News">News</option>
                <option value="Announcement">Announcement</option>
                <option value="Upcoming Event">Upcoming Event</option>
                <option value="Notice">Notice</option>
              </select>
              <input
                type="date"
                value={newsForm.date}
                onChange={(e) => setNewsForm({ ...newsForm, date: e.target.value })}
                className="input-field"
              />
              <textarea
                required
                rows="2"
                placeholder="Short summary"
                value={newsForm.summary}
                onChange={(e) => setNewsForm({ ...newsForm, summary: e.target.value })}
                className="input-field"
              />
              <textarea
                rows="3"
                placeholder="Additional details (optional)"
                value={newsForm.details}
                onChange={(e) => setNewsForm({ ...newsForm, details: e.target.value })}
                className="input-field"
              />
              <Button type="submit" variant="blue" className="w-full">
                Publish Update
              </Button>
            </form>

            <div className="space-y-3 lg:col-span-2">
              {news.map((item) => (
                <div
                  key={item._id}
                  className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#2563EB]">
                      {item.type} · {formatDate(item.date)}
                    </div>
                    <h3 className="font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{item.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteNews(item._id)}
                    className="text-red-600 hover:text-red-800 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Gallery */}
        {activeTab === 'gallery' && (
          <div className="grid gap-6 lg:grid-cols-3">
            <form
              onSubmit={handleAddGallery}
              className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-lg font-bold text-slate-900">Add Gallery Photo</h2>
              <input
                required
                placeholder="Photo title"
                value={galleryForm.title}
                onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                className="input-field"
              />
              <select
                value={galleryForm.category}
                onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                className="input-field"
              >
                <option value="School">School</option>
                <option value="Events">Events</option>
                <option value="Sports">Sports</option>
                <option value="Classroom">Classroom</option>
              </select>
              <div>
                <label className="label-text">Upload Image File (JPG, PNG, WEBP, max 5MB)</label>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp"
                  onChange={(e) => setGalleryFile(e.target.files?.[0] || null)}
                  className="block w-full text-xs text-slate-600"
                />
              </div>
              <input
                placeholder="Or paste an image URL"
                value={galleryForm.imageUrl}
                onChange={(e) => setGalleryForm({ ...galleryForm, imageUrl: e.target.value })}
                className="input-field"
              />
              <Button type="submit" variant="violet" className="w-full">
                Add Photo
              </Button>
            </form>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
              {gallery.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 sm:col-span-2">
                  No gallery images uploaded yet.
                </div>
              ) : (
                gallery.map((photo) => (
                  <div
                    key={photo._id}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
                  >
                    <img
                      src={getImageUrl(photo.imageUrl)}
                      alt={photo.title}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = schoolImages.campus;
                      }}
                      className="h-44 w-full object-cover"
                    />
                    <div className="flex items-center justify-between px-4 py-3">
                      <div>
                        <div className="text-sm font-semibold text-slate-900">{photo.title}</div>
                        <div className="text-xs text-slate-500">{photo.category}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteGallery(photo._id)}
                        className="text-red-600 hover:text-red-800 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Contact Info */}
        {activeTab === 'contact' && (
          <form
            onSubmit={handleSaveContact}
            className="max-w-3xl space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-bold text-slate-900">Manage Contact Information</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label-text">Phone Number</label>
                <input
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="label-text">Admissions Phone</label>
                <input
                  value={contactForm.admissionsPhone}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, admissionsPhone: e.target.value })
                  }
                  className="input-field"
                />
              </div>
              <div>
                <label className="label-text">General Email</label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="label-text">Admissions Email</label>
                <input
                  type="email"
                  value={contactForm.admissionsEmail}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, admissionsEmail: e.target.value })
                  }
                  className="input-field"
                />
              </div>
              <div>
                <label className="label-text">WhatsApp Number (with country code)</label>
                <input
                  value={contactForm.whatsappNumber}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, whatsappNumber: e.target.value })
                  }
                  className="input-field"
                />
              </div>
              <div>
                <label className="label-text">Office Hours</label>
                <input
                  value={contactForm.officeHours}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, officeHours: e.target.value })
                  }
                  className="input-field"
                />
              </div>
            </div>

            <div>
              <label className="label-text">School Address</label>
              <textarea
                rows="2"
                value={contactForm.address}
                onChange={(e) => setContactForm({ ...contactForm, address: e.target.value })}
                className="input-field"
              />
            </div>

            <div>
              <label className="label-text">Google Maps Embed URL</label>
              <input
                value={contactForm.mapEmbedUrl}
                onChange={(e) =>
                  setContactForm({ ...contactForm, mapEmbedUrl: e.target.value })
                }
                className="input-field"
              />
            </div>

            <Button type="submit" variant="primary">
              Save Contact Information
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
