
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, MapPin, Phone, ChevronLeft, ChevronRight } from 'lucide-react';
import SearchWidget from '../components/SearchWidget';
import CarCard from '../components/CarCard';
import { BRANDS } from '../constants';
import { useCars } from '../context/CarContext';
import { useTheme } from '../context/ThemeContext';

// Robust Brand Logo Component using CSS Masks for perfect coloring
const BrandLogo = ({ brand }: { brand: string }) => {
  const [isError, setIsError] = useState(false);

  // Precise mapping for SimpleIcons slugs
  const getSlug = (b: string) => {
    const map: Record<string, string> = {
      'Mercedes-Benz': 'mercedes',
      'Land Rover': 'landrover',
      'Range Rover': 'landrover',
      'Jaguar': 'jaguar',
      'Volkswagen': 'volkswagen',
      'BMW': 'bmw',
      'Porsche': 'porsche',
      'Audi': 'audi',
      'Tesla': 'tesla',
      'Volvo': 'volvo',
      'Skoda': 'skoda',
      'Dacia': 'dacia',
      'Toyota': 'toyota',
      'Ford': 'ford',
      'Mustang': 'ford',
      'Renault': 'renault',
      'Citroën': 'citroen',
      'Alfa Romeo': 'alfaromeo',
      'Maserati': 'maserati',
      'Aston Martin': 'astonmartin',
      'Rolls-Royce': 'rollsroyce',
      'McLaren': 'mclaren'
    };
    return map[b] || b.toLowerCase().replace(/[^a-z0-9]/g, '');
  };

  const slug = getSlug(brand);
  const iconUrl = `https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/${slug}.svg`;

  if (isError) {
    // Fallback Text Badge
    return (
      <div className="w-16 h-16 flex items-center justify-center bg-gray-100 dark:bg-white/10 rounded-full group-hover:bg-gold-500 transition-colors duration-300">
         <span className="text-xl font-bold text-gray-400 group-hover:text-black transition-colors">
           {brand.substring(0, 1).toUpperCase()}
         </span>
      </div>
    );
  }

  return (
    <div className="relative w-16 h-16 flex items-center justify-center">
      {/* Hidden image to trigger onError if CDN fails */}
      <img 
        src={iconUrl}
        alt=""
        className="hidden"
        onError={() => setIsError(true)}
      />
      
      {/* CSS Mask Layer */}
      <div 
        className="w-12 h-12 bg-gray-900 dark:bg-white group-hover:bg-gold-500 transition-colors duration-300"
        style={{
          maskImage: `url(${iconUrl})`,
          maskRepeat: 'no-repeat',
          maskPosition: 'center',
          maskSize: 'contain',
          WebkitMaskImage: `url(${iconUrl})`,
          WebkitMaskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          WebkitMaskSize: 'contain'
        }}
      />
    </div>
  );
};

