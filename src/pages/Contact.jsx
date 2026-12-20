import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import EnquiryForm from '../components/EnquiryForm';
import { getWhatsAppUrl } from '../data/schoolData';

function Contact({ contact }) {
  const whatsappHref = getWhatsAppUrl(
    contact?.whatsappNumber,
    'Hello Raynott International School, I have an enquiry.'
  );

  return (
    <div>
      <PageBanner
        title="Contact Us"
        subtitle="We are happy to help with admissions, campus visits, and general questions."
        accent="violet"
      />

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
          <div className="space-y-5 lg:col-span-2">
            <h2 className="text-2xl font-bold text-slate-900">Get in Touch</h2>
            <p className="text-sm text-slate-600">
              Reach out by phone, email, WhatsApp, or visit our campus office during working hours.
            </p>

            <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF8C00]" />
                <div>
                  <div className="font-semibold text-slate-900">School Address</div>
                  <div className="text-slate-600">{contact?.address}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
                <div>
                  <div className="font-semibold text-slate-900">Phone Number</div>
                  <div className="text-slate-600">{contact?.phone}</div>
                  <div className="text-xs text-slate-500">
                    Admissions: {contact?.admissionsPhone}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#6A0DAD]" />
                <div>
                  <div className="font-semibold text-slate-900">Email Address</div>
                  <div className="text-slate-600">{contact?.email}</div>
                  <div className="text-xs text-slate-500">
                    Admissions: {contact?.admissionsEmail}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#FF8C00]" />
                <div>
                  <div className="font-semibold text-slate-900">Office Hours</div>
                  <div className="text-slate-600">{contact?.officeHours}</div>
                </div>
              </div>
            </div>

            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            )}
          </div>

          <div className="lg:col-span-3">
            <EnquiryForm
              type="Contact"
              title="Send Us a Message"
              subtitle="Fill in the form below and our office will reply promptly."
            />
          </div>
        </div>
      </section>

      {contact?.mapEmbedUrl && (
        <section className="bg-slate-50 pb-16 pt-4">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-4 text-xl font-bold text-slate-900">Find Us on Google Maps</h2>
            <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
              <iframe
                title="Raynott International School Map"
                src={contact.mapEmbedUrl}
                className="h-80 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default Contact;
