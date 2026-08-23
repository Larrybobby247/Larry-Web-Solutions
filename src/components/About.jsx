import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faCode, faBolt, faWallet, faMobileAlt, faClock, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import Profile from '../assets/profile.jpg'

export default function About() {
  const features = [
    { icon: faBolt, title: 'Fast Communication', desc: 'Quick response times' },
    { icon: faWallet, title: 'Affordable Pricing', desc: 'Quality within budget' },
    { icon: faMobileAlt, title: 'Mobile First', desc: 'Responsive on all devices' },
    { icon: faClock, title: 'Fast Turnaround', desc: 'Quick delivery times' },
  ];

  return (
    <section id="about" className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative reveal">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-500/20 to-brand-300/10 rounded-3xl blur-2xl"></div>
              <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 dark:from-dark-800 dark:to-dark-700 rounded-3xl overflow-hidden shadow-2xl border border-gray-200 dark:border-dark-600 aspect-[4/5]">
                <img src={Profile} alt="Lawrence Adebowale" className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass rounded-2xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-brand-600 flex items-center justify-center text-white">
                        <FontAwesomeIcon icon={faCode} className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm">Lawrence Adebowale</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">Full-Stack Developer</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white dark:bg-dark-800 rounded-2xl p-4 shadow-xl border border-gray-100 dark:border-dark-600">
              <div className="text-center">
                <div className="font-display font-bold text-3xl text-brand-600">3+</div>
                <div className="text-xs text-gray-500">Years Experience</div>
              </div>
            </div>
          </div>
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 dark:bg-brand-900/30 border border-brand-200 dark:border-brand-800 mb-6 reveal">
              <FontAwesomeIcon icon={faUser} className="w-4 h-4 text-brand-600" />
              <span className="text-sm font-medium text-brand-700 dark:text-brand-300">About Me</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 reveal">
              Building Digital Experiences That <span className="gradient-text">Drive Results</span>
            </h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-300 mb-8 reveal">
              <p className="text-lg">
                Hi, I'm <strong className="text-gray-900 dark:text-white">Lawrence Adebowale</strong>, a freelance web developer based in <strong className="text-gray-900 dark:text-white">Ibadan, Nigeria</strong>. I help businesses, brands, startups, and creators build modern websites and mobile apps that attract customers and increase credibility online.
              </p>
              <p>
                With over 3 years of experience in web and app development, I specialize in creating fast, responsive, and conversion-focused digital solutions. My mission is simple: to help Nigerian businesses establish a powerful online presence that drives real results.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 mb-8 reveal">
              {features.map((f, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 dark:bg-dark-800/50 border border-gray-100 dark:border-dark-700">
                  <div className="w-10 h-10 rounded-lg bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center flex-shrink-0">
                    <FontAwesomeIcon icon={f.icon} className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{f.title}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-medium transition-all btn-shine reveal">
              Work With Me <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}