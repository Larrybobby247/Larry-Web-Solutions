import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTag, faCheck, faXmark, faCreditCard, faComment, faCircleCheck } from '@fortawesome/free-solid-svg-icons';

const plans = [
  {
    name: 'Starter Website', desc: 'Perfect for small businesses & landing pages', price: 'N80,000',
    features: [
      { text: '1-3 Pages', included: true },
      { text: 'Mobile Responsive', included: true },
      { text: 'Contact Form', included: true },
      { text: 'Fast Delivery (3-5 days)', included: true },
      { text: 'Basic SEO Setup', included: true },
      { text: 'Social Media Links', included: true },
      { text: 'Booking System', included: false },
      { text: 'Payment Integration', included: false },
    ],
    highlight: false, color: 'border-brand-600 text-brand-600',
    link: "https://wa.me/2348114784915?text=Hi%20Larry,%20I'm%20interested%20in%20the%20Starter%20Website%20package%20(N80,000)"
  },
  {
    name: 'Business Website', desc: 'Best for growing businesses', price: 'N150,000',
    features: [
      { text: '3-7 Pages', included: true },
      { text: 'Premium Design', included: true },
      { text: 'WhatsApp Integration', included: true },
      { text: 'SEO Optimization', included: true },
      { text: 'Social Media Links', included: true },
      { text: 'Google Maps Integration', included: true },
      { text: '1 Week Delivery', included: true },
      { text: 'Payment Integration', included: false },
    ],
    highlight: true, color: 'bg-brand-600 text-white',
    link: "https://wa.me/2348114784915?text=Hi%20Larry,%20I'm%20interested%20in%20the%20Business%20Website%20package%20(N150,000)"
  },
  {
    name: 'Premium Brand', desc: 'For businesses ready to scale', price: 'N250,000+',
    features: [
      { text: 'Fully Custom Design', included: true },
      { text: 'Advanced Animations', included: true },
      { text: 'Booking + Payment', included: true },
      { text: 'Premium Support (1 month)', included: true },
      { text: 'Speed Optimization', included: true },
      { text: 'Modern UI/UX', included: true },
      { text: 'Unlimited Revisions', included: true },
      { text: 'Up to 15 Pages', included: true },
    ],
    highlight: false, color: 'border-brand-600 text-brand-600',
    link: "https://wa.me/2348114784915?text=Hi%20Larry,%20I'm%20interested%20in%20the%20Premium%20Brand%20Website%20package%20(N250,000+)"
  },
  {
    name: 'Elite Package', desc: 'Enterprise-level solutions', price: 'N400,000+',
    features: [
      { text: 'Everything in Premium', included: true },
      { text: 'Custom Dashboard/Admin', included: true },
      { text: 'User Authentication System', included: true },
      { text: 'Database Integration', included: true },
      { text: 'API Integrations', included: true },
      { text: 'Priority Support (3 months)', included: true },
      { text: 'Unlimited Pages', included: true },
      { text: 'Custom Features', included: true },
    ],
    highlight: false, color: 'bg-amber-500 text-white', border: 'border-2 border-amber-400 dark:border-amber-500',
    link: "https://wa.me/2348114784915?text=Hi%20Larry,%20I'm%20interested%20in%20the%20Elite%20Package%20(N400,000+)",
    badge: 'ELITE', badgeColor: 'bg-amber-400'
  },
];

