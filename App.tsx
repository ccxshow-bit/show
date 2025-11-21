import React, { useState, useEffect } from 'react';
import { PROFILE, RESEARCH_AREAS, PROJECTS, PUBLICATIONS, AWARDS, SOCIAL_POSITIONS } from './constants';

// Icons as SVG components to avoid external dependencies
const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="18" x2="20" y2="18"></line></svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);

const MicroscopeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>
);

const DnaIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m2 15 4.43-4.77a6 6 0 0 1 8.74 0L22 17"/><path d="m22 12-4.3-4.87a6 6 0 0 0-8.8 0L2 14"/><path d="M2 22v-8"/><path d="M22 22v-8"/><path d="M12 22v-6.5"/><path d="M12 8.5V2"/><path d="M7 22v-3"/><path d="M17 22v-3"/><path d="M7 5V2"/><path d="M17 5V2"/></svg>
);

const HeartPulseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);

const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
);

const GraduationCapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
);

const ExternalLinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
);

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <header 
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-white py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('home')}>
            <div className="w-8 h-8 bg-ocean-600 rounded-lg flex items-center justify-center text-white font-bold">
              C
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">
              Chen<span className="text-ocean-600">Lab</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-8">
            {['Home', 'Research', 'Publications', 'Projects', 'Awards', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-sm font-medium text-slate-600 hover:text-ocean-600 transition-colors"
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-slate-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-lg">
            <div className="flex flex-col p-4 space-y-4">
              {['Home', 'Research', 'Publications', 'Projects', 'Awards', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-left text-base font-medium text-slate-600 hover:text-ocean-600 py-2"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section id="home" className="relative bg-slate-900 text-white py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-ocean-900 to-slate-900 opacity-90"></div>
          <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(#38bdf8 1px, transparent 1px)', backgroundSize: '30px 30px'}}></div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <div className="inline-block px-3 py-1 bg-ocean-500/20 border border-ocean-400/30 rounded-full text-ocean-300 text-sm font-medium mb-2">
                Food-derived EVs & Precision Medicine
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
                {PROFILE.name}
              </h1>
              <p className="text-xl text-slate-300 font-light max-w-2xl">
                {PROFILE.title} at {PROFILE.university}. <br/>
                Dedicated to unravelling the potential of extracellular vesicles in health and disease.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button 
                  onClick={() => scrollToSection('publications')}
                  className="px-6 py-3 bg-ocean-600 hover:bg-ocean-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-ocean-900/20"
                >
                  View Publications
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg font-medium transition-colors backdrop-blur-sm"
                >
                  Contact Lab
                </button>
              </div>
            </div>
            
            {/* Profile Card */}
            <div className="w-full md:w-1/3 lg:w-1/4">
              <div className="bg-white text-slate-800 rounded-2xl p-6 shadow-2xl transform md:rotate-2 hover:rotate-0 transition-transform duration-500">
                {/* Profile Photo */}
                <div className="relative mx-auto mb-6 w-32 h-32">
                  <img 
                    src="./profile.jpg" 
                    alt={PROFILE.name} 
                    className="w-full h-full rounded-full object-cover object-center shadow-xl border-4 border-white bg-ocean-100"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling?.classList.remove('hidden');
                    }}
                  />
                  {/* Fallback if image fails to load */}
                  <div className="hidden w-full h-full rounded-full bg-ocean-100 flex items-center justify-center text-ocean-600 text-3xl font-bold border-4 border-white">
                    CC
                  </div>
                </div>

                <h3 className="text-center font-bold text-xl mb-1">{PROFILE.name.split(' ')[0]}</h3>
                <p className="text-center text-sm text-slate-500 mb-6">{PROFILE.department}</p>
                
                <div className="space-y-3 text-sm border-t border-slate-100 pt-4">
                  <div className="flex items-start gap-3">
                    <MailIcon />
                    <a href={`mailto:${PROFILE.email}`} className="text-ocean-600 hover:underline break-all">{PROFILE.email}</a>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPinIcon />
                    <span>{PROFILE.office}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <GraduationCapIcon />
                    <span>Ph.D. Xiamen University</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Biography Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <span className="w-1 h-8 bg-ocean-500 rounded-full"></span>
              Biography
            </h2>
            <div className="prose prose-lg prose-slate text-slate-600">
              <p className="leading-relaxed">
                {PROFILE.intro}
              </p>
            </div>

            <div className="mt-12 grid md:grid-cols-2 gap-8">
               <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                 <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                   <GraduationCapIcon /> Education
                 </h3>
                 <div className="space-y-4">
                   {PROFILE.education.map((edu, idx) => (
                     <div key={idx} className="relative pl-6 border-l-2 border-ocean-200">
                       <div className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-ocean-400"></div>
                       <div className="text-sm text-ocean-600 font-mono mb-1">{edu.year}</div>
                       <div className="font-medium text-slate-900">{edu.degree}</div>
                       <div className="text-sm text-slate-500">{edu.school}</div>
                     </div>
                   ))}
                 </div>
               </div>

               <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                 <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                   <ExternalLinkIcon /> Professional Service
                 </h3>
                 <ul className="space-y-3">
                   {SOCIAL_POSITIONS.map((pos) => (
                     <li key={pos.id} className="flex items-start gap-2 text-sm text-slate-600">
                       <span className="mt-1.5 w-1.5 h-1.5 bg-ocean-400 rounded-full flex-shrink-0"></span>
                       <span>{pos.title}</span>
                     </li>
                   ))}
                 </ul>
               </div>
            </div>
          </div>
        </section>

        {/* Research Areas */}
        <section id="research" className="py-20 bg-ocean-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Research Focus</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Exploring the frontiers of food-derived extracellular vesicles and their applications in medicine.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {RESEARCH_AREAS.map((area, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group">
                  <div className="w-16 h-16 bg-ocean-50 rounded-2xl flex items-center justify-center text-ocean-600 mb-6 group-hover:scale-110 group-hover:bg-ocean-100 transition-all">
                    {area.iconName === 'microscope' && <MicroscopeIcon />}
                    {area.iconName === 'dna' && <DnaIcon />}
                    {area.iconName === 'heart-pulse' && <HeartPulseIcon />}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{area.title}</h3>
                  <p className="text-slate-600 leading-relaxed">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Publications */}
        <section id="publications" className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-bold text-slate-900">Selected Publications</h2>
              <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm font-medium">{PUBLICATIONS.length} Papers</span>
            </div>
            
            <div className="space-y-6">
              {PUBLICATIONS.map((pub, index) => (
                <div key={pub.id} className="flex gap-4 md:gap-6 group">
                   <div className="hidden md:flex flex-col items-center pt-1 min-w-[3rem]">
                     <span className="text-xl font-bold text-slate-300 group-hover:text-ocean-400 transition-colors">
                       {PUBLICATIONS.length - index}
                     </span>
                   </div>
                   <div className="flex-1 bg-white border border-slate-100 p-6 rounded-xl hover:border-ocean-200 hover:shadow-lg transition-all duration-200">
                     <h3 className="text-lg font-semibold text-slate-900 mb-2 leading-snug">
                       {pub.title}
                     </h3>
                     <p className="text-slate-600 text-sm mb-3 italic">
                       {pub.authors}
                     </p>
                     <div className="flex flex-wrap items-center gap-3 text-sm">
                       <span className="font-bold text-ocean-700 bg-ocean-50 px-2 py-1 rounded">
                         {pub.journal}
                       </span>
                       <span className="text-slate-500">{pub.year}</span>
                       {pub.impactFactor && (
                         <span className="text-amber-600 font-medium bg-amber-50 px-2 py-1 rounded border border-amber-100 text-xs">
                           {pub.impactFactor}
                         </span>
                       )}
                     </div>
                   </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Funded Projects</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {PROJECTS.map((project) => (
                <div key={project.id} className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-ocean-500 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wide ${
                      project.status === 'Ongoing' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {project.status || 'Project'}
                    </span>
                    <span className="text-sm text-slate-400 font-mono">{project.duration}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{project.title}</h3>
                  <p className="text-sm text-ocean-600 font-medium mb-1">{project.type}</p>
                  <p className="text-sm text-slate-500">Role: {project.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Awards */}
        <section id="awards" className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Honors & Awards</h2>
            <div className="grid gap-4">
              {AWARDS.map((award) => (
                <div key={award.id} className="flex items-center gap-4 p-4 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="w-16 font-mono text-ocean-600 font-bold text-lg text-right flex-shrink-0">
                    {award.year}
                  </div>
                  <div className="w-px h-8 bg-slate-200 hidden sm:block"></div>
                  <div className="flex-1">
                    <div className="font-medium text-slate-900">{award.title}</div>
                    <div className="text-sm text-slate-500">{award.rank}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact / Footer */}
        <footer id="contact" className="bg-slate-900 text-slate-300 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">Contact Us</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPinIcon />
                    <div>
                      <p className="font-medium text-white">Chen Lab</p>
                      <p>{PROFILE.office}</p>
                      <p>{PROFILE.department}</p>
                      <p>{PROFILE.address}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                     <MailIcon />
                     <a href={`mailto:${PROFILE.email}`} className="text-ocean-400 hover:text-ocean-300 transition-colors">
                       {PROFILE.email}
                     </a>
                  </div>
                </div>
              </div>
              <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 text-center">
                <p className="text-lg mb-4">"Unraveling the secrets of life, one vesicle at a time."</p>
                <div className="text-sm text-slate-500">
                  &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.<br/>
                  Jimei University, Xiamen, China.
                </div>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;