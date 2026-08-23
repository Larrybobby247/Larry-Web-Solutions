import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faShoppingCart, faCalendarCheck, faBuilding, faMobileAlt, faGraduationCap, faSync, faCheck, faArrowRight } from '@fortawesome/free-solid-svg-icons';

const services = [
  {
    icon: faShoppingCart,
    title: 'E-commerce Development',
    desc: 'Full-featured online stores with product catalogs, cart, checkout, and payment integration.',
    features: ['Product catalog & search', 'Secure checkout', 'Paystack / Flutterwave', 'Order management'],
    link: "https://wa.me/2348114784915?text=Hi%20Larry,%20I'm%20interested%20in%20E-commerce%20Development"
  },
  {
    icon: faCalendarCheck,
    title: 'Booking & Reservation Systems',
    desc: 'Smart booking platforms for hotels, shortlets, salons, events, and appointment-based businesses.',
    features: ['Real-time availability', 'Calendar integration', 'Automated confirmations', 'Payment on booking'],
    link: "https://wa.me/2348114784915?text=Hi%20Larry,%20I'm%20interested%20in%20a%20Booking%20%26%20Reservation%20System"
  },
  {
    icon: faBuilding,
    title: 'Real Estate Websites & Platforms',
    desc: 'Property listing platforms with search, filters, virtual tours, and lead capture for realtors and agencies.',
    features: ['Property listings & filters', 'Virtual tour support', 'Agent profiles', 'Lead capture forms'],
    link: "https://wa.me/2348114784915?text=Hi%20Larry,%20I'm%20interested%20in%20a%20Real%20Estate%20Website"
  },
  {
    icon: faMobileAlt,
    title: 'Mobile App Development',
    desc: "Cross-platform mobile apps for iOS and Android that bring your business directly into your customers' hands.",
    features: ['iOS & Android', 'Push notifications', 'In-app payments', 'User authentication'],
    link: "https://wa.me/2348114784915?text=Hi%20Larry,%20I'm%20interested%20in%20Mobile%20App%20Development"
  },
  {
    icon: faGraduationCap,
    title: 'School Websites & Portals',
    desc: 'Complete school management websites with portals for students, parents, and staff.',
    features: ['Student portals', 'Result checking system', 'Online admission', 'Fee payment integration'],
    link: "https://wa.me/2348114784915?text=Hi%20Larry,%20I'm%20interested%20in%20a%20School%20Website%20%26%20Portal"
  },
  {
    icon: faSync,
    title: 'Website Redesign',
    desc: 'Transform your outdated website into a modern, high-performing digital asset.',
    features: ['Modern UI/UX', 'Speed optimization', 'Content migration', 'SEO preservation'],
    link: "https://wa.me/2348114784915?text=Hi%20Larry,%20I'm%20interested%20in%20Website%20Redesign"
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-gray-50 dark:bg-dark-800/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 dark:bg-brand-900/30 border border-brand-200 dark:border-brand-800 mb-6 reveal">
            <FontAwesomeIcon icon={faBriefcase} className="w-4 h-4 text-brand-600" />
            <span className="text-sm font-medium text-brand-700 dark:text-brand-300">Services</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 reveal">
            Everything You Need to <span className="gradient-text">Grow Online</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 reveal">
            From simple landing pages to complex booking systems, I provide comprehensive web solutions tailored to your business needs.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {services.map((s, i) => (
            <div key={i} className="card-hover bg-white dark:bg-dark-800 rounded-2xl p-6 border border-gray-100 dark:border-dark-700 shadow-sm">
              <div className="bg-gradient-to-br from-brand-50 to-brand-100 dark:from-brand-900/20 dark:to-brand-800/20 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <FontAwesomeIcon icon={s.icon} className="w-7 h-7 text-brand-600" />
              </div>
              <h3 className="font-display font-bold text-xl mb-2">{s.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{s.desc}</p>
              <ul className="space-y-2 mb-6">
                {s.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <FontAwesomeIcon icon={faCheck} className="w-4 h-4 text-brand-600" />{f}
                  </li>
                ))}
              </ul>
              <a href={s.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-brand-600 font-medium text-sm hover:gap-3 transition-all">
                Get Started <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}