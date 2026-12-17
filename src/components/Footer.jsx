import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTwitter, faGithub, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import logo from '../assets/logo.png'

export default function Footer() {
  return (
    <footer className="py-16 bg-gray-50 dark:bg-dark-800/50 border-t border-gray-100 dark:border-dark-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <img src={logo} alt="" className='w-28'/>
              {/* <div>
                <span className="font-display font-bold text-lg">Larry Web</span>
                <span className="font-display font-bold text-lg gradient-text">Solutions</span>
              </div> */}
            </a>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Building modern websites and mobile apps for businesses that want to grow online. Based in Ibadan, Nigeria.</p>
            <div className="flex gap-3">
              <a href="https://x.com/chosen_farmer" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-dark-700 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-brand-600 transition-all">
                <FontAwesomeIcon icon={faTwitter} className="w-4 h-4" />
              </a>
              <a href="https://github.com/Larrybobby247" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-dark-700 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-brand-600 transition-all">
                <FontAwesomeIcon icon={faGithub} className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-dark-700 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-brand-600 transition-all">
                <FontAwesomeIcon icon={faInstagram} className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-dark-700 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-brand-600 transition-all">
                <FontAwesomeIcon icon={faLinkedin} className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['About', 'Services', 'Portfolio', 'Pricing', 'Contact'].map(link => (
                <li key={link}><a href={`#${link.toLowerCase()}`} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {['E-commerce Development', 'Booking & Reservations', 'Real Estate Platforms', 'Mobile App Development', 'School Websites & Portals'].map(s => (
                <li key={s}><a href="#services" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li className="text-sm text-gray-500 dark:text-gray-400">Ibadan, Nigeria</li>
              <li><a href="https://wa.me/2348114784915" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 transition-colors">+234 811 478 4915</a></li>
              <li><a href="mailto:larrywebsolutions@gmail.com" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 transition-colors">larrywebsolutions@gmail.com</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-gray-200 dark:border-dark-700 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">&copy; 2026 Larry Web Solutions Ltd. All rights reserved.</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Crafted with passion in Ibadan, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
