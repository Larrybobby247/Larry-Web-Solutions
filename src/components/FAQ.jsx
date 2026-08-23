import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleQuestion, faChevronDown } from '@fortawesome/free-solid-svg-icons';

const faqs = [
  { q: 'How long does a website take to build?', a: "Most projects are completed within 1-2 weeks depending on complexity. A simple landing page can be ready in 3-5 days, while a multi-page business website typically takes 1-2 weeks. I'll give you a clear timeline during our consultation." },
  { q: 'Do you offer hosting and domain services?', a: "Yes! I can help you register a domain name and set up reliable hosting. I work with trusted providers and can recommend the best option based on your budget and needs. Hosting typically costs between N10,000-N30,000 per year." },
  { q: 'Can I pay in installments?', a: 'Absolutely! I understand that budgets can be tight. I offer flexible payment plans - typically 50% upfront to start the project and 50% upon completion. For larger projects, we can arrange a 3-part payment plan.' },
  { q: 'Will my website work on phones and tablets?', a: 'Yes, 100%! Every website I build is fully responsive, meaning it will look and function perfectly on desktops, laptops, tablets, and smartphones. Mobile-first design is a core part of my development process.' },
  { q: 'Do you redesign old websites?', a: "Yes, I specialize in website redesigns. If your current site looks outdated, loads slowly, or isn't converting visitors, I can give it a complete modern makeover while preserving your existing content and SEO rankings." },
  { q: 'Can you build booking systems?', a: "Definitely! I've built booking systems for shortlets, hotels, salons, and service businesses. These include calendar integration, availability management, automated confirmations, and payment processing." },
  { q: 'What happens after the website is live?', a: "I offer ongoing maintenance packages starting from N20,000/month. This includes regular updates, security monitoring, backups, content updates, and technical support. You're never left alone after launch!" },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="py-24 lg:py-32 bg-gray-50 dark:bg-dark-800/50 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 dark:bg-brand-900/30 border border-brand-200 dark:border-brand-800 mb-6 reveal">
            <FontAwesomeIcon icon={faCircleQuestion} className="w-4 h-4 text-brand-600" />
            <span className="text-sm font-medium text-brand-700 dark:text-brand-300">FAQ</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 reveal">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 reveal">
            Got questions? I have answers. Here are the most common things clients ask.
          </p>
        </div>
        <div className="space-y-4 reveal">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white dark:bg-dark-800 rounded-2xl border border-gray-100 dark:border-dark-700 overflow-hidden">
              <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="w-full flex items-center justify-between p-6 text-left">
                <span className="font-semibold">{faq.q}</span>
                <FontAwesomeIcon icon={faChevronDown} className={`w-5 h-5 text-brand-600 flex-shrink-0 transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`} />
              </button>
              <div className={`px-6 transition-all duration-400 ${openIndex === i ? 'pb-6 max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}