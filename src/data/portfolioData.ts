export type Locale = 'en' | 'id';

export interface ExperienceProject {
  id: string;
  name: string;
  context: string;
  highlights: string[];
  stack: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  legalName?: string;
  logo?: string;
  logoAlt?: string;
  logoBg?: 'light' | 'dark';
  monogram: string;
  role: string;
  period: string;
  engagement: string;
  summary: string;
  highlights?: string[];
  projects?: ExperienceProject[];
  stack: string[];
}

export interface WorkItem {
  id: string;
  title: string;
  organization: string;
  category: 'Production' | 'Personal';
  role: string;
  year: string;
  summary: string;
  problem: string;
  outcomes: string[];
  stack: string[];
  logo?: string;
  logoAlt?: string;
  logoBg?: 'light' | 'dark';
  logoWide?: boolean;
  externalUrl?: string;
  externalLabel?: string;
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  credentialId: string;
  url: string;
  track: 'Android' | 'Flutter' | 'iOS' | 'Design';
}

export interface UILabels {
  skipToContent: string;
  nav: {
    experience: string;
    work: string;
    capabilities: string;
    contact: string;
    resume: string;
    openFullResume: string;
    menu: string;
    close: string;
    switchToDark: string;
    switchToLight: string;
    switchLanguage: string;
  };
  hero: {
    viewWork: string;
    readCv: string;
    currentlyAt: string;
    currentCompany: string;
    currentRole: string;
  };
  experience: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    tablistLabel: string;
  };
  work: {
    eyebrow: string;
    heading: string;
    filterLabel: string;
    filters: Record<'All' | 'Production' | 'Personal', string>;
    categoryLabel: Record<'Production' | 'Personal', string>;
    emptyMessage: string;
    showAll: string;
    inspectArchitecture: string;
    readDetails: string;
    closeModal: string;
    modalContext: string;
    modalOutcomes: string;
    modalStack: string;
    openPlayStore: string;
  };
  capabilities: {
    eyebrow: string;
    heading: string;
    educationHeading: string;
    certificationsHeading: string;
    certificationsSub: (count: number) => string;
    filterLabel: string;
    filterPlaceholder: string;
    emptyPrefix: string;
    clearSearch: string;
    verifyCredential: string;
    showFewer: string;
    showAll: (count: number) => string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    body: string;
    emailCta: string;
    copyEmail: string;
    emailCopied: string;
    copiedStatus: (email: string) => string;
    directChannels: string;
  };
  footer: {
    backToTop: string;
    disclaimer: string;
  };
}

export interface PortfolioContent {
  labels: UILabels;
  profile: {
    fullName: string;
    brand: string;
    headline: string;
    location: string;
    email: string;
    phoneDisplay: string;
    whatsappUrl: string;
    linkedinUrl: string;
    githubUrl: string;
    resumeUrl: string;
    bio: string;
    metrics: { value: string; label: string }[];
  };
  experiences: ExperienceItem[];
  workItems: WorkItem[];
  skillGroups: SkillGroup[];
  education: {
    id: string;
    institution: string;
    program: string;
    period: string;
    detail: string;
  }[];
  certifications: CertificationItem[];
}

const SHARED_LINKS = {
  fullName: 'Hendrawan Wibowo',
  brand: 'haaweejee',
  location: 'Tangerang, Banten, Indonesia',
  email: 'hendrawanwib@gmail.com',
  phoneDisplay: '+62 822-1710-6768',
  whatsappUrl: 'https://wa.me/6282217106768',
  linkedinUrl: 'https://www.linkedin.com/in/haaweejee/',
  githubUrl: 'https://github.com/haaweejee',
  resumeUrl:
    'https://docs.google.com/document/d/12PUWZjBAtut7zcJvCWUqWKXE0Fzs0BudmChhtV3Xh1I/view',
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-compose',
    title: 'Belajar Membuat Aplikasi Android dengan Jetpack Compose',
    issuer: 'Dicoding',
    credentialId: '81P284258POY',
    url: 'https://www.dicoding.com/certificates/81P284258POY',
    track: 'Android',
  },
  {
    id: 'cert-android-expert',
    title: 'Menjadi Android Developer Expert',
    issuer: 'Dicoding',
    credentialId: '98XW694LWXM3',
    url: 'https://www.dicoding.com/certificates/98XW694LWXM3',
    track: 'Android',
  },
  {
    id: 'cert-android-intermediate',
    title: 'Pengembangan Aplikasi Android Intermediate',
    issuer: 'Dicoding',
    credentialId: 'MRZMDK1ELZYQ',
    url: 'https://www.dicoding.com/certificates/MRZMDK1ELZYQ',
    track: 'Android',
  },
  {
    id: 'cert-jetpack-pro',
    title: 'Belajar Android Jetpack Pro',
    issuer: 'Dicoding',
    credentialId: 'JMZVMW0EOZN9',
    url: 'https://www.dicoding.com/certificates/JMZVMW0EOZN9',
    track: 'Android',
  },
  {
    id: 'cert-android-fundamental',
    title: 'Belajar Fundamental Aplikasi Android',
    issuer: 'Dicoding',
    credentialId: 'RVZK47O3QPD5',
    url: 'https://www.dicoding.com/certificates/RVZK47O3QPD5',
    track: 'Android',
  },
  {
    id: 'cert-flutter-expert',
    title: 'Menjadi Flutter Developer Expert',
    issuer: 'Dicoding',
    credentialId: '53XE0OL59XRN',
    url: 'https://www.dicoding.com/certificates/53XE0OL59XRN',
    track: 'Flutter',
  },
  {
    id: 'cert-flutter-fundamental',
    title: 'Belajar Fundamental Aplikasi Flutter',
    issuer: 'Dicoding',
    credentialId: '1OP86DM32XQK',
    url: 'https://www.dicoding.com/certificates/1OP86DM32XQK',
    track: 'Flutter',
  },
  {
    id: 'cert-flutter-beginner',
    title: 'Belajar Membuat Aplikasi Flutter untuk Pemula',
    issuer: 'Dicoding',
    credentialId: 'GRX5G7K0RX0M',
    url: 'https://www.dicoding.com/certificates/GRX5G7K0RX0M',
    track: 'Flutter',
  },
  {
    id: 'cert-ios-beginner',
    title: 'Belajar Membuat Aplikasi iOS untuk Pemula',
    issuer: 'Dicoding',
    credentialId: 'MRZMDV9KLZYQ',
    url: 'https://www.dicoding.com/certificates/MRZMDV9KLZYQ',
    track: 'iOS',
  },
  {
    id: 'cert-swift',
    title: 'Memulai Pemrograman Dengan Swift',
    issuer: 'Dicoding',
    credentialId: '72ZDO6Y3VXYW',
    url: 'https://www.dicoding.com/certificates/72ZDO6Y3VXYW',
    track: 'iOS',
  },
  {
    id: 'cert-ux-design',
    title: 'Belajar Dasar UX Design',
    issuer: 'Dicoding',
    credentialId: '98XWKD7KLXM3',
    url: 'https://www.dicoding.com/dicodingassets/coursecertificate/e133b0c325701e591485f76a7364caf83a1fb31b/view',
    track: 'Design',
  },
];

