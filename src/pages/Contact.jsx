import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import PageHero from '../components/PageHero';
import { Mail, Phone, MapPin, Send, CheckCircle, Loader2 } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState('sending');
    
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset after 5 seconds
      setTimeout(() => setFormState('idle'), 5000);
    }, 2000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <PageHero title="Contact Us" image="https://picsum.photos/seed/contact/1920/1080" />

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-10 gap-16">
            
            {/* Contact Info (40%) */}
            <div className="lg:col-span-4 space-y-8">
              <div>
                <h2 className="text-3xl font-display font-bold text-brand-green mb-4">Get in Touch</h2>
                <p className="text-gray-600">Have questions or want to collaborate? We'd love to hear from you. Reach out to us through any of these channels.</p>
              </div>

              <div className="space-y-6">
                {[
                  { icon: MapPin, title: "Our Office", detail: "Federal Capital Territory, Abuja, Nigeria" },
                  { icon: Phone, title: "Phone Number", detail: "+234 (907) 916-9006" },
                  { icon: Mail, title: "Email Address", detail: "info@ntytl-africa.org" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4 p-6 bg-bg-soft rounded-2xl border border-gray-100"
                  >
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-orange shrink-0">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-green mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.detail}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <div className="pt-8">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Follow Our Journey</h3>
                <div className="flex gap-4">
                  {['FB', 'TW', 'IG', 'LN'].map((social) => (
                    <button key={social} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-brand-orange hover:text-brand-orange transition-all">
                      {social}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form (60%) */}
            <div className="lg:col-span-6">
              <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden">
                <h2 className="text-2xl font-display font-bold text-brand-green mb-8">Send Us a Message</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Floating Label Input */}
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="peer w-full px-4 py-3 bg-bg-soft border-2 border-transparent rounded-xl outline-none focus:border-brand-orange transition-all placeholder-transparent"
                        placeholder="Full Name"
                      />
                      <label className="absolute left-4 top-3 text-gray-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-6 peer-focus:text-brand-orange peer-focus:text-xs peer-not-placeholder-shown:-top-6 peer-not-placeholder-shown:text-xs">
                        Full Name
                      </label>
                    </div>
                    
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="peer w-full px-4 py-3 bg-bg-soft border-2 border-transparent rounded-xl outline-none focus:border-brand-orange transition-all placeholder-transparent"
                        placeholder="Email Address"
                      />
                      <label className="absolute left-4 top-3 text-gray-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-6 peer-focus:text-brand-orange peer-focus:text-xs peer-not-placeholder-shown:-top-6 peer-not-placeholder-shown:text-xs">
                        Email Address
                      </label>
                    </div>
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="peer w-full px-4 py-3 bg-bg-soft border-2 border-transparent rounded-xl outline-none focus:border-brand-orange transition-all placeholder-transparent"
                      placeholder="Subject"
                    />
                    <label className="absolute left-4 top-3 text-gray-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-6 peer-focus:text-brand-orange peer-focus:text-xs peer-not-placeholder-shown:-top-6 peer-not-placeholder-shown:text-xs">
                      Subject
                    </label>
                  </div>

                  <div className="relative">
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="peer w-full px-4 py-3 bg-bg-soft border-2 border-transparent rounded-xl outline-none focus:border-brand-orange transition-all placeholder-transparent resize-none"
                      placeholder="Your Message"
                    ></textarea>
                    <label className="absolute left-4 top-3 text-gray-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-6 peer-focus:text-brand-orange peer-focus:text-xs peer-not-placeholder-shown:-top-6 peer-not-placeholder-shown:text-xs">
                      Your Message
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={formState !== 'idle'}
                    className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                      formState === 'idle' 
                        ? 'bg-brand-orange text-white hover:bg-orange-600 shadow-lg shadow-brand-orange/20' 
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {formState === 'sending' ? (
                      <>
                        <Loader2 className="animate-spin" size={20} /> Sending...
                      </>
                    ) : (
                      <>
                        <Send size={20} /> Send Message
                      </>
                    )}
                  </button>
                </form>

                {/* Success Toast Overlay */}
                <AnimatePresence>
                  {formState === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="absolute inset-0 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center p-8 text-center z-20"
                    >
                      <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6">
                        <CheckCircle size={48} />
                      </div>
                      <h3 className="text-2xl font-bold text-brand-green mb-2">Message Sent!</h3>
                      <p className="text-gray-500 mb-8">Thank you for reaching out. Our team will get back to you within 24-48 hours.</p>
                      <button
                        onClick={() => setFormState('idle')}
                        className="text-brand-orange font-bold hover:underline"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[450px] w-full bg-gray-100">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126093.841258623!2d7.3820429!3d9.0338725!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e0baf7dc48db1%3A0x17f36f03303cc139!2sAbuja%2C%20Nigeria!5e0!3m2!1sen!2s!4v1710240000000!5m2!1sen!2s" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={true} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale hover:grayscale-0 transition-all duration-700"
        ></iframe>
      </section>
    </div>
  );
}
