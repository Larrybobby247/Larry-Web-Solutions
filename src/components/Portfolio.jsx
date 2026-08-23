import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFolderOpen, faArrowRight } from '@fortawesome/free-solid-svg-icons';

const projects = [
  {
    category: 'booking', catLabel: 'Booking', catColor: 'bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=450&fit=crop',
    title: 'Luxury Shortlet Booking',
    desc: 'Complete booking system with calendar, payments, and admin dashboard for a shortlet business in Lagos.',
    tags: ['React', 'Paystack']
  },
  {
    category: 'business', catLabel: 'Real Estate', catColor: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=450&fit=crop',
    title: 'Prime Realty Group',
    desc: 'Modern real estate platform with property listings, search filters, and contact forms for a Lagos-based agency.',
    tags: ['Next.js', 'SEO']
  },
  {
    category: 'ecommerce', catLabel: 'E-Commerce', catColor: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=450&fit=crop',
    title: 'Adeola Fashion Store',
    desc: 'Full e-commerce platform with cart, checkout, payment integration, and inventory management.',
    tags: ['React', 'Flutterwave']
  },
  {
    category: 'business', catLabel: 'Business', catColor: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=450&fit=crop',
    title: 'Taste of Lagos',
    desc: 'Elegant restaurant website with online menu, reservation system, and food gallery for a popular Lagos eatery.',
    tags: ['HTML/CSS', 'Responsive']
  },
  {
    category: 'portfolio', catLabel: 'Portfolio', catColor: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=450&fit=crop',
    title: 'Creative Developer Portfolio',
    desc: 'Stunning portfolio with smooth animations, project showcase, and contact integration for a creative professional.',
    tags: ['React', 'GSAP']
  },
  {
    category: 'business', catLabel: 'Business', catColor: 'bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=450&fit=crop',
    title: 'Growth Agency Landing',
    desc: 'High-converting landing page with lead capture, testimonials, and analytics for a digital marketing agency.',
    tags: ['Next.js', 'Analytics']
  },
];

const filters = ['all', 'business', 'booking', 'ecommerce', 'portfolio'];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');
  const filtered = activeFilter === 'all' ? projects : projects.filter(p => p.category === activeFilter);

  return (
    <section id="portfolio" className="py-24 lg:py-32 bg-gray-50 dark:bg-dark-800/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 dark:bg-brand-900/30 border border-brand-200 dark:border-brand-800 mb-6 reveal">
            <FontAwesomeIcon icon={faFolderOpen} className="w-4 h-4 text-brand-600" />
            <span className="text-sm font-medium text-brand-700 dark:text-brand-300">Portfolio</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 reveal">
            Projects That <span className="gradient-text">Speak for Themselves</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 reveal">
            A selection of recent work showcasing modern design, smooth functionality, and real business results.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 mb-12 reveal">
          {filters.map(f => (
            <button key={f} onClick={() => setActiveFilter(f)} className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${activeFilter === f ? 'bg-brand-600 text-white' : 'bg-gray-200 dark:bg-dark-700 text-gray-700 dark:text-gray-300 hover:bg-brand-100 dark:hover:bg-brand-900/30'}`}>
              {f === 'all' ? 'All Projects' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {filtered.map((p, i) => (
            <div key={i} className="group bg-white dark:bg-dark-800 rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-dark-700 hover:shadow-xl transition-all duration-300">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full ${p.catColor}`}>{p.catLabel}</span>
                  <div className="flex gap-2">
                    {p.tags.map((t, ti) => (
                      <span key={ti} className="px-2 py-1 bg-gray-100 dark:bg-dark-700 rounded text-[10px] text-gray-500 dark:text-gray-400">{t}</span>
                    ))}
                  </div>
                </div>
                <h3 className="font-display font-bold text-lg mb-2 group-hover:text-brand-600 transition-colors">{p.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{p.desc}</p>
                <a href="#" className="inline-flex items-center gap-2 text-brand-600 font-medium text-sm hover:gap-3 transition-all">
                  View Project <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}