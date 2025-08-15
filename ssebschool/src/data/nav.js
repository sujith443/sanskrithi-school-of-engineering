export const NAV = [
  { 
    label: 'Home', 
    href: '/',
    description: 'Welcome to SSB Puttaparthi'
  },

  { 
    label: 'About', 
    href: '/about',
    description: 'Learn about our mission, vision and heritage',
    children: [
      { 
        label: 'About SSB', 
        href: '/about',
        description: 'Our story, mission, and values'
      },
      { 
        label: 'Inspired Beginnings', 
        href: '/about/inspired-beginnings',
        description: 'The founding story of SSB'
      },
      { 
        label: 'Chairman\'s Message', 
        href: '/about/chairman-message',
        description: 'Message from our Chairman'
      },
      { 
        label: 'Dean\'s Message', 
        href: '/about/deans-message',
        description: 'Academic leadership perspective'
      },
      { 
        label: 'Governing Body', 
        href: '/about/governing-body',
        description: 'Our governing council members'
      },
      { 
        label: 'MOUs & Partnerships', 
        href: '/about/mous',
        description: 'Industry and academic partnerships'
      },
      { 
        label: 'RIT Program', 
        href: '/about/rit-program',
        description: 'Research and Innovation initiatives'
      },
      {
        label: 'Awards & Recognition',
        href: '/about/awards',
        description: 'Honors and achievements'
      }
    ]
  },

  { 
    label: 'Programs', 
    href: '/programs',
    description: 'Explore our MBA and PGDM offerings',
    children: [
      { 
        label: 'All Programs', 
        href: '/programs',
        description: 'Overview of MBA and PGDM programs'
      },
      { 
        label: 'MBA Program', 
        href: '/programs/mba',
        description: 'Master of Business Administration'
      },
      { 
        label: 'PGDM Program', 
        href: '/programs/pgdm',
        description: 'Post Graduate Diploma in Management'
      },
      { 
        label: 'Specializations', 
        href: '/programs/specializations',
        description: 'Available specialization options'
      },
      { 
        label: 'Curriculum & Syllabus', 
        href: 'https://sanskrithibschool.com/assets/docs/Syllabus.pdf', 
        external: true,
        description: 'Download detailed syllabus'
      },
      { 
        label: 'Academic Calendar', 
        href: '/programs/academic-calendar',
        description: 'Important academic dates'
      },
      { 
        label: 'Admissions', 
        href: '/admissions',
        description: 'How to apply and join SSB'
      },
      { 
        label: 'Scholarships', 
        href: '/scholarships',
        description: 'Financial aid and merit scholarships'
      }
    ]
  },

  { 
    label: 'Faculty', 
    href: '/faculty',
    description: 'Meet our distinguished faculty members'
  },

  { 
    label: 'Placements', 
    href: '/placements',
    description: 'Career services and placement records',
    children: [
      { 
        label: 'Placement Overview', 
        href: '/placements',
        description: 'Our placement philosophy and approach'
      },
      { 
        label: 'Placement Cell', 
        href: '/placements/cell',
        description: 'Career services and support'
      },
      { 
        label: 'Industry Connect', 
        href: '/placements/industry-connect',
        description: 'Corporate partnerships and interactions'
      },
      { 
        label: 'Training & Activities', 
        href: '/placements/activities',
        description: 'Skill development and training programs'
      },
      { 
        label: 'Placement Statistics', 
        href: '/placements/statistics',
        description: 'Year-wise placement data and trends'
      },
      { 
        label: 'Our Recruiters', 
        href: '/placements/recruiters',
        description: 'Companies that hire our graduates'
      },
      {
        label: 'Success Stories',
        href: '/placements/success-stories',
        description: 'Alumni achievements and testimonials'
      },
      {
        label: 'Internship Program',
        href: '/placements/internships',
        description: 'Summer internship opportunities'
      }
    ]
  },

  { 
    label: 'Campus Life', 
    href: '/campus-life',
    description: 'Facilities, activities and student experience',
    children: [
      { 
        label: 'Campus Overview', 
        href: '/facilities',
        description: 'Our beautiful Puttaparthi campus'
      },
      { 
        label: 'Academic Facilities', 
        href: '/facilities/academic',
        description: 'Classrooms, library, and labs'
      },
      { 
        label: 'Library & Resources', 
        href: '/facilities/library',
        description: 'Digital and physical learning resources'
      },
      { 
        label: 'IT Infrastructure', 
        href: '/facilities/it-infrastructure',
        description: 'Technology and computing facilities'
      },
      { 
        label: 'Sports & Recreation', 
        href: '/facilities/sports',
        description: 'Sports facilities and activities'
      },
      { 
        label: 'Hostel & Accommodation', 
        href: '/facilities/student-residential',
        description: 'On-campus living facilities'
      },
      { 
        label: 'Transport Services', 
        href: '/facilities/transport',
        description: 'Campus and city transportation'
      },
      {
        label: 'Student Clubs',
        href: '/campus-life/clubs',
        description: 'Student organizations and activities'
      },
      {
        label: 'Events & Festivals',
        href: '/campus-life/events',
        description: 'Annual events and celebrations'
      }
    ]
  },

  // { 
  //   label: 'Research & Innovation', 
  //   href: '/research',
  //   description: 'Research initiatives and innovation programs',
  //   children: [
  //     {
  //       label: 'Research Centers',
  //       href: '/research/centers',
  //       description: 'Specialized research facilities'
  //     },
  //     {
  //       label: 'Faculty Research',
  //       href: '/research/faculty',
  //       description: 'Ongoing research projects'
  //     },
  //     {
  //       label: 'Student Research',
  //       href: '/research/student',
  //       description: 'Student research opportunities'
  //     },
  //     {
  //       label: 'Publications',
  //       href: '/research/publications',
  //       description: 'Research papers and articles'
  //     },
  //     {
  //       label: 'Innovation Lab',
  //       href: '/research/innovation-lab',
  //       description: 'Startup incubation and innovation'
  //     },
  //     {
  //       label: 'Conferences & Seminars',
  //       href: '/research/conferences',
  //       description: 'Academic events and symposiums'
  //     }
  //   ]
  // },

  { 
    label: 'Governance', 
    href: '/governance',
    description: 'Institutional governance and compliance',
    children: [
      { 
        label: 'Committees & Cells', 
        href: '/committees',
        description: 'Various institutional committees'
      },
      { 
        label: 'Mandatory Disclosure', 
        href: '/mandatory-disclosure',
        description: 'Statutory information and reports'
      },
      { 
        label: 'UGC Self-disclosure', 
        href: '/ugc-self-disclosure',
        description: 'UGC compliance documentation'
      },
      { 
        label: 'NAAC Accreditation', 
        href: '/naac',
        description: 'Quality assessment and accreditation'
      },
      { 
        label: 'Grievance Redressal', 
        href: '/grievance-redressal',
        description: 'Student grievance portal'
      },
      {
        label: 'Anti-Ragging Policy',
        href: '/governance/anti-ragging',
        description: 'Anti-ragging measures and reporting'
      },
      {
        label: 'RTI Information',
        href: '/governance/rti',
        description: 'Right to Information details'
      }
    ]
  },

  // { 
  //   label: 'Alumni', 
  //   href: '/alumni',
  //   description: 'Connect with our alumni network',
  //   children: [
  //     {
  //       label: 'Alumni Network',
  //       href: '/alumni',
  //       description: 'Join our global alumni community'
  //     },
  //     {
  //       label: 'Alumni Directory',
  //       href: '/alumni/directory',
  //       description: 'Connect with fellow graduates'
  //     },
  //     {
  //       label: 'Alumni Events',
  //       href: '/alumni/events',
  //       description: 'Reunions and networking events'
  //     },
  //     {
  //       label: 'Alumni Stories',
  //       href: '/alumni/stories',
  //       description: 'Success stories and achievements'
  //     },
  //     {
  //       label: 'Give Back',
  //       href: '/alumni/give-back',
  //       description: 'Support current students and institution'
  //     },
  //     {
  //       label: 'Career Services',
  //       href: '/alumni/career-services',
  //       description: 'Continued career support'
  //     }
  //   ]
  // },

  { 
    label: 'Contact Us', 
    href: '/contact',
    description: 'Get in touch with us'
  }
];

