import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMicrochip, faCode, faPalette, faFileCode, faAtom, faWind, faPenNib, faSearch } from '@fortawesome/free-solid-svg-icons';
import { faGithubSquare } from '@fortawesome/free-brands-svg-icons';

const skills = [
  { icon: faCode, name: 'HTML5', role: 'Structure', color: 'from-orange-400 to-orange-600', width: '95%' },
  { icon: faPalette, name: 'CSS3', role: 'Styling', color: 'from-blue-400 to-blue-600', width: '92%' },
  { icon: faFileCode, name: 'JavaScript', role: 'Interactivity', color: 'from-yellow-400 to-yellow-600', width: '88%' },
  { icon: faAtom, name: 'React', role: 'Frontend', color: 'from-cyan-400 to-cyan-600', width: '85%' },
  { icon: faWind, name: 'Tailwind CSS', role: 'Styling', color: 'from-brand-400 to-brand-600', width: '90%' },
  { icon: faCode, name: 'Next.js', role: 'Framework', color: 'from-gray-400 to-gray-600', width: '82%' },
  { icon: faCode, name: 'Vercel', role: 'Deployment', color: 'from-gray-400 to-gray-600', width: '88%' },
  { icon: faGithubSquare, name: 'GitHub', role: 'Version Control', color: 'from-purple-400 to-purple-600', width: '85%' },
  { icon: faPenNib, name: 'Figma', role: 'Design', color: 'from-pink-400 to-pink-600', width: '80%' },
  { icon: faSearch, name: 'SEO', role: 'Optimization', color: 'from-green-400 to-green-600', width: '87%' },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 dark:bg-brand-900/30 border border-brand-200 dark:border-brand-800 mb-6 reveal">
            <FontAwesomeIcon icon={faMicrochip} className="w-4 h-4 text-brand-600" />
            <span className="text-sm font-medium text-brand-700 dark:text-brand-300">Skills & Tools</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 reveal">
            Technologies I <span className="gradient-text">Work With</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 reveal">
            Modern, industry-standard tools and frameworks to build fast, scalable, and maintainable websites.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 stagger-children">
          {skills.map((s, i) => (
            <div key={i} className="card-hover bg-white dark:bg-dark-800 rounded-2xl p-6 border border-gray-100 dark:border-dark-700 shadow-sm text-center">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mx-auto mb-3`}>
                <FontAwesomeIcon icon={s.icon} className="w-7 h-7 text-white" />
              </div>
              <div className="font-semibold text-sm mb-1">{s.name}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{s.role}</div>
              <div className="mt-3 h-1.5 bg-gray-100 dark:bg-dark-700 rounded-full overflow-hidden">
                <div className="progress-fill h-full bg-gradient-to-r rounded-full" style={{width:'0%'}} data-width={s.width}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}