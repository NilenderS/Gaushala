import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import PageTransition from '@/components/PageTransition';
import AnimatedSection from '@/components/AnimatedSection';
import Footer from '@/components/Footer';
import TreeVedaVani from '@/components/TreeVedaVani';
import treeBanyan from '@/assets/tree-banyan.jpg';
import treeNeem from '@/assets/tree-neem.jpg';
import treeMango from '@/assets/tree-mango.jpg';
import treePeepal from '@/assets/trees/tree-peepal.jpg';
import treeAshoka from '@/assets/trees/tree-ashoka.jpg';
import treeJamun from '@/assets/trees/tree-jamun.jpg';
import treeAmla from '@/assets/trees/tree-amla.jpg';
import treeBael from '@/assets/trees/tree-bael.jpg';
import treeImli from '@/assets/trees/tree-imli.jpg';
import treeShisham from '@/assets/trees/tree-shisham.jpg';
import treeArjun from '@/assets/trees/tree-arjun.jpg';
import treeGulmohar from '@/assets/trees/tree-gulmohar.jpg';
import treeNariyal from '@/assets/trees/tree-nariyal.jpg';
import treeBaans from '@/assets/trees/tree-baans.jpg';
import treeAmrud from '@/assets/trees/tree-amrud.jpg';
import treePapita from '@/assets/trees/tree-papita.jpg';
import treeAnar from '@/assets/trees/tree-anar.jpg';
import treeNimbu from '@/assets/trees/tree-nimbu.jpg';
import treeKathal from '@/assets/trees/tree-kathal.jpg';
import treeSahjan from '@/assets/trees/tree-sahjan.jpg';
import treeSagwan from '@/assets/trees/tree-sagwan.jpg';
import treeTulsi from '@/assets/trees/tree-tulsi.jpg';
import treeKadamba from '@/assets/trees/tree-kadamba.jpg';

interface Tree {
  id: number;
  name: string;
  scientificName: string;
  description: string;
  benefits: string[];
  image: string;
}

