import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMessage, faStar, faBolt, faHeadphones, faComment, faWallet } from '@fortawesome/free-solid-svg-icons';

const testimonials = [
  {
    text: "The website came out clean and professional. Communication was smooth and delivery was fast. My clients now take my business more seriously.",
    initials: 'JD', color: 'from-blue-400 to-blue-600', name: 'John D.', role: 'Business Owner, Lagos'
  },
  {
    text: "He helped set up our booking system perfectly and made the process easy. Our shortlet occupancy rate increased by 40% after the website launch.",
    initials: 'MK', color: 'from-green-400 to-green-600', name: 'Mrs. Kemi', role: 'Shortlet Owner, Ibadan'
  },
  {
    text: "Our business now looks more trustworthy online. The redesign brought us more inquiries than ever before. Highly recommended!",
    initials: 'SA', color: 'from-purple-400 to-purple-600', name: 'Samuel A.', role: 'Restaurant Owner, Abuja'
  },
];

const trustIndicators = [
  { icon: faBolt, title: 'Fast Delivery', desc: 'Projects delivered on time' },
  { icon: faHeadphones, title: 'Reliable Support', desc: 'Always here to help' },
  { icon: faComment, title: 'Professional', desc: 'Clear communication' },
  { icon: faWallet, title: 'Affordable', desc: 'Fair transparent pricing' },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 dark:bg-brand-900/30 border border-brand-200 dark:border-brand-800 mb-6 reveal">
            <FontAwesomeIcon icon={faMessage} className="w-4 h-4 text-brand-600" />
            <span className="text-sm font-medium text-brand-700 dark:text-brand-300">Testimonials</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 reveal">
            What Clients <span className="gradient-text">Say About Me</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 reveal">
            Real feedback from real clients who trusted Larry Web Solutions with their online presence.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 stagger-children">
          {testimonials.map((t, i) => (
            <div key={i} className="card-hover bg-white dark:bg-dark-800 rounded-2xl p-8 border border-gray-100 dark:border-dark-700 shadow-sm">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, si) => (
                  <FontAwesomeIcon key={si} icon={faStar} className="w-5 h-5 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-6 italic">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold`}>{t.initials}</div>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 reveal">
          {trustIndicators.map((ti, i) => (
            <div key={i} className="text-center p-6 rounded-2xl bg-gray-50 dark:bg-dark-800/50 border border-gray-100 dark:border-dark-700">
              <div className="w-12 h-12 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center mx-auto mb-3">
                <FontAwesomeIcon icon={ti.icon} className="w-6 h-6 text-brand-600" />
              </div>
              <div className="font-semibold text-sm">{ti.title}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{ti.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}