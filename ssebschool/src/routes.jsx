import { lazy, createElement } from 'react';

const Home = lazy(() => import('./pages/Home.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Programs = lazy(() => import('./pages/Programs.jsx'));
const Faculty = lazy(() => import('./pages/Faculty.jsx'));
const Facilities = lazy(() => import('./pages/Facilities.jsx'));
const Committees = lazy(() => import('./pages/Committees.jsx'));
const MandatoryDisclosure = lazy(() => import('./pages/MandatoryDisclosure.jsx'));
const UGCSelfDisclosure = lazy(() => import('./pages/UGCSelfDisclosure.jsx'));
const NAAC = lazy(() => import('./pages/NAAC.jsx'));
const Grievance = lazy(() => import('./pages/Grievance.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const Admissions = lazy(() => import('./pages/Admissions.jsx'));
const Scholarships = lazy(() => import('./pages/Scholarships.jsx'));
const AcademicCalendar = lazy(() => import('./pages/AcademicCalendar.jsx'));
const Syllabus = lazy(() => import('./pages/Syllabus.jsx'));
const PlacementCell = lazy(() => import('./pages/Placements/Cell.jsx'));
const IndustryConnect = lazy(() => import('./pages/Placements/IndustryConnect.jsx'));
const Activities = lazy(() => import('./pages/Placements/Activities.jsx'));
const Statistics = lazy(() => import('./pages/Placements/Statistics.jsx'));
const Recruiters = lazy(() => import('./pages/Placements/Recruiters.jsx'));

export default [
  { path: '/', element: createElement(Home) },
  { path: '/about', element: createElement(About) },
  { path: '/programs', element: createElement(Programs) },
  { path: '/faculty', element: createElement(Faculty) },
  { path: '/facilities', element: createElement(Facilities) },
  { path: '/committees', element: createElement(Committees) },
  { path: '/mandatory-disclosure', element: createElement(MandatoryDisclosure) },
  { path: '/ugc-self-disclosure', element: createElement(UGCSelfDisclosure) },
  { path: '/naac', element: createElement(NAAC) },
  { path: '/grievance-redressal', element: createElement(Grievance) },
  { path: '/contact', element: createElement(Contact) },
  { path: '/admissions', element: createElement(Admissions) },
  { path: '/scholarships', element: createElement(Scholarships) },
  { path: '/programs/academic-calendar', element: createElement(AcademicCalendar) },
  { path: '/programs/syllabus', element: createElement(Syllabus) },
  { path: '/placements/cell', element: createElement(PlacementCell) },
  { path: '/placements/industry-connect', element: createElement(IndustryConnect) },
  { path: '/placements/activities', element: createElement(Activities) },
  { path: '/placements/statistics', element: createElement(Statistics) },
  { path: '/placements/recruiters', element: createElement(Recruiters) },
];