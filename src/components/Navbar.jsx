import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun, faMoon, faComment, faBars, faTimes } from '@fortawesome/free-solid-svg-icons';
import logo from '../assets/logo.png'

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      html.classList.add('dark');
      setIsDark(true);
    }
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;
    html.classList.toggle('dark');
    const newTheme = html.classList.contains('dark');
    setIsDark(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
  };

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#testimonials', label: 'Reviews' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <>
      <nav id="navbar" className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass shadow-sm' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a href="#" className="flex items-center gap-2 group">
              <img src={logo} alt="" className='w-28'/>
              {/* <div className="hidden sm:block">
                <span className="font-display font-bold text-xl tracking-tight">Larry Web </span>
                <span className="font-display font-bold text-xl tracking-tight gradient-text">Solutions</span>
              </div> */}
            </a>
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(link => (
                <a key={link.href} href={link.href} className="nav-link px-4 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-all">{link.label}</a>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <button onClick={toggleTheme} className="p-2.5 rounded-xl bg-gray-100 dark:bg-dark-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-600 transition-all" aria-label="Toggle dark mode">
                <FontAwesomeIcon icon={isDark ? faSun : faMoon} className="w-5 h-5" />
              </button>
              <a href="https://wa.me/2348114784915" target="_blank" rel="noreferrer" className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-medium text-sm transition-all btn-shine shadow-lg shadow-brand-500/30 hover:shadow-brand-500/50">
                <FontAwesomeIcon icon={faComment} className="w-4 h-4" />Let's Talk
              </a>
              <button onClick={() => setIsMenuOpen(true)} className="md:hidden p-2.5 rounded-xl bg-gray-100 dark:bg-dark-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-600 transition-all">
                <FontAwesomeIcon icon={faBars} className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>
      <div className={`mobile-menu fixed inset-0 z-50 bg-white dark:bg-dark-900 md:hidden ${isMenuOpen ? 'open' : ''}`}>
        <div className="flex flex-col h-full p-6">
          <div className="flex justify-between items-center mb-8">
            <span className="font-display font-bold text-xl">Menu</span>
            <button onClick={() => setIsMenuOpen(false)} className="p-2 rounded-xl bg-gray-100 dark:bg-dark-700">
              <FontAwesomeIcon icon={faTimes} className="w-5 h-5" />
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {navLinks.map(link => (
              <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="px-4 py-3 rounded-xl text-lg font-medium hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-all">{link.label}</a>
            ))}
          </div>
          <div className="mt-auto">
            <a href="https://wa.me/2348114784915" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-brand-600 text-white rounded-xl font-medium">
              <FontAwesomeIcon icon={faComment} className="w-5 h-5" />Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
}