const Home: React.FC = () => {
  const { cars } = useCars();
  const hotDeals = cars.filter(c => c.isHotDeal).slice(0, 4);
  const [heroIndex, setHeroIndex] = useState(0);

  const heroSlides = [
    {
      id: 'buyback',
      image: '/buyback.webp',
      imageMobile: '/buyback-mobile.webp',
      alt: 'Buy-Back RolCris - Vii cu mașina veche, pleci cu una nouă',
      buttonText: 'Vezi Stoc Auto',
      buttonLink: '/inventory',
      badge: 'Buy-Back'
    },
    {
      id: 'finantare',
      image: '/finantare.webp',
      imageMobile: '/finantare-mobile.webp',
      alt: 'Finanțare Rapidă RolCris - Cumpără în rate cu Avans 0%',
      buttonText: 'Calculează Finanțarea',
      buttonLink: '/finance',
      badge: 'Finanțare Rapidă'
    },
    {
      id: 'garantie',
      image: '/garantie.webp',
      imageMobile: '/garantie-mobile.webp',
      alt: '12 Luni Garanție RolCris - Condu fără griji',
      buttonText: 'Contactează-ne',
      buttonLink: '/contact',
      badge: '12 Luni Garanție'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex(prev => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const nextSlide = () => setHeroIndex(prev => (prev + 1) % heroSlides.length);
  const prevSlide = () => setHeroIndex(prev => (prev - 1 + heroSlides.length) % heroSlides.length);

  // Filter out specific brands from the homepage logo display
  const brandsToExclude = ['BYD', 'Cupra', 'Lexus', 'Dodge', 'SsangYong'];
  const displayBrands = BRANDS.filter(brand => !brandsToExclude.includes(brand));

  return (
    <div className="w-full pt-24 md:pt-0 bg-[#0c1015] md:bg-transparent">
      {/* Hero Section - Responsive Mobile & Desktop Banner */}
      <section className="relative w-full aspect-[9/16] sm:aspect-[16/10] md:aspect-[3168/1344] md:min-h-0 md:max-h-[92vh] flex flex-col justify-between overflow-hidden bg-[#0c1015] group">
        {/* Fullscreen Background Images */}
        <div className="absolute inset-0 w-full h-full z-0">
          {heroSlides.map((slide, idx) => (
            <div 
              key={slide.id} 
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${heroIndex === idx ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}
            >
              <picture className="w-full h-full block">
                <source media="(max-width: 767px)" srcSet={slide.imageMobile} />
                <img 
                  src={slide.image} 
                  alt={slide.alt} 
                  fetchpriority={idx === 0 ? "high" : "auto"}
                  loading={idx === 0 ? "eager" : "lazy"}
                  className="w-full h-full object-contain md:object-cover object-top md:object-center select-none"
                />
              </picture>
            </div>
          ))}

          {/* Top gradient for navbar readability (desktop only since mobile header sits above the image) */}
          <div className="hidden md:block absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/80 via-black/30 to-transparent z-10 pointer-events-none" />

          {/* Bottom subtle edge fade into Oferte Speciale */}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0c1015] via-[#0c1015]/40 to-transparent z-10 pointer-events-none" />
        </div>

        {/* Side Navigation Arrows */}
        <button
          onClick={prevSlide}
          aria-label="Slide-ul anterior"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur-md text-white/80 hover:text-gold-500 border border-white/10 hover:border-gold-500/50 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
        >
          <ChevronLeft size={28} />
        </button>
        <button
          onClick={nextSlide}
          aria-label="Slide-ul următor"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur-md text-white/80 hover:text-gold-500 border border-white/10 hover:border-gold-500/50 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
        >
          <ChevronRight size={28} />
        </button>



        {/* Spacer to push controls to the bottom */}
        <div className="flex-1 pointer-events-none" />

        {/* Action Controls (Floating at the bottom of the hero) */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 pb-5 sm:pb-12 text-center">
          
          {/* Dynamic Call To Action Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
            <Link 
              to={heroSlides[heroIndex].buttonLink} 
              key={`cta-btn-${heroIndex}`}
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 hover:from-gold-400 hover:to-gold-500 text-black px-6 py-2.5 sm:px-10 sm:py-4 rounded-xl font-bold text-sm sm:text-lg transition-all transform hover:scale-105 shadow-[0_0_35px_rgba(197,160,89,0.4)] border border-gold-300/40 animate-fade-in-up"
            >
              <span>{heroSlides[heroIndex].buttonText}</span>
              <ArrowRight size={18} className="stroke-[2.5]" />
            </Link>

            {heroSlides[heroIndex].id !== 'buyback' && (
              <Link
                to="/inventory"
                className="inline-flex items-center gap-2 bg-black/60 hover:bg-black/80 backdrop-blur-md text-white border border-white/20 hover:border-gold-500/50 px-5 py-2 sm:px-6 sm:py-4 rounded-xl font-semibold text-xs sm:text-base transition-all shadow-lg"
              >
                <span>Vezi Stoc Auto</span>
              </Link>
            )}
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center items-center gap-2 sm:gap-2.5 mt-3 sm:mt-6">
            {heroSlides.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => setHeroIndex(idx)}
                className={`h-2 rounded-full transition-all duration-500 ${
                  heroIndex === idx 
                    ? 'w-8 sm:w-10 bg-gold-500 shadow-[0_0_12px_rgba(197,160,89,0.6)]' 
                    : 'w-2 sm:w-2.5 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Slide ${idx + 1}: ${slide.badge}`}
              />
            ))}
          </div>

        </div>

      </section>

      {/* Special Offers Section - Moved right after Hero */}
      <section className="py-16 sm:py-20 px-4 bg-gray-50 dark:bg-[#0a0a0a] transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10 md:mb-12">
            <div>
              <span className="text-xs sm:text-sm uppercase tracking-widest text-gold-500 font-bold block mb-1.5">
                Autoparc RolCris • Mașini Rulate cu Garanție &amp; Finanțare
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gray-900 dark:text-white mb-2">Oferte Speciale Auto Rulate</h1>
              <div className="h-1 w-24 bg-gold-500 rounded-full" />
            </div>
            <Link to="/inventory" className="hidden md:flex items-center gap-2 text-gold-500 hover:text-gray-900 dark:hover:text-white transition-colors font-semibold">
              Vezi toate ofertele <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {hotDeals.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link to="/inventory" className="inline-flex items-center gap-2 text-gold-500 hover:text-gray-900 dark:hover:text-white transition-colors font-semibold">
              Vezi toate ofertele <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Dealership Locations & Phone Numbers */}
      <section className="py-10 px-4 bg-white dark:bg-[#080b0e] border-y border-gray-200 dark:border-white/5 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-6">
            <span className="text-xs uppercase tracking-widest text-gold-500 font-bold block mb-1">Rețeaua Noastră</span>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-gray-900 dark:text-white">Locațiile Autoparc RolCris</h3>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 md:gap-4 max-w-6xl mx-auto">
            {[
              {
                city: 'Satu Mare',
                phoneDisplay: '0740 513 713',
                phoneTel: '0740513713',
                whatsapp: 'https://wa.me/40740513713',
                gmaps: 'https://www.google.com/maps?q=Rol+Cris,+Bulevardul+Lucian+Blaga+347A,+Satu+Mare',
                waze: 'https://waze.com/ul?q=Bulevardul%20Lucian%20Blaga%20347A%20Satu%20Mare&navigate=yes'
              },
              {
                city: 'Seini',
                phoneDisplay: '0751 410 808',
                phoneTel: '0751410808',
                whatsapp: 'https://wa.me/40751410808',
                gmaps: 'https://www.google.com/maps?q=Piața+Unirii+2,+Seini',
                waze: 'https://waze.com/ul?q=Piata%20Unirii%202%20Seini&navigate=yes'
              },
              {
                city: 'Tășnad',
                phoneDisplay: '0745 568 886',
                phoneTel: '0745568886',
                whatsapp: 'https://wa.me/40745568886',
                gmaps: 'https://www.google.com/maps?q=Strada+Nicolae+Bălcescu+19,+Tășnad',
                waze: 'https://waze.com/ul?q=Strada%20Nicolae%20Balcescu%2019%20Tasnad&navigate=yes'
              },
              {
                city: 'Marghita',
                phoneDisplay: '0774 955 698',
                phoneTel: '0774955698',
                whatsapp: 'https://wa.me/40774955698',
                gmaps: 'https://maps.app.goo.gl/zAQYuhevpt1sBHYK9',
                waze: 'https://waze.com/ul?ll=47.348987,22.3447439&navigate=yes'
              },
              {
                city: 'Baia Mare',
                phoneDisplay: '0757 769 878',
                phoneTel: '0757769878',
                whatsapp: 'https://wa.me/40757769878',
                gmaps: 'https://www.google.com/maps?q=Bulevardul+Regele+Mihai+I+60,+Baia+Mare',
                waze: 'https://waze.com/ul?ll=47.6512841,23.5414326&navigate=yes'
              }
            ].map((loc) => (
              <div
                key={loc.city}
                className="flex items-center justify-between sm:justify-start bg-gray-50 dark:bg-black/50 backdrop-blur-md border border-gray-200 dark:border-white/10 rounded-xl sm:rounded-full px-4 py-2.5 sm:py-2 hover:border-gold-500/50 transition-all shadow-md w-full sm:w-auto gap-2"
              >
                <a
                  href={loc.gmaps}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-gray-900 dark:text-white hover:text-gold-500 transition-colors group"
                >
                  <MapPin size={17} className="text-gold-500 group-hover:scale-110 transition-transform shrink-0" />
                  <span className="font-semibold text-sm md:text-base">{loc.city}</span>
                </a>

                <div className="hidden sm:block w-px h-5 bg-gray-300 dark:bg-white/15 mx-1"></div>

                <div className="flex items-center gap-1.5 sm:gap-2">
                  <a
                    href={`tel:${loc.phoneTel}`}
                    className="flex items-center gap-1.5 bg-white dark:bg-white/5 hover:bg-gold-500/20 text-gray-900 dark:text-white px-2.5 py-1.5 rounded-lg sm:rounded-full transition-colors border border-gray-200/60 dark:border-white/5"
                  >
                    <Phone size={13} className="text-gold-500 shrink-0" />
                    <span className="font-bold sm:font-medium text-xs sm:text-sm whitespace-nowrap">{loc.phoneDisplay}</span>
                  </a>

                  {/* WhatsApp Icon */}
                  <a
                    href={loc.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    title={`WhatsApp ${loc.city}`}
                    aria-label={`WhatsApp ${loc.city}`}
                    className="w-8 h-8 rounded-full bg-[#25D366] hover:bg-[#20bd5a] flex items-center justify-center shadow-sm hover:scale-110 transition-all shrink-0"
                  >
                    <svg viewBox="0 0 32 32" className="w-[18px] h-[18px] fill-white" aria-hidden="true">
                      <path d="M16.004 3.2c-7.072 0-12.8 5.728-12.8 12.8 0 2.258.59 4.462 1.71 6.404L3.2 28.8l6.56-1.72c1.878 1.024 3.992 1.564 6.244 1.564 7.07 0 12.8-5.728 12.8-12.8s-5.73-12.644-12.8-12.644zm7.484 18.148c-.316.89-1.842 1.704-2.548 1.814-.656.1-1.488.14-2.402-.15-5.388-1.71-8.856-7.224-9.124-7.58-.268-.356-2.176-2.898-2.176-5.528s1.378-3.922 1.868-4.456c.49-.534 1.068-.668 1.424-.668.356 0 .712.004 1.024.018.328.016.768-.124 1.202.918.444 1.068 1.512 3.696 1.646 3.964.134.268.222.58.044.936-.178.356-.268.58-.534.89-.268.312-.562.696-.802.936-.268.266-.546.554-.234 1.09.312.534 1.384 2.284 2.972 3.7 2.042 1.82 3.762 2.384 4.296 2.652.534.268.846.222 1.158-.134.312-.356 1.336-1.558 1.692-2.092.356-.534.712-.446 1.202-.268.49.178 3.116 1.47 3.65 1.736.534.268.89.402 1.024.624.134.224.134 1.292-.182 2.182z" />
                    </svg>
                  </a>

                  {/* Google Maps Icon */}
                  <a
                    href={loc.gmaps}
                    target="_blank"
                    rel="noreferrer"
                    title={`Google Maps ${loc.city}`}
                    aria-label={`Google Maps ${loc.city}`}
                    className="w-8 h-8 rounded-full bg-white dark:bg-white/10 hover:bg-gray-100 dark:hover:bg-white/20 border border-gray-200 dark:border-white/10 flex items-center justify-center shadow-sm hover:scale-110 transition-all shrink-0"
                  >
                    <svg viewBox="0 0 48 48" className="w-5 h-5" aria-hidden="true">
                      <path fill="#48b564" d="M35.76,26.36h0.01c0,0-3.77,5.53-6.94,9.64c-2.74,3.55-3.54,6.59-3.77,8.06C24.97,44.6,24.53,45,24,45s-0.97-0.4-1.06-0.94c-0.23-1.47-1.03-4.51-3.77-8.06c-0.42-0.55-0.85-1.12-1.28-1.7L28.24,22l8.33-9.88C37.49,14.05,38,16.21,38,18.5C38,21.4,37.17,24.09,35.76,26.36z" />
                      <path fill="#fcc60e" d="M28.24,22L17.89,34.3c-2.82-3.78-5.66-7.94-5.66-7.94h0.01c-0.3-0.48-0.57-0.97-0.8-1.48L19.76,15c-0.79,0.95-1.26,2.17-1.26,3.5c0,3.04,2.46,5.5,5.5,5.5C25.71,24,27.24,23.22,28.24,22z" />
                      <path fill="#2c85eb" d="M28.4,4.74l-8.57,10.18L13.27,9.2C15.83,6.02,19.69,4,24,4C25.54,4,27.02,4.26,28.4,4.74z" />
                      <path fill="#ed5748" d="M19.83,14.92L19.76,15l-8.32,9.88C10.52,22.95,10,20.79,10,18.5c0-3.54,1.23-6.79,3.27-9.3L19.83,14.92z" />
                      <path fill="#5695f6" d="M28.24,22c0.79-0.95,1.26-2.17,1.26-3.5c0-3.04-2.46-5.5-5.5-5.5c-1.71,0-3.24,0.78-4.24,2L28.4,4.74c3.59,1.22,6.53,3.91,8.17,7.38L28.24,22z" />
                    </svg>
                  </a>

                  {/* Waze Icon */}
                  <a
                    href={loc.waze}
                    target="_blank"
                    rel="noreferrer"
                    title={`Waze ${loc.city}`}
                    aria-label={`Waze ${loc.city}`}
                    className="w-8 h-8 rounded-full bg-[#33CCFF] hover:bg-[#22b8eb] flex items-center justify-center shadow-sm hover:scale-110 transition-all shrink-0"
                  >
                    <svg viewBox="0 0 36 36" className="w-5 h-5" aria-hidden="true">
                      <path
                        fill="#FFFFFF"
                        stroke="#1E232A"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M28.8 18.2c.2-.8.3-1.6.3-2.5 0-5.8-4.9-10.5-11-10.5S7.1 9.9 7.1 15.7c0 1.9.5 3.6 1.5 5.2.3.5.1 1.1-.4 1.4-.5.3-1.1.2-1.5-.2-.5-.6-1.2-.4-1.2.4 0 2.3 2.2 4.1 4.9 4.4h14.4c2.8-.6 4.9-2.8 4.9-5.5 0-1.4-1-2.6-2.5-3.2z"
                      />
                      <circle cx="14.5" cy="14.8" r="1.5" fill="#1E232A" />
                      <circle cx="21.5" cy="14.8" r="1.5" fill="#1E232A" />
                      <path
                        fill="none"
                        stroke="#1E232A"
                        strokeWidth="2"
                        strokeLinecap="round"
                        d="M14.5 19.2c.8 1.2 2.1 1.9 3.5 1.9s2.7-.7 3.5-1.9"
                      />
                      <circle cx="13" cy="27.2" r="2.6" fill="#1E232A" />
                      <circle cx="13" cy="27.2" r="1" fill="#FFFFFF" />
                      <circle cx="23" cy="27.2" r="2.6" fill="#1E232A" />
                      <circle cx="23" cy="27.2" r="1" fill="#FFFFFF" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search Widget */}
      <SearchWidget />

      {/* Features Banner */}
      <section className="py-16 bg-white dark:bg-[#121212] border-y border-gray-200 dark:border-white/5 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Garanție Extinsă', desc: 'Garanție 12 luni pentru orice autoturism.' },
            { title: 'Verificare Tehnică', desc: 'Inspecție tehnică amănunțită realizată de experți.' },
            { title: 'Finanțare Rapidă', desc: 'Aprobare pe loc doar cu buletinul.' }
          ].map((feature, i) => (
            <div key={i} className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center shrink-0">
                <CheckCircle className="text-gold-500" size={24} />
              </div>
              <div>
                <h3 className="text-gray-900 dark:text-white font-bold text-lg mb-1">{feature.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-24 px-4 bg-gray-50 dark:bg-[#0a0a0a] relative overflow-hidden transition-colors duration-300">
         <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gold-500/5 to-transparent pointer-events-none" />
         
         <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 dark:text-white mb-4">Mărci de Top</h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Exploră stocul nostru diversificat de branduri premium. Alege marca preferată pentru a vedea oferta disponibilă.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
              {displayBrands.map(brand => (
                <Link 
                  key={brand}
                  to={`/inventory?make=${brand}`}
                  className="group glass-panel p-4 rounded-xl flex flex-col items-center justify-center gap-4 bg-white dark:bg-[#121212]/50 border border-gray-200 dark:border-white/10 hover:border-gold-500 hover:shadow-[0_0_30px_rgba(197,160,89,0.15)] transition-all duration-300 hover:-translate-y-1 h-32"
                >
                  <BrandLogo brand={brand} />
                  
                  <span className="font-bold text-gray-900 dark:text-white text-xs text-center group-hover:text-gold-500 transition-colors">
                    {brand}
                  </span>
                </Link>
              ))}
            </div>
         </div>
      </section>
    </div>
  );
};

export default Home;
