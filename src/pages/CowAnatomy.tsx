import React, { useState, useRef, useEffect, useLayoutEffect, useCallback, forwardRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// --- Existing Components Imports ---
import PageTransition from '@/components/PageTransition';
import AnimatedSection from '@/components/AnimatedSection';
import Footer from '@/components/Footer';
import RituChakra from '@/components/RituChakra';
import EnhancedA2A1Slider from '@/components/EnhancedA2A1Slider';
import EnhancedIndiaMap from '@/components/EnhancedIndiaMap';
import EnhancedVedaVani from '@/components/EnhancedVedaVani';
import BreedEncyclopedia from '@/components/BreedEncyclopedia';
import cow1 from '@/assets/cow-1.jpg';

// --- Utilities ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Types ---
interface Hotspot {
  id: string;
  name: string;
  hindiName: string;
  x: number;
  y: number;
  description: string;
}

interface GalleryItem {
  id: string;
  image: string;
  title: string;
}

// --- Folder & Gallery Components ---

const PLACEHOLDER_IMAGE = "https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&q=80&w=800";

interface ProjectCardProps {
  image: string;
  title: string;
  delay: number;
  isVisible: boolean;
  index: number;
  totalCount: number;
  onClick: () => void;
  isSelected: boolean;
}

const ProjectCard = forwardRef<HTMLDivElement, ProjectCardProps>(
  ({ image, title, delay, isVisible, index, totalCount, onClick, isSelected }, ref) => {
    const middleIndex = (totalCount - 1) / 2;
    const factor = totalCount > 1 ? (index - middleIndex) / middleIndex : 0;
    
    // Adjusted rotation for a more "stacked" paper feel
    const rotation = factor * 15; 
    const translationX = factor * 60; 
    const translationY = Math.abs(factor) * 10;

    return (
      <div
        ref={ref}
        className={cn(
          "absolute w-20 h-28 cursor-pointer group/card",
          isSelected && "opacity-0",
        )}
        style={{
          transform: isVisible
            ? `translateY(calc(-110px + ${translationY}px)) translateX(${translationX}px) rotate(${rotation}deg) scale(1)`
            : "translateY(0px) translateX(0px) rotate(0deg) scale(0.4)",
          opacity: isSelected ? 0 : isVisible ? 1 : 0,
          transition: `all 700ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
          zIndex: 10 + index,
          left: "-40px",
          top: "-56px",
        }}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
      >
        <div className={cn(
          "w-full h-full rounded-lg overflow-hidden shadow-lifted bg-card border border-primary/20 relative",
          "transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          "group-hover/card:-translate-y-6 group-hover/card:shadow-2xl group-hover/card:scale-125"
        )}>
          <img 
            src={image || PLACEHOLDER_IMAGE} 
            alt={title} 
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = PLACEHOLDER_IMAGE;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <p className="absolute bottom-1.5 left-1.5 right-1.5 text-[9px] font-bold uppercase tracking-tighter text-white truncate">
            {title}
          </p>
        </div>
      </div>
    );
  }
);
ProjectCard.displayName = "ProjectCard";

interface ImageLightboxProps {
  items: GalleryItem[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  sourceRect: DOMRect | null;
  onCloseComplete?: () => void;
  onNavigate: (index: number) => void;
}

const ImageLightbox: React.FC<ImageLightboxProps> = ({
  items,
  currentIndex,
  isOpen,
  onClose,
  sourceRect,
  onCloseComplete,
  onNavigate,
}) => {
  const [animationPhase, setAnimationPhase] = useState<"initial" | "animating" | "complete">("initial");
  const [isClosing, setIsClosing] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [internalIndex, setInternalIndex] = useState(currentIndex);
  const [isSliding, setIsSliding] = useState(false);
  
  const currentItem = items[internalIndex];

  useEffect(() => {
    if (isOpen && currentIndex !== internalIndex && !isSliding) {
      setIsSliding(true);
      const timer = setTimeout(() => {
        setInternalIndex(currentIndex);
        setIsSliding(false);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, isOpen, internalIndex, isSliding]);

  useEffect(() => {
    if (isOpen) {
      setInternalIndex(currentIndex);
      setIsSliding(false);
    }
  }, [isOpen, currentIndex]);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    onClose();
    setTimeout(() => {
      setIsClosing(false);
      setShouldRender(false);
      setAnimationPhase("initial");
      onCloseComplete?.();
    }, 500);
  }, [onClose, onCloseComplete]);

  useLayoutEffect(() => {
    if (isOpen && sourceRect) {
      setShouldRender(true);
      setAnimationPhase("initial");
      setIsClosing(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimationPhase("animating");
        });
      });
      const timer = setTimeout(() => {
        setAnimationPhase("complete");
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [isOpen, sourceRect]);

  if (!shouldRender || !currentItem) return null;

  const getInitialStyles = (): React.CSSProperties => {
    if (!sourceRect) return {};
    const scaleX = sourceRect.width / 800;
    const scaleY = sourceRect.height / 600;
    const scale = Math.max(scaleX, scaleY);
    const translateX = sourceRect.left + sourceRect.width / 2 - (window.innerWidth / 2);
    const translateY = sourceRect.top + sourceRect.height / 2 - (window.innerHeight / 2);
    return {
      transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
      opacity: 0,
      borderRadius: "12px",
    };
  };

  const getFinalStyles = (): React.CSSProperties => ({
    transform: "translate(0, 0) scale(1)",
    opacity: 1,
    borderRadius: "24px",
  });

  const currentStyles = animationPhase === "initial" && !isClosing ? getInitialStyles() : getFinalStyles();

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      onClick={handleClose}
    >
      <div
        className="absolute inset-0 bg-background/95 backdrop-blur-md"
        style={{
          opacity: (animationPhase === "initial" && !isClosing) ? 0 : 1,
          transition: "opacity 600ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />
      
      {/* Controls */}
      <button onClick={(e) => { e.stopPropagation(); handleClose(); }} className="absolute top-6 right-6 z-50 p-3 rounded-full bg-card border border-primary/20 shadow-lg hover:bg-muted transition-all">
        <X className="w-6 h-6 text-foreground" />
      </button>
      
      <button
        onClick={(e) => { e.stopPropagation(); if(internalIndex > 0) onNavigate(internalIndex - 1); }}
        disabled={internalIndex === 0}
        className="absolute left-4 md:left-10 z-50 p-4 rounded-full bg-card/80 backdrop-blur border border-primary/20 shadow-lg hover:scale-110 disabled:opacity-0 transition-all"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); if(internalIndex < items.length - 1) onNavigate(internalIndex + 1); }}
        disabled={internalIndex === items.length - 1}
        className="absolute right-4 md:right-10 z-50 p-4 rounded-full bg-card/80 backdrop-blur border border-primary/20 shadow-lg hover:scale-110 disabled:opacity-0 transition-all"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Main Image Container */}
      <div
        className="relative z-10 w-full max-w-4xl bg-card rounded-3xl overflow-hidden shadow-2xl border border-primary/10"
        onClick={(e) => e.stopPropagation()}
        style={{
          ...currentStyles,
          transition: "transform 700ms cubic-bezier(0.16, 1, 0.3, 1), opacity 600ms ease-out",
        }}
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <div 
             className="flex w-full h-full"
             style={{ transform: `translateX(-${internalIndex * 100}%)`, transition: isSliding ? "transform 500ms cubic-bezier" : "none" }}
          >
             {items.map((item) => (
                <div key={item.id} className="min-w-full h-full relative">
                   <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
             ))}
          </div>
        </div>
        
        <div className="p-6 md:p-8 bg-card border-t border-border">
          <h3 className="text-2xl font-bold text-primary">{currentItem.title}</h3>
          <p className="text-muted-foreground mt-2">गौ माता गैलरी - {internalIndex + 1} / {items.length}</p>
        </div>
      </div>
    </div>
  );
};

interface AnimatedFolderProps {
  title: string;
  hindiTitle: string;
  items: GalleryItem[];
  gradient?: string;
}

const AnimatedFolder: React.FC<AnimatedFolderProps> = ({ title, hindiTitle, items, gradient }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [sourceRect, setSourceRect] = useState<DOMRect | null>(null);
  const [hiddenCardId, setHiddenCardId] = useState<string | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const previewItems = items.slice(0, 5);

  const handleItemClick = (item: GalleryItem, index: number) => {
    const cardEl = cardRefs.current[index];
    if (cardEl) setSourceRect(cardEl.getBoundingClientRect());
    setSelectedIndex(index);
    setHiddenCardId(item.id);
  };

  const backBg = gradient || "linear-gradient(135deg, #A8A29E 0%, #78716C 100%)";
  const frontBg = gradient || "linear-gradient(135deg, #D6D3D1 0%, #A8A29E 100%)";

  return (
    <>
      <div
        className="relative flex flex-col items-center justify-center p-8 rounded-3xl cursor-pointer bg-card/50 border border-primary/10 transition-all duration-700 hover:shadow-2xl hover:border-primary/40 group"
        style={{ minHeight: "340px", perspective: "1200px", transformStyle: 'preserve-3d' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Glow Effect */}
        <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-700 bg-gold blur-3xl" />

        <div className="relative flex items-center justify-center mb-6" style={{ height: "180px", width: "220px" }}>
          {/* Back Folder Plate */}
          <div className="absolute w-40 h-32 rounded-lg shadow-md border border-white/10" 
            style={{ 
              background: backBg, 
              transformOrigin: "bottom center", 
              transform: isHovered ? "rotateX(-20deg) scaleY(1.05)" : "rotateX(0deg) scaleY(1)", 
              transition: "transform 700ms cubic-bezier(0.16, 1, 0.3, 1)", 
              zIndex: 10 
            }} 
          />
          {/* Folder Tab */}
          <div className="absolute w-16 h-5 rounded-t-md border-t border-x border-white/10" 
            style={{ 
              background: backBg, 
              top: "calc(50% - 64px - 14px)", 
              left: "calc(50% - 80px + 10px)", 
              transformOrigin: "bottom center", 
              transform: isHovered ? "rotateX(-30deg) translateY(-3px)" : "rotateX(0deg) translateY(0)", 
              transition: "transform 700ms cubic-bezier(0.16, 1, 0.3, 1)", 
              zIndex: 10 
            }} 
          />
          
          {/* Cards */}
          <div className="absolute" style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 20 }}>
            {previewItems.map((item, index) => (
              <ProjectCard 
                key={item.id} 
                ref={(el) => { cardRefs.current[index] = el; }} 
                image={item.image} 
                title={item.title} 
                delay={index * 50} 
                isVisible={isHovered} 
                index={index} 
                totalCount={previewItems.length} 
                onClick={() => handleItemClick(item, index)} 
                isSelected={hiddenCardId === item.id} 
              />
            ))}
          </div>

          {/* Front Folder Plate */}
          <div className="absolute w-40 h-32 rounded-lg shadow-lg border border-white/20" 
            style={{ 
              background: frontBg, 
              top: "calc(50% - 64px + 4px)", 
              transformOrigin: "bottom center", 
              transform: isHovered ? "rotateX(35deg) translateY(12px)" : "rotateX(0deg) translateY(0)", 
              transition: "transform 700ms cubic-bezier(0.16, 1, 0.3, 1)", 
              zIndex: 30 
            }} 
          >
             {/* Emblem on Folder */}
             <div className="absolute inset-0 flex items-center justify-center opacity-30">
               <ImageIcon className="w-12 h-12 text-white/50" />
             </div>
          </div>
        </div>

        <div className="text-center relative z-40">
          <h3 className="text-xl font-bold text-foreground mt-4 group-hover:text-primary transition-colors">{title}</h3>
          <p className="text-sm font-medium text-gold">{hindiTitle}</p>
          <p className="text-xs text-muted-foreground mt-2">{items.length} छायाचित्र (Photos)</p>
        </div>
      </div>

      <ImageLightbox 
        items={items} 
        currentIndex={selectedIndex ?? 0} 
        isOpen={selectedIndex !== null} 
        onClose={() => { setSelectedIndex(null); setSourceRect(null); }} 
        onCloseComplete={() => setHiddenCardId(null)} 
        onNavigate={(newIndex) => { setSelectedIndex(newIndex); setHiddenCardId(items[newIndex].id); }} 
        sourceRect={sourceRect}
      />
    </>
  );
};

// --- Gallery Data ---

const galleryFolders = [
  {
    id: 'breeds',
    title: 'Native Breeds',
    hindiTitle: 'भारतीय गौ वंश',
    gradient: "linear-gradient(135deg, #d4af37 0%, #b4912f 100%)", // Gold
    items: [
      { id: "g1", title: "Gir - The Golden Cow", image: "https://images.unsplash.com/photo-1598556636737-147b369c9c34?auto=format&fit=crop&w=800" },
      { id: "g2", title: "Sahiwal Elegance", image: "https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&w=800" },
      { id: "g3", title: "Red Sindhi", image: "https://images.unsplash.com/photo-1534260164206-2a3a4a72891d?auto=format&fit=crop&w=800" },
      { id: "g4", title: "Tharparkar", image: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=800" },
    ] as GalleryItem[]
  },
  {
    id: 'products',
    title: 'Panchagavya',
    hindiTitle: 'पंचगव्य उत्पाद',
    gradient: "linear-gradient(135deg, #8A9A5B 0%, #5F6F3A 100%)", // Sage
    items: [
      { id: "p1", title: "A2 Milk", image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800" },
      { id: "p2", title: "Vedic Ghee", image: "https://images.unsplash.com/photo-1631451095765-2c91616fc9e6?auto=format&fit=crop&w=800" },
      { id: "p3", title: "Organic Fertilizer", image: "https://images.unsplash.com/photo-1627920769841-b8440781745e?auto=format&fit=crop&w=800" },
    ] as GalleryItem[]
  },
  {
    id: 'culture',
    title: 'Cultural Heritage',
    hindiTitle: 'सांस्कृतिक महत्व',
    gradient: "linear-gradient(135deg, #E07A5F 0%, #C0583F 100%)", // Terracotta
    items: [
      { id: "c1", title: "Govardhan Puja", image: "https://images.unsplash.com/photo-1516233758813-a38d024919c5?auto=format&fit=crop&w=800" },
      { id: "c2", title: "Gau Seva", image: "https://images.unsplash.com/photo-1582560475093-453112fd2d7e?auto=format&fit=crop&w=800" },
      { id: "c3", title: "Rural Life", image: "https://images.unsplash.com/photo-1457530378978-8bac673b7062?auto=format&fit=crop&w=800" },
    ] as GalleryItem[]
  }
];


// --- Main Component ---

const hotspots: Hotspot[] = [
  {
    id: 'forehead',
    name: 'उत्तल मस्तक',
    hindiName: 'Convex Forehead',
    x: 12,
    y: 28,
    description: 'गीर नस्ल का विशिष्ट उभरा हुआ माथा। यह चौड़ा और उत्तल मस्तक गीर गाय की पहचान है, जो मस्तिष्क को अधिक स्थान देता है और बुद्धिमत्ता का प्रतीक माना जाता है।'
  },
  {
    id: 'ears',
    name: 'लटकते कान',
    hindiName: 'Pendant Ears',
    x: 22,
    y: 22,
    description: 'गीर नस्ल के लंबे, पत्ते के आकार के लटके हुए कान। ये कान 20-25 सेमी तक लंबे होते हैं, कीटों से सुरक्षा प्रदान करते हैं और शरीर का तापमान नियंत्रित करने में सहायक हैं।'
  },
  {
    id: 'hump',
    name: 'सूर्य केतु नाड़ी',
    hindiName: 'कूबड़ (Hump)',
    x: 38,
    y: 18,
    description: 'यह प्रमुख, गोलाकार कूबड़ सूर्य की ऊर्जा को सोखकर दूध में स्वर्ण क्षार (Gold Salts) बनाता है। इसमें सूर्य केतु नाड़ी होती है जो देसी गायों को विदेशी नस्लों से अलग करती है। वैज्ञानिक रूप से यह वसा और ऊर्जा का भंडार है।'
  },
  {
    id: 'dewlap',
    name: 'गलकंबल',
    hindiName: 'Dewlap',
    x: 25,
    y: 52,
    description: 'गले के नीचे की यह विस्तृत, मुड़ी हुई त्वचा (Gal-Kambal) गाय को अत्यधिक गर्मी से बचाती है। यह शरीर का तापमान नियंत्रित करती है - भारतीय उष्णकटिबंधीय जलवायु के लिए प्राकृतिक अनुकूलन।'
  },
  {
    id: 'eyes',
    name: 'आँखें',
    hindiName: 'नेत्र',
    x: 8,
    y: 35,
    description: 'शांत और करुणामयी दृष्टि, जो सात्विकता का प्रतीक है। गीर गाय की बड़ी, चमकदार आँखें उनके सौम्य स्वभाव को दर्शाती हैं।'
  },
  {
    id: 'body',
    name: 'शरीर',
    hindiName: 'Body',
    x: 55,
    y: 45,
    description: 'गीर गाय का शरीर मध्यम से बड़े आकार का, मजबूत और सुगठित होता है। त्वचा ढीली और लचीली होती है जो गर्मी को सहन करने में मदद करती है।'
  },
  {
    id: 'tail',
    name: 'पूँछ',
    hindiName: 'पुच्छ',
    x: 92,
    y: 50,
    description: 'गाय की पूँछ में सूर्यकेतु नाड़ी का अंत होता है। लंबी पूँछ मक्खियों और कीटों को भगाने में सहायक है। पूँछ का गुच्छा काला होता है।'
  },
  {
    id: 'hooves',
    name: 'खुर',
    hindiName: 'पाद',
    x: 48,
    y: 88,
    description: 'मजबूत और कठोर खुर जो विभिन्न भूमि पर चलने में सक्षम हैं। देसी गायों के खुर विदेशी नस्लों की तुलना में अधिक कठोर और टिकाऊ होते हैं।'
  },
  {
    id: 'udder',
    name: 'थन',
    hindiName: 'Udder',
    x: 58,
    y: 72,
    description: 'गीर गाय के थन मध्यम आकार के, सुगठित और A2 दूध उत्पादन के लिए प्रसिद्ध हैं। प्रतिदिन 15-20 लीटर तक शुद्ध A2 दूध देने की क्षमता।'
  }
];

const CowAnatomy = () => {
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const [hoveredHotspot, setHoveredHotspot] = useState<Hotspot | null>(null);
  const containerRef = useRef(null);
  const parallaxRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const { scrollYProgress: parallaxProgress } = useScroll({
    target: parallaxRef,
    offset: ['start end', 'end start']
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);
  const shlokaY = useTransform(parallaxProgress, [0, 1], ['-20%', '20%']);

  return (
    <PageTransition>
      {/* Hero Section */}
      <section ref={parallaxRef} className="pt-32 pb-16 bg-sage relative overflow-hidden">
        {/* Parallax Background Shloka */}
        <motion.div 
          style={{ y: shlokaY }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <p className="text-[6rem] md:text-[10rem] font-bold text-primary/5 whitespace-nowrap">
            गावो विश्वस्य मातरः
          </p>
        </motion.div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: 'spring', stiffness: 100, damping: 20 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
          >
            गीर गाय की <span className="text-primary">शरीर रचना</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            भारतीय देसी गीर गाय की अद्भुत शारीरिक विशेषताओं को जानें - उत्तल मस्तक, लटकते कान, सूर्य केतु नाड़ी
          </motion.p>
        </div>
      </section>

      {/* Interactive Anatomy Diagram with Hovering Labels */}
      <section ref={containerRef} className="section-padding bg-background">
        <div className="container mx-auto px-6">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              इंटरैक्टिव <span className="text-primary">गीर गाय आरेख</span>
            </h2>
            <p className="text-muted-foreground mt-2">विभिन्न अंगों पर होवर करें और विस्तृत जानकारी प्राप्त करें</p>
          </AnimatedSection>

          <motion.div style={{ opacity, scale }} className="relative max-w-4xl mx-auto">
            <div className="relative aspect-[4/3] rounded-3xl overflow-visible shadow-lifted">
              <img src={cow1} alt="गीर गाय" className="w-full h-full object-cover rounded-3xl" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/20 to-transparent rounded-3xl" />
              
              {/* Hotspots with Hovering Labels */}
              {hotspots.map((hotspot) => {
                const isActive = activeHotspot?.id === hotspot.id;
                const isHovered = hoveredHotspot?.id === hotspot.id;
                
                return (
                  <motion.div
                    key={hotspot.id}
                    className="absolute"
                    style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                  >
                    {/* Hovering Label */}
                    <AnimatePresence>
                      {(isHovered || isActive) && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.9 }}
                          animate={{ opacity: 1, y: -60, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.9 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                          className="absolute left-1/2 -translate-x-1/2 z-30 pointer-events-none"
                        >
                          <div className="bg-card/95 backdrop-blur-md rounded-xl px-4 py-2 shadow-lifted border border-border whitespace-nowrap">
                            <p className="font-bold text-foreground text-sm">{hotspot.name}</p>
                            <p className="text-xs text-muted-foreground">{hotspot.hindiName}</p>
                          </div>
                          {/* Arrow */}
                          <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-card/95" />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Hotspot Button */}
                    <motion.button
                      onClick={() => setActiveHotspot(isActive ? null : hotspot)}
                      onMouseEnter={() => setHoveredHotspot(hotspot)}
                      onMouseLeave={() => setHoveredHotspot(null)}
                      className={`w-8 h-8 md:w-10 md:h-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-all z-20 ${
                        isActive 
                          ? 'bg-gold border-gold scale-125' 
                          : 'bg-primary/80 border-primary-foreground hover:bg-gold hover:border-gold'
                      }`}
                      whileHover={{ scale: 1.3 }}
                      whileTap={{ scale: 0.95 }}
                      animate={!isActive ? {
                        boxShadow: ['0 0 0 0 rgba(212, 175, 55, 0.4)', '0 0 0 15px rgba(212, 175, 55, 0)', '0 0 0 0 rgba(212, 175, 55, 0)']
                      } : {}}
                      transition={{ boxShadow: { repeat: Infinity, duration: 2 } }}
                    />
                  </motion.div>
                );
              })}
            </div>

            {/* Detail Panel */}
            <motion.div
              initial={false}
              animate={{ height: activeHotspot ? 'auto' : 0, opacity: activeHotspot ? 1 : 0 }}
              transition={{ type: 'spring', stiffness: 100, damping: 20 }}
              className="overflow-hidden mt-8"
            >
              {activeHotspot && (
                <motion.div
                  key={activeHotspot.id}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="bg-card rounded-3xl p-8 border border-border shadow-lifted"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <motion.div 
                      animate={{ boxShadow: '0 0 20px rgba(212, 175, 55, 0.5)' }} 
                      className="w-4 h-4 bg-gold rounded-full" 
                    />
                    <h3 className="text-2xl font-bold text-foreground">{activeHotspot.name}</h3>
                    <span className="text-muted-foreground">({activeHotspot.hindiName})</span>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed">{activeHotspot.description}</p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Legend with 3D Tilt */}
      <section className="section-padding bg-sage">
        <div className="container mx-auto px-6 max-w-4xl">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">गीर नस्ल की <span className="text-primary">विशेषताएं</span></h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {hotspots.map((hotspot, index) => (
              <AnimatedSection key={hotspot.id} delay={0.05 * index}>
                <motion.button
                  onClick={() => setActiveHotspot(hotspot)}
                  whileHover={{ 
                    scale: 1.02, 
                    y: -4, 
                    rotateX: 5, 
                    rotateY: index % 2 === 0 ? 3 : -3 
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className={`w-full text-left p-5 rounded-2xl border transition-all ${
                    activeHotspot?.id === hotspot.id ? 'bg-primary/10 border-primary' : 'bg-card border-border hover:border-primary/50'
                  }`}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 2, delay: index * 0.2 }}
                      className={`w-3 h-3 rounded-full ${activeHotspot?.id === hotspot.id ? 'bg-gold' : 'bg-primary'}`} 
                    />
                    <h4 className="font-bold text-foreground">{hotspot.name}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{hotspot.description}</p>
                </motion.button>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: 3D Gallery Folders Section */}
      <section className="section-padding bg-background overflow-hidden">
        <div className="container mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              गौ माता <span className="text-primary">चित्र प्रदर्शनी</span>
            </h2>
            <p className="text-muted-foreground mt-2">
              हमारी विरासत और गौ वंश की झलक (फोल्डर पर होवर करें)
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 justify-items-center">
            {galleryFolders.map((folder, index) => (
              <AnimatedSection 
                key={folder.id} 
                className="w-full max-w-sm"
                delay={index * 0.1}
              >
                 <AnimatedFolder 
                    title={folder.title} 
                    hindiTitle={folder.hindiTitle}
                    items={folder.items} 
                    gradient={folder.gradient}
                 />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <EnhancedA2A1Slider />
      <EnhancedIndiaMap />
      <BreedEncyclopedia />
      <RituChakra />
      <EnhancedVedaVani />
      <Footer />
    </PageTransition>
  );
};

export default CowAnatomy;