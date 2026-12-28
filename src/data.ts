import contractsShot from './assets/mubrram/en-contracts.webp';
import invoicesShot from './assets/mubrram/en-invoices.webp';
import quotationShot from './assets/mubrram/en-quotation.webp';

export const stats = [
  { value: '5+', label: 'Years in Mobile' },
  { value: '5+', label: 'Enterprise Apps' },
  { value: '2', label: 'Open Source Packages' },
];

export const meta = {
  name: 'Ali Alawami',
  title: 'Senior Flutter & iOS Developer',
  location: 'Eastern Province, Saudi Arabia',
  email: 'aliawami@proton.me',
  linkedin: 'https://www.linkedin.com/in/ali-awami/',
  github: 'https://github.com/aliawami',
  summary:
    'I build Flutter and iOS apps from first design to App Store release. Five years of enterprise delivery through Tech Mahindra and SBM, and now my own app, Mubrram.',
};

export const tools = ['Git', 'GitHub', 'Xcode', 'Android Studio'];

export const experience = [
  {
    role: 'Mobile Application Developer / Project Lead',
    company: 'Tech Mahindra',
    location: 'Eastern, Saudi Arabia',
    period: 'Feb 2025 – Jan 2026',
    projects: [
      {
        name: 'D-Link Project — Confidential Client',
        bullets: [
          'Reduced the application from 10 screens to 8 by consolidating redundant flows, while introducing Riverpod, go_router, and the Repository pattern — improving API integration, app speed, and security in the process.',
          'Led cross-platform development across iOS and Android, enforcing architectural standards that accelerated the team\'s delivery cycles and reduced post-launch defect rates.',
          'Implemented application security and localization requirements aligned with client protocols, ensuring compliance across all delivered builds.',
        ],
      },
    ],
  },
  {
    role: 'Mobile Application Developer',
    company: 'Saudi Business Machines (SBM)',
    location: 'Al Khobar, Saudi Arabia',
    period: 'Nov 2023 – Feb 2025',
    projects: [
      {
        name: 'WSAM Project — Confidential Client · 2023–2024',
        bullets: [
          'Led the migration of a critical Android application to Flutter, delivering all project milestones on schedule while improving application performance, scalability, and long-term maintainability.',
          'Implemented and adapted a UX/UI-led interface redesign in collaboration with the design team, refining screens and interface elements during development while improving app performance and notification handling.',
          'Built a companion web application integrating RFID hardware for asset and equipment tracking, extending the platform beyond mobile.',
          'Produced comprehensive project documentation that streamlined client onboarding and established a foundation for sustainable post-launch support.',
        ],
      },
      {
        name: 'CIDE Project (UI/UX) — Confidential Client · Dec 2024–Feb 2025',
        bullets: [
          'Conducted UX research and led the interface design for a web application, optimizing user flows and interaction patterns to improve usability and satisfaction.',
        ],
      },
    ],
  },
  {
    role: 'Mobile Application Developer / Project Lead',
    company: 'Tech Mahindra',
    location: 'Eastern, Saudi Arabia',
    period: 'Oct 2020 – Oct 2023',
    projects: [
      {
        name: 'Supplier Compliance Project — Confidential Client · 2021–2023',
        bullets: [
          'Scoped and delivered an initial 3-screen Flutter build that grew to 20 screens as client requirements expanded after early results; applied DRY and SOLID principles with adaptive per-device-orientation layouts to absorb the 6x scope growth without bloating the codebase.',
          'Drove continuous improvement initiatives that shortened development cycles and reduced costs, strengthening client retention on a high-profile account.',
        ],
      },
      {
        name: 'Maritime Logistics Project — Confidential Client · 2020–2022',
        bullets: [
          'Entered the project as an iOS developer and transitioned to Android mid-engagement at the client\'s request, learning the platform under live project conditions and delivering successfully.',
          'Built data-driven mobile solutions connected to SQL and NoSQL databases, enabling real-time analytics and enhanced reporting capabilities for logistics operations.',
        ],
      },
    ],
  },
  {
    role: 'Earlier Career',
    company: 'Teleperformance & Energy Sector',
    location: 'Saudi Arabia',
    period: '2013 – 2020',
    projects: [
      {
        name: '',
        bullets: [
          'IT Analyst and client-facing roles in the energy sector — building technical communication, client management, and analytical foundations that support enterprise mobile delivery.',
        ],
      },
    ],
  },
];

