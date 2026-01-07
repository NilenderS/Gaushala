import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import PageTransition from '@/components/PageTransition';
import AnimatedSection from '@/components/AnimatedSection';
import Footer from '@/components/Footer';
import cow1 from '@/assets/cow-1.jpg';
import cow2 from '@/assets/cow-2.jpg';
import cow3 from '@/assets/cow-3.jpg';
import cow4 from '@/assets/cows/cow-4.jpg';
import cow5 from '@/assets/cows/cow-5.jpg';
import cow6 from '@/assets/cows/cow-6.jpg';
import cow7 from '@/assets/cows/cow-7.jpg';
import cow8 from '@/assets/cows/cow-8.jpg';
import cow9 from '@/assets/cows/cow-9.jpg';
import cow10 from '@/assets/cows/cow-10.jpg';
import cow11 from '@/assets/cows/cow-11.jpg';
import cow12 from '@/assets/cows/cow-12.jpg';
import cow13 from '@/assets/cows/cow-13.jpg';
import cow14 from '@/assets/cows/cow-14.jpg';
import cow15 from '@/assets/cows/cow-15.jpg';
import cow16 from '@/assets/cows/cow-16.jpg';
import cow17 from '@/assets/cows/cow-17.jpg';
import cow18 from '@/assets/cows/cow-18.jpg';
import cow19 from '@/assets/cows/cow-19.jpg';
import cow20 from '@/assets/cows/cow-20.jpg';
import cow21 from '@/assets/cows/cow-21.jpg';
import cow22 from '@/assets/cows/cow-22.jpg';

interface Cow {
  id: number;
  name: string;
  breed: string;
  description: string;
  image: string;
}

interface Breed {
  name: string;
  hindiName: string;
  description: string;
  image: string;
}

const cows: Cow[] = [
  { id: 1, name: 'गौरी', breed: 'गिर नस्ल', description: 'शांत स्वभाव की सफेद कपिला गाय। वह बहुत प्रेमपूर्ण है और सभी से स्नेह करती है।', image: cow1 },
  { id: 2, name: 'नंदिनी', breed: 'साहीवाल नस्ल', description: 'ओजस्वी और ऊर्जावान गाय। उसका दूध बहुत मीठा और पौष्टिक होता है।', image: cow2 },
  { id: 3, name: 'कपिला', breed: 'थारपारकर नस्ल', description: 'बहुत चंचल और मिलनसार है। वह अन्य गायों की देखभाल करती है।', image: cow3 },
  { id: 4, name: 'कामधेनु', breed: 'गिर नस्ल', description: 'अत्यंत ममतामयी और वात्सल्यपूर्ण। सभी बछड़ों की माँ समान।', image: cow4 },
  { id: 5, name: 'सुरभि', breed: 'साहीवाल नस्ल', description: 'चमकदार आँखों वाली सौम्य गाय। उसकी उपस्थिति मन को शांत करती है।', image: cow5 },
  { id: 6, name: 'गंगा', breed: 'गिर नस्ल', description: 'सफेद धवल रंग की पवित्र गाय। उसका स्वभाव अत्यंत सात्विक है।', image: cow6 },
  { id: 7, name: 'लक्ष्मी', breed: 'लाल सिंधी', description: 'सुडौल शरीर और तेजस्वी आँखों वाली। समृद्धि का प्रतीक है।', image: cow7 },
  { id: 8, name: 'सरस्वती', breed: 'थारपारकर नस्ल', description: 'बुद्धिमान और शांतचित्त। वह गौशाला की सबसे समझदार गाय है।', image: cow8 },
  { id: 9, name: 'पार्वती', breed: 'गिर नस्ल', description: 'धैर्यवान और सहनशील। कठिन परिस्थितियों में भी स्थिर रहती है।', image: cow9 },
  { id: 10, name: 'दुर्गा', breed: 'साहीवाल नस्ल', description: 'बलवान और निर्भय। अपने बछड़ों की रक्षा में सदा तत्पर।', image: cow10 },
  { id: 11, name: 'राधा', breed: 'गिर नस्ल', description: 'प्रेम और भक्ति की प्रतीक। उसकी आँखों में अपार स्नेह झलकता है।', image: cow11 },
  { id: 12, name: 'सीता', breed: 'थारपारकर नस्ल', description: 'पवित्र और सात्विक। उसका व्यवहार सभी को प्रेरित करता है।', image: cow12 },
  { id: 13, name: 'अन्नपूर्णा', breed: 'लाल सिंधी', description: 'भरपूर दूध देने वाली। उसका दूध पोषण से भरपूर है।', image: cow13 },
  { id: 14, name: 'गायत्री', breed: 'साहीवाल नस्ल', description: 'मंत्रमुग्ध कर देने वाली सुंदरता। प्रातःकाल उसे देखना शुभ माना जाता है।', image: cow14 },
  { id: 15, name: 'सावित्री', breed: 'गिर नस्ल', description: 'निष्ठावान और समर्पित। अपने स्थान पर सदा स्थिर रहती है।', image: cow15 },
  { id: 16, name: 'अरुंधती', breed: 'थारपारकर नस्ल', description: 'आदर्श माँ का प्रतीक। अपने बछड़ों का पालन-पोषण स्नेह से करती है।', image: cow16 },
  { id: 17, name: 'शकुंतला', breed: 'लाल सिंधी', description: 'प्रकृति से जुड़ी हुई। खुले मैदान में विचरण करना पसंद करती है।', image: cow17 },
  { id: 18, name: 'मीरा', breed: 'साहीवाल नस्ल', description: 'भक्तिमयी और शांत। उसकी उपस्थिति में वातावरण पवित्र हो जाता है।', image: cow18 },
  { id: 19, name: 'रोहिणी', breed: 'गिर नस्ल', description: 'तारों सी चमकती आँखों वाली। रात्रि में भी सजग रहती है।', image: cow19 },
  { id: 20, name: 'अहिल्या', breed: 'थारपारकर नस्ल', description: 'धीरज और संयम की मूर्ति। कभी उतावली नहीं होती।', image: cow20 },
];

