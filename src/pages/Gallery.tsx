import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Leaf, Flower, Mountain, Calendar } from 'lucide-react';
import PageTransition from '@/components/PageTransition';
import AnimatedSection from '@/components/AnimatedSection';
import Footer from '@/components/Footer';

// Gallery images
import galleryFarm1 from '@/assets/gallery-farm-1.jpg';
import galleryGaushala from '@/assets/gallery-gaushala.jpg';
import gallerySunrise from '@/assets/gallery-sunrise.jpg';
import galleryVegetables from '@/assets/gallery-vegetables.jpg';
import galleryPond from '@/assets/gallery-pond.jpg';
import galleryBirds from '@/assets/gallery-birds.jpg';
import cow1 from '@/assets/cow-1.jpg';
import cow2 from '@/assets/cow-2.jpg';
import cow3 from '@/assets/cow-3.jpg';
import treeBanyan from '@/assets/tree-banyan.jpg';
import treeMango from '@/assets/tree-mango.jpg';
import treeNeem from '@/assets/tree-neem.jpg';

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  category: 'farming' | 'gaushala' | 'nature' | 'events';
}

const galleryImages: GalleryImage[] = [
  // Farming
  { src: galleryFarm1, alt: 'जैविक खेती', caption: 'प्राकृतिक तरीकों से खेती', category: 'farming' },
  { src: galleryVegetables, alt: 'सब्जियां', caption: 'ताजी जैविक सब्जियां', category: 'farming' },
  { src: treeMango, alt: 'आम का बाग', caption: 'फलदार वृक्षों की खेती', category: 'farming' },
  
  // Gaushala
  { src: galleryGaushala, alt: 'गौशाला', caption: 'हमारी गौशाला का दृश्य', category: 'gaushala' },
  { src: cow1, alt: 'गाय', caption: 'देसी गाय की देखभाल', category: 'gaushala' },
  { src: cow2, alt: 'गाय', caption: 'स्वस्थ देसी गायें', category: 'gaushala' },
  { src: cow3, alt: 'गाय', caption: 'गौ माता का सेवा', category: 'gaushala' },
  
  // Nature
  { src: gallerySunrise, alt: 'सूर्योदय', caption: 'खेत में सुनहरी सुबह', category: 'nature' },
  { src: galleryPond, alt: 'तालाब', caption: 'प्राकृतिक जल स्रोत', category: 'nature' },
  { src: galleryBirds, alt: 'पक्षी', caption: 'खेत में पक्षियों का आगमन', category: 'nature' },
  { src: treeBanyan, alt: 'बरगद', caption: 'विशाल बरगद का वृक्ष', category: 'nature' },
  { src: treeNeem, alt: 'नीम', caption: 'औषधीय नीम वृक्ष', category: 'nature' },
  
  // Events
  { src: galleryFarm1, alt: 'कार्यक्रम', caption: 'वृक्षारोपण अभियान', category: 'events' },
  { src: galleryGaushala, alt: 'उत्सव', caption: 'गोपाष्टमी का उत्सव', category: 'events' },
];

const categories = [
  { id: 'all', label: 'सभी', icon: null },
  { id: 'farming', label: 'कृषि', icon: Leaf },
  { id: 'gaushala', label: 'गौशाला', icon: Flower },
  { id: 'nature', label: 'प्रकृति', icon: Mountain },
  { id: 'events', label: 'कार्यक्रम', icon: Calendar },
];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const filteredImages = selectedCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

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
            छाया <span className="text-primary">चित्रशाला</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, type: 'spring', stiffness: 100, damping: 20 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            सुरभि कृषि संस्थान की गतिविधियों और प्राकृतिक सौंदर्य की झलक
          </motion.p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-background border-b border-border sticky top-20 z-30 glass">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
                  selectedCategory === category.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card border border-border hover:border-primary/50'
                }`}
              >
                {category.icon && <category.icon size={18} />}
                {category.label}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-6">
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={`${image.category}-${index}`}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, delay: index * 0.05, type: 'spring', stiffness: 100, damping: 20 }}
                  onClick={() => setSelectedImage(image)}
                  className="cursor-pointer group"
                >
                  <motion.div
                    whileHover={{ 
                      scale: 1.03,
                      rotateX: 5,
                      rotateY: 5,
                      z: 50
                    }}
                    className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-soft hover:shadow-lifted transition-shadow"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-primary-foreground font-medium text-center">
                        {image.caption}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Category Info */}
      <section className="section-padding bg-sage">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.filter(c => c.id !== 'all').map((category, index) => (
              <AnimatedSection key={category.id} delay={0.1 * index}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="bg-card rounded-3xl p-8 border border-border text-center"
                >
                  {category.icon && (
                    <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                      <category.icon className="text-primary" size={32} />
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-foreground mb-2">{category.label}</h3>
                  <p className="text-muted-foreground text-sm">
                    {galleryImages.filter(img => img.category === category.id).length} छवियाँ
                  </p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-forest/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 w-12 h-12 bg-primary-foreground/20 rounded-full flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/30 transition-colors"
            >
              <X size={24} />
            </motion.button>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 100, damping: 20 }}
              className="max-w-5xl max-h-[85vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-h-[75vh] w-auto object-contain rounded-2xl"
              />
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-primary-foreground text-center mt-6 font-medium"
              >
                {selectedImage.caption}
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </PageTransition>
  );
};

export default Gallery;
