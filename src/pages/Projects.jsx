import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import PageHero from '../components/PageHero';
import { ArrowRight, Tag } from 'lucide-react';

const categories = ['All', 'Campaigns', 'Charity', 'Donation', 'Education', 'Training'];

const projects = [
  {
    id: 1,
    title: "End Human Trafficking Campaign",
    category: "Campaigns",
    image: "https://picsum.photos/seed/trafficking/1200/800",
    description: "A global initiative to raise awareness and provide support for victims of human trafficking through policy advocacy and community outreach.",
    featured: true,
  },
  {
    id: 2,
    title: "Rural Education Initiative",
    category: "Education",
    image: "https://picsum.photos/seed/edu1/600/400",
    description: "Building schools and providing learning materials to children in remote areas.",
  },
  {
    id: 3,
    title: "Youth Leadership Bootcamp",
    category: "Training",
    image: "https://picsum.photos/seed/train1/600/400",
    description: "Intensive training programs for aspiring young leaders to develop essential skills.",
  },
  {
    id: 4,
    title: "Clean Water for All",
    category: "Charity",
    image: "https://picsum.photos/seed/water/600/400",
    description: "Installing sustainable water purification systems in underserved communities.",
  },
  {
    id: 5,
    title: "Digital Literacy Workshop",
    category: "Education",
    image: "https://picsum.photos/seed/tech/600/400",
    description: "Empowering youth with digital skills to thrive in the modern economy.",
  },
  {
    id: 6,
    title: "Community Health Drive",
    category: "Donation",
    image: "https://picsum.photos/seed/health/600/400",
    description: "Providing essential medical supplies and health checkups in rural areas.",
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = projects.filter(
    (p) => activeFilter === 'All' || p.category === activeFilter
  );

  return (
    <div>
      <PageHero title="Our Projects" image="https://picsum.photos/seed/projects/1920/1080" />

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Bar */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeFilter === cat
                    ? 'bg-brand-orange text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Project Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className={`${
                    project.featured && activeFilter === 'All' ? 'lg:col-span-2' : ''
                  } group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100`}
                >
                  <div className={`relative overflow-hidden ${project.featured && activeFilter === 'All' ? 'h-[400px]' : 'h-64'}`}>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-brand-orange text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                      <Tag size={12} /> {project.category}
                    </div>
                  </div>

                  <div className="p-8">
                    <h3 className={`font-display font-bold text-brand-green mb-3 ${project.featured && activeFilter === 'All' ? 'text-2xl' : 'text-xl'}`}>
                      {project.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                      {project.description}
                    </p>
                    <button className="flex items-center gap-2 text-brand-orange font-bold text-sm group/btn">
                      View Project Details <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  {project.featured && activeFilter === 'All' && (
                    <div className="absolute top-4 right-4 bg-brand-green text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                      Featured Project
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
