import { VALUES, MILESTONES, TEAM, STATS, COMPANY, type TabId } from '@/data';
import { ArrowRight, Target, BadgeCheck } from 'lucide-react';

type Props = { onNavigate: (tab: TabId) => void };

export default function About({ onNavigate }: Props) {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 pt-32 pb-24 sm:pt-40 sm:pb-32">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-brand-600/25 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-accent-500/15 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand-300">
            About us
          </span>
          <h1 className="mt-4 font-display text-4xl font-800 leading-tight tracking-tight text-white text-balance sm:text-5xl">
            Quality, accredited training for every South African workplace
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            {COMPANY.fullName} is a SETA-accredited training provider serving mines,
            organizations, and aspiring trainers across the country.
          </p>
          <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-sm font-medium text-emerald-300">
            <BadgeCheck className="h-4 w-4" />
            Accredited with all the SETAs
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-sm font-semibold uppercase tracking-widest text-brand-600">
                Our story
              </span>
              <h2 className="mt-3 font-display text-3xl font-700 tracking-tight text-slate-900 sm:text-4xl">
                Built to close South Africa's skills gap
              </h2>
              <div className="mt-5 space-y-4 text-slate-600">
                <p>
                  Faranang was founded in 2010 with one purpose: to make quality, recognized
                  training accessible to every South African workplace — from the mine shaft to
                  the boardroom. The name says it all: <em>faranang</em>, "take it" — take the
                  opportunity, take the skill, take your future forward.
                </p>
                <p>
                  Today we are accredited with all the SETAs and have certified more than
                  15,000 learners. We train the employees of mines and organizations across the
                  country, and we develop the next generation of accredited facilitators,
                  assessors, and moderators who carry that knowledge forward in their own
                  communities.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-6">
                {STATS.slice(0, 3).map((s) => (
                  <div key={s.label}>
                    <div className="font-display text-2xl font-800 text-brand-700">{s.value}</div>
                    <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-brand-100 to-accent-100 blur-2xl opacity-70" />
              <div className="relative rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-xl">
                <Target className="h-8 w-8 text-brand-600" />
                <h3 className="mt-4 font-display text-xl font-700 text-slate-900">Our mission</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  To deliver SETA-accredited training that genuinely changes lives — equipping
                  employees with recognized skills and opening training careers for new
                  facilitators, assessors, and moderators.
                </p>
                <div className="mt-6 border-t border-slate-200 pt-6">
                  <h3 className="font-display text-xl font-700 text-slate-900">Our promise</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Every certificate we issue is backed by proper assessment and moderation.
                    If a learner needs more support to be competent, we provide it at no extra
                    cost.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-brand-600">
              What we stand for
            </span>
            <h2 className="mt-3 font-display text-3xl font-700 tracking-tight text-slate-900 sm:text-4xl">
              The principles behind every program
            </h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <value.icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <h3 className="mt-5 font-display font-700 text-slate-900">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-brand-600">
              Our journey
            </span>
            <h2 className="mt-3 font-display text-3xl font-700 tracking-tight text-slate-900 sm:text-4xl">
              Milestones along the way
            </h2>
          </div>
          <ol className="mt-14 space-y-8">
            {MILESTONES.map((m, i) => (
              <li key={m.year} className="relative pl-12">
                <span className="absolute left-0 top-0 grid h-9 w-9 place-items-center rounded-full bg-brand-600 text-xs font-700 text-white shadow-md shadow-brand-600/30">
                  {i + 1}
                </span>
                {i < MILESTONES.length - 1 && (
                  <span className="absolute left-[17px] top-9 h-full w-px bg-slate-200" />
                )}
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-brand-200">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="font-display text-lg font-800 text-brand-700">{m.year}</span>
                    <h3 className="font-display font-600 text-slate-900">{m.title}</h3>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-600">{m.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Team */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-brand-600">
              The people
            </span>
            <h2 className="mt-3 font-display text-3xl font-700 tracking-tight text-slate-900 sm:text-4xl">
              Facilitators who know the industry
            </h2>
            <p className="mt-4 text-slate-600">
              Our facilitators and assessors are registered with the relevant SETAs and bring
              years of real workplace experience to every cohort.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="group rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 font-display text-2xl font-700 text-white shadow-md transition-transform group-hover:scale-105">
                  {member.initials}
                </div>
                <h3 className="mt-5 font-display font-700 text-slate-900">{member.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{member.role}</p>
                <span className="mt-3 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                  {member.focus}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-slate-200 bg-slate-50 px-8 py-10 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="font-display text-2xl font-700 text-slate-900">
                Want to work with us?
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                We'd love to hear about your skills development needs.
              </p>
            </div>
            <button
              onClick={() => onNavigate('contact')}
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-brand-600/30 transition-all hover:bg-brand-700 active:scale-95"
            >
              Get in touch
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
