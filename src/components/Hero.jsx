import { useState, useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faComment, faCircleCheck, faChartLine, faChevronDown, faLock } from '@fortawesome/free-solid-svg-icons';

export default function Hero() {
  const [typeText, setTypeText] = useState('');
  const [counter, setCounter] = useState(0);
  const counterRef = useRef(null);

  useEffect(() => {
    const words = ['Grow', 'Convert', 'Succeed', 'Thrive'];
    let wordIndex = 0, charIndex = 0, isDeleting = false, timer;
    const typeWriter = () => {
      const currentWord = words[wordIndex];
      if (isDeleting) { setTypeText(currentWord.substring(0, charIndex - 1)); charIndex--; }
      else { setTypeText(currentWord.substring(0, charIndex + 1)); charIndex++; }
      let typeSpeed = isDeleting ? 100 : 200;
      if (!isDeleting && charIndex === currentWord.length) { typeSpeed = 2000; isDeleting = true; }
      else if (isDeleting && charIndex === 0) { isDeleting = false; wordIndex = (wordIndex + 1) % words.length; typeSpeed = 500; }
      timer = setTimeout(typeWriter, typeSpeed);
    };
    typeWriter();
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          let current = 0;
          const timer = setInterval(() => {
            current += 20 / 50;
            if (current >= 20) { setCounter(20); clearInterval(timer); }
            else { setCounter(Math.floor(current)); }
          }, 30);
          observer.disconnect();
        }
      });
    }, { threshold: 0.5 });
    if (counterRef.current) observer.observe(counterRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden hero-bg noise">
      <div className="floating-shape w-72 h-72 bg-brand-500/20 top-20 -left-20" style={{animationDelay:'0s'}}></div>
      <div className="floating-shape w-96 h-96 bg-brand-400/10 bottom-20 -right-20" style={{animationDelay:'2s'}}></div>
      <div className="floating-shape w-48 h-48 bg-brand-300/20 top-1/2 left-1/3" style={{animationDelay:'4s'}}></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="text-center lg:text-left my-24">
            {/* <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 dark:bg-brand-900/30 border border-brand-200 dark:border-brand-800 mb-6 reveal">
              <span className="w-2 h-2 rounded-full bg-brand-600 animate-pulse"></span>
              <span className="text-sm font-medium text-brand-700 dark:text-brand-300">Available for Projects</span>
            </div> */}
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-5xl xl:text-6xl leading-tight mb-6">
              <span className="block reveal">I Build Websites</span>
              <span className="block reveal gradient-text">& Apps That Help</span>
              <span className="block reveal">Businesses <span className="typewriter-cursor">{typeText}</span></span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-xl mx-auto lg:mx-0 reveal">
              Premium websites and mobile apps for Nigerian businesses. Fast, responsive, and designed to convert visitors into paying customers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12 reveal">
              <a href="#portfolio" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white rounded-2xl font-semibold transition-all btn-shine shadow-xl shadow-brand-500/30 hover:shadow-brand-500/50 hover:-translate-y-1">
                <FontAwesomeIcon icon={faEye} className="w-5 h-5" />View My Work
              </a>
              <a href="https://wa.me/2348114784915" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white dark:bg-dark-800 border-2 border-gray-200 dark:border-dark-600 hover:border-brand-400 dark:hover:border-brand-500 text-gray-800 dark:text-white rounded-2xl font-semibold transition-all hover:-translate-y-1 hover:shadow-lg">
                <FontAwesomeIcon icon={faComment} className="w-5 h-5 text-green-500" />Get Your Website
              </a>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 reveal">
              <div className="text-center p-4 rounded-2xl bg-white/50 dark:bg-dark-800/50 backdrop-blur-sm border border-gray-100 dark:border-dark-700">
                <div ref={counterRef} className="font-display font-bold text-2xl sm:text-3xl text-brand-600">{counter}+</div>
                <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">Projects Delivered</div>
              </div>
              <div className="text-center p-4 rounded-2xl bg-white/50 dark:bg-dark-800/50 backdrop-blur-sm border border-gray-100 dark:border-dark-700">
                <div className="font-display font-bold text-2xl sm:text-3xl text-brand-600">Fast</div>
                <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">Delivery</div>
              </div>
              <div className="text-center p-4 rounded-2xl bg-white/50 dark:bg-dark-800/50 backdrop-blur-sm border border-gray-100 dark:border-dark-700">
                <div className="font-display font-bold text-2xl sm:text-3xl text-brand-600">100%</div>
                <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">Mobile Ready</div>
              </div>
              <div className="text-center p-4 rounded-2xl bg-white/50 dark:bg-dark-800/50 backdrop-blur-sm border border-gray-100 dark:border-dark-700">
                <div className="font-display font-bold text-2xl sm:text-3xl text-brand-600">SEO</div>
                <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">Optimized</div>
              </div>
            </div>
            <div className="mt-8 flex items-center gap-4 justify-center lg:justify-start reveal">
              <div className="flex -space-x-3">
                {['JD','MK','SA','+'].map((initial, i) => (
                  <div key={i} className={`w-10 h-10 rounded-full border-2 border-white dark:border-dark-900 flex items-center justify-center text-white text-xs font-bold ${['from-blue-400 to-blue-600','from-green-400 to-green-600','from-purple-400 to-purple-600','from-orange-400 to-orange-600'][i]} bg-gradient-to-br`}>{initial}</div>
                ))}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                <span className="font-semibold text-gray-800 dark:text-gray-200">15+ Happy Clients</span> trust Larry Web Solutions
              </div>
            </div>
          </div>
          <div className="relative hidden lg:block reveal">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-500/20 to-brand-300/10 rounded-3xl blur-3xl"></div>
              <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 dark:from-dark-800 dark:to-dark-700 rounded-3xl p-6 shadow-2xl border border-gray-200 dark:border-dark-600 overflow-hidden">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  <div className="flex-1 h-8 bg-gray-100 dark:bg-dark-600 rounded-lg ml-2 flex items-center px-3 text-xs text-gray-400">
                    <FontAwesomeIcon icon={faLock} className="w-3 h-3 mr-2" />larrywebsolutions.com
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="h-8 bg-brand-100 dark:bg-brand-900/30 rounded-lg w-3/4"></div>
                  <div className="h-4 bg-gray-200 dark:bg-dark-600 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 dark:bg-dark-600 rounded w-5/6"></div>
                  <div className="grid grid-cols-3 gap-3 mt-6">
                    <div className="aspect-video bg-gradient-to-br from-brand-400 to-brand-600 rounded-lg"></div>
                    <div className="aspect-video bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg"></div>
                    <div className="aspect-video bg-gradient-to-br from-green-400 to-green-600 rounded-lg"></div>
                  </div>
                  <div className="flex gap-3 mt-4">
                    <div className="h-10 bg-brand-600 rounded-lg w-32"></div>
                    <div className="h-10 bg-gray-200 dark:bg-dark-600 rounded-lg w-32"></div>
                  </div>
                </div>
                <div className="absolute -right-4 top-1/4 bg-white dark:bg-dark-800 p-3 rounded-xl shadow-xl border border-gray-100 dark:border-dark-600 animate-float">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <FontAwesomeIcon icon={faCircleCheck} className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold">Site Live</div>
                      <div className="text-[10px] text-gray-500">2 days ago</div>
                    </div>
                  </div>
                </div>
                <div className="absolute -left-4 bottom-1/4 bg-white dark:bg-dark-800 p-3 rounded-xl shadow-xl border border-gray-100 dark:border-dark-600 animate-float-slow">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center">
                      <FontAwesomeIcon icon={faChartLine} className="w-4 h-4 text-brand-600" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold">+147%</div>
                      <div className="text-[10px] text-gray-500">Traffic Growth</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-gray-400">Scroll down</span>
        <FontAwesomeIcon icon={faChevronDown} className="w-5 h-5 text-brand-600" />
      </div>
    </section>
  );
}