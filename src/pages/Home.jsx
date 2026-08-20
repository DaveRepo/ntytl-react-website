import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Users, Globe, CheckCircle, Award, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const carouselItems = [
  {
    title: "Empowering Youth to Lead the Future",
    subtitle: "Join a global movement of young leaders making a real difference in their communities.",
    image: "im1.jpeg",
  },
  {
    title: "Innovation Through Collaboration",
    subtitle: "We believe in the power of collective action and innovative solutions to global challenges.",
    image: "im7.jpeg",
  },
  {
    title: "Building Sustainable Communities",
    subtitle: "Our projects focus on long-term impact and sustainable development goals.",
    image: "im9.jpeg",
  }
];

const stats = [
  { label: "Countries", value: 5, icon: Globe },
  { label: "Cities", value: 60, suffix: "+", icon: MapPin },
  { label: "Volunteers", value: 1.5, suffix: "k", icon: Users },
  { label: "Projects", value: 705, icon: CheckCircle },
];

const impactCards = [
  {
    title: "Focus",
    description: "We concentrate our efforts on high-impact areas where youth leadership can drive significant change.",
    icon: "🎯"
  },
  {
    title: "Empower",
    description: "Providing the tools, resources, and mentorship necessary for young people to realize their potential.",
    icon: "⚡"
  },
  {
    title: "Develop",
    description: "Fostering continuous growth and skill-building through our diverse range of programs and workshops.",
    icon: "📈"
  }
];

