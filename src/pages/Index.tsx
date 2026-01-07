import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowRight, Leaf, Heart, TreeDeciduous, X } from 'lucide-react';
import PageTransition from '@/components/PageTransition';
import AnimatedSection from '@/components/AnimatedSection';
import Footer from '@/components/Footer';
import heroImage from '@/assets/hero-farm.jpg';
import founderImage from '@/assets/founder-portrait.jpg';
import galleryFarm from '@/assets/gallery-farm-1.jpg';
import galleryGaushala from '@/assets/gallery-gaushala.jpg';
import gallerySunrise from '@/assets/gallery-sunrise.jpg';
import galleryVegetables from '@/assets/gallery-vegetables.jpg';
import galleryPond from '@/assets/gallery-pond.jpg';
import galleryBirds from '@/assets/gallery-birds.jpg';

const galleryImages = [
  { src: galleryFarm, alt: 'खेतों में किसान', caption: 'जैविक खेती' },
  { src: galleryGaushala, alt: 'गौशाला में गायें', caption: 'हमारी गौशाला' },
  { src: gallerySunrise, alt: 'सूर्योदय', caption: 'प्रातःकाल का दृश्य' },
  { src: galleryVegetables, alt: 'सब्जी उत्पादन', caption: 'जैविक सब्जियां' },
  { src: galleryPond, alt: 'कमल तालाब', caption: 'प्राकृतिक सौंदर्य' },
  { src: galleryBirds, alt: 'पक्षी', caption: 'जैव विविधता' },
];

const Index = () => {
  const heroRef = useRef(null);
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <PageTransition>
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen overflow-hidden">
        <motion.div
          style={{ y: heroY }}
          className="absolute inset-0"
        >
          <img
            src={heroImage}
            alt="सुरभि कृषि संस्थान के हरे-भरे खेत"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-overlay" />
        </motion.div>

        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight"
          >
            प्रकृति का पोषण,
            <br />
            <span className="text-gold">जीवन का संवर्धन</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mb-10"
          >
            सुरभि कृषि संस्थान में आपका स्वागत है - जहाँ हम प्रकृति के साथ सामंजस्य में जीवन जीते हैं
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <Link to="/founder">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="bg-primary-foreground text-forest px-8 py-4 rounded-full font-semibold text-lg flex items-center gap-2 shadow-lifted hover:shadow-glow transition-shadow"
              >
                हमारे बारे में जानें
                <ArrowRight size={20} />
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center pt-2"
          >
            <div className="w-1.5 h-1.5 bg-primary-foreground/50 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <AnimatedSection className="text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-8">
              हमारा <span className="text-primary">मिशन</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              सुरभि कृषि संस्थान का उद्देश्य टिकाऊ कृषि, गौ सेवा और पर्यावरण संरक्षण के माध्यम से 
              एक समृद्ध और स्वस्थ समाज का निर्माण करना है। हम प्राचीन भारतीय ज्ञान को आधुनिक 
              विज्ञान के साथ जोड़कर कृषि में नवाचार लाते हैं।
            </p>
          </AnimatedSection>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              { icon: Leaf, title: 'जैविक कृषि', desc: 'रासायनिक मुक्त, प्राकृतिक खेती के तरीके' },
              { icon: Heart, title: 'गौ सेवा', desc: 'देसी गायों की सेवा और संरक्षण' },
              { icon: TreeDeciduous, title: 'वृक्षारोपण', desc: 'हरित भारत के लिए वृक्ष लगाना' },
            ].map((feature, index) => (
              <AnimatedSection key={feature.title} delay={0.1 * index} direction="up">
                <motion.div
                  whileHover={{ y: -8 }}
                  className="bg-card p-8 rounded-2xl text-center card-hover border border-border"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.desc}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Teaser Section */}
      <section className="section-padding bg-sage">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left">
              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative rounded-3xl overflow-hidden shadow-lifted"
                >
                  <img
                    src={founderImage}
                    alt="श्री राजेन्द्र प्रसाद सिंघल"
                    className="w-full aspect-[4/5] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/60 to-transparent" />
                </motion.div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  संस्थापक की <span className="text-primary">दृष्टि</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  श्री राजेन्द्र प्रसाद सिंघल जी ने सुरभि कृषि संस्थान की स्थापना एक सपने के साथ की थी - 
                  भारत की कृषि विरासत को पुनर्जीवित करना और आने वाली पीढ़ियों के लिए एक स्वस्थ 
                  पर्यावरण का निर्माण करना।
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  उनका मानना है कि प्रकृति के साथ सामंजस्य में ही मानव जाति का कल्याण निहित है।
                </p>
                <Link to="/founder">
                  <motion.button
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-4 text-primary font-semibold flex items-center gap-2 text-lg"
                  >
                    और जानें
                    <ArrowRight size={20} />
                  </motion.button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Explore More Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              हमारे साथ <span className="text-primary">खोजें</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { 
                title: 'गौशाला', 
                desc: 'हमारी प्यारी गायों से मिलें', 
                link: '/gaushala',
                gradient: 'from-amber-500/20 to-orange-500/20'
              },
              { 
                title: 'वृक्ष', 
                desc: 'हरियाली का संसार देखें', 
                link: '/trees',
                gradient: 'from-emerald-500/20 to-green-500/20'
              },
            ].map((item, index) => (
              <AnimatedSection key={item.title} delay={0.1 * index}>
                <Link to={item.link}>
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    className={`relative p-12 rounded-3xl bg-gradient-to-br ${item.gradient} border border-border overflow-hidden group cursor-pointer`}
                  >
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">{item.desc}</p>
                    <motion.span
                      className="inline-flex items-center gap-2 text-primary font-semibold"
                    >
                      देखें
                      <motion.span
                        className="inline-block"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        <ArrowRight size={18} />
                      </motion.span>
                    </motion.span>
                  </motion.div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section-padding bg-sage">
        <div className="container mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              हमारी <span className="text-primary">झलकियाँ</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              संस्थान की दैनिक गतिविधियों और प्राकृतिक सौंदर्य की कुछ तस्वीरें
            </p>
          </AnimatedSection>

          {/* Bento Grid Gallery */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {galleryImages.map((image, index) => (
              <AnimatedSection 
                key={image.alt} 
                delay={0.1 * index}
                className={index === 0 || index === 3 ? 'md:col-span-2' : ''}
              >
                <motion.div
                  whileHover={{ scale: 1.02, rotateY: 5, rotateX: 2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedImage(image)}
                  className="relative rounded-2xl overflow-hidden cursor-pointer group shadow-soft"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <motion.img
                    src={image.src}
                    alt={image.alt}
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                      index === 0 || index === 3 ? 'aspect-[2/1]' : 'aspect-square'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-primary-foreground font-semibold text-lg">{image.caption}</p>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-forest/90 backdrop-blur-md"
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 p-2 bg-background/20 backdrop-blur-sm rounded-full text-primary-foreground hover:bg-background/40 transition-colors"
            aria-label="बंद करें"
          >
            <X size={24} />
          </button>
          <motion.img
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            src={selectedImage.src}
            alt={selectedImage.alt}
            className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-lifted"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary-foreground text-xl font-semibold">
            {selectedImage.caption}
          </p>
        </motion.div>
      )}

      <Footer />
    </PageTransition>
  );
};

export default Index;
