import { motion } from 'motion/react';
import PageHero from '../components/PageHero';
import { Search, Calendar, User, ChevronRight } from 'lucide-react';

const posts = [
  {
    id: 1,
    title: "The Future of Youth Leadership in 2024",
    category: "Youth Leadership",
    date: "March 10, 2024",
    author: "NTYTL",
    image: "https://picsum.photos/seed/blog1/800/500",
    excerpt: "Exploring the emerging trends and challenges that young leaders will face in the coming year and how to prepare for them."
  },
  {
    id: 2,
    title: "How to Build a Sustainable Community Project",
    category: "Development",
    date: "February 25, 2024",
    author: "NTYTL",
    image: "https://picsum.photos/seed/blog2/800/500",
    excerpt: "A step-by-step guide to planning, executing, and sustaining community-based initiatives for long-term impact."
  },
  {
    id: 3,
    title: "The Role of Technology in Social Change",
    category: "Innovation",
    date: "February 12, 2024",
    author: "NTYTL",
    image: "https://picsum.photos/seed/blog3/800/500",
    excerpt: "Analyzing how digital tools and platforms are revolutionizing the way youth organizations mobilize and create change."
  }
];

const categories = [
  { name: "Youth Leadership", count: 12 },
  { name: "Development", count: 8 },
  { name: "Innovation", count: 5 },
  { name: "Community", count: 15 },
  { name: "Education", count: 10 },
];

const relatedPosts = [
  { title: "Empowering the Next Gen", date: "Jan 15", image: "https://picsum.photos/seed/rel1/100/100" },
  { title: "Global Impact Report", date: "Jan 02", image: "https://picsum.photos/seed/rel2/100/100" },
  { title: "Volunteer Stories", date: "Dec 20", image: "https://picsum.photos/seed/rel3/100/100" },
];

const tags = ["Leadership", "Youth", "Change", "Global", "Impact", "Education", "Innovation", "Future"];

export default function Blog() {
  return (
    <div>
      <PageHero title="Blog & News" image="https://picsum.photos/seed/blog/1920/1080" />

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Main Feed */}
            <div className="lg:col-span-2 space-y-12">
              {posts.map((post, i) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group"
                >
                  <div className="relative h-[400px] rounded-3xl overflow-hidden mb-6 shadow-lg">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-6 left-6 bg-brand-orange text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg">
                      {post.category}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6 text-gray-400 text-sm mb-4">
                    <span className="flex items-center gap-2"><Calendar size={16} /> {post.date}</span>
                    <span className="flex items-center gap-2"><User size={16} /> By {post.author}</span>
                  </div>
                  
                  <h2 className="text-3xl font-display font-bold text-brand-green mb-4 group-hover:text-brand-orange transition-colors cursor-pointer">
                    {post.title}
                  </h2>
                  
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                  
                  <button className="flex items-center gap-2 text-brand-orange font-bold group/btn">
                    Read Full Article <ChevronRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </motion.article>
              ))}
            </div>

            {/* Sidebar */}
            <aside className="space-y-12">
              {/* Search */}
              <div className="bg-bg-soft p-8 rounded-2xl border border-gray-100">
                <h3 className="text-xl font-bold text-brand-green mb-6">Search</h3>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search news..."
                    className="w-full pl-4 pr-12 py-3 bg-white border border-gray-200 rounded-lg focus:border-brand-orange outline-none transition-all"
                  />
                  <button className="absolute right-0 top-0 h-full w-12 bg-brand-orange text-white rounded-r-lg flex items-center justify-center hover:bg-orange-600 transition-colors">
                    <Search size={20} />
                  </button>
                </div>
              </div>

              {/* Categories */}
              <div className="bg-bg-soft p-8 rounded-2xl border border-gray-100">
                <h3 className="text-xl font-bold text-brand-green mb-6">Categories</h3>
                <ul className="space-y-4">
                  {categories.map((cat) => (
                    <li key={cat.name} className="flex justify-between items-center group cursor-pointer">
                      <span className="text-gray-600 group-hover:text-brand-orange transition-colors">{cat.name}</span>
                      <span className="bg-white px-2 py-1 rounded text-xs font-bold text-gray-400 border border-gray-200">{cat.count}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Related Posts */}
              <div className="bg-bg-soft p-8 rounded-2xl border border-gray-100">
                <h3 className="text-xl font-bold text-brand-green mb-6">Related Posts</h3>
                <div className="space-y-6">
                  {relatedPosts.map((post, i) => (
                    <div key={i} className="flex gap-4 group cursor-pointer">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-16 h-16 rounded-xl object-cover grayscale group-hover:grayscale-0 transition-all"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="text-sm font-bold text-brand-green group-hover:text-brand-orange transition-colors line-clamp-2">
                          {post.title}
                        </h4>
                        <p className="text-xs text-gray-400 mt-1">{post.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="bg-bg-soft p-8 rounded-2xl border border-gray-100">
                <h3 className="text-xl font-bold text-brand-green mb-6">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-white px-3 py-1 rounded-lg text-xs font-medium text-gray-500 border border-gray-200 hover:border-brand-orange hover:text-brand-orange cursor-pointer transition-all"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </aside>

          </div>
        </div>
      </section>
    </div>
  );
}