const trees: Tree[] = [
  { id: 1, name: 'बरगद', scientificName: 'Ficus benghalensis', description: 'अमरता और छाया का प्रतीक। यह विशाल वृक्ष सैकड़ों वर्षों तक जीवित रहता है।', benefits: ['छाया प्रदान करता है', 'वायु शुद्धिकरण', 'औषधीय गुण'], image: treeBanyan },
  { id: 2, name: 'नीम', scientificName: 'Azadirachta indica', description: 'प्रकृति का वैद्य, आरोग्य का आधार। इसके प्रत्येक भाग में औषधीय गुण होते हैं।', benefits: ['प्राकृतिक कीटनाशक', 'त्वचा रोगों में लाभदायक', 'वायु शोधक'], image: treeNeem },
  { id: 3, name: 'पीपल', scientificName: 'Ficus religiosa', description: 'प्राणवायु का अटूट स्रोत। यह पवित्र वृक्ष २४ घंटे ऑक्सीजन देता है।', benefits: ['ऑक्सीजन उत्पादन', 'धार्मिक महत्व', 'छाया वृक्ष'], image: treePeepal },
  { id: 4, name: 'आम', scientificName: 'Mangifera indica', description: 'भारत का राष्ट्रीय वृक्ष और फलों का राजा। स्वादिष्ट और पौष्टिक फल।', benefits: ['स्वादिष्ट फल', 'विटामिन से भरपूर', 'छाया वृक्ष'], image: treeMango },
  { id: 5, name: 'अशोक', scientificName: 'Saraca asoca', description: 'शोक हरने वाला वृक्ष। सुंदर लाल फूलों से सुशोभित।', benefits: ['औषधीय उपयोग', 'सौंदर्य वृद्धि', 'स्त्री रोगों में लाभकारी'], image: treeAshoka },
  { id: 6, name: 'जामुन', scientificName: 'Syzygium cumini', description: 'बैंगनी रंग के मीठे फल वाला पेड़। मधुमेह में अत्यंत लाभकारी।', benefits: ['मधुमेह नियंत्रण', 'पाचन में सहायक', 'रक्त शुद्धि'], image: treeJamun },
  { id: 7, name: 'आंवला', scientificName: 'Phyllanthus emblica', description: 'विटामिन सी का खजाना। आयुर्वेद में अमृत फल कहा जाता है।', benefits: ['विटामिन सी', 'बालों के लिए उत्तम', 'प्रतिरोधक क्षमता'], image: treeAmla },
  { id: 8, name: 'बेल', scientificName: 'Aegle marmelos', description: 'शिवजी का प्रिय वृक्ष। पाचन संबंधी रोगों में रामबाण।', benefits: ['धार्मिक महत्व', 'पाचन में सहायक', 'औषधीय गुण'], image: treeBael },
  { id: 9, name: 'इमली', scientificName: 'Tamarindus indica', description: 'खट्टे-मीठे स्वाद वाला वृक्ष। भारतीय व्यंजनों का अभिन्न अंग।', benefits: ['पाचक', 'खाना पकाने में', 'औषधीय उपयोग'], image: treeImli },
  { id: 10, name: 'शीशम', scientificName: 'Dalbergia sissoo', description: 'मजबूत लकड़ी का वृक्ष। फर्नीचर के लिए उत्तम।', benefits: ['उत्तम लकड़ी', 'छाया वृक्ष', 'मृदा संरक्षण'], image: treeShisham },
  { id: 11, name: 'अर्जुन', scientificName: 'Terminalia arjuna', description: 'हृदय रोगों का रक्षक। छाल का औषधीय महत्व अपार है।', benefits: ['हृदय स्वास्थ्य', 'रक्तचाप नियंत्रण', 'औषधीय छाल'], image: treeArjun },
  { id: 12, name: 'गुलमोहर', scientificName: 'Delonix regia', description: 'अग्नि के समान लाल फूलों वाला। ग्रीष्म में सबसे सुंदर दृश्य।', benefits: ['सौंदर्य वृद्धि', 'छाया', 'पर्यावरण सुधार'], image: treeGulmohar },
  { id: 13, name: 'नारियल', scientificName: 'Cocos nucifera', description: 'कल्पवृक्ष कहलाता है। प्रत्येक भाग उपयोगी है।', benefits: ['पौष्टिक फल', 'तेल उत्पादन', 'बहुउपयोगी'], image: treeNariyal },
  { id: 14, name: 'बाँस', scientificName: 'Bambusa', description: 'सबसे तेज बढ़ने वाला पौधा। निर्माण में अत्यंत उपयोगी।', benefits: ['निर्माण सामग्री', 'पर्यावरण मित्र', 'तीव्र वृद्धि'], image: treeBaans },
  { id: 15, name: 'अमरूद', scientificName: 'Psidium guajava', description: 'पौष्टिक और स्वादिष्ट फल। विटामिन सी से भरपूर।', benefits: ['पौष्टिक फल', 'पाचन में सहायक', 'विटामिन युक्त'], image: treeAmrud },
  { id: 16, name: 'पपीता', scientificName: 'Carica papaya', description: 'पपेन एंजाइम का स्रोत। पाचन के लिए उत्तम।', benefits: ['पाचन में सहायक', 'त्वचा के लिए', 'एंटीऑक्सीडेंट'], image: treePapita },
  { id: 17, name: 'अनार', scientificName: 'Punica granatum', description: 'लाल मोतियों सा फल। रक्त वृद्धि में सहायक।', benefits: ['रक्त वृद्धि', 'एंटीऑक्सीडेंट', 'हृदय स्वास्थ्य'], image: treeAnar },
  { id: 18, name: 'नींबू', scientificName: 'Citrus limon', description: 'विटामिन सी का भंडार। पाचन और त्वचा दोनों के लिए लाभदायक।', benefits: ['विटामिन सी', 'पाचन में सहायक', 'त्वचा के लिए'], image: treeNimbu },
  { id: 19, name: 'कटहल', scientificName: 'Artocarpus heterophyllus', description: 'विश्व का सबसे बड़ा फल। पोषक तत्वों से भरपूर।', benefits: ['पौष्टिक फल', 'बीज खाद्य', 'लकड़ी उपयोगी'], image: treeKathal },
  { id: 20, name: 'सहजन', scientificName: 'Moringa oleifera', description: 'सुपरफूड के रूप में प्रसिद्ध। प्रत्येक भाग पोषक है।', benefits: ['सुपरफूड', 'प्रोटीन स्रोत', 'औषधीय गुण'], image: treeSahjan },
];

