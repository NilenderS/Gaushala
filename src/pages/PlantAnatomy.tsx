import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import AnimatedSection from '@/components/AnimatedSection';
import Footer from '@/components/Footer';
import TreeVedaVani from '@/components/TreeVedaVani';
import treeBanyan from '@/assets/tree-banyan.jpg';

interface Hotspot {
  id: string;
  name: string;
  hindiName: string;
  x: number;
  y: number;
  description: string;
}

const hotspots: Hotspot[] = [
  {
    id: 'crown',
    name: 'शिखर / मुकुट',
    hindiName: 'वृक्ष का शीर्ष',
    x: 50,
    y: 15,
    description: 'वृक्ष का शीर्ष भाग जहाँ सबसे अधिक पत्तियाँ होती हैं। यह प्रकाश संश्लेषण का मुख्य केंद्र है और पक्षियों के घोंसलों के लिए आश्रय प्रदान करता है।'
  },
  {
    id: 'branches',
    name: 'शाखाएँ',
    hindiName: 'डालियाँ',
    x: 30,
    y: 35,
    description: 'शाखाएँ तने से निकलकर पत्तियों और फलों को सहारा देती हैं। ये जल और पोषक तत्वों को पत्तियों तक पहुँचाती हैं।'
  },
  {
    id: 'leaves',
    name: 'पत्तियाँ',
    hindiName: 'पर्ण',
    x: 70,
    y: 30,
    description: 'पत्तियाँ प्रकाश संश्लेषण द्वारा भोजन बनाती हैं और वायुमंडल में ऑक्सीजन छोड़ती हैं। ये वृक्ष के फेफड़े हैं।'
  },
  {
    id: 'trunk',
    name: 'तना',
    hindiName: 'धड़',
    x: 50,
    y: 60,
    description: 'तना वृक्ष का मुख्य स्तंभ है जो जड़ों से पत्तियों तक जल और पोषक तत्व पहुँचाता है। यह वृक्ष को मजबूती और ऊँचाई प्रदान करता है।'
  },
  {
    id: 'bark',
    name: 'छाल',
    hindiName: 'वल्कल',
    x: 35,
    y: 55,
    description: 'छाल वृक्ष की बाहरी सुरक्षा परत है जो कीटों, रोगों और मौसम से रक्षा करती है। कई छालों में औषधीय गुण पाए जाते हैं।'
  },
  {
    id: 'roots',
    name: 'जड़ें',
    hindiName: 'मूल',
    x: 50,
    y: 85,
    description: 'जड़ें मिट्टी से जल और खनिज लवण अवशोषित करती हैं। ये वृक्ष को मजबूती से भूमि में स्थिर रखती हैं और मृदा क्षरण रोकती हैं।'
  },
  {
    id: 'aerial_roots',
    name: 'वायव्य जड़ें',
    hindiName: 'हवाई जड़ें',
    x: 65,
    y: 50,
    description: 'बरगद जैसे वृक्षों में शाखाओं से नीचे लटकती जड़ें होती हैं जो भूमि तक पहुँचकर नए तने बनाती हैं।'
  }
];