const partners = [
  { name: "USAID", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/USAID-Identity.svg/1200px-USAID-Identity.svg.png" },
  { name: "UNICEF", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/UNICEF_logo.svg/1280px-UNICEF_logo.svg.png" },
  { name: "UNESCO", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/UNESCO_logo.svg/1200px-UNESCO_logo.svg.png" },
  { name: "World Bank", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/The_World_Bank_logo.svg/1280px-The_World_Bank_logo.svg.png" },
  { name: "Global Fund", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/5e/The_Global_Fund_logo.svg/1200px-The_Global_Fund_logo.svg.png" },
];

function Counter({ value, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span className="text-4xl md:text-5xl font-display font-bold text-brand-orange">
      {count % 1 === 0 ? count : count.toFixed(1)}{suffix}
    </span>
  );
}

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Carousel */}
      <section className="relative h-screen min-h-[600px] flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${carouselItems[currentSlide].image})` }}
            />
            <div className="absolute inset-0 bg-black/50" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            key={currentSlide + '-content'}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
              {carouselItems[currentSlide].title}
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              {carouselItems[currentSlide].subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn-orange text-lg px-8 py-4 flex items-center gap-2 group">
                Join Us <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/about" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-all">
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Carousel Controls */}
        <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 sm:px-6 lg:px-8 pointer-events-none z-20">
          <button 
            onClick={() => setCurrentSlide((prev) => (prev - 1 + carouselItems.length) % carouselItems.length)}
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all pointer-events-auto"
          >
            <ArrowRight className="rotate-180" size={24} />
          </button>
          <button 
            onClick={() => setCurrentSlide((prev) => (prev + 1) % carouselItems.length)}
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all pointer-events-auto"
          >
            <ArrowRight size={24} />
          </button>
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {carouselItems.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentSlide === i ? 'bg-brand-orange w-8' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Stats Counter */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center space-y-2"
              >
                <div className="flex justify-center text-brand-green mb-2">
                  <stat.icon size={32} />
                </div>
                <Counter value={stat.value} suffix={stat.suffix} />
                <p className="text-gray-500 font-medium uppercase tracking-wider text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="section-padding bg-bg-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl text-brand-green mb-4">Our Core Impact</h2>
            <p className="text-gray-600">We are committed to creating a world where every young person has the opportunity to lead and succeed.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {impactCards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-brand-orange"
              >
                <div className="text-4xl mb-6">{card.icon}</div>
                <h3 className="text-xl font-bold mb-4 text-brand-green">{card.title}</h3>
                <p className="text-gray-600 leading-relaxed">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Events Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2 space-y-6">
              <h4 className="text-brand-orange font-bold uppercase tracking-wider text-sm">Recent Events</h4>
              <h2 className="text-3xl md:text-5xl text-brand-green leading-tight">Placing Youths in the Forefront of Leadership</h2>
              <p className="text-gray-600 leading-relaxed">
                Our recent initiatives have focused on bridging the gap between traditional leadership and the dynamic potential of the youth. Through workshops, mentorship, and direct engagement, we are creating pathways for young leaders to excel.
              </p>
              <div className="space-y-4">
                {[
                  "Youth Leadership Summit 2025",
                  "Community Advocacy Workshop",
                  "Digital Governance Seminar"
                ].map((event, i) => (
                  <div key={i} className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-all">
                      <CheckCircle size={20} />
                    </div>
                    <span className="font-semibold text-gray-800 group-hover:text-brand-orange transition-colors">{event}</span>
                  </div>
                ))}
              </div>
              <Link to="/events" className="inline-flex items-center gap-2 text-brand-green font-bold hover:text-brand-orange transition-colors">
                View All Events <ArrowRight size={20} />
              </Link>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl relative group">
                <video src="https://youtu.be/upxembszm98?si=HlXivVzXcW2fujPk"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer">
                </video>
                <img 
                  src="https://picsum.photos/seed/event-main/800/450" 
                  alt="Recent Event" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all flex items-center justify-center">
                  <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-brand-orange shadow-xl hover:scale-110 transition-transform">
                    <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-current border-b-[10px] border-b-transparent ml-1" />
                  </button>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-orange/10 rounded-full -z-10" />
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-brand-green/10 rounded-full -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Ethics & Values Section */}
      <section className="section-padding bg-brand-green text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Inspiring Moral Ethics and Values</h2>
            <p className="text-gray-300">Leadership is not just about position, but about character and the values that drive our decisions.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Integrity", desc: "Honesty and strong moral principles.", icon: "💎" },
              { title: "Service", desc: "Leading by serving the community.", icon: "🤝" },
              { title: "Excellence", desc: "Striving for the highest standards.", icon: "⭐" },
              { title: "Inclusion", desc: "Valuing every voice and perspective.", icon: "🌍" }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/20 transition-all text-center"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-300">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Advocacy Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row-reverse gap-12 items-center">
            <div className="lg:w-1/2 space-y-6">
              <h4 className="text-brand-orange font-bold uppercase tracking-wider text-sm">Advocating Youth Leadership</h4>
              <h2 className="text-3xl md:text-5xl text-brand-green leading-tight">Empowering the Next Generation of Decision Makers</h2>
              <p className="text-gray-600 leading-relaxed">
                We believe that the youth are not just the leaders of tomorrow, but the leaders of today. Our advocacy programs work with policy makers to ensure youth representation in governance.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-brand-orange">85%</h3>
                  <p className="text-sm text-gray-500">Youth Engagement Rate</p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-brand-orange">12+</h3>
                  <p className="text-sm text-gray-500">Policy Recommendations</p>
                </div>
              </div>
              <button className="btn-orange">Read Our Advocacy Report</button>
            </div>
            <div className="lg:w-1/2">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="im5.jpeg" 
                  alt="Advocacy" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <p className="italic text-lg mb-2">"The future depends on what we do in the present."</p>
                    <p className="font-bold">— Mahatma Gandhi</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Volunteer Form Section */}
      <section className="section-padding bg-bg-soft relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
            <div className="lg:w-1/2 bg-brand-green p-12 text-white flex flex-col justify-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Become a NTYTL Volunteer</h2>
              <p className="text-gray-300 mb-8 leading-relaxed">
                Join our network of passionate individuals working to make a difference. Whether you're a student, professional, or community leader, there's a place for you in our movement.
              </p>
              <ul className="space-y-4">
                {[
                  "Gain valuable leadership experience",
                  "Network with global change-makers",
                  "Make a tangible impact in your community",
                  "Access exclusive training and resources"
                ].map((benefit, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle className="text-brand-orange" size={20} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:w-1/2 p-12">
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-orange outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Email Address</label>
                  <input type="email" placeholder="john@example.com" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-orange outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Phone Number</label>
                  <input type="tel" placeholder="+234 ..." className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-orange outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Area of Interest</label>
                  <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-orange outline-none transition-all">
                    <option>Advocacy</option>
                    <option>Education</option>
                    <option>Community Service</option>
                    <option>Mentorship</option>
                  </select>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-sm font-bold text-gray-700">Why do you want to join?</label>
                  <textarea rows={4} placeholder="Tell us about your motivation..." className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-orange outline-none transition-all resize-none"></textarea>
                </div>
                <div className="md:col-span-2">
                  <button type="submit" className="btn-orange w-full py-4 text-lg">Submit Application</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Projects Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h4 className="text-brand-orange font-bold uppercase tracking-wider text-sm mb-2">Our Portfolio</h4>
              <h2 className="text-3xl md:text-4xl text-brand-green">Our Recent Projects</h2>
            </div>
            <Link to="/projects" className="hidden md:flex items-center gap-2 text-brand-green font-bold hover:text-brand-orange transition-colors">
              View All Projects <ArrowRight size={20} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Clean Water Initiative", category: "Community", image: "im9.jpeg" },
              { title: "Youth Skills Training", category: "Education", image: "https://picsum.photos/seed/skills/600/400" },
              { title: "Climate Advocacy", category: "Environment", image: "https://picsum.photos/seed/climate/600/400" }
            ].map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-brand-green text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-brand-green group-hover:text-brand-orange transition-colors">{project.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="section-padding bg-bg-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-brand-orange font-bold uppercase tracking-wider text-sm mb-2">News & Updates</h4>
            <h2 className="text-3xl md:text-4xl text-brand-green">From Our Blog</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "The Role of Youth in Modern Governance", date: "Oct 12, 2025", author: "Admin", image: "https://picsum.photos/seed/blog1/600/400" },
              { title: "Sustainable Development Goals: A Youth Perspective", date: "Oct 08, 2025", author: "John Doe", image: "https://picsum.photos/seed/blog2/600/400" },
              { title: "Empowering Girls Through Leadership Education", date: "Sep 28, 2025", author: "Jane Smith", image: "https://picsum.photos/seed/blog3/600/400" }
            ].map((post, i) => (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="aspect-video">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                    <span>{post.date}</span>
                    <span>By {post.author}</span>
                  </div>
                  <h3 className="text-lg font-bold text-brand-green mb-4 line-clamp-2 hover:text-brand-orange transition-colors cursor-pointer">
                    {post.title}
                  </h3>
                  <Link to="/blog" className="text-brand-orange font-bold text-sm flex items-center gap-2 group">
                    Read More <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-white relative overflow-hidden">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-brand-orange/5 rounded-full -translate-x-1/2 blur-3xl" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 bg-brand-green/5 rounded-full translate-x-1/2 blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-brand-orange font-bold uppercase tracking-wider text-sm mb-2">Testimonials</h4>
            <h2 className="text-3xl md:text-4xl text-brand-green">What People Say About Us</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                name: "Oluwaseun Adeyemi", 
                role: "Youth Advocate", 
                text: "NTYTL has provided me with the platform and resources to lead community projects that I once thought were impossible. The mentorship is top-notch.",
                image: "https://i.pravatar.cc/150?u=seun"
              },
              { 
                name: "Fatima Yusuf", 
                role: "Student Leader", 
                text: "Being part of the Leadership Bootcamp was a life-changing experience. I learned practical skills in governance and advocacy that I use every day.",
                image: "https://i.pravatar.cc/150?u=fatima"
              },
              { 
                name: "Chidi Okafor", 
                role: "Community Volunteer", 
                text: "The impact NTYTL is making in rural communities is visible and sustainable. I'm proud to be a volunteer with this amazing organization.",
                image: "https://i.pravatar.cc/150?u=chidi"
              }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-bg-soft p-8 rounded-2xl relative"
              >
                <div className="text-brand-orange text-4xl mb-4 font-serif">"</div>
                <p className="text-gray-600 italic mb-6 leading-relaxed">
                  {testimonial.text}
                </p>
                <div className="flex items-center gap-4">
                  <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                  <div>
                    <h5 className="font-bold text-brand-green">{testimonial.name}</h5>
                    <p className="text-xs text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] mb-8">Trusted By Global Partners</h3>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
              {partners.map((partner, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer"
                >
                  <img src={partner.logo} alt={partner.name} className="h-12 md:h-16 object-contain" referrerPolicy="no-referrer" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