const appPlan = {
  name: 'Mobile App Development', desc: 'Cross-platform iOS & Android apps', price: 'N300,000+',
  features: [
    ['iOS & Android', 'Push Notifications', 'In-App Payments', 'User Authentication'],
    ['Custom UI/UX Design', 'App Store Publishing', '3 Months Support', 'API & Backend Setup']
  ],
  link: "https://wa.me/2348114784915?text=Hi%20Larry,%20I'm%20interested%20in%20Mobile%20App%20Development%20(N300,000+)",
  badge: 'MOBILE APP', badgeColor: 'bg-blue-500', color: 'bg-blue-500 text-white', border: 'border-2 border-blue-400 dark:border-blue-500'
};

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 dark:bg-brand-900/30 border border-brand-200 dark:border-brand-800 mb-6 reveal">
            <FontAwesomeIcon icon={faTag} className="w-4 h-4 text-brand-600" />
            <span className="text-sm font-medium text-brand-700 dark:text-brand-300">Pricing</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 reveal">
            Transparent Pricing, <span className="gradient-text">Premium Results</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 reveal">
            Choose the perfect package for your business. All plans include mobile responsiveness and basic SEO.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto items-start">
          {plans.map((plan, i) => (
            <div key={i} className={`card-hover bg-white dark:bg-dark-800 rounded-3xl p-8 border border-gray-100 dark:border-dark-700 shadow-lg reveal relative overflow-hidden ${plan.highlight ? 'pricing-highlight' : ''} ${plan.border || ''}`}>
              {plan.badge && <div className={`absolute top-0 right-0 ${plan.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-bl-lg`}>{plan.badge}</div>}
              <div className={`mb-6  ${plan.badge ? 'mt-2' : ''}`}>
                <h3 className="font-display font-bold text-xl mb-2">{plan.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{plan.desc}</p>
              </div>
              <div className="mb-6">
                <span className={`font-display font-bold text-4xl ${plan.name === 'Business Website' ? 'gradient-text' : plan.name === 'Elite Package' ? 'text-amber-500' : ''}`}>{plan.price}</span>
                <span className="text-gray-500 dark:text-gray-400">/one-time</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className={`flex items-center gap-3 text-sm ${f.included ? '' : 'text-gray-400'}`}>
                    <FontAwesomeIcon icon={f.included ? faCheck : faXmark} className={`w-5 h-5 flex-shrink-0 ${f.included ? 'text-brand-600' : ''}`} />
                    <span>{f.text}</span>
                  </li>
                ))}
              </ul>
              <a href={plan.link} target="_blank" rel="noreferrer" className={`block w-full text-center px-6 py-4 rounded-2xl font-semibold transition-all ${plan.highlight ? 'bg-brand-600 hover:bg-brand-700 text-white btn-shine shadow-lg shadow-brand-500/30' : plan.color.includes('bg-') ? `${plan.color} hover:opacity-90 btn-shine shadow-lg` : `border-2 border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white`}`}>
                Get Started
              </a>
            </div>
          ))}
          <div className={`card-hover bg-white dark:bg-dark-800 rounded-3xl p-8 ${appPlan.border} shadow-lg reveal relative overflow-hidden md:col-span-2 lg:col-span-2`}>
            <div className={`absolute top-0 right-0 ${appPlan.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-bl-lg`}>{appPlan.badge}</div>
            <div className="mb-6 mt-2">
              <h3 className="font-display font-bold text-xl mb-2">{appPlan.name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{appPlan.desc}</p>
            </div>
            <div className="mb-6">
              <span className="font-display font-bold text-4xl text-blue-500">{appPlan.price}</span>
              <span className="text-gray-500 dark:text-gray-400">/one-time</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {appPlan.features.map((col, ci) => (
                <ul key={ci} className="space-y-3">
                  {col.map((f, fi) => (
                    <li key={fi} className="flex items-center gap-3 text-sm">
                      <FontAwesomeIcon icon={faCheck} className="w-5 h-5 text-brand-600 flex-shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
            <a href={appPlan.link} target="_blank" rel="noreferrer" className="block w-full text-center px-6 py-4 bg-blue-500 hover:bg-blue-600 text-white rounded-2xl font-semibold transition-all btn-shine shadow-lg shadow-blue-500/30">
              Get Started
            </a>
          </div>
        </div>
        <div className="mt-12 space-y-4 reveal">
          <div className="bg-gradient-to-r from-brand-50 to-brand-100 dark:from-brand-900/20 dark:to-brand-800/20 rounded-2xl p-6 border border-brand-200 dark:border-brand-800 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <FontAwesomeIcon icon={faCreditCard} className="w-5 h-5 text-brand-600" />
              <span className="font-semibold text-brand-700 dark:text-brand-300">Flexible Payment Plans Available</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Large projects can be overwhelming upfront. We offer <strong>monthly setup payment plans</strong> for projects above N200,000. Spread your payments across 2-4 months while we build your solution. Let's discuss a plan that works for your budget.
            </p>
            <a href="https://wa.me/2348114784915?text=Hi%20Larry,%20I'm%20interested%20in%20your%20monthly%20payment%20plan%20for%20a%20large%20project" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-medium text-sm transition-all">
              <FontAwesomeIcon icon={faComment} className="w-4 h-4" />Discuss Payment Plan
            </a>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Pricing may vary depending on project requirements.</p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
              <FontAwesomeIcon icon={faCircleCheck} className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-700 dark:text-green-300">Monthly maintenance available from N20,000/month</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}