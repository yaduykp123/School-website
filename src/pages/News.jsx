import { useEffect, useState } from 'react';
import { Calendar } from 'lucide-react';
import api from '../services/api';
import { fallbackNews, formatDate } from '../data/schoolData';
import PageBanner from '../components/PageBanner';
import SectionHeading from '../components/SectionHeading';

const types = ['All', 'Announcement', 'News', 'Upcoming Event', 'Notice'];

function News() {
  const [items, setItems] = useState(fallbackNews);
  const [selected, setSelected] = useState('All');

  useEffect(() => {
    api
      .get('/news')
      .then((res) => {
        if (res.data?.length) setItems(res.data);
      })
      .catch(() => {});
  }, []);

  const filtered =
    selected === 'All' ? items : items.filter((item) => item.type === selected);

  return (
    <div>
      <PageBanner
        title="News & Updates"
        subtitle="School announcements, latest news, upcoming events, and important notices."
        accent="orange"
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Bulletin Board"
            title="Announcements &amp; Circulars"
            subtitle="Keep track of important dates and school news."
          />

          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {types.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelected(type)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  selected === type
                    ? 'bg-[#FF8C00] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="text-center text-sm text-slate-500">
              No updates found in this section yet.
            </p>
          ) : (
            <div className="space-y-4">
              {filtered.map((item) => (
                <article
                  key={item._id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="rounded bg-[#2563EB]/10 px-2.5 py-0.5 font-semibold text-[#2563EB]">
                      {item.type}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(item.date)}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{item.summary}</p>
                  {item.details && (
                    <p className="mt-2 text-sm text-slate-500">{item.details}</p>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default News;
