import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHero({ title, image = 'https://picsum.photos/seed/leadership/1920/1080' }) {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
      {/* Background Image (Greyscale) */}
      <div 
        className="absolute inset-0 bg-cover bg-center grayscale"
        style={{ backgroundImage: `url(${image})` }}
      />
      
      {/* Orange Overlay (40%) */}
      <div className="absolute inset-0 bg-brand-orange/40" />

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-4 drop-shadow-lg">
          {title}
        </h1>
        
        {/* Breadcrumbs */}
        <nav className="flex items-center justify-center gap-2 text-white/90 text-sm font-medium">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          {pathnames.map((name, index) => {
            const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
            const isLast = index === pathnames.length - 1;
            
            return (
              <div key={name} className="flex items-center gap-2">
                <ChevronRight size={14} />
                {isLast ? (
                  <span className="capitalize">{name}</span>
                ) : (
                  <Link to={routeTo} className="hover:text-white transition-colors capitalize">
                    {name}
                  </Link>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
