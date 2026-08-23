import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone, faMapMarkerAlt, faArrowRight, faPaperPlane, faComment, faVideo } from '@fortawesome/free-solid-svg-icons';
import { faTwitter as faTwitterBrand, faGithub as faGithubBrand, faInstagram as faInstagramBrand, faLinkedin as faLinkedinBrand } from '@fortawesome/free-brands-svg-icons';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', project: '', budget: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Hi Larry, I'm ${formData.name}. I'm interested in a ${formData.project} project. My budget is ${formData.budget}. Here's more info: ${formData.message}`;
    window.open(`https://wa.me/2348114784915?text=${encodeURIComponent(message)}`, '_blank');
  };

  const socials = [
    { icon: faTwitterBrand, href: 'https://x.com/chosen_farmer' },
    { icon: faGithubBrand, href: 'https://github.com/Larrybobby247' },
    { icon: faInstagramBrand, href: '#' },
    { icon: faLinkedinBrand, href: '#' },
  ];

  return (
    <section id="contact" className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 dark:bg-brand-900/30 border border-brand-200 dark:border-brand-800 mb-6 reveal">
              <FontAwesomeIcon icon={faEnvelope} className="w-4 h-4 text-brand-600" />
              <span className="text-sm font-medium text-brand-700 dark:text-brand-300">Get In Touch</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 reveal">
              Ready to Build Your <span className="gradient-text">Dream Website?</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 reveal">
              Let's discuss your project and turn your vision into reality. I'm just one message away from starting your journey to a powerful online presence.
            </p>
            <div className="space-y-6 mb-8 reveal">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faPhone} className="w-5 h-5 text-brand-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">WhatsApp / Call</div>
                  <a href="https://wa.me/2348114784915" target="_blank" rel="noreferrer" className="font-semibold hover:text-brand-600 transition-colors">+234 811 478 4915</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faEnvelope} className="w-5 h-5 text-brand-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Email</div>
                  <a href="mailto:larrywebsolutions@gmail.com" className="font-semibold hover:text-brand-600 transition-colors">larrywebsolutions@gmail.com</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="w-5 h-5 text-brand-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Location</div>
                  <div className="font-semibold">Ibadan, Nigeria</div>
                </div>
              </div>
            </div>
            <div className="reveal">
              <div className="text-sm text-gray-500 dark:text-gray-400 mb-3">Follow me on social media</div>
              <div className="flex gap-3">
                {socials.map((s, i) => (
                  <a key={i} href={s.href} target="_blank" rel="noreferrer" className="w-11 h-11 rounded-xl bg-gray-100 dark:bg-dark-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-brand-100 dark:hover:bg-brand-900/30 hover:text-brand-600 transition-all">
                    <FontAwesomeIcon icon={s.icon} className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="reveal">
            <div className="bg-white dark:bg-dark-800 rounded-3xl p-8 border border-gray-100 dark:border-dark-700 shadow-xl">
              <h3 className="font-display font-bold text-2xl mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-2">Your Name</label>
                    <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-700 border border-gray-200 dark:border-dark-600 text-gray-800 dark:text-white placeholder-gray-400 transition-all outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/10" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address</label>
                    <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-700 border border-gray-200 dark:border-dark-600 text-gray-800 dark:text-white placeholder-gray-400 transition-all outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/10" placeholder="john@example.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Project Type</label>
                  <select required value={formData.project} onChange={e => setFormData({...formData, project: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-700 border border-gray-200 dark:border-dark-600 text-gray-800 dark:text-white transition-all outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/10">
                    <option value="">Select a service</option>
                    <option value="ecommerce">E-commerce Development</option>
                    <option value="booking">Booking & Reservation Systems</option>
                    <option value="realestate">Real Estate Websites & Platforms</option>
                    <option value="mobileapp">Mobile App Development</option>
                    <option value="school">School Websites & Portals</option>
                    <option value="business">Business Website</option>
                    <option value="landing">Landing Page</option>
                    <option value="redesign">Website Redesign</option>
                    <option value="maintenance">Website Maintenance</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Budget Range</label>
                  <select value={formData.budget} onChange={e => setFormData({...formData, budget: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-700 border border-gray-200 dark:border-dark-600 text-gray-800 dark:text-white transition-all outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/10">
                    <option value="">Select budget range</option>
                    <option value="80k">N80,000 - N100,000</option>
                    <option value="150k">N100,000 - N200,000</option>
                    <option value="250k">N200,000 - N300,000</option>
                    <option value="400k+">N300,000 - N500,000</option>
                    <option value="500k+">N500,000+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Tell me about your project</label>
                  <textarea rows="4" required value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-700 border border-gray-200 dark:border-dark-600 text-gray-800 dark:text-white placeholder-gray-400 transition-all outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/10 resize-none" placeholder="Describe your project, goals, and any specific requirements..." />
                </div>
                <button type="submit" className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-brand-600 hover:bg-brand-700 text-white rounded-2xl font-semibold transition-all btn-shine shadow-lg shadow-brand-500/30">
                  <FontAwesomeIcon icon={faPaperPlane} className="w-5 h-5" />Send Message
                </button>
              </form>
              <div className="mt-6 text-center">
                <span className="text-sm text-gray-500 dark:text-gray-400">or</span>
              </div>
              <a href="https://wa.me/2348114784915" target="_blank" rel="noreferrer" className="mt-4 flex items-center justify-center gap-2 w-full px-6 py-4 bg-green-500 hover:bg-green-600 text-white rounded-2xl font-semibold transition-all">
                <FontAwesomeIcon icon={faComment} className="w-5 h-5" />Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}