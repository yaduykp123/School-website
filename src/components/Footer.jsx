import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { getWhatsAppUrl } from '../data/schoolData';

const currentYear = new Date().getFullYear();

function Footer({ contact }) {
  const whatsappHref = getWhatsAppUrl(contact?.whatsappNumber);

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo dark />
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Where Knowledge Meets Innovation and Every Child Gets an Opportunity to Shine.
            </p>
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-md bg-green-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-green-700"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Enquiry
              </a>
            ) : (
              <Link
                to="/contact"
                className="mt-4 inline-flex items-center gap-2 rounded-md bg-green-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-green-700"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Enquiry
              </Link>
            )}
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-[#FF8C00]">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#FF8C00]">About Us</Link></li>
              <li><Link to="/academics" className="hover:text-[#FF8C00]">Academics</Link></li>
              <li><Link to="/admissions" className="hover:text-[#FF8C00]">Admissions</Link></li>
              <li><Link to="/infrastructure" className="hover:text-[#FF8C00]">Infrastructure</Link></li>
              <li><Link to="/facilities" className="hover:text-[#FF8C00]">Facilities</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Campus & Portals
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/student-life" className="hover:text-[#FF8C00]">Student Life</Link></li>
              <li><Link to="/events" className="hover:text-[#FF8C00]">Activities & Events</Link></li>
              <li><Link to="/gallery" className="hover:text-[#FF8C00]">Gallery</Link></li>
              <li><Link to="/news" className="hover:text-[#FF8C00]">News & Updates</Link></li>
              <li><Link to="/careers" className="hover:text-[#FF8C00]">Careers</Link></li>
              <li><Link to="/admin/login" className="hover:text-[#FF8C00]">Admin / Staff Login</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8C00]" />
                <span>{contact?.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#FF8C00]" />
                <span>{contact?.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#FF8C00]" />
                <span>{contact?.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8C00]" />
                <span>{contact?.officeHours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-400">
        © {currentYear} RAYNOTT INTERNATIONAL SCHOOL. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
