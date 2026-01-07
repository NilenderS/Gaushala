import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { Slider } from '@/components/ui/slider';
import { Check, X, Heart, Brain, Milk, ShieldCheck, AlertTriangle, Activity } from 'lucide-react';

const EnhancedA2A1Slider = () => {
  const [sliderValue, setSliderValue] = useState([100]); // Default to 100% A2 (Best case)
  const a2Percentage = sliderValue[0];
  const a1Percentage = 100 - a2Percentage;
  const isA2Dominant = a2Percentage > 50;

  // Background color interpolation based on slider
  const bgIntensity = isA2Dominant ? 'bg-green-950/40' : 'bg-red-950/40';
  const accentColor = isA2Dominant ? 'text-green-400' : 'text-red-400';

  return (
    <section className={`py-24 relative overflow-hidden transition-colors duration-1000 ${isA2Dominant ? 'bg-forest' : 'bg-slate-950'}`}>
      {/* Ambient Background Glow */}
      <motion.div 
        animate={{ 
          background: isA2Dominant 
            ? 'radial-gradient(circle at 50% 50%, rgba(34, 197, 94, 0.15), transparent 70%)' 
            : 'radial-gradient(circle at 50% 50%, rgba(239, 68, 68, 0.15), transparent 70%)' 
        }}
        className="absolute inset-0 z-0 pointer-events-none"
      />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-4 backdrop-blur-md"
          >
            <Activity className={`w-4 h-4 ${accentColor}`} />
            <span className="text-sm font-medium text-white/80">Molecular Analysis</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            A2 <span className="text-white/30 mx-2">vs</span> A1
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            स्लाइडर का उपयोग करके <span className={isA2Dominant ? 'text-green-400 font-bold' : 'text-white'}>अमृत (A2)</span> और <span className={!isA2Dominant ? 'text-red-400 font-bold' : 'text-white'}>विष (A1)</span> के बीच आणविक अंतर देखें।
          </p>
        </div>

        {/* CONTROLS SECTION */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="bg-white/5 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden">
            
            {/* Simulation Viewport */}
            <div className="flex flex-col items-center justify-center mb-10 h-48 relative">
              <AnimatePresence mode="wait">
                {isA2Dominant ? (
                  <motion.div 
                    key="a2-molecule"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex flex-col items-center"
                  >
                    <div className="relative flex items-center gap-1">
                      {/* Strong Chain */}
                      {[...Array(5)].map((_, i) => (
                        <motion.div key={i} className="w-8 h-8 rounded-full bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.6)]" />
                      ))}
                      {/* The Proline Bond (Strong) */}
                      <motion.div 
                        className="w-10 h-10 rounded-full bg-yellow-400 border-4 border-green-500 z-10 flex items-center justify-center shadow-[0_0_20px_rgba(250,204,21,0.8)]"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                      >
                        <ShieldCheck className="w-5 h-5 text-green-900" />
                      </motion.div>
                      {[...Array(3)].map((_, i) => (
                         <motion.div key={`end-${i}`} className="w-8 h-8 rounded-full bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.6)]" />
                      ))}
                    </div>
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 text-green-400 font-bold text-lg bg-green-900/30 px-4 py-1 rounded-full border border-green-500/30"
                    >
                      मजबूत बंधन (Strong Bond) - No Leakage
                    </motion.div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="a1-molecule"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex flex-col items-center"
                  >
                    <div className="relative flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <motion.div key={i} className="w-8 h-8 rounded-full bg-red-500 opacity-60" />
                      ))}
                      
                      {/* The Histidine Bond (Weak/Broken) */}
                      <div className="relative">
                        <motion.div 
                           className="w-10 h-10 rounded-full bg-red-600 border-4 border-red-800 z-10 flex items-center justify-center"
                        >
                           <AlertTriangle className="w-5 h-5 text-white" />
                        </motion.div>
                        
                        {/* The BCM-7 Particle Breaking Away */}
                        <motion.div
                          animate={{ y: [0, 60], x: [0, 20], opacity: [1, 0] }}
                          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                          className="absolute top-0 left-0 w-8 h-8 rounded-full bg-red-500 blur-sm flex items-center justify-center"
                        >
                           <span className="text-[10px] text-white font-bold">BCM7</span>
                        </motion.div>
                      </div>

                      {[...Array(3)].map((_, i) => (
                         <motion.div key={`end-${i}`} className="w-8 h-8 rounded-full bg-red-500 opacity-60" />
                      ))}
                    </div>
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 text-red-400 font-bold text-lg bg-red-900/30 px-4 py-1 rounded-full border border-red-500/30 flex items-center gap-2"
                    >
                      <AlertTriangle size={16} />
                      घातक BCM-7 रिसाव (Leakage)
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Slider Component */}
            <div className="relative mb-6 px-4">
              <div className="flex justify-between text-sm font-bold tracking-widest mb-2">
                <span className={isA2Dominant ? 'text-white/30' : 'text-red-500 scale-110 transition-transform'}>FOREIGN (A1)</span>
                <span className={isA2Dominant ? 'text-green-500 scale-110 transition-transform' : 'text-white/30'}>DESI COW (A2)</span>
              </div>
              <Slider
                value={sliderValue}
                onValueChange={setSliderValue}
                max={100}
                min={0}
                step={1}
                className="cursor-pointer py-4"
              />
            </div>
            
            <p className="text-center text-white/50 text-sm">
              {isA2Dominant ? '100% शुद्ध देसी गाय का दूध (सुरक्षित)' : 'विदेशी नस्ल का दूध (संभावित जोखिम)'}
            </p>
          </div>
        </div>

        {/* COMPARISON CARDS */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          
          {/* A2 Card (Healthy) */}
          <motion.div
            animate={{ 
              scale: isA2Dominant ? 1.05 : 0.95,
              opacity: isA2Dominant ? 1 : 0.4,
              filter: isA2Dominant ? 'blur(0px)' : 'blur(2px)'
            }}
            transition={{ duration: 0.4 }}
            className="bg-green-950/30 backdrop-blur-md rounded-[2rem] p-8 border border-green-500/30 shadow-xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-40 transition-opacity">
              <Milk size={120} className="text-green-400 rotate-12" />
            </div>
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center mb-6 shadow-lg shadow-green-900/50">
                <span className="text-3xl font-black text-white">A2</span>
              </div>
              
              <h3 className="text-3xl font-bold text-white mb-2">देसी गाय का दूध</h3>
              <p className="text-green-400 font-medium mb-6">साहीवाल • गीर • थारपारकर</p>
              
              <div className="space-y-4">
                {[
                  { icon: Heart, text: 'हृदय के लिए अमृत समान' },
                  { icon: Brain, text: 'मस्तिष्क विकास में सहायक' },
                  { icon: ShieldCheck, text: 'रोग प्रतिरोधक क्षमता बढ़ाए' },
                  { icon: Check, text: 'सुपाच्य (Easy to Digest)' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 text-white/90">
                    <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                      <item.icon className="w-4 h-4 text-green-400" />
                    </div>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* A1 Card (Unhealthy) */}
          <motion.div
            animate={{ 
              scale: !isA2Dominant ? 1.05 : 0.95,
              opacity: !isA2Dominant ? 1 : 0.4,
              filter: !isA2Dominant ? 'blur(0px)' : 'blur(2px)'
            }}
            transition={{ duration: 0.4 }}
            className="bg-red-950/30 backdrop-blur-md rounded-[2rem] p-8 border border-red-500/30 shadow-xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-40 transition-opacity">
              <AlertTriangle size={120} className="text-red-400 -rotate-12" />
            </div>
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center mb-6 shadow-lg shadow-red-900/50">
                <span className="text-3xl font-black text-white">A1</span>
              </div>
              
              <h3 className="text-3xl font-bold text-white mb-2">विदेशी गाय का दूध</h3>
              <p className="text-red-400 font-medium mb-6">जर्सी • होल्स्टीन • फ्रीजियन</p>
              
              <div className="space-y-4">
                {[
                  { icon: Activity, text: 'हृदय रोग का खतरा' },
                  { icon: AlertTriangle, text: 'BCM-7 (ओपिओइड) का निर्माण' },
                  { icon: X, text: 'मधुमेह (Type-1 Diabetes) का जोखिम' },
                  { icon: X, text: 'बच्चों में पाचन संबंधी विकार' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 text-white/90">
                    <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">
                      <item.icon className="w-4 h-4 text-red-400" />
                    </div>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>

        {/* Scientific Footnote */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-black/40 backdrop-blur-md border border-white/10 rounded-xl p-6 max-w-3xl">
            <h4 className="text-white font-bold mb-2 flex items-center justify-center gap-2">
              <Brain size={18} className="text-purple-400" />
              वैज्ञानिक तथ्य (Scientific Fact)
            </h4>
            <p className="text-white/60 text-sm leading-relaxed">
              विदेशी गायों (A1) के दूध में 67वें स्थान पर <strong>Histidine</strong> अमीनो एसिड होता है, जो पाचन के दौरान टूटकर <strong>BCM-7</strong> बनाता है। यह एक ओपिओइड है जो स्वास्थ्य के लिए हानिकारक है। देसी गायों (A2) में <strong>Proline</strong> होता है जो इस टूटन को रोकता है।
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default EnhancedA2A1Slider;