// Quick navigation items for mobile and footer
export const quickNav = [
  { label: 'Admissions', href: '/admissions', icon: '📝' },
  { label: 'Programs', href: '/programs', icon: '📚' },
  { label: 'Placements', href: '/placements/statistics', icon: '💼' },
  { label: 'Campus Tour', href: '/facilities', icon: '🏫' },
  { label: 'Faculty', href: '/faculty', icon: '👨‍🏫' },
  { label: 'Contact', href: '/contact', icon: '📞' }
];

// Footer navigation structure
export const footerNav = {
  academic: {
    title: 'Academic',
    links: [
      { label: 'MBA Program', href: '/programs/mba' },
      { label: 'PGDM Program', href: '/programs/pgdm' },
      { label: 'Faculty', href: '/faculty' },
      { label: 'Academic Calendar', href: '/programs/academic-calendar' },
      { label: 'Library', href: '/facilities/library' }
    ]
  },
  admissions: {
    title: 'Admissions',
    links: [
      { label: 'How to Apply', href: '/admissions' },
      { label: 'Eligibility', href: '/admissions#eligibility' },
      { label: 'Scholarships', href: '/scholarships' },
      { label: 'Fee Structure', href: '/admissions#fees' },
      { label: 'FAQ', href: '/admissions#faq' }
    ]
  },
  campus: {
    title: 'Campus Life',
    links: [
      { label: 'Facilities', href: '/facilities' },
      { label: 'Hostel', href: '/facilities/student-residential' },
      { label: 'Sports', href: '/facilities/sports' },
      { label: 'Student Clubs', href: '/campus-life/clubs' },
      { label: 'Events', href: '/campus-life/events' }
    ]
  },
  career: {
    title: 'Career & Placements',
    links: [
      { label: 'Placement Statistics', href: '/placements/statistics' },
      { label: 'Our Recruiters', href: '/placements/recruiters' },
      { label: 'Training Programs', href: '/placements/activities' },
      { label: 'Alumni Network', href: '/alumni' },
      { label: 'Success Stories', href: '/placements/success-stories' }
    ]
  },
  about: {
    title: 'About SSB',
    links: [
      { label: 'Our Story', href: '/about' },
      { label: 'Leadership', href: '/about/chairman-message' },
      { label: 'Governance', href: '/committees' },
      { label: 'Awards', href: '/about/awards' },
      { label: 'Contact Us', href: '/contact' }
    ]
  }
};

// Breadcrumb helper
export const getBreadcrumb = (pathname) => {
  const pathParts = pathname.split('/').filter(Boolean);
  const breadcrumbs = [{ label: 'Home', href: '/' }];
  
  let currentPath = '';
  for (const part of pathParts) {
    currentPath += `/${part}`;
    
    // Find the nav item for this path
    const findNavItem = (items, path) => {
      for (const item of items) {
        if (item.href === path) return item;
        if (item.children) {
          const found = findNavItem(item.children, path);
          if (found) return found;
        }
      }
      return null;
    };
    
    const navItem = findNavItem(NAV, currentPath);
    if (navItem) {
      breadcrumbs.push({
        label: navItem.label,
        href: currentPath
      });
    } else {
      // Fallback for dynamic routes
      breadcrumbs.push({
        label: part.charAt(0).toUpperCase() + part.slice(1).replace('-', ' '),
        href: currentPath
      });
    }
  }
  
  return breadcrumbs;
};