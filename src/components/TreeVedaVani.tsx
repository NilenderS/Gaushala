import { useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { treeShlokas, TreeShloka } from '@/data/treeShlokas';

interface ShlokaCardProps {
  shloka: TreeShloka;
  onSpeak: (text: string) => void;
  isSpeaking: boolean;
}

const ShlokaCard = ({ shloka, onSpeak, isSpeaking }: ShlokaCardProps) => {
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
          className="absolute inset-0 bg-gradient-to-r from-green-500/20 via-green-400/10 to-transparent pointer-events-none"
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
              isHovered ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'
            }`}
          >
            {isHovered ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </motion.div>
        </div>

        {/* Sanskrit Text with Glow */}
        <motion.div className="mb-6 pt-8">
          <motion.p
            animate={isHovered ? {
              textShadow: '0 0 20px rgba(34, 197, 94, 0.6)'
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
        <div className="absolute bottom-4 right-4 text-4xl opacity-20">🌳</div>
      </motion.div>
    </motion.div>
  );
};

const TreeVedaVani = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const speak = useCallback((text: string) => {
    // Cancel any ongoing speech
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'hi-IN';
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      
      // Try to get a female Hindi voice
      const voices = window.speechSynthesis.getVoices();
      const hindiVoice = voices.find(voice => 
        voice.lang.includes('hi') && voice.name.toLowerCase().includes('female')
      ) || voices.find(voice => 
        voice.lang.includes('hi')
      );
      
      if (hindiVoice) {
        utterance.voice = hindiVoice;
      }
      
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  return (
    <section className="section-padding bg-gradient-to-b from-sage via-background to-sage overflow-hidden">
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
              textShadow: ['0 0 0px transparent', '0 0 30px rgba(34, 197, 94, 0.5)', '0 0 0px transparent']
            }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="inline-block mb-4"
          >
            <span className="text-6xl">🌳</span>
          </motion.div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            वृक्ष <span className="text-primary">वेद वाणी</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-4">
            वृक्षों की महिमा का वर्णन करते 55 वैदिक श्लोक
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Volume2 className="w-4 h-4" />
            <span>श्लोक पर होवर करें - सुनें हिंदी में</span>
          </div>
        </motion.div>

        {/* Shlokas Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {treeShlokas.map((shloka) => (
            <ShlokaCard 
              key={shloka.id} 
              shloka={shloka} 
              onSpeak={speak}
              isSpeaking={isSpeaking}
            />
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
              textShadow: ['0 0 0px transparent', '0 0 20px rgba(34, 197, 94, 0.4)', '0 0 0px transparent']
            }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="text-xl md:text-2xl font-bold text-foreground/80"
          >
            "वृक्षो रक्षति रक्षितः" — जो वृक्षों की रक्षा करता है, वृक्ष उसकी रक्षा करते हैं
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default TreeVedaVani;
