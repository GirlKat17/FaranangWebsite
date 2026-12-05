import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowRight,
  Send,
  Building2,
  User,
} from 'lucide-react';
import { PROGRAM_OPTIONS, TEAM_SIZES, ENQUIRY_TYPES, COMPANY } from '@/data';

type Props = { onNavigate: (tab: 'home' | 'about' | 'gallery' | 'contact') => void };

export default function Contact({ onNavigate }: Props) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    enquiryType: ENQUIRY_TYPES[0].id,
    program: PROGRAM_OPTIONS[0],
    teamSize: TEAM_SIZES[0],
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const update = (field: keyof typeof form, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: '' }));
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = 'Please tell us your name.';
    if (!form.email.trim()) {
      next.email = 'An email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'That email looks off — please double-check it.';
    }
    if (!form.message.trim()) next.message = 'A few words about your goals helps us a lot.';
    return next;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute -top-20 right-10 h-72 w-72 rounded-full bg-brand-600/25 blur-3xl" />
        <div className="absolute -bottom-20 left-10 h-72 w-72 rounded-full bg-accent-500/15 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand-300">
            Contact us
          </span>
          <h1 className="mt-4 font-display text-4xl font-800 leading-tight tracking-tight text-white text-balance sm:text-5xl">
            Let's get your training started
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            Whether you need training for a whole workforce or you're starting your own career
            as a facilitator — send us a message. We reply within one business day.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-5">
            {/* Contact info */}
            <div className="lg:col-span-2">
              <h2 className="font-display text-2xl font-700 text-slate-900">
                Reach us directly
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Prefer to talk first? Use any of the channels below.
              </p>

              <ul className="mt-8 space-y-5">
                {[
                  {
                    icon: Mail,
                    label: 'Email',
                    value: COMPANY.email,
                    hint: 'We reply within one business day.',
                  },
                  {
                    icon: Phone,
                    label: 'Phone',
                    value: COMPANY.phone,
                    hint: 'Mon–Fri, 08:00–16:30.',
                  },
                  {
                    icon: MapPin,
                    label: 'Office & training campus',
                    value: COMPANY.address,
                    hint: 'Training also delivered on client sites nationwide.',
                  },
                  {
                    icon: Clock,
                    label: 'Response time',
                    value: 'Under 24 hours',
                    hint: 'Quotes and SETA guidance included.',
                  },
                ].map((item) => (
                  <li
                    key={item.label}
                    className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-brand-200"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {item.label}
                      </div>
                      <div className="mt-0.5 font-display font-600 text-slate-900">
                        {item.value}
                      </div>
                      <div className="text-xs text-slate-500">{item.hint}</div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl bg-gradient-to-br from-brand-700 to-slate-900 p-6 text-white">
                <h3 className="font-display font-600">Not sure where to start?</h3>
                <p className="mt-2 text-sm text-brand-100">
                  Send us your skills development plan or just a question — we'll point you to
                  the right accredited program and SETA.
                </p>
                <a
                  href={`mailto:${COMPANY.email}?subject=Training%20enquiry`}
                  className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white"
                >
                  Email our team
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            {/* Form / success */}
            <div className="lg:col-span-3">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-up">
                    <div className="grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h2 className="mt-6 font-display text-2xl font-700 text-slate-900">
                      Thanks, {form.name.split(' ')[0] || 'there'}!
                    </h2>
                    <p className="mt-3 max-w-md text-sm text-slate-600">
                      Your enquiry is with our team. We'll get back to you at{' '}
                      <span className="font-medium text-slate-800">{form.email}</span> within
                      one business day.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: '',
                          email: '',
                          phone: '',
                          organization: '',
                          enquiryType: ENQUIRY_TYPES[0].id,
                          program: PROGRAM_OPTIONS[0],
                          teamSize: TEAM_SIZES[0],
                          message: '',
                        });
                      }}
                      className="mt-8 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="font-display text-2xl font-700 text-slate-900">
                      Tell us what you need
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">
                      Fields marked with <span className="text-rose-600">*</span> are required.
                    </p>

                    <form onSubmit={onSubmit} className="mt-7 space-y-5" noValidate>
                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-700">
                          I'm enquiring as... <span className="text-rose-600">*</span>
                        </label>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {ENQUIRY_TYPES.map((type) => {
                            const selected = form.enquiryType === type.id;
                            return (
                              <button
                                key={type.id}
                                type="button"
                                onClick={() => update('enquiryType', type.id)}
                                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-all ${
                                  selected
                                    ? 'border-brand-500 bg-brand-50 ring-2 ring-brand-500/20'
                                    : 'border-slate-300 bg-white hover:border-brand-300'
                                }`}
                              >
                                <span
                                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${
                                    selected
                                      ? 'bg-brand-600 text-white'
                                      : 'bg-slate-100 text-slate-500'
                                  }`}
                                >
                                  {type.id === 'organization' ? (
                                    <Building2 className="h-4 w-4" />
                                  ) : (
                                    <User className="h-4 w-4" />
                                  )}
                                </span>
                                <span>
                                  <span className="block text-sm font-600 text-slate-900">
                                    {type.label}
                                  </span>
                                  <span className="block text-xs text-slate-500">
                                    {type.hint}
                                  </span>
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field
                          label="Full name"
                          required
                          error={errors.name}
                          value={form.name}
                          onChange={(v) => update('name', v)}
                          placeholder="Your name"
                        />
                        <Field
                          label="Email"
                          required
                          type="email"
                          error={errors.email}
                          value={form.email}
                          onChange={(v) => update('email', v)}
                          placeholder="you@example.co.za"
                        />
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field
                          label="Phone number"
                          value={form.phone}
                          onChange={(v) => update('phone', v)}
                          placeholder="e.g. 082 123 4567 (optional)"
                        />
                        {form.enquiryType === 'organization' && (
                          <Field
                            label="Organization / mine"
                            value={form.organization}
                            onChange={(v) => update('organization', v)}
                            placeholder="Company name (optional)"
                          />
                        )}
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label className="mb-1.5 block text-sm font-medium text-slate-700">
                            Program of interest
                          </label>
                          <select
                            value={form.program}
                            onChange={(e) => update('program', e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                          >
                            {PROGRAM_OPTIONS.map((p) => (
                              <option key={p} value={p}>
                                {p}
                              </option>
                            ))}
                          </select>
                        </div>
                        {form.enquiryType === 'organization' ? (
                          <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-700">
                              Number of employees to train
                            </label>
                            <div className="flex flex-wrap gap-2">
                              {TEAM_SIZES.map((size) => (
                                <button
                                  key={size}
                                  type="button"
                                  onClick={() => update('teamSize', size)}
                                  className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${
                                    form.teamSize === size
                                      ? 'bg-brand-600 text-white shadow-sm'
                                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                  }`}
                                >
                                  {size}
                                </button>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-end">
                            <p className="rounded-xl bg-brand-50 px-4 py-2.5 text-xs leading-relaxed text-brand-800">
                              Individuals welcome — no group needed. Ask us about upcoming
                              public course dates.
                            </p>
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-700">
                          How can we help? <span className="text-rose-600">*</span>
                        </label>
                        <textarea
                          value={form.message}
                          onChange={(e) => update('message', e.target.value)}
                          rows={5}
                          placeholder="Tell us about your training needs, timelines, or the SETA you fall under."
                          className={`w-full resize-none rounded-xl border bg-white px-4 py-3 text-sm text-slate-800 outline-none transition-colors focus:ring-2 ${
                            errors.message
                              ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                              : 'border-slate-300 focus:border-brand-500 focus:ring-brand-500/20'
                          }`}
                        />
                        {errors.message && (
                          <p className="mt-1.5 text-xs text-rose-600">{errors.message}</p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-brand-600/30 transition-all hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/40 active:scale-[0.98] sm:w-auto"
                      >
                        Send enquiry
                        <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location block */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
            <div
              className="absolute inset-0 bg-grid opacity-100"
              style={{ backgroundSize: '32px 32px' }}
            />
            <div className="relative grid place-items-center px-6 py-20 text-center">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-brand-600 text-white shadow-lg shadow-brand-600/40 animate-float">
                <MapPin className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-display text-xl font-700 text-slate-900">
                {COMPANY.address}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Visit our campus, or we come to your site anywhere in South Africa.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

type FieldProps = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  error?: string;
};

function Field({ label, value, onChange, placeholder, type = 'text', required, error }: FieldProps) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-700">
        {label} {required && <span className="text-rose-600">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition-colors focus:ring-2 ${
          error
            ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
            : 'border-slate-300 focus:border-brand-500 focus:ring-brand-500/20'
        }`}
      />
      {error && <p className="mt-1.5 text-xs text-rose-600">{error}</p>}
    </div>
  );
}
