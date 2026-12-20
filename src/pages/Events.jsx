import { useEffect, useState } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import api, { getImageUrl } from '../services/api';
import { fallbackEvents, schoolImages, formatDate } from '../data/schoolData';
import PageBanner from '../components/PageBanner';
import SectionHeading from '../components/SectionHeading';

const categories = ['All', 'Sports', 'Cultural', 'Competition', 'Celebration', 'Academic'];

const highlights = [
  { title: 'Sports Day', text: 'Annual track & field meet, house relays, and team games.' },
  { title: 'Arts & Cultural Programmes', text: 'Music, dance, drama, and fine arts showcases.' },
  { title: 'Competitions', text: 'Debates, quizzes, science expos, and coding challenges.' },
  { title: 'Celebrations', text: 'National festivals, Children’s Day, Teachers’ Day, and Annual Day.' },
];

function Events() {
  const [events, setEvents] = useState(fallbackEvents);
  const [selected, setSelected] = useState('All');

  useEffect(() => {
    api
      .get('/events')
      .then((res) => {
        if (res.data?.length) setEvents(res.data);
      })
      .catch(() => {});
  }, []);

  const filtered =
    selected === 'All' ? events : events.filter((ev) => ev.category === selected);

  return (
    <div>
      <PageBanner
        title="Activities & Events"
        subtitle="Celebrations, sports meets, cultural showcases, and competitions throughout the year."
        accent="blue"
      />

      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <h3 className="font-bold text-slate-900">{item.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Calendar"
            title="School Events"
            subtitle="Filter events by category."
          />

          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  selected === cat
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="text-center text-sm text-slate-500">
              No events found in this category yet.
            </p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((ev) => (
                <article
                  key={ev._id}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
                >
                  <img
                    src={getImageUrl(ev.imageUrl) || schoolImages.campus}
                    alt={ev.title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = schoolImages.campus;
                    }}
                    className="h-48 w-full object-cover"
                  />
                  <div className="p-5">
                    <span className="inline-block rounded bg-[#FF8C00]/15 px-2.5 py-0.5 text-xs font-semibold text-[#c2410c]">
                      {ev.category}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-slate-900">{ev.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{ev.description}</p>
                    <div className="mt-4 space-y-1 text-xs text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#2563EB]" />
                        <span>{formatDate(ev.date)}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
                        <span>{ev.location || 'School Campus'}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Events;
