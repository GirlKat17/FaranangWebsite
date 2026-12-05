import { GraduationCap, BadgeCheck, Mail, Phone, MapPin, Linkedin, Twitter, Youtube } from 'lucide-react';
import { TABS, COMPANY, type TabId } from '@/data';

type Props = {
  onNavigate: (tab: TabId) => void;
};

export default function Footer({ onNavigate }: Props) {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
                <GraduationCap className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <span className="font-display text-lg font-700 text-white">Faranang</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Business and Training Solutions. Accredited with all the SETAs — delivering
              quality, recognized training to South African workplaces.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <BadgeCheck className="h-4 w-4" />
              Accredited with all the SETAs
            </div>
            <div className="mt-5 flex gap-2">
              {[Linkedin, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 text-slate-300 transition-colors hover:bg-brand-600 hover:text-white"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-600 uppercase tracking-wider text-white">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {TABS.map((tab) => (
                <li key={tab.id}>
                  <button
                    onClick={() => onNavigate(tab.id)}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {tab.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-600 uppercase tracking-wider text-white">
              Programs
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>Facilitator Development</li>
              <li>Assessor Programme</li>
              <li>Moderator Programme</li>
              <li>Mining Skills &amp; Safety</li>
              <li>Learnerships &amp; Skills Programmes</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-600 uppercase tracking-wider text-white">
              Get in touch
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-400" />
                <span>{COMPANY.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-400" />
                <span>{COMPANY.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY.fullName}. All rights reserved.
          </p>
          <p>Accredited training for every South African workplace.</p>
        </div>
      </div>
    </footer>
  );
}
