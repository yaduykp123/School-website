import { useEffect, useState } from 'react';
import api, { getImageUrl } from '../services/api';
import { fallbackGallery, schoolImages } from '../data/schoolData';
import PageBanner from '../components/PageBanner';
import SectionHeading from '../components/SectionHeading';

const categories = ['All', 'School', 'Events', 'Sports', 'Classroom'];

function Gallery() {
  const [items, setItems] = useState(fallbackGallery);
  const [selected, setSelected] = useState('All');

  useEffect(() => {
    api
      .get('/gallery')
      .then((res) => {
        if (res.data?.length) setItems(res.data);
      })
      .catch(() => {});
  }, []);

  const filtered =
    selected === 'All' ? items : items.filter((item) => item.category === selected);

  return (
    <div>
      <PageBanner
        title="Gallery"
        subtitle="A visual look at our classrooms, sports ground, events, and school life."
        accent="violet"
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Photos"
            title="School Photo Gallery"
            subtitle="Browse school photos, event moments, sports, and classroom highlights."
          />

          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  selected === cat
                    ? 'bg-[#6A0DAD] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="text-center text-sm text-slate-500">
              No photos available in this category yet.
            </p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((photo) => (
                <figure
                  key={photo._id}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-sm"
                >
                  <img
                    src={getImageUrl(photo.imageUrl)}
                    alt={photo.title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = schoolImages.campus;
                    }}
                    className="h-60 w-full object-cover"
                  />
                  <figcaption className="flex items-center justify-between px-4 py-3">
                    <span className="text-sm font-semibold text-slate-800">{photo.title}</span>
                    <span className="rounded bg-white px-2 py-0.5 text-xs text-slate-500">
                      {photo.category}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Gallery;
