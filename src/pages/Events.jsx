import { motion } from 'motion/react';
import PageHero from '../components/PageHero';
import { Calendar, MapPin, Play, Image as ImageIcon, ArrowRight } from 'lucide-react';

const timelineEvents = [
  {
    date: "Oct 28, 2024",
    title: "Global Youth Summit",
    location: "New York, USA",
    desc: "A gathering of over 500 young leaders to discuss climate action and sustainable development.",
    type: "Summit"
  },
  {
    date: "Nov 15, 2024",
    title: "Leadership Bootcamp",
    location: "Lagos, Nigeria",
    desc: "Intensive training for emerging leaders in West Africa focusing on governance and innovation.",
    type: "Workshop"
  },
  {
    date: "Dec 05, 2024",
    title: "Community Impact Awards",
    location: "London, UK",
    desc: "Recognizing the outstanding contributions of youth-led projects across the globe.",
    type: "Awards"
  }
];

const mediaItems = [
  { type: 'video', thumbnail: 'https://picsum.photos/seed/vid1/600/400', title: '2023 Year in Review' },
  { type: 'image', thumbnail: 'https://picsum.photos/seed/img1/600/400', title: 'Youth Summit Highlights' },
  { type: 'image', thumbnail: 'https://picsum.photos/seed/img2/600/400', title: 'Community Outreach' },
  { type: 'video', thumbnail: 'https://picsum.photos/seed/vid2/600/400', title: 'Leadership Interview' },
];

const upcomingEvents = [
  {
    title: "Paradigm Shift 2025",
    date: "Jan 20, 2025",
    image: "https://picsum.photos/seed/event1/800/500",
    color: "bg-brand-green"
  },
  {
    title: "Leadership Bootcamp",
    date: "Feb 12, 2025",
    image: "https://picsum.photos/seed/event2/800/500",
    color: "bg-brand-orange"
  }
];

export default function Events() {
  return (
    <div>
      <PageHero title="Events & Media" image="https://picsum.photos/seed/events/1920/1080" />

      {/* Upcoming Events */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold text-brand-green mb-4">Upcoming Events</h2>
            <p className="text-gray-600">Mark your calendars for our next big initiatives.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {upcomingEvents.map((event, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="group relative h-80 rounded-3xl overflow-hidden shadow-xl"
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className={`${event.color} text-white text-[10px] font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-widest`}>
                    Upcoming
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white mb-2">{event.title}</h3>
                  <div className="flex items-center gap-4 text-white/80 text-sm">
                    <span className="flex items-center gap-1"><Calendar size={14} /> {event.date}</span>
                    <button className="ml-auto flex items-center gap-2 text-brand-orange font-bold hover:text-white transition-colors">
                      Register Now <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-bg-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold text-brand-green mb-16 text-center">Event Schedule</h2>
          
          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gray-200 -translate-x-1/2 hidden md:block" />
            
            <div className="space-y-12">
              {timelineEvents.map((event, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative flex flex-col md:flex-row gap-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 rounded-full bg-brand-orange border-4 border-white shadow-sm -translate-x-1/2 z-10 hidden md:block" />
                  
                  <div className="md:w-1/2">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-4">
                        <span className="text-brand-orange font-bold text-sm tracking-wider">{event.date}</span>
                        <span className="bg-gray-100 text-gray-500 text-[10px] font-bold px-2 py-1 rounded uppercase">{event.type}</span>
                      </div>
                      <h3 className="text-xl font-bold text-brand-green mb-2">{event.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">{event.desc}</p>
                      <div className="flex items-center gap-2 text-gray-400 text-xs">
                        <MapPin size={14} /> {event.location}
                      </div>
                    </div>
                  </div>
                  <div className="md:w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Media Grid */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold text-brand-green mb-16 text-center">Media Gallery</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {mediaItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative aspect-video rounded-2xl overflow-hidden shadow-lg cursor-pointer"
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  {item.type === 'video' ? (
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 group-hover:scale-110 transition-transform">
                      <Play fill="white" size={24} />
                    </div>
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 group-hover:scale-110 transition-transform">
                      <ImageIcon size={24} />
                    </div>
                  )}
                </div>
                <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white font-bold">{item.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
