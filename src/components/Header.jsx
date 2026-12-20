import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, MessageCircle, GraduationCap } from 'lucide-react';
import Logo from './Logo';
import { getWhatsAppUrl } from '../data/schoolData';

const navLinks = [
  { label: 'Home', fullLabel: 'Home', path: '/' },
  { label: 'About Us', fullLabel: 'About Us', path: '/about' },
  { label: 'Academics', fullLabel: 'Academics', path: '/academics' },
  { label: 'Admissions', fullLabel: 'Admissions', path: '/admissions' },
  { label: 'Infrastructure', fullLabel: 'Infrastructure', path: '/infrastructure' },
  { label: 'Facilities', fullLabel: 'Facilities', path: '/facilities' },
  { label: 'Student Life', fullLabel: 'Student Life', path: '/student-life' },
  { label: 'Events', fullLabel: 'Activities & Events', path: '/events' },
  { label: 'Gallery', fullLabel: 'Gallery', path: '/gallery' },
  { label: 'News', fullLabel: 'News & Updates', path: '/news' },
  { label: 'Parent Corner', fullLabel: 'Parent Corner', path: '/parent-corner' },
  { label: 'Student Corner', fullLabel: 'Student Corner', path: '/student-corner' },
  { label: 'Careers', fullLabel: 'Careers', path: '/careers' },
  { label: 'Contact Us', fullLabel: 'Contact Us', path: '/contact' },
];

function Header({ contact }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const whatsappHref = getWhatsAppUrl(contact?.whatsappNumber);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="bg-[#6A0DAD] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/admissions"
              className="inline-flex items-center gap-1 rounded bg-[#FF8C00] px-2.5 py-0.5 font-semibold text-white hover:bg-[#e67e00]"
            >
              <GraduationCap className="h-3.5 w-3.5" />
              Admission Open
            </Link>
            <Link
              to="/admissions#online-form"
              className="font-medium text-white/95 underline-offset-2 hover:underline"
            >
              Online Admission
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link to="/login/parent" className="hover:text-[#FF8C00]">
              Parent Login
            </Link>
            <span className="text-white/40">|</span>
            <Link to="/login/student" className="hover:text-[#FF8C00]">
              Student Login
            </Link>
            <span className="text-white/40">|</span>
            <Link to="/admin/login" className="hover:text-[#FF8C00]">
              Staff Login
            </Link>
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded bg-green-600 px-2.5 py-0.5 font-medium text-white hover:bg-green-700"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            ) : (
              <Link
                to="/contact"
                className="inline-flex items-center gap-1 rounded bg-green-600 px-2.5 py-0.5 font-medium text-white hover:bg-green-700"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" onClick={() => setMenuOpen(false)} className="min-w-0 flex-1">
          <Logo />
        </Link>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            to="/admissions#online-form"
            className="rounded-md bg-[#FF8C00] px-4 py-2 text-xs font-semibold text-white hover:bg-[#e67e00]"
          >
            Online Admission
          </Link>
          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-green-600 px-3 py-2 text-xs font-semibold text-green-700 hover:bg-green-50"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp Enquiry
            </a>
          ) : (
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 rounded-md border border-green-600 px-3 py-2 text-xs font-semibold text-green-700 hover:bg-green-50"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp Enquiry
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-md border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 xl:hidden"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <nav className="hidden border-t border-slate-200 bg-slate-50 xl:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              title={item.fullLabel}
              className={({ isActive }) =>
                `whitespace-nowrap border-b-2 px-2 py-2.5 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'border-[#2563EB] text-[#2563EB]'
                    : 'border-transparent text-slate-700 hover:text-[#2563EB]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>

      {menuOpen && (
        <nav className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 xl:hidden">
          <div className="grid gap-1 sm:grid-cols-2 md:grid-cols-3">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-medium ${
                    isActive
                      ? 'bg-[#2563EB]/10 text-[#2563EB]'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`
                }
              >
                {item.fullLabel}
              </NavLink>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
            <Link
              to="/admissions#online-form"
              onClick={() => setMenuOpen(false)}
              className="rounded-md bg-[#FF8C00] px-4 py-2 text-xs font-semibold text-white"
            >
              Online Admission
            </Link>
            <Link
              to="/login/parent"
              onClick={() => setMenuOpen(false)}
              className="rounded-md border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700"
            >
              Parent Login
            </Link>
            <Link
              to="/login/student"
              onClick={() => setMenuOpen(false)}
              className="rounded-md border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700"
            >
              Student Login
            </Link>
            <Link
              to="/admin/login"
              onClick={() => setMenuOpen(false)}
              className="rounded-md border border-[#6A0DAD] px-3 py-2 text-xs font-medium text-[#6A0DAD]"
            >
              Staff Login
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;
