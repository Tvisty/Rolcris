
import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Share2, Phone, MessageCircle, Check, Calendar, Gauge, Fuel, Zap, Settings, MapPin, Layout, CarFront, Fingerprint, Clock, X, CheckCircle, AlertTriangle, Maximize2, Palette, Leaf, Compass, Users } from 'lucide-react';
import { useCars } from '../context/CarContext';
import { getOptimizedImageUrl } from '../utils/imageHelpers';

const CarDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { cars, addBooking, isLoading, isSyncing } = useCars();
  const car = cars.find(c => c.id === id);
  const [activeImage, setActiveImage] = useState(0);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  // Touch Handling Refs
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);
  const isSwipingRef = useRef(false);

  // Booking Form State
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Inject dynamic Vehicle/Product Schema.org JSON-LD for rich search results (price, specs)
  useEffect(() => {
    if (!car) return;
    const scriptId = 'car-detail-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const isMoto = car.vehicleType === 'Motocicletă';
    const cleanedDescription = (car.description || '').replace(
      /garan[tț]ie\s+12\s+luni\s+inclus[aă]\s+pentru\s+motor\s+[sș]i\s+cutia\s+de\s+viteze/gi,
      'Garanție 12 luni pentru motor și cutia de viteze'
    );
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': ['Product', isMoto ? 'Motorcycle' : 'Car'],
      name: `${car.make} ${car.model} (${car.year})`,
      description: cleanedDescription || `${car.make} ${car.model}, an ${car.year}, ${car.mileage} km, disponibil la Autoparc RolCris cu garanție 12 luni pentru motor și cutia de viteze.`,
      image: car.images && car.images.length > 0 ? car.images : ['https://www.autoparcrolcris.ro/favicon-512x512.png'],
      brand: {
        '@type': 'Brand',
        name: car.make
      },
      model: car.model,
      vehicleModelDate: String(car.year),
      mileageFromOdometer: {
        '@type': 'QuantitativeValue',
        value: Number(car.mileage) || 0,
        unitCode: 'KMT'
      },
      fuelType: car.fuel,
      vehicleTransmission: car.transmission,
      color: car.color,
      offers: {
        '@type': 'Offer',
        url: `https://www.autoparcrolcris.ro/#/${isMoto ? 'moto-inventory' : 'inventory'}/${car.id}`,
        priceCurrency: 'EUR',
        price: Number(car.price) || 0,
        itemCondition: 'https://schema.org/UsedCondition',
        availability: 'https://schema.org/InStock',
        seller: {
          '@type': 'AutoDealer',
          name: 'Autoparc RolCris'
        }
      }
    };

    scriptEl.textContent = JSON.stringify(jsonLd);
    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [car]);

  // Lock body scroll when gallery is open
  useEffect(() => {
    if (isGalleryOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isGalleryOpen]);

  // Keyboard navigation for gallery
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isGalleryOpen) return;
      
      if (e.key === 'Escape') setIsGalleryOpen(false);
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGalleryOpen, activeImage]);

  if ((isLoading || isSyncing) && !car) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center dark:bg-[#121212]">
        <div className="flex flex-col items-center gap-4 animate-fade-in">
          <div className="w-10 h-10 border-4 border-gold-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Se încarcă detaliile mașinii...</p>
        </div>
      </div>
    );
  }

  if (!car) return <div className="h-screen flex items-center justify-center text-xl text-gray-900 dark:text-white">Mașina nu a fost găsită (ID valid invalid sau mașina a fost ștearsă)</div>;

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!car) return;
    setActiveImage((prev) => (prev + 1) % car.images.length);
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!car) return;
    setActiveImage((prev) => (prev - 1 + car.images.length) % car.images.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    
    const distance = touchStartX.current - touchEndX.current;
    const isSwipe = Math.abs(distance) > 50;

    if (isSwipe) {
      isSwipingRef.current = true;
      if (distance > 50) {
        nextImage();
      } else {
        prevImage();
      }
      setTimeout(() => {
        isSwipingRef.current = false;
      }, 200);
    }
  };

  const handleMainImageClick = () => {
    if (!isSwipingRef.current) {
      setIsGalleryOpen(true);
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!car) return;

    await addBooking({
      id: '', // Generated by Firebase
      carId: car.id,
      carName: `${car.make} ${car.model}`,
      carImage: car.images[0],
      customerName: clientName,
      customerPhone: clientPhone,
      date: `${bookingDate}T${bookingTime}`,
      status: 'pending',
      createdAt: Date.now(),
      type: 'Test Drive'
    });

    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setIsBookingOpen(false);
      setClientName('');
      setClientPhone('');
      setBookingDate('');
      setBookingTime('');
    }, 2000);
  };

  const SpecItem = ({ icon: Icon, label, value }: { icon: any, label: string, value: string | number }) => (
    <div className="flex flex-col items-center justify-center p-4 bg-white dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/5 hover:border-gold-500/30 transition-colors group shadow-sm dark:shadow-none">
      <Icon className="text-gold-500 mb-2 group-hover:scale-110 transition-transform" size={24} />
      <span className="text-xs text-gray-500 uppercase tracking-wider mb-1">{label}</span>
      <span className="text-gray-900 dark:text-white font-semibold text-center">{value}</span>
    </div>
  );

  const whatsappMessage = `Salut! Sunt interesat de ${car.make} ${car.model} (${car.year}), preț: ${car.price.toLocaleString()} EUR, rulaj: ${car.mileage.toLocaleString()} km - ID: ${car.id}. Vă rog să îmi oferiți mai multe detalii.`;
  const whatsappLink = `https://wa.me/40740513713?text=${encodeURIComponent(whatsappMessage)}`;

  // --- FULL SCREEN GALLERY MODAL ---
  const galleryModalContent = (
    <div 
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center animate-fade-in"
      onClick={() => setIsGalleryOpen(false)}
    >
      {/* Close Button */}
      <button 
        onClick={() => setIsGalleryOpen(false)}
        aria-label="Închide galeria"
        className="absolute top-4 right-4 md:top-8 md:right-8 text-white/50 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all z-50"
      >
        <X size={32} />
      </button>

      {/* Navigation Buttons (Desktop) */}
      {car.images.length > 1 && (
        <>
          <button 
            onClick={prevImage}
            aria-label="Imaginea anterioară"
            className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-black/50 hover:bg-gold-500/80 p-4 rounded-full transition-all z-50 items-center justify-center"
          >
            <ChevronLeft size={32} />
          </button>
          <button 
            onClick={nextImage}
            aria-label="Imaginea următoare"
            className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-black/50 hover:bg-gold-500/80 p-4 rounded-full transition-all z-50 items-center justify-center"
          >
            <ChevronRight size={32} />
          </button>
        </>
      )}

      {/* Flex Container for Instant Switching */}
      <div 
        className="relative w-full h-full overflow-hidden"
        onClick={(e) => e.stopPropagation()} 
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div 
          className="flex w-full h-full"
          style={{ transform: `translateX(-${activeImage * 100}%)`, transition: 'none' }}
        >
          {car.images.map((img, idx) => (
            <div key={idx} className="w-full h-full shrink-0 relative flex items-center justify-center">
              <img 
                src={getOptimizedImageUrl(img, 2000)} 
                alt={`Gallery ${idx + 1}`} 
                loading={idx === 0 ? "eager" : "lazy"}
                className="max-w-[100vw] max-h-[100dvh] object-contain select-none"
                draggable={false}
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
        
        {/* Counter */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-3 pointer-events-none z-30">
           <span className="text-white font-bold font-display tracking-wider whitespace-nowrap text-sm md:text-base">
             {car.make} {car.model}
           </span>
           <div className="w-px h-4 bg-white/30"></div>
           <span className="text-gold-500 font-mono text-xs md:text-sm">
             {activeImage + 1} / {car.images.length}
           </span>
        </div>

        {/* Thumbnails */}
        {car.images.length > 1 && (
          <div className="absolute bottom-4 md:bottom-10 right-4 md:right-10 hidden lg:flex gap-2 max-w-md overflow-x-auto p-2 bg-black/40 rounded-xl backdrop-blur-sm border border-white/10 custom-scrollbar z-30">
             {car.images.map((img, idx) => (
               <button
                 key={idx}
                 onClick={(e) => { e.stopPropagation(); setActiveImage(idx); }}
                 aria-label={`Vezi imaginea ${idx + 1}`}
                 className={`w-12 h-12 md:w-16 md:h-16 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${idx === activeImage ? 'border-gold-500 brightness-100 scale-110' : 'border-transparent brightness-50 hover:brightness-100'}`}
               >
                 <img src={getOptimizedImageUrl(img, 200)} alt="thumb" className="w-full h-full object-cover" />
               </button>
             ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-32 md:pt-40 pb-12 px-4 max-w-7xl mx-auto relative z-10">
      
      {/* Breadcrumb & Navigation */}
      <div className="flex justify-between items-center mb-6 relative z-20">
        <button onClick={() => navigate(car.vehicleType === 'Motocicletă' ? '/moto-inventory' : '/inventory')} className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer">
          <ChevronLeft size={20} />
          {car.vehicleType === 'Motocicletă' ? 'Înapoi la Stoc Moto' : 'Înapoi la Stoc Auto'}
        </button>
        <button aria-label="Distribuie" className="text-gray-500 dark:text-gray-400 hover:text-gold-500 transition-colors">
          <Share2 size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* Left Column: Visuals (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Main Preview Card - FULL COVER (No Stripes) */}
          <div 
            className="group relative aspect-[16/10] bg-gray-100 dark:bg-[#121212] rounded-2xl overflow-hidden shadow-2xl border border-gray-200 dark:border-white/5 cursor-pointer touch-pan-y"
            onClick={handleMainImageClick}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Flex Container for Instant Switching without Decode Delay */}
            <div 
              className="flex w-full h-full"
              style={{ transform: `translateX(-${activeImage * 100}%)`, transition: 'none' }}
            >
              {car.images.map((img, idx) => (
                <div key={idx} className="w-full h-full shrink-0 relative">
                  <img 
                    src={getOptimizedImageUrl(img, 1200)} 
                    alt={`${car.make} ${car.model} - ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    loading={idx === 0 ? "eager" : "lazy"}
                    className={`absolute inset-0 w-full h-full object-cover select-none ${car.isSold ? 'grayscale-[50%]' : ''}`}
                    draggable={false}
                  />
                </div>
              ))}
            </div>
            
            {/* Navigation Arrows on Preview (Appears on Hover) */}
            {car.images.length > 1 && (
              <>
                <button 
                  onClick={prevImage}
                  aria-label="Imaginea anterioară"
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity z-30 hover:bg-gold-500 hover:text-black"
                >
                  <ChevronLeft size={24} />
                </button>
                <button 
                  onClick={nextImage}
                  aria-label="Imaginea următoare"
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity z-30 hover:bg-gold-500 hover:text-black"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}

            {/* Expand Icon */}
            <div className="absolute top-4 right-4 bg-black/50 p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity z-30 pointer-events-none">
               <Maximize2 size={20} />
            </div>

            {/* Badges */}
            {car.isSold ? (
               <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] z-30">
                  <div className="border-4 border-red-600 text-red-600 px-8 py-3 text-4xl font-black uppercase tracking-widest -rotate-12 bg-white/10 backdrop-blur-sm shadow-2xl">
                    VÂNDUT
                  </div>
               </div>
            ) : car.isHotDeal && (
              <div className="absolute top-6 left-6 bg-red-600 text-white px-4 py-2 rounded-full font-bold shadow-lg flex items-center gap-2 z-30">
                <Zap size={16} fill="currentColor" /> HOT DEAL
              </div>
            )}
          </div>
          
          {/* Thumbnails Grid */}
          <div className="grid grid-cols-4 gap-4">
            {car.images.slice(0, 4).map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveImage(idx)}
                aria-label={`Vezi imaginea ${idx + 1}`}
                className={`aspect-[16/10] rounded-lg overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-gold-500 brightness-100 ring-2 ring-gold-500/20' : 'border-transparent brightness-50 hover:brightness-100'}`}
              >
                <img src={getOptimizedImageUrl(img, 400)} alt="thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>

          {/* Description - DESKTOP ONLY (Hidden on Mobile) */}
          <div className="hidden lg:block glass-panel p-8 rounded-2xl mt-8 bg-white dark:bg-[#121212]/50 border border-gray-200 dark:border-white/10">
            <h3 className="text-xl font-display font-bold text-gray-900 dark:text-white mb-4">Descriere</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">
              {(car.description || '').replace(/garan[tț]ie\s+12\s+luni\s+inclus[aă]\s+pentru\s+motor\s+[sș]i\s+cutia\s+de\s+viteze/gi, 'Garanție 12 luni pentru motor și cutia de viteze')}
            </p>
          </div>
        </div>

        {/* Right Column: Details & CTA (5 cols) */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 space-y-6">
            
            {/* Header Info */}
            <div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 dark:text-white mb-6">{car.make} {car.model}</h1>
              
              <div className="text-5xl font-display font-bold text-gray-900 dark:text-white mb-2">
                {car.isSold ? (
                  <span className="text-red-500">VÂNDUT</span>
                ) : (
                  <>
                    {car.price.toLocaleString()} <span className="text-gold-500">€</span>
                  </>
                )}
              </div>
              {!car.isSold && <p className="text-sm text-gray-500">Finanțare disponibilă</p>}
            </div>

            {/* CTA Box */}
            <div className="glass-panel p-6 rounded-2xl border-gold-500/20 shadow-[0_0_40px_rgba(197,160,89,0.05)] bg-white dark:bg-[#121212]/80">
               {car.isSold ? (
                 <div className="text-center py-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                    <p className="text-red-500 font-bold flex items-center justify-center gap-2">
                       <AlertTriangle size={20} />
                       Acest autoturism nu mai este disponibil.
                    </p>
                    <Link to="/inventory" className="text-sm text-gray-500 underline mt-2 block hover:text-gray-900 dark:hover:text-white">
                       Vezi alte oferte similare
                    </Link>
                 </div>
               ) : (
                 <>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <a 
                        href={whatsappLink} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-4 rounded-xl font-bold transition-transform hover:scale-[1.02]"
                      >
                        <MessageCircle size={20} />
                        WhatsApp
                      </a>
                      <a 
                        href="tel:+40740513713" 
                        className="flex items-center justify-center gap-2 bg-transparent border-2 border-gray-900 dark:border-white hover:bg-gray-900 dark:hover:bg-white hover:text-white dark:hover:text-black text-gray-900 dark:text-white py-4 rounded-xl font-bold transition-all"
                      >
                        <Phone size={20} />
                        Sună Acum
                      </a>
                   </div>
                   
                   <button 
                      onClick={() => setIsBookingOpen(true)}
                      className="w-full bg-gold-500 hover:bg-gold-600 text-black font-bold py-4 rounded-xl transition-transform hover:scale-[1.02] flex items-center justify-center gap-2 shadow-lg shadow-gold-500/20"
                   >
                     <Calendar size={20} />
                     Programează Test Drive
                   </button>

                   <p className="text-center text-xs text-gray-500 mt-4">Răspundem de obicei în &lt; 15 minute</p>
                 </>
               )}
            </div>

            {/* Quick Specs */}
            <div className="grid grid-cols-2 gap-4">
              <SpecItem icon={Calendar} label="An" value={car.year} />
              <SpecItem icon={Gauge} label="Rulaj" value={`${car.mileage.toLocaleString()} km`} />
              <SpecItem icon={Fuel} label="Combustibil" value={car.fuel} />
              <SpecItem icon={Settings} label="Cutie Viteze" value={car.transmission} />
              <SpecItem icon={CarFront} label="Caroserie" value={car.bodyType} />
              <SpecItem icon={Zap} label="Motorizare" value={`${car.engineSize} • ${car.power} CP`} />
              
              {/* Added Color & Pollution (Hidden if 0 or None) */}
              {car.color && <SpecItem icon={Palette} label="Culoare" value={car.color} />}
              
              {car.pollutionStandard && car.pollutionStandard !== '0' && car.pollutionStandard !== 'None' && (
                 <SpecItem icon={Leaf} label="Norma Poluare" value={car.pollutionStandard} />
              )}

              <SpecItem icon={Layout} label="Portiere" value={car.doors || '4/5'} />
              <SpecItem icon={Users} label="Număr Locuri" value={car.seats === 1 ? '1 Loc' : car.seats === 9 ? '8+1 Locuri' : `${car.seats || 5} Locuri`} />
              {car.traction && <SpecItem icon={Compass} label="Tracțiune" value={car.traction} />}
              <SpecItem icon={Fingerprint} label="VIN" value={car.vin || 'Nespecificat'} />
            </div>

            {/* Features Table */}
            <div className="glass-panel p-6 rounded-2xl bg-white dark:bg-[#121212]/50 border border-gray-200 dark:border-white/10">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Dotări Principale</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                {car.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                    <div className="mt-1 w-4 h-4 rounded-full bg-gold-500/20 flex items-center justify-center shrink-0">
                      <Check size={10} className="text-gold-500" />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Description - MOBILE ONLY (Hidden on Desktop) */}
            <div className="block lg:hidden glass-panel p-6 rounded-2xl bg-white dark:bg-[#121212]/50 border border-gray-200 dark:border-white/10">
              <h3 className="text-xl font-display font-bold text-gray-900 dark:text-white mb-4">Descriere</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                {(car.description || '').replace(/garan[tț]ie\s+12\s+luni\s+inclus[aă]\s+pentru\s+motor\s+[sș]i\s+cutia\s+de\s+viteze/gi, 'Garanție 12 luni pentru motor și cutia de viteze')}
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {isBookingOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-[#121212] w-full max-w-md rounded-2xl border border-gray-200 dark:border-white/10 flex flex-col shadow-2xl relative overflow-hidden">
             
             {/* Header */}
             <div className="p-6 border-b border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 flex justify-between items-center">
                <h3 className="text-xl font-display font-bold text-gray-900 dark:text-white">Programează Vizionare</h3>
                <button onClick={() => setIsBookingOpen(false)} aria-label="Închide formularul de programare" className="text-gray-500 hover:text-red-500 transition-colors">
                  <X size={24} />
                </button>
             </div>

             {/* Form Content */}
             <div className="p-6">
               {bookingSuccess ? (
                 <div className="text-center py-8">
                   <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mx-auto mb-4">
                     <Check size={40} />
                   </div>
                   <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Cerere Trimisă!</h4>
                   <p className="text-gray-500 text-sm">Te vom contacta în curând pentru confirmarea orei.</p>
                 </div>
               ) : (
                 <form onSubmit={handleBookingSubmit} className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">Numele Tău</label>
                      <input 
                        type="text" 
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg p-3 text-gray-900 dark:text-white outline-none focus:border-gold-500 transition-all"
                        placeholder="Ex: Ion Popescu"
                      />
                    </div>
                    
                    <div>
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">Telefon</label>
                      <input 
                        type="tel" 
                        required
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg p-3 text-gray-900 dark:text-white outline-none focus:border-gold-500 transition-all"
                        placeholder="Ex: 07xx xxx xxx"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">Data Dorită</label>
                        <input 
                          type="date" 
                          required
                          min={new Date().toISOString().split('T')[0]}
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg p-3 text-gray-900 dark:text-white outline-none focus:border-gold-500 transition-all"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">Ora</label>
                        <select 
                          required
                          value={bookingTime}
                          onChange={(e) => setBookingTime(e.target.value)}
                          className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg p-3 text-gray-900 dark:text-white outline-none focus:border-gold-500 transition-all"
                        >
                          <option value="">Alege...</option>
                          <option value="09:00">09:00</option>
                          <option value="10:00">10:00</option>
                          <option value="11:00">11:00</option>
                          <option value="12:00">12:00</option>
                          <option value="13:00">13:00</option>
                          <option value="14:00">14:00</option>
                          <option value="15:00">15:00</option>
                          <option value="16:00">16:00</option>
                          <option value="17:00">17:00</option>
                        </select>
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      className="w-full bg-gold-500 hover:bg-gold-600 text-black font-bold py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 mt-2"
                    >
                      Confirmă Programarea
                    </button>
                 </form>
               )}
             </div>
          </div>
        </div>
      )}
      
      {/* Gallery Modal */}
      {isGalleryOpen && createPortal(galleryModalContent, document.body)}
    </div>
  );
};

export default CarDetail;
