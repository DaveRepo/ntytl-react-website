import { motion } from 'motion/react';
import PageHero from '../components/PageHero';
import { Shield, Heart, Zap, Lightbulb, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const values = [
  { title: "Flexibility", icon: Shield, desc: "Adapting to the changing needs of our global community." },
  { title: "Health", icon: Heart, desc: "Prioritizing the physical and mental well-being of youth." },
  { title: "Welfare", icon: Zap, desc: "Ensuring the social and economic security of young leaders." },
  { title: "Innovation", icon: Lightbulb, desc: "Driving change through creative and technological solutions." },
];

const team = [
  { name: "Sarah Johnson", role: "Executive Director", image: "https://i.pravatar.cc/400?u=sarah" },
  { name: "Michael Chen", role: "Head of Projects", image: "https://i.pravatar.cc/400?u=michael" },
  { name: "Amina Okoro", role: "Global Outreach", image: "https://i.pravatar.cc/400?u=amina" },
  { name: "David Miller", role: "Lead Developer", image: "https://i.pravatar.cc/400?u=david" },
];

export default function About() {
  return (
    <div>
      <PageHero title="About Us" image="https://picsum.photos/seed/about/1920/1080" />

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -top-4 -left-4 w-full h-full border-4 border-brand-orange rounded-2xl -z-10" />
              <img
                src="https://picsum.photos/seed/mission/800/600"
                alt="Our Mission"
                className="rounded-2xl shadow-xl w-full"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-display font-bold text-brand-green mb-4">Our Mission & Vision</h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  To empower, educate, and engage young people globally to take leadership roles in their communities and drive sustainable development through innovation and collaboration.
                </p>
              </div>

              <ul className="space-y-4">
                {['Focus on high-impact areas', 'Empower through resources', 'Develop leadership skills'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                    <div className="w-6 h-6 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                      <Zap size={14} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <p className="text-gray-600">
                We envision a world where age is not a barrier to leadership, and where the energy and creativity of youth are harnessed to solve the world's most pressing challenges.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="section-padding bg-bg-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-display font-bold text-brand-green mb-16">What Makes Us Different</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-16 h-16 bg-brand-green/5 rounded-full flex items-center justify-center text-brand-green mx-auto mb-6">
                  <value.icon size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-brand-green">{value.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold text-brand-green mb-4">Meet Our Team</h2>
            <p className="text-gray-600">The passionate individuals driving our global mission forward.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl aspect-[3/4]"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-brand-green/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-6 text-center">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-sm text-white/80 mb-6">{member.role}</p>
                  <div className="flex gap-4">
                    {[Facebook, Twitter, Instagram, Linkedin].map((Icon, j) => (
                      <a key={j} href="#" className="hover:text-brand-orange transition-colors">
                        <Icon size={20} />
                      </a>
                    ))}
                  </div>
                </div>
                
                {/* Static Info (Bottom) */}
                <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent text-white group-hover:opacity-0 transition-opacity">
                  <h3 className="text-lg font-bold">{member.name}</h3>
                  <p className="text-xs text-white/70">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
