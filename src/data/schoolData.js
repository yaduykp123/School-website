import campusHero from '../assets/campus-hero.jpg';
import classroomImg from '../assets/classroom.jpg';
import scienceLabImg from '../assets/science-lab.jpg';
import sportsDayImg from '../assets/sports-day.jpg';
import libraryImg from '../assets/library.jpg';

export const schoolImages = {
  campus: campusHero,
  classroom: classroomImg,
  scienceLab: scienceLabImg,
  sports: sportsDayImg,
  library: libraryImg,
};

export const defaultContact = {
  schoolName: 'RAYNOTT INTERNATIONAL SCHOOL',
  address: '',
  phone: '',
  admissionsPhone: '',
  email: '',
  admissionsEmail: '',
  whatsappNumber: '',
  officeHours: '',
  mapEmbedUrl: '',
};

export const academicLevels = [
  {
    name: 'Pre-Primary Education',
    grades: 'Nursery, LKG & UKG',
    age: '3 to 5 Years',
    summary:
      'Play-based early learning focused on curiosity, language basics, motor skills, music, and social confidence.',
    subjects: ['Early Phonics', 'Number Concepts', 'Stories & Rhymes', 'Art & Craft', 'Play & Movement'],
  },
  {
    name: 'Primary Education',
    grades: 'Grades 1 to 5',
    age: '6 to 10 Years',
    summary:
      'Strong foundation in reading, writing, mathematics, science, and values through activity-based lessons.',
    subjects: ['English', 'Mathematics', 'Environmental Science', 'Second Language', 'Computer Basics', 'Visual Arts'],
  },
  {
    name: 'Middle School',
    grades: 'Grades 6 to 8',
    age: '11 to 13 Years',
    summary:
      'Conceptual learning that encourages questioning, science labs, group projects, and digital literacy.',
    subjects: ['English', 'Mathematics', 'Science', 'Social Studies', 'Second & Third Language', 'Coding & Robotics'],
  },
  {
    name: 'Secondary Education',
    grades: 'Grades 9 & 10',
    age: '14 to 15 Years',
    summary:
      'Structured board preparation combined with practical lab work, regular assessments, and career guidance.',
    subjects: ['English', 'Mathematics', 'Physics, Chemistry & Biology', 'Social Science', 'Computer Applications'],
  },
  {
    name: 'Senior Secondary Education',
    grades: 'Grades 11 & 12',
    age: '16 to 17 Years',
    summary:
      'Specialised Science, Commerce, and Humanities streams preparing students for universities and future careers.',
    subjects: ['Physics / Chemistry / Maths / Bio', 'Accountancy / Economics / Business', 'History / Political Science / Psychology', 'English Core'],
  },
];

export const fallbackEvents = [
  {
    _id: 'sample-ev-1',
    title: 'Annual Sports Day 2027',
    category: 'Sports',
    date: '2027-01-22',
    location: 'Main Athletics Ground',
    description:
      'Track and field events, house marches, relay races, and prize distribution celebrating fitness and teamwork.',
    imageUrl: sportsDayImg,
  },
  {
    _id: 'sample-ev-2',
    title: 'Science & Innovation Expo',
    category: 'Academic',
    date: '2027-02-12',
    location: 'School Auditorium & Labs',
    description:
      'Students from Grades 5 to 12 present working models, robotics prototypes, and sustainability experiments.',
    imageUrl: scienceLabImg,
  },
  {
    _id: 'sample-ev-3',
    title: 'Harmony Cultural Fest',
    category: 'Cultural',
    date: '2027-02-28',
    location: 'Open Air Amphitheatre',
    description:
      'An evening of music, dance, drama, and art exhibitions showcasing student talent across every grade.',
    imageUrl: campusHero,
  },
];

export const fallbackNews = [
  {
    _id: 'sample-nw-1',
    title: 'Admissions Open for Academic Year 2027-28',
    type: 'Announcement',
    date: '2026-12-10',
    summary:
      'Online and campus admission applications are now open for Nursery through Grade 12.',
  },
  {
    _id: 'sample-nw-2',
    title: 'Students Win Regional Robotics Challenge',
    type: 'News',
    date: '2026-12-04',
    summary:
      'Our Grade 9 robotics club secured first place at the Inter-School STEM Championship.',
  },
  {
    _id: 'sample-nw-3',
    title: 'Parent-Teacher Interaction Schedule',
    type: 'Notice',
    date: '2026-12-18',
    summary:
      'Term II parent-teacher meetings will be held on Saturday, January 16 from 9:00 AM to 1:00 PM.',
  },
];

export const fallbackGallery = [
  { _id: 'gal-1', title: 'Main School Campus', category: 'School', imageUrl: campusHero },
  { _id: 'gal-2', title: 'Smart Classroom Session', category: 'Classroom', imageUrl: classroomImg },
  { _id: 'gal-3', title: 'Science Laboratory', category: 'Classroom', imageUrl: scienceLabImg },
  { _id: 'gal-4', title: 'Annual Sports Ground', category: 'Sports', imageUrl: sportsDayImg },
  { _id: 'gal-5', title: 'Reading & Resource Library', category: 'School', imageUrl: libraryImg },
  { _id: 'gal-6', title: 'Inter-House Athletics', category: 'Events', imageUrl: sportsDayImg },
];

export const classOptions = [
  'Nursery',
  'LKG',
  'UKG',
  'Grade 1',
  'Grade 2',
  'Grade 3',
  'Grade 4',
  'Grade 5',
  'Grade 6',
  'Grade 7',
  'Grade 8',
  'Grade 9',
  'Grade 10',
  'Grade 11 - Science',
  'Grade 11 - Commerce',
  'Grade 11 - Humanities',
  'Grade 12 - Science',
  'Grade 12 - Commerce',
  'Grade 12 - Humanities',
];

export function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function getWhatsAppUrl(number, message = 'Hello Raynott International School, I would like to enquire about admissions.') {
  const digits = String(number || '').replace(/\D/g, '');
  if (!digits) return '';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
