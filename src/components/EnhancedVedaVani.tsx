import { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

interface Shloka {
  id: number;
  sanskrit: string;
  hindi: string;
}

const shlokas: Shloka[] = [
  { id: 1, sanskrit: 'गावो विश्वस्य मातरः।', hindi: 'गाय विश्व की माता है।' },
  { id: 2, sanskrit: 'माता रुद्राणां दुहिता वसूनां।', hindi: 'वह रुद्रों की माता और वसुओं की पुत्री है।' },
  { id: 3, sanskrit: 'गावो मयि सन्तु गास्वहं वसामि।', hindi: 'गायें मेरे हृदय में रहें और मैं गायों के बीच रहूँ।' },
  { id: 4, sanskrit: 'धेनुः सदनं रयीणाम्।', hindi: 'गाय समृद्धि और ऐश्वर्य का निवास स्थान है।' },
  { id: 5, sanskrit: 'गावो भूतं च भव्यं च।', hindi: 'गाय ही भूत और भविष्य का आधार है।' },
  { id: 6, sanskrit: 'गावामंगेषु तिष्ठन्ति भुवनानि चतुर्दश।', hindi: 'गाय के अंगों में चौदह भुवन निवास करते हैं।' },
  { id: 7, sanskrit: 'नमो गोभ्यः श्रीमतीभ्यः।', hindi: 'कल्याणकारी गौ-माताओं को मेरा सादर नमस्कार।' },
  { id: 8, sanskrit: 'सर्वदेवमयी हि गौः।', hindi: 'गाय सभी देवताओं का स्वरूप है।' },
  { id: 9, sanskrit: 'गोमये वसते लक्ष्मीः।', hindi: 'गाय के गोबर में लक्ष्मी का वास होता है।' },
  { id: 10, sanskrit: 'गोमूत्रे धन्वन्तरिः।', hindi: 'गाय के मूत्र में आयुर्वेद के देवता धन्वन्तरि का वास है।' },
  { id: 11, sanskrit: 'गावो लक्ष्म्याः परं पदम्।', hindi: 'गायें लक्ष्मी की सर्वोच्च स्थिति का प्रतीक हैं।' },
  { id: 12, sanskrit: 'गवां दुग्धं अमृतं वै।', hindi: 'गाय का दूध साक्षात अमृत के समान है।' },
  { id: 13, sanskrit: 'गावः प्रतिष्ठा भूतानाम्।', hindi: 'गाय समस्त प्राणियों की प्रतिष्ठा और आधार है।' },
  { id: 14, sanskrit: 'यज्ञस्य जननी हि गौः।', hindi: 'गाय यज्ञों को संपन्न करने वाली जननी है।' },
  { id: 15, sanskrit: 'गवां दर्शनं पुण्यम्।', hindi: 'गाय का दर्शन करना ही परम पुण्य का कार्य है।' },
  { id: 16, sanskrit: 'गावो मे संच सन्तु।', hindi: 'मेरी गायें सदैव आरोग्य और वृद्धि को प्राप्त हों।' },
  { id: 17, sanskrit: 'गवां हि तीर्थं प्रमुखम्।', hindi: 'गाय के चरणों में सभी तीर्थों का संगम है।' },
  { id: 18, sanskrit: 'गावो मंगलकारिकाः।', hindi: 'गायें सदैव मंगल और शुभ करने वाली होती हैं।' },
  { id: 19, sanskrit: 'गवां सेवा परो धर्मः।', hindi: 'गायों की सेवा करना ही सबसे बड़ा धर्म है।' },
  { id: 20, sanskrit: 'गोभ्यो यज्ञः प्रवर्तते।', hindi: 'गायों के माध्यम से ही यज्ञ की अग्नि प्रज्वलित होती है।' },
  { id: 21, sanskrit: 'गावो धारयन्ति महीं।', hindi: 'गायें ही इस पृथ्वी को धारण करती हैं।' },
  { id: 22, sanskrit: 'गवां रक्षणं लोक रक्षणम्।', hindi: 'गायों की रक्षा ही संसार की रक्षा है।' },
  { id: 23, sanskrit: 'गावः पवित्राः पावनाः।', hindi: 'गायें स्वयं पवित्र हैं और जगत को पावन करती हैं।' },
  { id: 24, sanskrit: 'गावो मुक्तिप्रदायिकाः।', hindi: 'गायें मोक्ष का मार्ग प्रशस्त करने वाली हैं।' },
  { id: 25, sanskrit: 'गवां तृप्तिः जगत् तृप्तिः।', hindi: 'गाय की तृप्ति ही पूरे जगत की तृप्ति है।' },
  { id: 26, sanskrit: 'गावो देवर्षि पूजिताः।', hindi: 'गायें देवताओं और ऋषियों द्वारा पूजनीय हैं।' },
  { id: 27, sanskrit: 'गवां महिमा अपारः।', hindi: 'गाय की महिमा अनंत और वर्णन से परे है।' },
  { id: 28, sanskrit: 'गावः शान्ति प्रदायिकाः।', hindi: 'गायें शांति और संतोष प्रदान करने वाली हैं।' },
  { id: 29, sanskrit: 'गवां सान्निध्यं सुखदम्।', hindi: 'गायों का सान्निध्य ही परम सुख देने वाला है।' },
  { id: 30, sanskrit: 'गावो लोकस्य मातरः।', hindi: 'गाय संपूर्ण लोक की जननी और रक्षक है।' }
];

interface ShlokaCardProps {
  shloka: Shloka;
  onSpeak: (text: string) => void;
}

const ShlokaCard = ({ shloka, onSpeak }: ShlokaCardProps) => {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center']
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 1]);
  const glowOpacity = useTransform(scrollYProgress, [0.3, 0.6, 1], [0, 1, 0.5]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    onSpeak(shloka.sanskrit + '। ' + shloka.hindi);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      style={{ opacity, scale }}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="bg-card rounded-3xl p-8 border border-border shadow-soft relative overflow-hidden cursor-pointer"
        whileHover={{ scale: 1.02, y: -5 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      >
        {/* Golden Glow Effect */}
        <motion.div
          style={{ opacity: glowOpacity }}
          className="absolute inset-0 bg-gradient-to-r from-gold/20 via-gold/10 to-transparent pointer-events-none"
        />
        
        {/* Shloka Number */}
        <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-sm font-bold text-primary">{shloka.id}</span>
        </div>

        {/* Speaker Icon */}
        <div className="absolute top-4 right-4">
          <motion.div
            animate={isHovered ? { scale: [1, 1.2, 1] } : {}}
            transition={{ repeat: isHovered ? Infinity : 0, duration: 1 }}
            className={`w-8 h-8 rounded-full flex items-center justify-center ${
              isHovered ? 'bg-gold text-forest' : 'bg-secondary text-muted-foreground'
            }`}
          >
            {isHovered ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </motion.div>
        </div>

        {/* Sanskrit Text with Golden Glow */}
        <motion.div className="mb-6 pt-8">
          <motion.p
            animate={isHovered ? {
              textShadow: '0 0 20px rgba(212, 175, 55, 0.6)'
            } : {
              textShadow: '0 0 0px transparent'
            }}
            className="text-2xl md:text-3xl font-bold text-foreground leading-relaxed"
          >
            {shloka.sanskrit}
          </motion.p>
        </motion.div>

        {/* Hindi Translation */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-lg text-muted-foreground border-t border-border pt-4"
        >
          {shloka.hindi}
        </motion.p>

        {/* Decorative Element */}
        <div className="absolute bottom-4 right-4 text-4xl opacity-20">🙏</div>
      </motion.div>
    </motion.div>
  );
};

const EnhancedVedaVani = () => {
  const [voicesLoaded, setVoicesLoaded] = useState(false);

  useEffect(() => {
    // Load voices
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        setVoicesLoaded(true);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  const speak = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'hi-IN';
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      
      // Try to get a female Hindi voice
      const voices = window.speechSynthesis.getVoices();
      const femaleHindiVoice = voices.find(voice => 
        voice.lang.includes('hi') && 
        (voice.name.toLowerCase().includes('female') || 
         voice.name.toLowerCase().includes('google') ||
         voice.name.includes('Lekha') ||
         voice.name.includes('Neerja'))
      ) || voices.find(voice => voice.lang.includes('hi'));
      
      if (femaleHindiVoice) {
        utterance.voice = femaleHindiVoice;
      }
      
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  return (
    <section className="section-padding bg-gradient-to-b from-background via-sage to-background overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 100, damping: 20 }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{ 
              textShadow: ['0 0 0px transparent', '0 0 30px rgba(212, 175, 55, 0.5)', '0 0 0px transparent']
            }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="inline-block mb-4"
          >
            <span className="text-6xl">🙏</span>
          </motion.div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            गौ <span className="text-primary">वेद वाणी</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-4">
            गौ-माता की महिमा का वर्णन करते ३० वैदिक श्लोक
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Volume2 className="w-4 h-4" />
            <span>श्लोक पर होवर करें - सुनें हिंदी में</span>
          </div>
        </motion.div>

        {/* Shlokas Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {shlokas.map((shloka) => (
            <ShlokaCard key={shloka.id} shloka={shloka} onSpeak={speak} />
          ))}
        </div>

        {/* Bottom Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <motion.p
            animate={{ 
              textShadow: ['0 0 0px transparent', '0 0 20px rgba(212, 175, 55, 0.4)', '0 0 0px transparent']
            }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="text-xl md:text-2xl font-bold text-foreground/80"
          >
            "गावो विश्वस्य मातरः" — गाय समस्त विश्व की माता है
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default EnhancedVedaVani;
