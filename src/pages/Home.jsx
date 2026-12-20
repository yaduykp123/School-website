import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Award,
  Users,
  ShieldCheck,
  Monitor,
  Trophy,
  Palette,
  FlaskConical,
  Library,
  MapPin,
  Phone,
  Mail,
  Clock,
  Calendar,
  ArrowRight,
  Star,
} from 'lucide-react';
import api, { getImageUrl } from '../services/api';
import {
  schoolImages,
  academicLevels,
  fallbackEvents,
  fallbackNews,
  fallbackGallery,
  formatDate,
} from '../data/schoolData';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import EnquiryForm from '../components/EnquiryForm';

const whyChooseItems = [
  {
    icon: BookOpen,
    title: 'Balanced Curriculum',
    text: 'Clear academic foundation combined with practical projects and communication skills.',
  },
  {
    icon: Users,
    title: 'Caring Faculty',
    text: 'Experienced teachers who give personal attention in manageable class sizes.',
  },
  {
    icon: Monitor,
    title: 'Smart Classrooms',
    text: 'Digital teaching boards and safe technology that make lessons engaging.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe Campus',
    text: 'CCTV monitoring, trained security staff, medical room, and GPS school buses.',
  },
];

const specialFeatures = [
  'Small student-to-teacher ratio',
  'Dedicated remedial and enrichment sessions',
  'Coding, robotics, and digital literacy labs',
  'Spoken English and communication workshops',
  'Regular parent-teacher progress meetings',
  'Eco-friendly, well-ventilated green campus',
];

const achievements = [
  { value: '99.2%', label: 'Board Exam Pass Rate' },
  { value: '18+', label: 'Inter-School Sports Trophies' },
  { value: '1,200+', label: 'Happy Students' },
  { value: '85+', label: 'Qualified Educators' },
];

const testimonials = [
  {
    name: 'Priya Menon',
    role: 'Parent of Grade 4 Student',
    quote:
      'The teachers are patient and genuinely encourage my daughter to ask questions. She looks forward to school every morning.',
  },
  {
    name: 'Rajesh Sharma',
    role: 'Parent of Grade 9 Student',
    quote:
      'The science labs, sports coaching, and regular updates from the school make us feel involved in our son’s growth.',
  },
  {
    name: 'Anitha Rao',
    role: 'Parent of UKG Student',
    quote:
      'Warm pre-primary classrooms and a very safe transport system. Moving to Raynott was the best decision for our family.',
  },
];