const Trees = () => {
  const stickyRef = useRef(null);
  const parallaxRef = useRef(null);
  const [selectedTree, setSelectedTree] = useState<Tree | null>(null);
  
  const { scrollYProgress } = useScroll({
    target: stickyRef,
    offset: ['start start', 'end start'],
  });
  
  const { scrollYProgress: parallaxProgress } = useScroll({
    target: parallaxRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const shlokaY = useTransform(parallaxProgress, [0, 1], ['-20%', '20%']);

  return (
    <PageTransition>
      {/* Hero Section with Sticky Background */}
      <section ref={stickyRef} className="relative min-h-screen overflow-hidden">
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0"
        >
          <img
            src={treeBanyan}
            alt="हरे-भरे वृक्ष"
            className="w-full h-[120%] object-cover"
          />
          <div className="absolute inset-0 hero-overlay" />
        </motion.div>

        <div className="relative z-10 min-h-screen flex items-center justify-center">
          <div className="container mx-auto px-6 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, type: 'spring', stiffness: 100, damping: 20 }}
              className="text-4xl md:text-5xl lg:text-7xl font-bold text-primary-foreground mb-6"
            >
              वृक्ष <span className="text-gold">संपदा</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, type: 'spring', stiffness: 100, damping: 20 }}
              className="text-xl text-primary-foreground/80 max-w-2xl mx-auto"
            >
              प्रकृति की हरी-भरी विरासत को संजोना हमारा कर्तव्य है
            </motion.p>
          </div>
        </div>
      </section>

      {/* Trees Bento Grid with Parallax Shloka */}
      <section ref={parallaxRef} className="section-padding bg-background relative overflow-hidden">
        {/* Parallax Background Shloka */}
        <motion.div 
          style={{ y: shlokaY }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <p className="text-[8rem] md:text-[12rem] font-bold text-primary/5 whitespace-nowrap">
            वृक्षो रक्षति रक्षितः
          </p>
        </motion.div>

        <div className="container mx-auto relative z-10">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              हमारे <span className="text-primary">वृक्ष</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              सुरभि कृषि संस्थान में २० से अधिक प्रजातियों के वृक्ष संरक्षित हैं
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trees.map((tree, index) => (
              <AnimatedSection key={tree.id} delay={0.05 * (index % 8)}>
                <motion.div
                  layoutId={`tree-${tree.id}`}
                  onClick={() => setSelectedTree(tree)}
                  whileHover={{ 
                    y: -8,
                    rotateX: 5,
                    rotateY: -5,
                    boxShadow: '0 20px 40px -12px hsl(145 45% 22% / 0.25)'
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="bg-card rounded-2xl overflow-hidden border border-border cursor-pointer group"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="relative aspect-square overflow-hidden">
                    <motion.img
                      src={tree.image}
                      alt={tree.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <p className="text-sm text-primary-foreground/90 italic">{tree.scientificName}</p>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-xl font-bold text-foreground">{tree.name}</h3>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Tree Detail Modal */}
      {selectedTree && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedTree(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-forest/80 backdrop-blur-md"
        >
          <motion.div
            layoutId={`tree-${selectedTree.id}`}
            onClick={(e) => e.stopPropagation()}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            className="relative w-full max-w-2xl bg-card rounded-3xl overflow-hidden shadow-lifted"
          >
            <button
              onClick={() => setSelectedTree(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-background/80 backdrop-blur-sm rounded-full text-foreground hover:bg-background transition-colors"
              aria-label="बंद करें"
            >
              <X size={24} />
            </button>

            <div className="relative aspect-video overflow-hidden">
              <img
                src={selectedTree.image}
                alt={selectedTree.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-8">
              <h2 className="text-3xl font-bold text-foreground mb-2">{selectedTree.name}</h2>
              <p className="text-primary italic mb-4">{selectedTree.scientificName}</p>
              <p className="text-muted-foreground leading-relaxed mb-6">{selectedTree.description}</p>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">लाभ:</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedTree.benefits.map((benefit) => (
                    <span
                      key={benefit}
                      className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
                    >
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Plantation Initiative */}
      <section className="section-padding bg-forest text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              वृक्षारोपण <span className="text-gold">अभियान</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="text-xl text-primary-foreground/80 leading-relaxed mb-8">
              सुरभि कृषि संस्थान ने पिछले कुछ वर्षों में हजारों पेड़ लगाए हैं। हमारा लक्ष्य है 
              कि हर व्यक्ति अपने जीवन में कम से कम एक पेड़ अवश्य लगाए और उसकी देखभाल करे।
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              {[
                { number: '५०००+', label: 'पेड़ लगाए गए' },
                { number: '२०+', label: 'प्रजातियां' },
                { number: '१०+', label: 'वर्षों का अनुभव' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index, type: 'spring', stiffness: 100, damping: 20 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold text-gold mb-2">
                    {stat.number}
                  </div>
                  <div className="text-primary-foreground/70">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <TreeVedaVani />
      <Footer />
    </PageTransition>
  );
};

export default Trees;
