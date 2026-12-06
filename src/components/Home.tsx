import { ArrowRight, BadgeCheck, HardHat, UserCog, CheckCircle2, Quote, Star } from 'lucide-react';
import { STATS, PROGRAMS, TESTIMONIALS, SETAS, type TabId } from '@/data';

type Props = { onNavigate: (tab: TabId) => void };

export default function Home({ onNavigate }: Props) {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 pt-28 pb-24 sm:pt-36 sm:pb-32">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-brand-600/30 blur-3xl" />
        <div className="absolute -bottom-40 -right-24 h-[28rem] w-[28rem] rounded-full bg-accent-500/20 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-medium text-emerald-300">
              <BadgeCheck className="h-4 w-4" />
              Accredited with all the SETAs
            </span>

            <h1 className="mt-6 font-display text-4xl font-800 leading-[1.1] tracking-tight text-white text-balance sm:text-5xl lg:text-6xl">
              Accredited training that moves{' '}
              <span className="bg-gradient-to-r from-brand-300 via-brand-400 to-accent-300 bg-clip-text text-transparent">
                South Africa forward
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              Faranang Business and Training Solutions delivers SETA-accredited programs for individuals,
              employees of mines and organizations nationwide — and for people who want to
              become accredited facilitators, assessors, and moderators.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                onClick={() => onNavigate('contact')}
                className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition-all hover:bg-brand-500 hover:shadow-xl hover:shadow-brand-600/40 active:scale-95"
              >
                Enquire now
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                onClick={() => onNavigate('gallery')}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
              >
                See our work
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
              {['NQF-aligned certification', 'On-site or at our campus', 'All SETAs covered'].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="bg-slate-900/80 px-6 py-7 text-center backdrop-blur">
                <div className="font-display text-3xl font-800 text-white sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SETA accreditation strip */}
      <section className="border-b border-slate-200 bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400">
            Accredited with all the SETAs
          </p>
          <div className="mt-6 overflow-hidden mask-fade-b">
            <div className="flex w-max animate-marquee items-center gap-4">
              {[...SETAS, ...SETAS].map((seta, i) => (
                <span
                  key={i}
                  className="flex items-center gap-2 whitespace-nowrap rounded-full border border-slate-200 bg-slate-50 py-1.5 pl-2 pr-4"
                >
                  <span
                    className={`grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br ${seta.hue} font-display text-[10px] font-700 text-white`}
                  >
                    {seta.short.charAt(0)}
                  </span>
                  <span className="font-display text-sm font-600 text-slate-500">
                    {seta.short}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SETA accreditation logos */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-brand-600">
              Our accreditations
            </span>
            <h2 className="mt-3 font-display text-3xl font-700 tracking-tight text-slate-900 sm:text-4xl">
              Accredited with all the SETAs
            </h2>
            <p className="mt-4 text-slate-600">
              Every certificate we issue is recognized by employers and industry bodies across
              South Africa.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {SETAS.map((seta) => (
              <div
                key={seta.short}
                className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
              >
                <span
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${seta.hue} font-display text-sm font-700 text-white shadow-sm`}
                >
                  {seta.short
                    .replace(' SETA', '')
                    .slice(0, 2)
                    .toUpperCase()}
                </span>
                <div>
                  <div className="font-display text-sm font-700 text-slate-900">
                    {seta.short}
                  </div>
                  <div className="text-[11px] leading-snug text-slate-500">{seta.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training visual */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid overflow-hidden rounded-3xl bg-slate-950 shadow-2xl lg:grid-cols-2">
            <div className="relative flex flex-col justify-center overflow-hidden px-7 py-12 sm:px-12 sm:py-16">
              <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-brand-600/30 blur-3xl" />
              <div className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl" />
              <div className="relative">
                <span className="inline-flex rounded-full border border-brand-300/30 bg-brand-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-200">
                  Learn. Grow. Take the opportunity.
                </span>
                <h2 className="mt-5 font-display text-3xl font-700 tracking-tight text-white sm:text-4xl">
                  Training that connects knowledge to real skills
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
                  Faranang brings learning, experience, coaching, and development together —
                  so your people leave ready to use what they have learned in the workplace.
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {['Knowledge', 'Experience', 'Skills', 'Development'].map((item) => (
                    <span key={item} className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white">
                      {item}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => onNavigate('contact')}
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:bg-accent-400 active:scale-95"
                >
                  Find the right program
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
            <div
              className="min-h-[22rem] bg-cover bg-center lg:min-h-full"
              style={{ backgroundImage: "url('/training-development_2.jpg')" }}
              aria-label="Training and development illustration"
            />
          </div>
        </div>
      </section>

      {/* Two pathways */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-brand-600">
              Who we train
            </span>
            <h2 className="mt-3 font-display text-3xl font-700 tracking-tight text-slate-900 sm:text-4xl">
              Two ways to grow with Faranang
            </h2>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {/* Employees of organizations */}
            <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-50 transition-transform group-hover:scale-150" />
              <div className="relative">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/30">
                  <HardHat className="h-7 w-7" strokeWidth={2} />
                </div>
                <h3 className="mt-6 font-display text-2xl font-700 text-slate-900">
                  For organizations &amp; mines
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  We upskill the employees of mines, construction firms, logistics companies,
                  and government departments — on your site or at our campus. Safety, skills
                  development, and learnerships that keep your workforce compliant and
                  capable.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  {[
                    'Mining safety and skills programs (MQA-aligned)',
                    'Business skills for staff at every level',
                    'Full 12-month learnerships with SETA certification',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Aspiring facilitators */}
            <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent-50 transition-transform group-hover:scale-150" />
              <div className="relative">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-accent-500 text-white shadow-lg shadow-accent-500/30">
                  <UserCog className="h-7 w-7" strokeWidth={2} />
                </div>
                <h3 className="mt-6 font-display text-2xl font-700 text-slate-900">
                  For future facilitators, assessors &amp; moderators
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Want a career in training? Our accredited programs qualify you to facilitate
                  learning, conduct outcomes-based assessments, and moderate — recognized
                  across South Africa.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  {[
                    'Facilitator course (NQF Level 5)',
                    'Assessor programme (NQF Level 6)',
                    'Moderator programme (NQF Level 6)',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-brand-600">
              Our programs
            </span>
            <h2 className="mt-3 font-display text-3xl font-700 tracking-tight text-slate-900 sm:text-4xl">
              SETA-accredited courses for every need
            </h2>
            <p className="mt-4 text-slate-600">
              Every program is aligned to registered unit standards and ends with a
              certificate that employers and SETAs recognize.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((program) => (
              <article
                key={program.title}
                className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-600/5"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <program.icon className="h-6 w-6" strokeWidth={2} />
                </div>
                <h3 className="mt-5 font-display text-lg font-700 text-slate-900">
                  {program.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {program.description}
                </p>
                <div className="mt-5 flex items-center gap-4 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
                    {program.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {program.level}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process band */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="text-sm font-semibold uppercase tracking-widest text-brand-600">
                How it works
              </span>
              <h2 className="mt-3 font-display text-3xl font-700 tracking-tight text-slate-900 sm:text-4xl">
                From enquiry to certificate
              </h2>
              <p className="mt-4 text-slate-600">
                We keep the process simple, whether you're a skills development facilitator
                booking for a mine site or an individual starting a training career.
              </p>
              <ul className="mt-8 space-y-5">
                {[
                  {
                    title: 'Enquire',
                    body: 'Tell us who needs training and what skills gap you are closing.',
                  },
                  {
                    title: 'Plan & schedule',
                    body: 'We match the right accredited program and confirm dates — on your site or ours.',
                  },
                  {
                    title: 'Train & assess',
                    body: 'Accredited facilitators deliver the training; registered assessors conduct assessments.',
                  },
                  {
                    title: 'Certify',
                    body: 'Statements of results and certificates are processed and issued through the relevant SETA.',
                  },
                ].map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-600 text-sm font-700 text-white">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-display font-600 text-slate-900">{step.title}</h3>
                      <p className="mt-1 text-sm text-slate-600">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-brand-100 to-accent-100 blur-2xl opacity-60" />
              <div className="relative grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
                <div className="mb-1 inline-flex w-fit items-center rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-700">
                  Learning that lasts
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { k: '100%', v: 'of programs SETA-accredited' },
                    { k: '380+', v: 'organizations trained to date' },
                    { k: '92%', v: 'first-time assessment pass rate' },
                    { k: '4.9/5', v: 'average learner rating' },
                  ].map((m) => (
                    <div key={m.v} className="rounded-2xl bg-slate-50 p-5">
                      <div className="font-display text-2xl font-800 text-brand-700">{m.k}</div>
                      <p className="mt-1 text-xs leading-snug text-slate-500">{m.v}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-6 text-white">
                  <div className="flex items-center gap-1 text-accent-300">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-brand-50">
                    "Faranang handled our whole workforce's safety training across three
                    shafts — assessments, moderation, and certificates, all on time."
                  </p>
                  <p className="mt-3 text-xs font-medium text-brand-200">
                    — Skills Development Facilitator, Gauteng mine
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-slate-950 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-brand-400">
              In their words
            </span>
            <h2 className="mt-3 font-display text-3xl font-700 tracking-tight text-white sm:text-4xl">
              What our clients and learners say
            </h2>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.name}
                className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur transition-colors hover:border-white/20"
              >
                <Quote className="h-8 w-8 text-brand-400" />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-200">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-6 border-t border-white/10 pt-4">
                  <div className="font-display font-600 text-white">{t.name}</div>
                  <div className="text-xs text-slate-400">{t.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-slate-900 px-8 py-14 text-center shadow-2xl sm:px-16">
            <div className="absolute inset-0 bg-grid opacity-40" />
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl" />
            <div className="relative">
              <h2 className="font-display text-3xl font-700 text-white sm:text-4xl">
                Ready to get your team trained?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-brand-100">
                Tell us what you need — whether it's safety training for a mine site or your
                own path to becoming an accredited facilitator. We'll respond within one
                business day.
              </p>
              <button
                onClick={() => onNavigate('contact')}
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-700 shadow-lg transition-all hover:bg-brand-50 active:scale-95"
              >
                Start your enquiry
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