export const PORTFOLIO_CONTENT: Record<Locale, PortfolioContent> = {
  en: {
    labels: {
      skipToContent: 'Skip to main content',
      nav: {
        experience: 'Experience',
        work: 'Work',
        capabilities: 'Capabilities',
        contact: 'Contact',
        resume: 'Resume',
        openFullResume: 'Open Full Resume',
        menu: 'Menu',
        close: 'Close',
        switchToDark: 'Switch to dark theme',
        switchToLight: 'Switch to light theme',
        switchLanguage: 'Switch language to Indonesian',
      },
      hero: {
        viewWork: 'View Selected Work',
        readCv: 'Read Full CV',
        currentlyAt: 'CURRENTLY AT',
        currentCompany: 'Salt Indonesia',
        currentRole: 'Software Engineer',
      },
      experience: {
        eyebrow: '01 / CAREER LEDGER',
        heading: 'Work Experience',
        subtitle:
          'Four years across media, telecom, enterprise backend, and engineering mentorship. Select a role to inspect deliverables.',
        tablistLabel: 'Work experience roles',
      },
      work: {
        eyebrow: '02 / SELECTED WORK',
        heading: 'Production Systems & Shipped Apps',
        filterLabel: 'Filter projects by category',
        filters: {
          All: 'All',
          Production: 'Production',
          Personal: 'Personal',
        },
        categoryLabel: {
          Production: 'PRODUCTION',
          Personal: 'PERSONAL',
        },
        emptyMessage: 'No projects found in this category.',
        showAll: 'Show all projects',
        inspectArchitecture: 'Inspect Architecture',
        readDetails: 'Read Details',
        closeModal: 'Close',
        modalContext: 'CONTEXT & CHALLENGE',
        modalOutcomes: 'DELIVERED OUTCOMES',
        modalStack: 'TECHNOLOGY STACK',
        openPlayStore: 'Open on Play Store',
      },
      capabilities: {
        eyebrow: '03 / TECHNICAL CAPABILITIES & CREDENTIALS',
        heading: 'Stack, Education & Certifications',
        educationHeading: 'Education & Training',
        certificationsHeading: 'Verified Certifications',
        certificationsSub: (count) =>
          `${count} Dicoding credentials with direct verification links.`,
        filterLabel: 'Filter certifications',
        filterPlaceholder: 'Search Android, Flutter, Swift...',
        emptyPrefix: 'No certifications match',
        clearSearch: 'Clear search',
        verifyCredential: 'Verify credential',
        showFewer: 'Show fewer certifications',
        showAll: (count) => `Show all ${count} certifications`,
      },
      contact: {
        eyebrow: '04 / CONTACT',
        heading: 'Open to Software Engineer Roles & Technical Collaborations',
        body: 'Reach out for Software Engineer roles, freelance mobile or backend architecture projects, or technical mentorship. Based in Tangerang and available for remote collaboration.',
        emailCta: 'Email Hendrawan',
        copyEmail: 'Copy Email Address',
        emailCopied: 'Email Copied',
        copiedStatus: (email) => `Copied ${email} to clipboard.`,
        directChannels: 'DIRECT CHANNELS',
      },
      footer: {
        backToTop: 'Back to top',
        disclaimer:
          'All company names, product names, and logos are trademarks of their respective owners and are shown solely to describe past professional contributions. Certain client names and internal projects are anonymized in accordance with confidentiality agreements (NDA).',
      },
    },
    profile: {
      ...SHARED_LINKS,
      headline: 'Software Engineer',
      bio: 'Software Engineer with 4+ years of experience building native Android apps (Kotlin, Jetpack Compose), Compose Multiplatform software, and backend services in Golang and Node.js. Currently contributing to enterprise telecommunications initiatives at Salt Indonesia with a focus on Clean Architecture, automated testing, and reliable delivery.',
      metrics: [
        {
          value: '1M+',
          label: 'Play Store downloads on consumer gaming app',
        },
        {
          value: '99%+',
          label: 'Crash-free sessions on flagship Android app',
        },
        {
          value: '90%+',
          label: 'Unit test coverage on Android TV system',
        },
      ],
    },
    experiences: [
      {
        id: 'salt-indonesia',
        company: 'Salt Indonesia',
        legalName: 'PT. Ako Media Asia',
        logo: '/salt-logo.svg',
        logoAlt: 'Salt Indonesia logo',
        monogram: 'SI',
        role: 'Software Engineer',
        period: 'Apr 2024 - Present',
        engagement: 'Full-time',
        summary:
          'Contributing across mobile and backend initiatives for a major Indonesian telecommunications provider (details anonymized under NDA), spanning consumer Android apps, Compose Multiplatform Android TV software, and Golang backend services.',
        projects: [
          {
            id: 'healthcare-csr',
            name: 'Healthcare CSR Platform (NDA)',
            context: 'Enterprise Telecom CSR (Puskesmas & Posyandu Support)',
            highlights: [
              'Contributed as a Backend Engineer to build and maintain services supporting a national telecom CSR program for Puskesmas and Posyandu using Golang, PostgreSQL, Redis, and Docker.',
              'Implemented Redis caching alongside PostgreSQL relational data management to keep API responses predictable under load.',
              'Containerized services with Docker to standardize local development and deployment workflows.',
            ],
            stack: ['Golang', 'PostgreSQL', 'Redis', 'Docker'],
          },
          {
            id: 'android-tv-system',
            name: 'In-Branch Android TV System (NDA)',
            context: 'Internal Android TV Application for Telecom Service Branches',
            highlights: [
              'Contributed to an internal Android TV application built with Compose Multiplatform (CMP) in collaboration with client product owners.',
              'Helped maintain unit test coverage above 90% to protect core TV flows and application stability.',
              'Conducted technical research on desktop multiplatform targets across Windows and Ubuntu.',
            ],
            stack: ['Kotlin', 'Compose Multiplatform', 'Android TV', 'Unit Testing'],
          },
          {
            id: 'consumer-gaming-platform',
            name: 'Consumer Gaming Platform (NDA)',
            context: 'Large-Scale Telecom Gaming App (1M+ Play Store Downloads)',
            highlights: [
              'Collaborated with the team and client product owners to deliver consumer features on a high-traffic Android gaming application.',
              'Helped maintain a crash-free rate above 99% monitored through Firebase Crashlytics.',
              'Contributed to architectural migration from MVP to MVVM, XML to Jetpack Compose, and Java to Kotlin, helping reduce feature development time by 50%.',
            ],
            stack: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Firebase Crashlytics'],
          },
        ],
        stack: [
          'Kotlin',
          'Jetpack Compose',
          'Compose Multiplatform',
          'Golang',
          'PostgreSQL',
          'Redis',
          'Docker',
          'Firebase',
        ],
      },
      {
        id: 'xm-digitals',
        company: 'XM Digitals',
        logo: '/xm-digitals-logo.png',
        logoAlt: 'XM Digitals logo',
        logoBg: 'dark',
        monogram: 'XM',
        role: 'Node.js Developer',
        period: 'Nov 2025 - Present',
        engagement: 'Freelance',
        summary:
          'Building the backend architecture for the Legal Permit Management web application used by Paramount Enterprise International (PEI).',
        highlights: [
          'Collaborated with UI/UX designers, QA engineers, and project managers to build the Legal Permit web application covering land permitting workflows from PKKPR through PDAM and PLN using Node.js, MySQL, and Docker.',
          'Designed and defined the Entity-Relationship Diagram (ERD) to support clean relational queries and multi-stage permit document tracking.',
        ],
        stack: ['Node.js', 'MySQL', 'Docker', 'ERD Design', 'REST API'],
      },
      {
        id: 'asah-2025',
        company: 'Asah 2025 (Accenture & Dicoding)',
        logo: '/asah-logo.png',
        logoAlt: 'Asah 2025 logo',
        monogram: 'AS',
        role: 'React & Backend Mentor',
        period: 'Oct 2025 - Dec 2025',
        engagement: 'Mentorship',
        summary:
          'Mentored cohort participants on React frontend fundamentals and Node.js backend development.',
        highlights: [
          'Led group discussions and hands-on training sessions covering React and Node.js backend topics.',
          'Provided one-on-one debugging and conceptual guidance for participants working through assignments.',
          'Tracked cohort progress and helped learners stay on schedule through completion.',
        ],
        stack: ['React', 'Node.js', 'JavaScript', 'Mentoring'],
      },
      {
        id: 'harian-kompas-fulltime',
        company: 'Harian Kompas',
        legalName: 'PT. Kompas Media Nusantara',
        logo: '/kompas-logo.png',
        logoAlt: 'Harian Kompas logo',
        monogram: 'HK',
        role: 'Android Developer',
        period: 'Mar 2022 - Apr 2024',
        engagement: 'Full-time',
        summary:
          'Engineered features, automated tests, and modular architecture for the Kompas.id Android news application.',
        highlights: [
          'Increased Android unit test coverage from 0% to 40%, catching regressions before production releases.',
          'Researched and shipped new product features for Kompas.id to improve reading experience and runtime performance.',
          'Planned and implemented Clean Architecture with clear technical documentation, reducing bug-fixing time by 50%.',
        ],
        stack: ['Kotlin', 'Java', 'Android', 'Clean Architecture', 'MVVM', 'JUnit', 'MockK'],
      },
      {
        id: 'bangkit-facilitator',
        company: 'Bangkit Academy',
        legalName: 'Google, Tokopedia, Gojek, & Traveloka',
        logo: '/bangkit-logo.png',
        logoAlt: 'Bangkit Academy logo',
        monogram: 'BA',
        role: 'Mobile Development Facilitator',
        period: 'Feb 2022 - Jul 2022',
        engagement: 'Program Facilitator',
        summary:
          'Guided undergraduate students in the Mobile Development learning path across Indonesia.',
        highlights: [
          'Led weekly group discussions and review sessions to reinforce Android development coursework.',
          'Delivered one-on-one mentoring for students facing technical roadblocks in projects and assessments.',
          'Coordinated with instructors and Bangkit operations staff to keep cohort pacing smooth.',
        ],
        stack: ['Android', 'Kotlin', 'Mentoring', 'Facilitation'],
      },
    ],
    workItems: [
      {
        id: 'consumer-gaming-work',
        title: 'Consumer Gaming Platform',
        organization: 'Contributed via Salt Indonesia (Enterprise Telecom Client, NDA)',
        category: 'Production',
        role: 'Android Engineer',
        year: '2024 - Present',
        featured: true,
        summary:
          'Contributed to feature delivery and Android architecture migration on a large-scale telecom gaming app with over 1 million Play Store downloads (brand anonymized under NDA).',
        problem:
          'Legacy Java, XML layouts, and MVP patterns slowed down new feature delivery and made day-to-day maintenance heavier across a large active user base.',
        outcomes: [
          'Collaborated with the team and client product owners to deliver consumer Android features.',
          'Contributed to the migration from MVP to MVVM, XML to Jetpack Compose, and Java to Kotlin, helping reduce feature development time by 50%.',
          'Helped maintain crash-free sessions above 99% using Firebase Crashlytics monitoring.',
        ],
        stack: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Firebase Crashlytics'],
      },
      {
        id: 'android-tv-work',
        title: 'In-Branch Android TV System',
        organization: 'Contributed via Salt Indonesia (Enterprise Telecom Client, NDA)',
        category: 'Production',
        role: 'Compose Multiplatform Engineer',
        year: '2024 - 2025',
        summary:
          'Contributed to an internal Android TV application for telecom service branches using Compose Multiplatform (brand anonymized under NDA).',
        problem:
          'The team needed a dependable Android TV interface for in-branch customer service operations while evaluating cross-platform viability for desktop targets.',
        outcomes: [
          'Contributed to building Android TV flows with Compose Multiplatform (CMP) based on client product requirements.',
          'Helped maintain unit test coverage above 90% to guard against runtime regressions.',
          'Contributed technical research on multiplatform support across Windows and Ubuntu.',
        ],
        stack: ['Kotlin', 'Compose Multiplatform', 'Android TV', 'MockK', 'JUnit'],
      },
      {
        id: 'healthcare-csr-work',
        title: 'Healthcare CSR Backend',
        organization: 'Contributed via Salt Indonesia (Enterprise Telecom CSR, NDA)',
        category: 'Production',
        role: 'Backend Engineer',
        year: '2025 - Present',
        summary:
          'Contributed as a Backend Engineer to Golang services supporting a national telecom CSR program for Puskesmas and Posyandu (brand anonymized under NDA).',
        problem:
          'The program required dependable relational storage, responsive repeated reads, and consistent deployments for community healthcare workflows.',
        outcomes: [
          'Contributed to developing and maintaining REST services in Golang with PostgreSQL.',
          'Implemented Redis caching to support responsive API performance on frequently accessed records.',
          'Containerized backend services with Docker to streamline team development and deployment.',
        ],
        stack: ['Golang', 'PostgreSQL', 'Redis', 'Docker'],
      },
      {
        id: 'kompas-id-work',
        title: 'Kompas.id',
        organization: 'Contributed at Harian Kompas',
        category: 'Production',
        role: 'Android Developer',
        year: '2022 - 2024',
        logo: '/kompas.id-playstore.webp',
        logoAlt: 'Kompas.id app icon',
        summary:
          'Contributed to Android feature development, Clean Architecture adoption, and unit testing for the Kompas.id news application.',
        problem:
          'Tightly coupled modules and the absence of automated unit tests slowed down defect investigation and release confidence.',
        outcomes: [
          'Contributed to raising Android unit test coverage from 0% to 40% across core application logic.',
          'Helped plan and apply Clean Architecture with documentation, reducing bug-fixing turnaround time by 50%.',
          'Researched and contributed new reading and performance features for Kompas.id.',
        ],
        stack: ['Kotlin', 'Clean Architecture', 'MVVM', 'JUnit', 'MockK'],
      },
      {
        id: 'xm-legal-permit-work',
        title: 'Legal Permit',
        organization: 'Contributed via XM Digitals for Paramount Enterprise International',
        category: 'Production',
        role: 'Node.js Backend Developer',
        year: '2025 - Present',
        logo: '/paramount-logo.png',
        logoAlt: 'Paramount Enterprise logo',
        logoBg: 'light',
        summary:
          'Contributed to backend development for a client web application managing land permitting and official correspondence from PKKPR through PDAM and PLN.',
        problem:
          'Land acquisition and utility permitting span multiple agencies and document stages, requiring structured tracking across legal and project teams.',
        outcomes: [
          'Collaborated with UI/UX designers, QA, and project managers to build Node.js and MySQL backend services.',
          'Contributed to designing the Entity-Relationship Diagram (ERD) for multi-stage land permits and correspondence.',
          'Set up Docker containerization to keep backend environments consistent across the team.',
        ],
        stack: ['Node.js', 'MySQL', 'Docker', 'ERD Design', 'REST API'],
      },
      {
        id: 'image-converter-work',
        title: 'Image Converter (JPG / WEBP / PNG)',
        organization: 'Personal Release on Google Play',
        category: 'Personal',
        role: 'Solo Android Developer',
        year: 'Published',
        logo: '/image-conv-logo.webp',
        logoAlt: 'Image Converter app icon',
        externalUrl:
          'https://play.google.com/store/apps/details?id=id.haaweejee.imageconverter',
        externalLabel: 'Open on Play Store',
        summary:
          'Lightweight utility app published on Google Play for converting, cropping, and compressing mobile images on-device.',
        problem:
          'Users frequently need to convert WEBP or PNG screenshots to JPG without uploading personal photos to web converters.',
        outcomes: [
          'Supports direct conversion between JPG, WEBP, and PNG formats.',
          'Includes built-in image cropping and quality-controlled compression.',
          'Built with Jetpack Compose, Clean Architecture, Koin, and Ktor.',
        ],
        stack: ['Kotlin', 'Jetpack Compose', 'Clean Architecture', 'Koin', 'Ktor', 'Firebase'],
      },
      {
        id: 'urunan-bersama-work',
        title: 'Urunan Bersama',
        organization: 'Personal Full-Stack Project',
        category: 'Personal',
        role: 'Android & Backend Developer',
        year: 'Personal',
        logo: '/uber-logo.svg',
        logoAlt: 'Urunan Bersama logo',
        summary:
          'End-to-end crowdfunding mobile application and Golang API supporting campaign creation and Midtrans payment processing.',
        problem:
          'Built as a full-stack architecture exercise combining real payment gateway integration with a modern Compose Android client.',
        outcomes: [
          'Built the REST backend using Golang (Gin) and PostgreSQL.',
          'Integrated Midtrans payment gateway for campaign donations.',
          'Developed the Android client with Jetpack Compose, Koin, and Ktor.',
        ],
        stack: ['Kotlin', 'Jetpack Compose', 'Golang', 'Gin', 'PostgreSQL', 'Midtrans'],
      },
      {
        id: 'jogja-pos-work',
        title: 'Jogja POS',
        organization: 'Personal Full-Stack Project',
        category: 'Personal',
        role: 'Android & Backend Developer',
        year: 'Personal',
        logo: '/jogja-pos.svg',
        logoAlt: 'Jogja POS logo',
        summary:
          'Offline-capable retail Point of Sale Android application backed by a Golang and PostgreSQL service.',
        problem:
          'Small retail counters need reliable transaction recording and inventory tracking even when internet connectivity drops.',
        outcomes: [
          'Implemented offline-first local persistence using Android Room Database.',
          'Built inventory, customer, and sales endpoints in Golang (Gin) with PostgreSQL.',
          'Designed the cashier workflow in Jetpack Compose with Clean Architecture.',
        ],
        stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Golang', 'Gin', 'PostgreSQL'],
      },
    ],
    skillGroups: [
      {
        id: 'mobile-native',
        category: 'Android Native',
        items: [
          'Kotlin',
          'Jetpack Compose',
          'Clean Architecture',
          'MVVM / MVI',
          'Coroutines & Flow',
          'Hilt & Koin',
          'Retrofit & Ktor',
          'Room & SQLite',
          'DataStore',
          'Firebase',
        ],
      },
      {
        id: 'mobile-hybrid',
        category: 'Multiplatform & Hybrid',
        items: ['Compose Multiplatform (CMP)', 'Flutter', 'Dart'],
      },
      {
        id: 'backend-db',
        category: 'Backend & Database',
        items: ['Golang', 'Node.js', 'PostgreSQL', 'MySQL', 'Redis', 'Docker'],
      },
      {
        id: 'testing-cicd',
        category: 'Testing & CI/CD',
        items: [
          'MockK',
          'JUnit',
          'Mockito',
          'GitLab CI/CD',
          'GitHub Actions',
          'Firebase App Distribution',
        ],
      },
      {
        id: 'mobile-security',
        category: 'Mobile Security',
        items: [
          'SSL Pinning',
          'ProGuard Rules',
          'App Signing',
          'JNI-based Secure Storage',
        ],
      },
      {
        id: 'tools-agile',
        category: 'Tools, Process & Languages',
        items: [
          'Android Studio',
          'VS Code',
          'Azure DevOps',
          'JIRA',
          'Agile / Scrum / Kanban',
          'Indonesian (Active)',
          'English (Passive)',
        ],
      },
    ],
    education: [
      {
        id: 'universitas-raharja',
        institution: 'Universitas Raharja',
        program: 'B.Sc. in Informatics Engineering (Software Engineering)',
        period: 'Sep 2018 - Apr 2023',
        detail: 'GPA 3.28',
      },
      {
        id: 'bangkit-2021',
        institution: 'Bangkit Academy 2021',
        program: 'Mobile Development Path (Google, Tokopedia, Gojek, & Traveloka)',
        period: 'Feb 2021 - Jul 2021',
        detail: 'Intensive Industry Training',
      },
    ],
    certifications: CERTIFICATIONS,
  },

  id: {
    labels: {
      skipToContent: 'Langsung ke konten utama',
      nav: {
        experience: 'Pengalaman',
        work: 'Proyek',
        capabilities: 'Keahlian',
        contact: 'Kontak',
        resume: 'CV',
        openFullResume: 'Buka CV Lengkap',
        menu: 'Menu',
        close: 'Tutup',
        switchToDark: 'Ganti ke tema gelap',
        switchToLight: 'Ganti ke tema terang',
        switchLanguage: 'Ganti bahasa ke Inggris',
      },
      hero: {
        viewWork: 'Lihat Proyek Pilihan',
        readCv: 'Baca CV Lengkap',
        currentlyAt: 'SAAT INI DI',
        currentCompany: 'Salt Indonesia',
        currentRole: 'Software Engineer',
      },
      experience: {
        eyebrow: '01 / REKAM KARIER',
        heading: 'Pengalaman Kerja',
        subtitle:
          'Empat tahun berkarya di sektor media, telekomunikasi, sistem backend enterprise, serta pendampingan developer. Pilih peran untuk melihat detail kontribusi.',
        tablistLabel: 'Daftar pengalaman kerja',
      },
      work: {
        eyebrow: '02 / PROYEK PILIHAN',
        heading: 'Sistem Produksi & Aplikasi',
        filterLabel: 'Filter proyek berdasarkan kategori',
        filters: {
          All: 'Semua',
          Production: 'Produksi',
          Personal: 'Pribadi',
        },
        categoryLabel: {
          Production: 'PRODUKSI',
          Personal: 'PRIBADI',
        },
        emptyMessage: 'Belum ada proyek pada kategori ini.',
        showAll: 'Tampilkan semua proyek',
        inspectArchitecture: 'Lihat Arsitektur',
        readDetails: 'Lihat Detail',
        closeModal: 'Tutup',
        modalContext: 'KONTEKS & TANTANGAN',
        modalOutcomes: 'HASIL YANG DICAPAI',
        modalStack: 'TEKNOLOGI YANG DIGUNAKAN',
        openPlayStore: 'Buka di Play Store',
      },
      capabilities: {
        eyebrow: '03 / KEAHLIAN & SERTIFIKASI',
        heading: 'Teknologi, Pendidikan & Sertifikasi',
        educationHeading: 'Pendidikan & Pelatihan',
        certificationsHeading: 'Sertifikasi Terverifikasi',
        certificationsSub: (count) =>
          `${count} kredensial Dicoding lengkap dengan tautan verifikasi resmi.`,
        filterLabel: 'Cari sertifikasi',
        filterPlaceholder: 'Cari Android, Flutter, Swift...',
        emptyPrefix: 'Tidak ada sertifikasi yang cocok dengan',
        clearSearch: 'Hapus pencarian',
        verifyCredential: 'Verifikasi sertifikat',
        showFewer: 'Tampilkan lebih sedikit',
        showAll: (count) => `Tampilkan semua ${count} sertifikasi`,
      },
      contact: {
        eyebrow: '04 / KONTAK',
        heading: 'Terbuka untuk Peran Software Engineer & Kolaborasi Teknis',
        body: 'Hubungi saya untuk peluang Software Engineer, pengembangan aplikasi mobile maupun backend freelance, atau kolaborasi mentoring teknis. Berdomisili di Tangerang dan siap bekerja secara remote.',
        emailCta: 'Kirim Email',
        copyEmail: 'Salin Alamat Email',
        emailCopied: 'Email Tersalin',
        copiedStatus: (email) => `${email} berhasil disalin ke clipboard.`,
        directChannels: 'SALURAN LANGSUNG',
      },
      footer: {
        backToTop: 'Kembali ke atas',
        disclaimer:
          'Seluruh nama perusahaan, nama produk, dan logo merupakan merek dagang pemilik masing-masing dan ditampilkan semata-mata untuk menjelaskan kontribusi profesional sebelumnya. Sebagian nama klien dan proyek internal disamarkan untuk menghormati perjanjian kerahasiaan (NDA).',
      },
    },
    profile: {
      ...SHARED_LINKS,
      headline: 'Software Engineer',
      bio: 'Software Engineer dengan pengalaman lebih dari 4 tahun membangun aplikasi Android native (Kotlin, Jetpack Compose), aplikasi lintas platform dengan Compose Multiplatform, serta layanan backend menggunakan Golang dan Node.js. Saat ini berkontribusi pada berbagai inisiatif telekomunikasi skala enterprise di Salt Indonesia dengan fokus pada Clean Architecture, pengujian otomatis, dan keandalan sistem.',
      metrics: [
        {
          value: '1M+',
          label: 'Unduhan aplikasi gaming konsumen di Play Store',
        },
        {
          value: '99%+',
          label: 'Sesi bebas crash pada aplikasi Android utama',
        },
        {
          value: '90%+',
          label: 'Cakupan unit test pada sistem Android TV',
        },
      ],
    },
    experiences: [
      {
        id: 'salt-indonesia',
        company: 'Salt Indonesia',
        legalName: 'PT. Ako Media Asia',
        logo: '/salt-logo.svg',
        logoAlt: 'Logo Salt Indonesia',
        monogram: 'SI',
        role: 'Software Engineer',
        period: 'Apr 2024 - Sekarang',
        engagement: 'Penuh Waktu',
        summary:
          'Berkontribusi pada berbagai proyek mobile dan backend untuk perusahaan telekomunikasi besar di Indonesia (nama klien & produk disamarkan sesuai NDA), mulai dari aplikasi konsumen Android, aplikasi Android TV berbasis Compose Multiplatform, hingga layanan backend Golang.',
        projects: [
          {
            id: 'healthcare-csr',
            name: 'Platform CSR Kesehatan (NDA)',
            context: 'Program CSR Telekomunikasi (Dukungan Puskesmas & Posyandu)',
            highlights: [
              'Berkontribusi sebagai Backend Engineer membangun dan memelihara layanan program CSR telekomunikasi nasional untuk Puskesmas dan Posyandu menggunakan Golang, PostgreSQL, Redis, dan Docker.',
              'Menerapkan caching Redis berdampingan dengan basis data relasional PostgreSQL agar respons API tetap stabil dan cepat.',
              'Mengontainerisasi layanan backend dengan Docker guna menyeragamkan alur pengembangan dan deployment.',
            ],
            stack: ['Golang', 'PostgreSQL', 'Redis', 'Docker'],
          },
          {
            id: 'android-tv-system',
            name: 'Sistem Android TV Gerai Layanan (NDA)',
            context: 'Aplikasi Internal Android TV untuk Gerai Layanan Telekomunikasi',
            highlights: [
              'Berkontribusi mengembangkan aplikasi internal Android TV menggunakan Compose Multiplatform (CMP) bersama tim dan Product Owner klien.',
              'Turut menjaga cakupan unit test di atas 90% untuk memastikan stabilitas dan keandalan alur utama aplikasi.',
              'Melakukan riset kemampuan multiplatform untuk target desktop Windows dan Ubuntu.',
            ],
            stack: ['Kotlin', 'Compose Multiplatform', 'Android TV', 'Unit Testing'],
          },
          {
            id: 'consumer-gaming-platform',
            name: 'Platform Gaming Konsumen (NDA)',
            context: 'Aplikasi Gaming Telekomunikasi (1 Juta+ Unduhan Play Store)',
            highlights: [
              'Berkolaborasi bersama tim dan Product Owner klien mengembangkan fitur konsumen pada aplikasi gaming Android berskala besar.',
              'Turut menjaga tingkat bebas crash di atas 99% dengan pemantauan rutin melalui Firebase Crashlytics.',
              'Berkontribusi pada migrasi arsitektur dari MVP ke MVVM, XML ke Jetpack Compose, dan Java ke Kotlin yang membantu memangkas waktu pengembangan fitur hingga 50%.',
            ],
            stack: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Firebase Crashlytics'],
          },
        ],
        stack: [
          'Kotlin',
          'Jetpack Compose',
          'Compose Multiplatform',
          'Golang',
          'PostgreSQL',
          'Redis',
          'Docker',
          'Firebase',
        ],
      },
      {
        id: 'xm-digitals',
        company: 'XM Digitals',
        logo: '/xm-digitals-logo.png',
        logoAlt: 'Logo XM Digitals',
        logoBg: 'dark',
        monogram: 'XM',
        role: 'Node.js Developer',
        period: 'Nov 2025 - Sekarang',
        engagement: 'Freelance',
        summary:
          'Membangun arsitektur backend aplikasi web Legal Permit untuk kebutuhan pengelolaan perizinan lahan Paramount Enterprise International (PEI).',
        highlights: [
          'Berkolaborasi dengan desainer UI/UX, QA, dan Project Manager membangun sistem web Legal Permit yang mengelola surat-menyurat perizinan lahan dari PKKPR hingga PDAM dan PLN menggunakan Node.js, MySQL, dan Docker.',
          'Merancang Entity-Relationship Diagram (ERD) agar struktur data relasional dan pelacakan tahapan perizinan mudah dikembangkan.',
        ],
        stack: ['Node.js', 'MySQL', 'Docker', 'ERD Design', 'REST API'],
      },
      {
        id: 'asah-2025',
        company: 'Asah 2025 (Accenture & Dicoding)',
        logo: '/asah-logo.png',
        logoAlt: 'Logo Asah 2025',
        monogram: 'AS',
        role: 'Mentor React & Backend',
        period: 'Okt 2025 - Des 2025',
        engagement: 'Mentoring',
        summary:
          'Membimbing peserta program pada materi frontend React serta pengembangan backend Node.js.',
        highlights: [
          'Memimpin sesi diskusi kelompok dan praktik langsung untuk memperdalam pemahaman React dan Node.js.',
          'Memberikan bimbingan satu per satu bagi peserta yang menemui kendala teknis pada materi maupun tugas.',
          'Memantau progres belajar peserta agar target penyelesaian program tercapai tepat waktu.',
        ],
        stack: ['React', 'Node.js', 'JavaScript', 'Mentoring'],
      },
      {
        id: 'harian-kompas-fulltime',
        company: 'Harian Kompas',
        legalName: 'PT. Kompas Media Nusantara',
        logo: '/kompas-logo.png',
        logoAlt: 'Logo Harian Kompas',
        monogram: 'HK',
        role: 'Android Developer',
        period: 'Mar 2022 - Apr 2024',
        engagement: 'Penuh Waktu',
        summary:
          'Mengembangkan fitur baru, pengujian otomatis, dan pembaruan arsitektur pada aplikasi berita Android Kompas.id.',
        highlights: [
          'Meningkatkan cakupan unit test Android dari 0% menjadi 40% untuk mencegah bug sebelum rilis produksi.',
          'Melakukan riset dan mengimplementasikan fitur baru pada Kompas.id guna meningkatkan performa dan kenyamanan membaca.',
          'Merancang dan menerapkan Clean Architecture disertai dokumentasi teknis, memangkas waktu perbaikan bug sebesar 50%.',
        ],
        stack: ['Kotlin', 'Java', 'Android', 'Clean Architecture', 'MVVM', 'JUnit', 'MockK'],
      },
      {
        id: 'bangkit-facilitator',
        company: 'Bangkit Academy',
        legalName: 'Google, Tokopedia, Gojek, & Traveloka',
        logo: '/bangkit-logo.png',
        logoAlt: 'Logo Bangkit Academy',
        monogram: 'BA',
        role: 'Fasilitator Mobile Development',
        period: 'Feb 2022 - Jul 2022',
        engagement: 'Fasilitator Program',
        summary:
          'Mendampingi mahasiswa peserta jalur Mobile Development dari berbagai kampus di Indonesia.',
        highlights: [
          'Memandu sesi diskusi mingguan untuk memperdalam pemahaman materi pengembangan Android.',
          'Memberikan pendampingan personal bagi peserta yang mengalami hambatan saat mengerjakan proyek dan evaluasi.',
          'Berkoordinasi bersama mentor dan tim operasional Bangkit untuk menjaga kelancaran proses belajar.',
        ],
        stack: ['Android', 'Kotlin', 'Mentoring', 'Facilitation'],
      },
    ],
    workItems: [
      {
        id: 'consumer-gaming-work',
        title: 'Platform Gaming Konsumen',
        organization: 'Kontribusi melalui Salt Indonesia (Klien Telekomunikasi Enterprise, NDA)',
        category: 'Production',
        role: 'Android Engineer',
        year: '2024 - Sekarang',
        featured: true,
        summary:
          'Berkontribusi dalam pengembangan fitur dan migrasi arsitektur Android pada aplikasi gaming telekomunikasi dengan lebih dari 1 juta unduhan di Play Store (merek disamarkan sesuai NDA).',
        problem:
          'Basis kode lama berbasis Java, XML, dan pola MVP memperlambat pengiriman fitur baru serta menyulitkan pemeliharaan pada skala pengguna aktif yang besar.',
        outcomes: [
          'Berkolaborasi bersama tim dan Product Owner klien dalam pengembangan fitur Android.',
          'Berkontribusi pada migrasi dari MVP ke MVVM, XML ke Jetpack Compose, serta Java ke Kotlin yang membantu memangkas waktu pengembangan fitur hingga 50%.',
          'Turut menjaga tingkat sesi bebas crash di atas 99% melalui pemantauan Firebase Crashlytics.',
        ],
        stack: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Firebase Crashlytics'],
      },
      {
        id: 'android-tv-work',
        title: 'Sistem Android TV Gerai Layanan',
        organization: 'Kontribusi melalui Salt Indonesia (Klien Telekomunikasi Enterprise, NDA)',
        category: 'Production',
        role: 'Compose Multiplatform Engineer',
        year: '2024 - 2025',
        summary:
          'Berkontribusi dalam pengembangan aplikasi internal Android TV untuk gerai layanan telekomunikasi menggunakan Compose Multiplatform (merek disamarkan sesuai NDA).',
        problem:
          'Tim membutuhkan antarmuka Android TV yang stabil untuk operasional gerai layanan sekaligus kajian kesiapan lintas platform untuk perangkat desktop.',
        outcomes: [
          'Berkontribusi membangun alur aplikasi Android TV berbasis Compose Multiplatform (CMP) bersama tim dan Product Owner klien.',
          'Turut menjaga cakupan unit test di atas 90% untuk menjaga keandalan fitur inti.',
          'Melakukan riset dukungan lintas platform pada sistem operasi Windows dan Ubuntu.',
        ],
        stack: ['Kotlin', 'Compose Multiplatform', 'Android TV', 'MockK', 'JUnit'],
      },
      {
        id: 'healthcare-csr-work',
        title: 'Backend CSR Kesehatan',
        organization: 'Kontribusi melalui Salt Indonesia (CSR Telekomunikasi Enterprise, NDA)',
        category: 'Production',
        role: 'Backend Engineer',
        year: '2025 - Sekarang',
        summary:
          'Berkontribusi sebagai Backend Engineer pada layanan Golang yang mendukung program CSR telekomunikasi nasional untuk Puskesmas dan Posyandu (merek disamarkan sesuai NDA).',
        problem:
          'Program membutuhkan penyimpanan data relasional yang andal, akses data berulang yang cepat, serta alur deployment yang konsisten.',
        outcomes: [
          'Berkontribusi mengembangkan dan memelihara layanan REST API menggunakan Golang dan PostgreSQL.',
          'Menerapkan caching Redis untuk menjaga respons API tetap cepat pada data yang sering diakses.',
          'Mengontainerisasi layanan backend dengan Docker guna mempermudah pengembangan dan deployment tim.',
        ],
        stack: ['Golang', 'PostgreSQL', 'Redis', 'Docker'],
      },
      {
        id: 'kompas-id-work',
        title: 'Kompas.id',
        organization: 'Kontribusi di Harian Kompas',
        category: 'Production',
        role: 'Android Developer',
        year: '2022 - 2024',
        logo: '/kompas.id-playstore.webp',
        logoAlt: 'Ikon aplikasi Kompas.id',
        summary:
          'Berkontribusi dalam pengembangan fitur Android, penerapan Clean Architecture, serta unit testing pada aplikasi berita Kompas.id.',
        problem:
          'Ketergantungan antar modul yang erat dan belum adanya unit testing otomatis membuat penelusuran bug lambat dan berisiko saat rilis.',
        outcomes: [
          'Berkontribusi menaikkan cakupan unit test Android dari 0% menjadi 40% pada logika inti aplikasi.',
          'Turut merancang dan menerapkan Clean Architecture disertai dokumentasi sehingga waktu perbaikan bug berkurang 50%.',
          'Melakukan riset dan berkontribusi mengembangkan fitur baca serta optimasi performa pada Kompas.id.',
        ],
        stack: ['Kotlin', 'Clean Architecture', 'MVVM', 'JUnit', 'MockK'],
      },
      {
        id: 'xm-legal-permit-work',
        title: 'Legal Permit',
        organization: 'Kontribusi melalui XM Digitals untuk Paramount Enterprise International',
        category: 'Production',
        role: 'Node.js Backend Developer',
        year: '2025 - Sekarang',
        logo: '/paramount-logo.png',
        logoAlt: 'Logo Paramount Enterprise',
        logoBg: 'light',
        summary:
          'Berkontribusi dalam pengembangan backend aplikasi web milik klien untuk mengelola surat-menyurat dan perizinan lahan dari PKKPR hingga PDAM dan PLN.',
        problem:
          'Pengurusan perizinan lahan melibatkan banyak instansi dan tahapan berkas sehingga membutuhkan sistem pelacakan yang rapi bagi tim legal dan proyek.',
        outcomes: [
          'Berkolaborasi dengan tim UI/UX, QA, dan Project Manager dalam membangun layanan backend Node.js dan MySQL.',
          'Berkontribusi merancang Entity-Relationship Diagram (ERD) untuk memodelkan tahapan perizinan lahan dan arsip surat.',
          'Menyiapkan kontainerisasi Docker agar lingkungan backend konsisten di seluruh tim.',
        ],
        stack: ['Node.js', 'MySQL', 'Docker', 'ERD Design', 'REST API'],
      },
      {
        id: 'image-converter-work',
        title: 'Image Converter (JPG / WEBP / PNG)',
        organization: 'Rilis Pribadi di Google Play',
        category: 'Personal',
        role: 'Android Developer',
        year: 'Dirilis',
        logo: '/image-conv-logo.webp',
        logoAlt: 'Ikon aplikasi Image Converter',
        externalUrl:
          'https://play.google.com/store/apps/details?id=id.haaweejee.imageconverter',
        externalLabel: 'Buka di Play Store',
        summary:
          'Aplikasi utilitas ringan di Google Play untuk mengonversi, memotong, dan mengompresi gambar langsung di perangkat.',
        problem:
          'Pengguna sering perlu mengubah gambar WEBP atau PNG ke JPG tanpa harus mengunggah foto pribadi ke situs konverter online.',
        outcomes: [
          'Mendukung konversi langsung antar format JPG, WEBP, dan PNG.',
          'Dilengkapi fitur crop dan kompresi ukuran gambar.',
          'Dibangun dengan Jetpack Compose, Clean Architecture, Koin, dan Ktor.',
        ],
        stack: ['Kotlin', 'Jetpack Compose', 'Clean Architecture', 'Koin', 'Ktor', 'Firebase'],
      },
      {
        id: 'urunan-bersama-work',
        title: 'Urunan Bersama',
        organization: 'Proyek Full-Stack Pribadi',
        category: 'Personal',
        role: 'Android & Backend Developer',
        year: 'Pribadi',
        logo: '/uber-logo.svg',
        logoAlt: 'Logo Urunan Bersama',
        summary:
          'Aplikasi galang dana mobile beserta REST API Golang yang terintegrasi dengan pembayaran Midtrans.',
        problem:
          'Dibangun sebagai proyek full-stack end-to-end yang memadukan payment gateway nyata dengan klien Android berbasis Jetpack Compose.',
        outcomes: [
          'Membangun layanan backend REST menggunakan Golang (Gin) dan PostgreSQL.',
          'Mengintegrasikan payment gateway Midtrans untuk transaksi donasi kampanye.',
          'Mengembangkan aplikasi Android menggunakan Jetpack Compose, Koin, dan Ktor.',
        ],
        stack: ['Kotlin', 'Jetpack Compose', 'Golang', 'Gin', 'PostgreSQL', 'Midtrans'],
      },
      {
        id: 'jogja-pos-work',
        title: 'Jogja POS',
        organization: 'Proyek Full-Stack Pribadi',
        category: 'Personal',
        role: 'Android & Backend Developer',
        year: 'Pribadi',
        logo: '/jogja-pos.svg',
        logoAlt: 'Logo Jogja POS',
        summary:
          'Aplikasi kasir (Point of Sale) Android dengan dukungan mode offline yang terhubung ke layanan Golang dan PostgreSQL.',
        problem:
          'Usaha ritel skala kecil membutuhkan pencatatan transaksi dan stok yang tetap berjalan lancar saat koneksi internet terputus.',
        outcomes: [
          'Menerapkan penyimpanan lokal offline-first menggunakan Android Room Database.',
          'Membangun endpoint inventori, pelanggan, dan penjualan dengan Golang (Gin) dan PostgreSQL.',
          'Merancang alur kasir di Android memakai Jetpack Compose dan Clean Architecture.',
        ],
        stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Golang', 'Gin', 'PostgreSQL'],
      },
    ],
    skillGroups: [
      {
        id: 'mobile-native',
        category: 'Android Native',
        items: [
          'Kotlin',
          'Jetpack Compose',
          'Clean Architecture',
          'MVVM / MVI',
          'Coroutines & Flow',
          'Hilt & Koin',
          'Retrofit & Ktor',
          'Room & SQLite',
          'DataStore',
          'Firebase',
        ],
      },
      {
        id: 'mobile-hybrid',
        category: 'Multiplatform & Hybrid',
        items: ['Compose Multiplatform (CMP)', 'Flutter', 'Dart'],
      },
      {
        id: 'backend-db',
        category: 'Backend & Basis Data',
        items: ['Golang', 'Node.js', 'PostgreSQL', 'MySQL', 'Redis', 'Docker'],
      },
      {
        id: 'testing-cicd',
        category: 'Testing & CI/CD',
        items: [
          'MockK',
          'JUnit',
          'Mockito',
          'GitLab CI/CD',
          'GitHub Actions',
          'Firebase App Distribution',
        ],
      },
      {
        id: 'mobile-security',
        category: 'Keamanan Mobile',
        items: [
          'SSL Pinning',
          'ProGuard Rules',
          'App Signing',
          'JNI-based Secure Storage',
        ],
      },
      {
        id: 'tools-agile',
        category: 'Perangkat, Proses & Bahasa',
        items: [
          'Android Studio',
          'VS Code',
          'Azure DevOps',
          'JIRA',
          'Agile / Scrum / Kanban',
          'Bahasa Indonesia (Aktif)',
          'Bahasa Inggris (Pasif)',
        ],
      },
    ],
    education: [
      {
        id: 'universitas-raharja',
        institution: 'Universitas Raharja',
        program: 'S1 Teknik Informatika (Konsentrasi Software Engineering)',
        period: 'Sep 2018 - Apr 2023',
        detail: 'IPK 3.28',
      },
      {
        id: 'bangkit-2021',
        institution: 'Bangkit Academy 2021',
        program: 'Jalur Mobile Development (Google, Tokopedia, Gojek, & Traveloka)',
        period: 'Feb 2021 - Jul 2021',
        detail: 'Pelatihan Intensif Industri',
      },
    ],
    certifications: CERTIFICATIONS,
  },
};