const breeds: Breed[] = [
  { name: 'Gir', hindiName: 'गीर', description: 'गुजरात के जंगलों की शान, अद्वितीय दुग्ध क्षमता।', image: cow21 },
  { name: 'Sahiwal', hindiName: 'साहीवाल', description: 'पंजाब की सुनहरी गाय, सबसे मीठा और गाढ़ा दूध।', image: cow1 },
  { name: 'Tharparkar', hindiName: 'थारपारकर', description: 'रेगिस्तान की उत्तरजीविता की मिसाल।', image: cow3 },
  { name: 'Red Sindhi', hindiName: 'लाल सिंधी', description: 'रोग प्रतिरोधक क्षमता और ओज का संगम।', image: cow22 },
];

const Gaushala = () => {
  const [selectedCow, setSelectedCow] = useState<Cow | null>(null);
  const [breedIndex, setBreedIndex] = useState(0);
  const parallaxRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: parallaxRef, offset: ['start end', 'end start'] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  const nextBreed = () => setBreedIndex((prev) => (prev + 1) % breeds.length);
  const prevBreed = () => setBreedIndex((prev) => (prev - 1 + breeds.length) % breeds.length);

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-sage relative overflow-hidden">
        <motion.div 
          className="absolute inset-0 opacity-10 text-6xl md:text-8xl font-bold text-primary flex items-center justify-center pointer-events-none"
          style={{ y: parallaxY }}
        >
          गावो विश्वस्य मातरः
        </motion.div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: 'spring', stiffness: 100, damping: 20 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
          >
            हमारी गौशाला
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, type: 'spring', stiffness: 100, damping: 20 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            सुरभि कृषि संस्थान की गौशाला में हमारी २० से अधिक गायें प्रेम और सम्मान के साथ रहती हैं।
          </motion.p>
        </div>
      </section>

      {/* Indigenous Breed Catalog - Horizontal Scroll */}
      <section className="py-16 bg-background overflow-hidden">
        <div className="container mx-auto px-6">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              देसी <span className="text-primary">नस्लें</span>
            </h2>
            <p className="text-muted-foreground">भारतीय गायों की अनमोल विरासत</p>
          </AnimatedSection>

          <div className="relative max-w-4xl mx-auto">
            <motion.div
              key={breedIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ type: 'spring', stiffness: 100, damping: 20 }}
              className="bg-card rounded-3xl overflow-hidden border border-border shadow-lifted"
            >
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative aspect-square md:aspect-auto">
                  <img
                    src={breeds[breedIndex].image}
                    alt={breeds[breedIndex].hindiName}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/20" />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                    {breeds[breedIndex].hindiName}
                  </h3>
                  <p className="text-primary italic mb-4">{breeds[breedIndex].name}</p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {breeds[breedIndex].description}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Navigation Arrows */}
            <button
              onClick={prevBreed}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 p-3 bg-card border border-border rounded-full shadow-lg hover:bg-muted transition-colors"
              aria-label="पिछली नस्ल"
            >
              <ChevronLeft className="w-6 h-6 text-foreground" />
            </button>
            <button
              onClick={nextBreed}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 p-3 bg-card border border-border rounded-full shadow-lg hover:bg-muted transition-colors"
              aria-label="अगली नस्ल"
            >
              <ChevronRight className="w-6 h-6 text-foreground" />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {breeds.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setBreedIndex(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    idx === breedIndex ? 'bg-primary w-8' : 'bg-muted-foreground/30'
                  }`}
                  aria-label={`नस्ल ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Scientific Classification Table */}
      <section className="py-16 bg-sage">
        <div className="container mx-auto px-6 max-w-2xl">
          <AnimatedSection className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              वैज्ञानिक <span className="text-primary">वर्गीकरण</span>
            </h2>
          </AnimatedSection>
          
          <AnimatedSection delay={0.2}>
            <div className="bg-card/60 backdrop-blur-md rounded-3xl border border-border overflow-hidden">
              <table className="w-full">
                <tbody>
                  {[
                    { hindi: 'जगत', latin: 'Kingdom', value: 'Animalia' },
                    { hindi: 'संघ', latin: 'Phylum', value: 'Chordata' },
                    { hindi: 'वर्ग', latin: 'Class', value: 'Mammalia' },
                    { hindi: 'गण', latin: 'Order', value: 'Artiodactyla' },
                    { hindi: 'कुल', latin: 'Family', value: 'Bovidae' },
                    { hindi: 'वंश', latin: 'Genus', value: 'Bos' },
                    { hindi: 'प्रजाति', latin: 'Species', value: 'Bos indicus (हम्प्ड कैटल)' },
                  ].map((row, idx) => (
                    <tr key={idx} className={idx !== 0 ? 'border-t border-border' : ''}>
                      <td className="px-6 py-4 font-medium text-foreground">{row.hindi}</td>
                      <td className="px-6 py-4 text-muted-foreground italic">{row.latin}</td>
                      <td className="px-6 py-4 text-primary font-semibold">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Cows Bento Grid */}
      <section ref={parallaxRef} className="section-padding bg-background">
        <div className="container mx-auto">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              हमारी <span className="text-primary">गायें</span>
            </h2>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cows.map((cow, index) => (
              <AnimatedSection key={cow.id} delay={0.05 * (index % 8)}>
                <motion.div
                  layoutId={`cow-${cow.id}`}
                  onClick={() => setSelectedCow(cow)}
                  whileHover={{ 
                    y: -8,
                    rotateX: 5,
                    rotateY: -5,
                    boxShadow: '0 20px 40px -12px hsl(145 45% 22% / 0.25)'
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="bg-card rounded-2xl overflow-hidden border border-border cursor-pointer group perspective-1000"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="relative aspect-square overflow-hidden">
                    <motion.img
                      src={cow.image}
                      alt={cow.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <p className="text-sm text-primary-foreground/90">{cow.breed}</p>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-xl font-bold text-foreground">{cow.name}</h3>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Cow Detail Modal */}
      <AnimatePresence>
        {selectedCow && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCow(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-forest/80 backdrop-blur-md"
          >
            <motion.div
              layoutId={`cow-${selectedCow.id}`}
              onClick={(e) => e.stopPropagation()}
              transition={{ type: 'spring', stiffness: 100, damping: 20 }}
              className="relative w-full max-w-2xl bg-card rounded-3xl overflow-hidden shadow-lifted"
            >
              <button
                onClick={() => setSelectedCow(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-background/80 backdrop-blur-sm rounded-full text-foreground hover:bg-background transition-colors"
                aria-label="बंद करें"
              >
                <X size={24} />
              </button>

              <div className="relative aspect-video overflow-hidden">
                <img
                  src={selectedCow.image}
                  alt={selectedCow.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-8">
                <h2 className="text-3xl font-bold text-foreground mb-2">{selectedCow.name}</h2>
                <p className="text-primary font-medium mb-4">{selectedCow.breed}</p>
                <p className="text-muted-foreground leading-relaxed">{selectedCow.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* About Gaushala Section */}
      <section className="section-padding bg-sage">
        <div className="container mx-auto max-w-4xl">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">
              गौ <span className="text-primary">सेवा</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="bg-card rounded-3xl p-8 md:p-12 border border-border">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                हमारी गौशाला में देसी नस्ल की गायों को विशेष देखभाल के साथ रखा जाता है। 
                हम मानते हैं कि गाय केवल पशु नहीं, बल्कि हमारी संस्कृति और कृषि का अभिन्न अंग है।
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                गायों से प्राप्त गोबर और गोमूत्र का उपयोग जैविक खाद बनाने में किया जाता है, 
                जो हमारे खेतों की उर्वरता को बढ़ाता है।
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                हमारी हर गाय का एक नाम है और उसकी अपनी पहचान है। वे यहाँ परिवार की तरह रहती हैं।
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </PageTransition>
  );
};

export default Gaushala;