export interface BuildTimelineNode {
  id: string;
  name: string;
  nameAr?: string;
  status: 'shipped' | 'in_review' | 'launched' | 'next';
  date?: string;
  tagline?: string;
  problem?: string;
  solution?: string;
  usedBy?: string;
  description?: string;
  stack?: string[];
  link?: string;
  site?: string;
  screenshots?: { src: string; alt: string }[];
  note?: string;
}

export const buildTimeline: BuildTimelineNode[] = [
  {
    id: 'mubrram',
    name: 'Mubrram',
    nameAr: 'مُبرم',
    status: 'launched' as const,
    date: '2026',
    tagline: 'Freelancer contract & invoice management — Arabic-first, Saudi market',
    description:
      'An Arabic-first contract and invoice management app for Saudi freelancers, with ZATCA-compliant invoicing when a tax number is added. Live on the App Store.',
    stack: ['Flutter', 'Supabase', 'PostgreSQL', 'go_router', 'hooks_riverpod', 'saudi_verify'],
    link: 'https://apps.apple.com/sa/app/%D9%85-%D8%A8%D8%B1%D9%85/id6772779462',
    site: 'https://mubrram.app/en/',
    screenshots: [
      { src: contractsShot, alt: 'Mubrram contracts list showing sent, accepted, draft and completed contracts' },
      { src: invoicesShot, alt: 'Mubrram invoices list with paid, sent and cancelled invoices in riyals' },
      { src: quotationShot, alt: 'Mubrram quotation screen with buttons to issue an invoice or start a contract' },
    ],
  },
  {
    id: 'flutter_security_detection',
    name: 'flutter_security_detection',
    status: 'shipped' as const,
    date: 'Apr 2026',
    tagline: 'Flutter package · Published on pub.dev',
    problem:
      'Flutter apps handling sensitive data — contracts, invoices, financial records — have no built-in way to know if they\'re running on a compromised device before trusting it with that data.',
    solution:
      'flutter_security_detection checks for jailbreak/root, Frida instrumentation, emulators, hook frameworks, and debuggers before the app functions — through a gate widget that works with any router, plus checks that repeat while the app runs.',
    usedBy: 'Built for apps like Mubrram that handle financial data and can\'t risk running on a compromised device.',
    stack: ['Flutter', 'iOS', 'Android'],
    link: 'https://pub.dev/packages/flutter_security_detection',
  },
  {
    id: 'saudi_verify',
    name: 'saudi_verify',
    status: 'shipped' as const,
    date: 'May 2026',
    tagline: 'Dart package · Published on pub.dev',
    problem: 'Every Saudi app reinvents ID, IBAN, and ZATCA validation — usually badly, and usually more than once.',
    solution:
      'One tested package for it: National ID/Iqama, mobile with carrier detection, IBAN, and ZATCA-format VAT — published, versioned, and independently checkable on pub.dev.',
    usedBy: 'Mubrram itself, for IBAN and VAT validation.',
    stack: ['Dart', 'Dart 3 Sealed Classes'],
    link: 'https://pub.dev/packages/saudi_verify',
  },
  {
    id: 'next',
    name: 'Next',
    status: 'next' as const,
    note: 'What\'s next hasn\'t earned a spot here yet. This list only grows when something ships.',
  },
];

export const featuredCertification = {
  name: 'Generative AI for Software Developers Specialization',
  issuer: 'IBM / Coursera',
  year: '2025–2026',
};

export const otherCertificationsSummary =
  '+ 8 additional certifications in Swift, Flutter architecture, and software design patterns — LinkedIn Learning, Udacity, Udemy (2019–2023)';

export const education = [
  {
    degree: 'Bachelor of Science in Computer Science',
    school: 'University of Nebraska at Omaha',
    location: 'USA',
    year: '2012',
  },
  {
    degree: "Associate's Degree in Computer Programming",
    school: 'College of Telecommunication and Information',
    location: 'Saudi Arabia',
    year: '2005',
  },
];