function Home({ contact }) {
  const [events, setEvents] = useState(fallbackEvents);
  const [news, setNews] = useState(fallbackNews);
  const [gallery, setGallery] = useState(fallbackGallery);

  useEffect(() => {
    api
      .get('/events')
      .then((res) => {
        if (res.data?.length) setEvents(res.data.slice(0, 3));
      })
      .catch(() => {});

    api
      .get('/news')
      .then((res) => {
        if (res.data?.length) setNews(res.data.slice(0, 3));
      })
      .catch(() => {});

    api
      .get('/gallery')
      .then((res) => {
        if (res.data?.length) setGallery(res.data.slice(0, 6));
      })
      .catch(() => {});
  }, []);

  return (
    <div>
      {/* 1. Welcome Banner */}
      <section className="relative flex min-h-[460px] items-center overflow-hidden bg-slate-900 sm:min-h-[520px]">
        <img
          src={schoolImages.campus}
          alt="Raynott International School campus"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/65 to-slate-900/20" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl text-white">
            <span className="inline-block rounded-full bg-[#FF8C00] px-3.5 py-1 text-xs font-semibold uppercase tracking-wide">
              Admissions Open 2027-28
            </span>
            <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">
              Welcome to Raynott International School
            </h1>
            <p className="mt-3 text-base font-medium text-amber-200 sm:text-lg">
              Inspiring Young Minds. Building Global Leaders.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
              Where Knowledge Meets Innovation and Every Child Gets an Opportunity to Shine.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/admissions#online-form" variant="primary" className="w-full sm:w-auto">
                Apply for Admission
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/about" variant="blue" className="w-full sm:w-auto">
                Explore Our School
              </Button>
              <Button href="#enquiry-section" variant="outlineWhite" className="w-full sm:w-auto">
                Enquire Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Our School */}
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              align="left"
              label="About Our School"
              title="A Strong Foundation for Lifelong Learning"
            />
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Raynott International School brings together academic excellence, strong character
              values, and modern learning spaces. From Nursery through Grade 12, students grow
              into curious thinkers, confident speakers, and responsible citizens.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              We focus on steady progress, hands-on activities, sports, arts, and close
              partnership with parents so every child discovers their strengths.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/about" variant="blue">
                Read More About Us
              </Button>
              <Button to="/admissions" variant="outline">
                Admission Procedure
              </Button>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl shadow-md">
            <img
              src={schoolImages.classroom}
              alt="Students learning in smart classroom"
              className="h-80 w-full object-cover sm:h-96"
            />
          </div>
        </div>
      </section>

      {/* 3 & 4. Chairman's Message & Principal's Message */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Leadership"
            title="Messages from Our School Leaders"
            subtitle="Guiding students with clarity, care, and high expectations."
          />
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-xl border-t-4 border-[#6A0DAD] bg-white p-7 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">Chairman&apos;s Message</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#6A0DAD]">
                Mr. Vikram Raynott — Founder &amp; Chairman
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Education should prepare children not only for examinations, but for life. When we
                founded Raynott International School, our vision was simple: create a welcoming
                school where strong academics stand alongside kindness, discipline, and curiosity.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                We continually invest in safe infrastructure, teacher development, and student
                wellbeing so families can trust us with their children&apos;s formative years.
              </p>
            </article>

            <article className="rounded-xl border-t-4 border-[#2563EB] bg-white p-7 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">Principal&apos;s Message</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#2563EB]">
                Dr. Meera Nair — Principal
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Every student walks through our gates with unique talents and questions. Our
                teachers encourage active participation in classrooms, laboratories, libraries, and
                playgrounds so learning feels meaningful and joyful.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                We value honest communication with parents and work together to build confident,
                respectful, and independent young learners.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Our School */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Why Choose Us"
            title="Why Parents Choose Raynott"
            subtitle="Thoughtful teaching, modern spaces, and genuine care for every child."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-6 transition-shadow hover:shadow-md"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Academic Programmes */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Academics"
            title="Academic Programmes"
            subtitle="Seamless progression from early childhood to senior secondary education."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {academicLevels.map((level) => (
              <div
                key={level.name}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-[#FF8C00]">
                  {level.grades}
                </span>
                <h3 className="mt-1 text-lg font-bold text-slate-900">{level.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {level.summary}
                </p>
                <Link
                  to="/academics"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  View details
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Special Features */}
      <section className="bg-[#6A0DAD] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">Special Features</h2>
            <p className="mt-2 text-sm text-white/85">
              Practical strengths that support every student day by day.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {specialFeatures.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3 text-sm font-medium"
              >
                <Award className="h-4 w-4 shrink-0 text-[#FF8C00]" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Modern Infrastructure */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Campus"
            title="Modern Infrastructure"
            subtitle="Bright classrooms, practical laboratories, well-stocked libraries, and open grounds."
          />
          <div className="grid gap-6 md:grid-cols-3">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <img
                src={schoolImages.scienceLab}
                alt="School science laboratory"
                className="h-52 w-full object-cover"
              />
              <div className="p-5">
                <div className="flex items-center gap-2 text-[#2563EB]">
                  <FlaskConical className="h-4 w-4" />
                  <h3 className="font-bold text-slate-900">Science &amp; Computer Labs</h3>
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  Well-equipped Physics, Chemistry, Biology, and Computer labs for practical learning.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <img
                src={schoolImages.library}
                alt="School library"
                className="h-52 w-full object-cover"
              />
              <div className="p-5">
                <div className="flex items-center gap-2 text-[#6A0DAD]">
                  <Library className="h-4 w-4" />
                  <h3 className="font-bold text-slate-900">Central Library</h3>
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  Thousands of books, periodicals, quiet reading corners, and digital resources.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <img
                src={schoolImages.classroom}
                alt="Smart classroom"
                className="h-52 w-full object-cover"
              />
              <div className="p-5">
                <div className="flex items-center gap-2 text-[#FF8C00]">
                  <Monitor className="h-4 w-4" />
                  <h3 className="font-bold text-slate-900">Smart Classrooms</h3>
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  Spacious, sunlit classrooms with interactive boards supporting clear visual learning.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Button to="/infrastructure" variant="outline">
              Explore Full Infrastructure
            </Button>
          </div>
        </div>
      </section>

      {/* 9 & 10. Beyond Classroom Learning & Sports and Activities */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="overflow-hidden rounded-xl shadow-md">
            <img
              src={schoolImages.sports}
              alt="Students playing sports on school ground"
              className="h-80 w-full object-cover sm:h-96"
            />
          </div>
          <div>
            <SectionHeading
              align="left"
              label="Beyond Classroom Learning"
              title="Sports, Clubs &amp; Creative Activities"
            />
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Learning continues well beyond textbooks. Students build resilience, teamwork, and
              creativity through structured sports coaching, cultural festivals, and active clubs.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <Trophy className="mb-2 h-5 w-5 text-[#FF8C00]" />
                <h4 className="font-semibold text-slate-900">Sports &amp; Athletics</h4>
                <p className="mt-1 text-xs text-slate-600">
                  Football, basketball, athletics, cricket, yoga, and indoor games.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <Palette className="mb-2 h-5 w-5 text-[#6A0DAD]" />
                <h4 className="font-semibold text-slate-900">Arts &amp; Clubs</h4>
                <p className="mt-1 text-xs text-slate-600">
                  Music, dance, drama, debate, robotics, eco club, and literary society.
                </p>
              </div>
            </div>
            <div className="mt-6">
              <Button to="/student-life" variant="blue">
                Explore Student Life
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Latest News and Events */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Latest Updates"
            title="News &amp; Upcoming Events"
            subtitle="Stay informed with school announcements, achievements, and campus schedules."
          />
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900">Latest News</h3>
                <Link to="/news" className="text-sm font-medium text-[#2563EB] hover:underline">
                  View all
                </Link>
              </div>
              <div className="space-y-4">
                {news.map((item) => (
                  <div
                    key={item._id}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded bg-[#2563EB]/10 px-2 py-0.5 font-semibold text-[#2563EB]">
                        {item.type}
                      </span>
                      <span className="text-slate-500">{formatDate(item.date)}</span>
                    </div>
                    <h4 className="mt-2 font-bold text-slate-900">{item.title}</h4>
                    <p className="mt-1 text-sm text-slate-600">{item.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900">School Events</h3>
                <Link to="/events" className="text-sm font-medium text-[#2563EB] hover:underline">
                  View all
                </Link>
              </div>
              <div className="space-y-4">
                {events.map((ev) => (
                  <div
                    key={ev._id}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded bg-[#FF8C00]/15 px-2 py-0.5 font-semibold text-[#c2410c]">
                        {ev.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <Calendar className="h-3 w-3" />
                        {formatDate(ev.date)}
                      </span>
                    </div>
                    <h4 className="mt-2 font-bold text-slate-900">{ev.title}</h4>
                    <p className="mt-1 text-sm text-slate-600">{ev.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Student Achievements */}
      <section className="bg-[#2563EB] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">Student Achievements</h2>
            <p className="mt-2 text-sm text-white/85">
              Celebrating consistent effort in academics, sports, and community projects.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {achievements.map((stat) => (
              <div key={stat.label} className="rounded-xl bg-white/10 p-6 text-center">
                <div className="text-3xl font-extrabold text-[#FFD28D]">{stat.value}</div>
                <div className="mt-1 text-sm text-white/90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Parent Testimonials */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Testimonials"
            title="What Parents Say"
            subtitle="Honest feedback from families who trust Raynott International School."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-3 flex gap-1 text-[#FF8C00]">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-slate-600">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-5 border-t border-slate-100 pt-3">
                  <div className="font-semibold text-slate-900">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Admission Enquiry Form */}
      <section id="enquiry-section" className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
          <div className="lg:col-span-2">
            <SectionHeading
              align="left"
              label="Admissions 2027-28"
              title="Have a Question About Admissions?"
            />
            <p className="text-sm leading-relaxed text-slate-600">
              Fill out this quick enquiry form and our admissions office will contact you with
              seat availability, fee details, and campus tour timings.
            </p>
            <div className="mt-6 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm">
              <div className="flex items-center gap-2.5 text-slate-700">
                <Phone className="h-4 w-4 text-[#FF8C00]" />
                <span>{contact?.admissionsPhone}</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700">
                <Mail className="h-4 w-4 text-[#FF8C00]" />
                <span>{contact?.admissionsEmail}</span>
              </div>
              <div className="flex items-start gap-2.5 text-slate-700">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8C00]" />
                <span>{contact?.officeHours}</span>
              </div>
            </div>
            <div className="mt-6">
              <Button to="/admissions#online-form" variant="violet">
                Go to Full Online Admission Form
              </Button>
            </div>
          </div>

          <div className="lg:col-span-3">
            <EnquiryForm
              type="Admission"
              title="Quick Admission Enquiry"
              subtitle="Our counsellor will respond within one working day."
              showClassField
            />
          </div>
        </div>
      </section>

      {/* 15. School Gallery */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Gallery"
            title="Life Around Our Campus"
            subtitle="Snapshots from classrooms, laboratories, events, and sports activities."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((photo) => (
              <div
                key={photo._id}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                <img
                  src={getImageUrl(photo.imageUrl)}
                  alt={photo.title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = schoolImages.campus;
                  }}
                  className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-sm font-medium text-slate-800">{photo.title}</span>
                  <span className="text-xs text-slate-500">{photo.category}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button to="/gallery" variant="outline">
              View Full Gallery
            </Button>
          </div>
        </div>
      </section>

      {/* 16. Contact Information */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-8 md:grid-cols-3">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-[#2563EB]/10 p-2.5 text-[#2563EB]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Campus Address</h3>
                <p className="mt-1 text-sm text-slate-600">{contact?.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-[#FF8C00]/15 p-2.5 text-[#FF8C00]">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Phone</h3>
                <p className="mt-1 text-sm text-slate-600">{contact?.phone}</p>
                <p className="text-xs text-slate-500">Admissions: {contact?.admissionsPhone}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-[#6A0DAD]/10 p-2.5 text-[#6A0DAD]">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Email</h3>
                <p className="mt-1 text-sm text-slate-600">{contact?.email}</p>
                <p className="text-xs text-slate-500">{contact?.officeHours}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