const PlantAnatomy = () => {
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-sage">
        <div className="container mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: 'spring', stiffness: 100, damping: 20 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
          >
            वृक्ष की <span className="text-primary">शरीर रचना</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, type: 'spring', stiffness: 100, damping: 20 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            वृक्षों की अद्भुत संरचना और जीवन प्रक्रियाओं को समझें
          </motion.p>
        </div>
      </section>

      {/* Interactive Anatomy Diagram */}
      <section ref={containerRef} className="section-padding bg-background">
        <div className="container mx-auto px-6">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              इंटरैक्टिव <span className="text-primary">आरेख</span>
            </h2>
            <p className="text-muted-foreground mt-2">विभिन्न भागों पर क्लिक करें</p>
          </AnimatedSection>

          <motion.div 
            style={{ opacity, scale }}
            className="relative max-w-4xl mx-auto"
          >
            {/* Tree Image */}
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lifted">
              <img
                src={treeBanyan}
                alt="बरगद वृक्ष"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/20 to-transparent" />
              
              {/* Hotspots */}
              {hotspots.map((hotspot) => (
                <motion.button
                  key={hotspot.id}
                  onClick={() => setActiveHotspot(activeHotspot?.id === hotspot.id ? null : hotspot)}
                  className={`absolute w-10 h-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-all ${
                    activeHotspot?.id === hotspot.id 
                      ? 'bg-primary border-primary scale-125' 
                      : 'bg-forest/80 border-primary-foreground hover:bg-primary hover:border-primary'
                  }`}
                  style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.95 }}
                  animate={activeHotspot?.id !== hotspot.id ? {
                    boxShadow: ['0 0 0 0 rgba(45, 90, 39, 0.4)', '0 0 0 15px rgba(45, 90, 39, 0)', '0 0 0 0 rgba(45, 90, 39, 0)']
                  } : {}}
                  transition={{
                    boxShadow: { repeat: Infinity, duration: 2 }
                  }}
                  aria-label={hotspot.name}
                >
                  <span className="sr-only">{hotspot.name}</span>
                </motion.button>
              ))}
            </div>

            {/* Info Panel */}
            <motion.div
              initial={false}
              animate={{ 
                height: activeHotspot ? 'auto' : 0,
                opacity: activeHotspot ? 1 : 0
              }}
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
                      animate={{ 
                        boxShadow: '0 0 20px rgba(45, 90, 39, 0.5)'
                      }}
                      className="w-4 h-4 bg-primary rounded-full"
                    />
                    <h3 className="text-2xl font-bold text-foreground">{activeHotspot.name}</h3>
                    <span className="text-muted-foreground">({activeHotspot.hindiName})</span>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {activeHotspot.description}
                  </p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Legend Section */}
      <section className="section-padding bg-sage">
        <div className="container mx-auto px-6 max-w-4xl">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              वृक्ष के <span className="text-primary">अंग</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {hotspots.map((hotspot, index) => (
              <AnimatedSection key={hotspot.id} delay={0.1 * index}>
                <motion.button
                  onClick={() => setActiveHotspot(hotspot)}
                  whileHover={{ scale: 1.02, y: -4 }}
                  className={`w-full text-left p-6 rounded-2xl border transition-all ${
                    activeHotspot?.id === hotspot.id
                      ? 'bg-primary/10 border-primary'
                      : 'bg-card border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-3 h-3 rounded-full ${
                      activeHotspot?.id === hotspot.id ? 'bg-primary' : 'bg-forest'
                    }`} />
                    <h4 className="font-bold text-foreground">{hotspot.name}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {hotspot.description}
                  </p>
                </motion.button>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Importance of Trees */}
      <section className="section-padding bg-forest text-primary-foreground">
        <div className="container mx-auto px-6 max-w-4xl">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              वृक्षों का <span className="text-gold">महत्व</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'ऑक्सीजन उत्पादन', description: 'एक वृक्ष प्रतिदिन लगभग 100 किलोग्राम ऑक्सीजन उत्पन्न करता है।' },
              { title: 'जल संरक्षण', description: 'वृक्ष भूजल स्तर को बढ़ाते हैं और वर्षा जल को संरक्षित करते हैं।' },
              { title: 'जैव विविधता', description: 'एक वृक्ष सैकड़ों प्रजातियों को आवास प्रदान करता है।' },
              { title: 'जलवायु नियंत्रण', description: 'वृक्ष कार्बन डाइऑक्साइड अवशोषित कर जलवायु संतुलन बनाते हैं।' },
            ].map((item, index) => (
              <AnimatedSection key={item.title} delay={0.1 * index}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/20"
                >
                  <h4 className="text-xl font-bold text-gold mb-2">{item.title}</h4>
                  <p className="text-primary-foreground/80">{item.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Vedic Significance */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              वैदिक <span className="text-primary">महत्व</span>
            </h2>
          </AnimatedSection>

          <div className="text-center">
            <AnimatedSection delay={0.1}>
              <blockquote className="text-2xl md:text-3xl font-bold text-primary italic mb-6">
                "वृक्षो रक्षति रक्षितः"
              </blockquote>
              <p className="text-xl text-muted-foreground">
                जो वृक्षों की रक्षा करता है, वृक्ष भी उसकी रक्षा करते हैं।
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <TreeVedaVani />
      <Footer />
    </PageTransition>
  );
};

export default PlantAnatomy;
