import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTasks } from '@fortawesome/free-solid-svg-icons';

const steps = [
  { num: 1, title: 'Consultation', desc: 'We discuss your goals, target audience, and vision for the website. I listen carefully to understand exactly what you need.', align: 'left' },
  { num: 2, title: 'Design Preview', desc: 'I create a visual mockup of your website so you can see exactly how it will look before development begins.', align: 'right' },
  { num: 3, title: 'Development', desc: 'I build your website with clean code, modern technologies, and best practices for speed and SEO.', align: 'left' },
  { num: 4, title: 'Review & Revisions', desc: 'You review the website and request changes. I make revisions until you are 100% satisfied with the result.', align: 'right' },
  { num: 5, title: 'Launch', desc: 'Your website goes live! I handle domain setup, hosting, and ensure everything works perfectly from day one.', align: 'left' },
];

export default function Process() {
  return (
    <section id="process" className="py-24 lg:py-32 bg-gray-50 dark:bg-dark-800/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 dark:bg-brand-900/30 border border-brand-200 dark:border-brand-800 mb-6 reveal">
            <FontAwesomeIcon icon={faTasks} className="w-4 h-4 text-brand-600" />
            <span className="text-sm font-medium text-brand-700 dark:text-brand-300">Process</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 reveal">
            How We <span className="gradient-text">Work Together</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 reveal">
            A simple, transparent process designed to deliver your dream website without stress.
          </p>
        </div>
        <div className="relative max-w-4xl mx-auto">
          <div className="hidden md:block timeline-line"></div>
          <div className="space-y-12 md:space-y-0">
            {steps.map((step, i) => (
              <div key={i} className="relative md:flex items-center justify-between reveal">
                {step.align === 'left' ? (
                  <>
                    <div className="md:w-5/12 md:text-right md:pr-12 mb-4 md:mb-0">
                      <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 border border-gray-100 dark:border-dark-700 shadow-sm card-hover">
                        <h3 className="font-display font-bold text-xl mb-2">{step.num}. {step.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{step.desc}</p>
                      </div>
                    </div>
                    <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-brand-600 text-white items-center justify-center font-bold text-lg shadow-lg shadow-brand-500/30 z-10">{step.num}</div>
                    <div className="md:w-5/12 md:pl-12"></div>
                  </>
                ) : (
                  <>
                    <div className="md:w-5/12 md:pr-12"></div>
                    <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-brand-600 text-white items-center justify-center font-bold text-lg shadow-lg shadow-brand-500/30 z-10">{step.num}</div>
                    <div className="md:w-5/12 md:text-left md:pl-12 mb-4 md:mb-0">
                      <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 border border-gray-100 dark:border-dark-700 shadow-sm card-hover">
                        <h3 className="font-display font-bold text-xl mb-2">{step.num}. {step.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{step.desc}</p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}