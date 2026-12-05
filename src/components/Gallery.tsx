import { useState } from 'react';
import { X, ArrowRight, Calendar } from 'lucide-react';
import { GALLERY, GALLERY_CATEGORIES, type TabId } from '@/data';

type Props = { onNavigate: (tab: TabId) => void };

export default function Gallery({ onNavigate }: Props) {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState<number | null>(null);

  const items =
    filter === 'All' ? GALLERY : GALLERY.filter((g) => g.category === filter);

  const current = active !== null ? GALLERY[active] : null;

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-brand-600/25 blur-3xl" />
        <div className="absolute -bottom-20 right-1/4 h-72 w-72 rounded-full bg-accent-500/15 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand-300">
            Gallery
          </span>
          <h1 className="mt-4 font-display text-4xl font-800 leading-tight tracking-tight text-white text-balance sm:text-5xl">
            Moments from our cohorts and events
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            Inside our classrooms, mine sites, and graduation days — real learners earning
            real, SETA-recognized certificates.
          </p>
        </div>
      </section>

      {/* Filters + grid */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  filter === cat
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-200 hover:text-brand-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <button
                key={item.title}
                onClick={() => setActive(GALLERY.indexOf(item))}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.hue}`} />
                <div className="absolute inset-0 bg-grid opacity-30" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative flex h-full flex-col justify-between p-6">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/20 text-white backdrop-blur">
                    <item.icon className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <div>
                    <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                      {item.category}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-700 text-white drop-shadow-sm">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {current && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setActive(null)}
        >
          <button
            className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            onClick={() => setActive(null)}
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`relative aspect-video bg-gradient-to-br ${current.hue}`}>
              <div className="absolute inset-0 bg-grid opacity-30" />
              <div className="relative flex h-full items-center justify-center">
                <current.icon className="h-20 w-20 text-white/90" strokeWidth={1.5} />
              </div>
            </div>
            <div className="p-6">
              <span className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                {current.category}
              </span>
              <h3 className="mt-3 font-display text-xl font-700 text-slate-900">
                {current.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                One of our accredited programs — delivered by SETA-registered facilitators
                and tailored to the learners in the room.
              </p>
              <button
                onClick={() => {
                  setActive(null);
                  onNavigate('contact');
                }}
                className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800"
              >
                Bring this to your team
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-gradient-to-br from-brand-700 to-slate-900 px-8 py-10 text-center shadow-xl sm:flex-row sm:text-left">
            <div>
              <h2 className="font-display text-2xl font-700 text-white">
                Want a session like this for your team?
              </h2>
              <p className="mt-2 inline-flex items-center gap-2 text-sm text-brand-100">
                <Calendar className="h-4 w-4" />
                2026 cohort dates are filling fast.
              </p>
            </div>
            <button
              onClick={() => onNavigate('contact')}
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-700 shadow-md transition-all hover:bg-brand-50 active:scale-95"
            >
              Reserve a date
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
