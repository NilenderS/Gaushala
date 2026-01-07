import { useState } from 'react';
import { motion } from 'framer-motion';
import { Slider } from '@/components/ui/slider';
import { Check, X, Heart, Brain, Milk } from 'lucide-react';

// Scientific amino acid structure data
const aminoAcids = {
  proline: {
    symbol: 'Pro',
    name: 'प्रोलीन',
    formula: 'C₅H₉NO₂',
    structure: [
      { type: 'C', x: 50, y: 30 },
      { type: 'N', x: 30, y: 50 },
      { type: 'C', x: 50, y: 70 },
      { type: 'C', x: 70, y: 50 },
      { type: 'O', x: 85, y: 30 },
      { type: 'O', x: 85, y: 70 },
      { type: 'H', x: 15, y: 50 },
    ],
    bonds: [
      { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 },
      { from: 3, to: 0 }, { from: 0, to: 4, type: 'double' },
      { from: 3, to: 5 }, { from: 1, to: 6 },
    ],
    color: '#22c55e'
  },
  histidine: {
    symbol: 'His',
    name: 'हिस्टिडीन',
    formula: 'C₆H₉N₃O₂',
    structure: [
      { type: 'C', x: 50, y: 20 },
      { type: 'N', x: 30, y: 40 },
      { type: 'C', x: 50, y: 60 },
      { type: 'N', x: 70, y: 40 },
      { type: 'C', x: 70, y: 60 },
      { type: 'N', x: 85, y: 75 },
      { type: 'O', x: 85, y: 20 },
      { type: 'H', x: 15, y: 40 },
    ],
    bonds: [
      { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 4 },
      { from: 4, to: 3 }, { from: 3, to: 0 }, { from: 4, to: 5 },
      { from: 0, to: 6, type: 'double' }, { from: 1, to: 7 },
    ],
    color: '#eab308'
  }
};

const EnhancedA2A1Slider = () => {
  const [sliderValue, setSliderValue] = useState([50]);
  const a2Percentage = sliderValue[0];
  const a1Percentage = 100 - a2Percentage;
  
  // Calculate which structure to emphasize based on slider
  const showingA2 = a2Percentage >= 50;

  // Generate protein chain amino acids (209 total, position 67 is key)
  const renderProteinChain = (isA2: boolean) => {
    const chainColor = isA2 ? '#22c55e' : '#ef4444';
    const position67Color = isA2 ? '#22c55e' : '#eab308';
    
    return (
      <svg viewBox="0 0 400 60" className="w-full h-16">
        {/* Main chain line */}
        <motion.path
          d="M 20 30 Q 100 20, 200 30 T 380 30"
          fill="none"
          stroke={chainColor}
          strokeWidth="4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5 }}
          style={{ filter: `drop-shadow(0 0 8px ${chainColor}40)` }}
        />
        
        {/* Amino acid dots */}
        {[...Array(21)].map((_, i) => {
          const x = 20 + (i * 17.5);
          const y = 30 + Math.sin(i * 0.5) * 8;
          const isPosition67 = i === 7; // Position 67 approximation
          
          return (
            <motion.g key={i}>
              <motion.circle
                cx={x}
                cy={y}
                r={isPosition67 ? 10 : 4}
                fill={isPosition67 ? position67Color : chainColor}
                initial={{ scale: 0 }}
                animate={{ 
                  scale: 1,
                  ...(isPosition67 && {
                    boxShadow: `0 0 20px ${position67Color}`
                  })
                }}
                transition={{ delay: i * 0.05 }}
              />
              {isPosition67 && (
                <>
                  <motion.circle
                    cx={x}
                    cy={y}
                    r={15}
                    fill="none"
                    stroke={position67Color}
                    strokeWidth="2"
                    animate={{ 
                      scale: [1, 1.5, 1],
                      opacity: [0.8, 0, 0.8]
                    }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  />
                  <text
                    x={x}
                    y={y + 28}
                    textAnchor="middle"
                    fill={position67Color}
                    fontSize="10"
                    fontWeight="bold"
                  >
                    {isA2 ? 'Pro-67' : 'His-67'}
                  </text>
                </>
              )}
            </motion.g>
          );
        })}
      </svg>
    );
  };

  // Render molecular structure
  const renderMolecule = (acid: typeof aminoAcids.proline, opacity: number) => (
    <motion.svg 
      viewBox="0 0 100 100" 
      className="w-32 h-32"
      animate={{ opacity, scale: opacity }}
      transition={{ duration: 0.3 }}
    >
      {/* Bonds */}
      {acid.bonds.map((bond, i) => {
        const from = acid.structure[bond.from];
        const to = acid.structure[bond.to];
        return (
          <motion.line
            key={i}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke={acid.color}
            strokeWidth={bond.type === 'double' ? 3 : 2}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: i * 0.1, duration: 0.3 }}
          />
        );
      })}
      
      {/* Atoms */}
      {acid.structure.map((atom, i) => (
        <motion.g key={i}>
          <motion.circle
            cx={atom.x}
            cy={atom.y}
            r={atom.type === 'H' ? 6 : 10}
            fill={
              atom.type === 'C' ? '#374151' :
              atom.type === 'N' ? '#3b82f6' :
              atom.type === 'O' ? '#ef4444' : '#9ca3af'
            }
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.05 }}
          />
          <text
            x={atom.x}
            y={atom.y + 4}
            textAnchor="middle"
            fill="white"
            fontSize="8"
            fontWeight="bold"
          >
            {atom.type}
          </text>
        </motion.g>
      ))}
    </motion.svg>
  );

  return (
    <section className="section-padding bg-forest text-primary-foreground overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 100, damping: 20 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            A2 बनाम A1 <span className="text-gold">दूध प्रोटीन संरचना</span>
          </h2>
          <p className="text-lg text-primary-foreground/70 max-w-2xl mx-auto">
            बीटा-कैसीन प्रोटीन में 67वें स्थान पर अमीनो एसिड का वैज्ञानिक अंतर देखें
          </p>
        </motion.div>

        {/* Scientific Molecular Comparison */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto mb-12"
        >
          {/* Molecular Structure Display */}
          <div className="bg-primary-foreground/5 backdrop-blur-sm rounded-3xl p-8 border border-primary-foreground/10 mb-8">
            <h3 className="text-xl font-bold text-center mb-8">स्थान 67: अमीनो एसिड आणविक संरचना</h3>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* A2 - Proline */}
              <motion.div 
                className="text-center"
                animate={{ opacity: showingA2 ? 1 : 0.4, scale: showingA2 ? 1 : 0.9 }}
                transition={{ duration: 0.5 }}
              >
                <div className="bg-green-900/30 rounded-2xl p-6 border border-green-500/30">
                  <div className="flex justify-center mb-4">
                    {renderMolecule(aminoAcids.proline, showingA2 ? 1 : 0.5)}
                  </div>
                  <h4 className="text-xl font-bold text-green-400 mb-2">
                    {aminoAcids.proline.name} ({aminoAcids.proline.symbol})
                  </h4>
                  <p className="text-sm text-green-300/70 mb-2">{aminoAcids.proline.formula}</p>
                  <div className="text-sm text-green-300/80">
                    <p>A2 दूध में • देसी गाय</p>
                    <p className="mt-1 text-green-400">✓ कोई BCM-7 नहीं</p>
                  </div>
                </div>
              </motion.div>

              {/* A1 - Histidine */}
              <motion.div 
                className="text-center"
                animate={{ opacity: !showingA2 ? 1 : 0.4, scale: !showingA2 ? 1 : 0.9 }}
                transition={{ duration: 0.5 }}
              >
                <div className="bg-red-900/30 rounded-2xl p-6 border border-red-500/30">
                  <div className="flex justify-center mb-4">
                    {renderMolecule(aminoAcids.histidine, !showingA2 ? 1 : 0.5)}
                  </div>
                  <h4 className="text-xl font-bold text-yellow-400 mb-2">
                    {aminoAcids.histidine.name} ({aminoAcids.histidine.symbol})
                  </h4>
                  <p className="text-sm text-yellow-300/70 mb-2">{aminoAcids.histidine.formula}</p>
                  <div className="text-sm text-red-300/80">
                    <p>A1 दूध में • विदेशी नस्ल</p>
                    <p className="mt-1 text-red-400">✗ BCM-7 उत्पादन</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Protein Chain Visualization */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-4 h-4 rounded-full bg-green-500" />
                  <span className="font-medium text-green-400">A2 बीटा-कैसीन प्रोटीन श्रृंखला</span>
                </div>
                <div className="bg-green-900/20 rounded-2xl p-4 overflow-hidden">
                  {renderProteinChain(true)}
                </div>
              </div>
              
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-4 h-4 rounded-full bg-red-500" />
                  <span className="font-medium text-red-400">A1 बीटा-कैसीन प्रोटीन श्रृंखला</span>
                </div>
                <div className="bg-red-900/20 rounded-2xl p-4 overflow-hidden">
                  {renderProteinChain(false)}
                </div>
              </div>
            </div>

            <p className="text-center text-primary-foreground/60 text-sm mt-6">
              ↑ स्थान 67: इस एकल अमीनो एसिड का अंतर A1 और A2 दूध का फर्क तय करता है
            </p>
          </div>

          {/* Interactive Slider */}
          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-3xl p-8 border border-primary-foreground/20">
            <div className="flex justify-between items-center mb-6">
              <div className="text-center">
                <motion.div
                  animate={{ scale: showingA2 ? [1, 1.1, 1] : 1 }}
                  transition={{ repeat: showingA2 ? Infinity : 0, duration: 2 }}
                  className="text-4xl md:text-5xl font-bold text-green-400"
                >
                  {a2Percentage}%
                </motion.div>
                <p className="text-primary-foreground/70 mt-2">A2 बीटा कैसीन</p>
                <p className="text-sm text-green-400">देसी गाय (Pro-67)</p>
              </div>
              
              <Milk className="w-12 h-12 text-primary-foreground/40" />
              
              <div className="text-center">
                <motion.div
                  animate={{ scale: !showingA2 ? [1, 1.1, 1] : 1 }}
                  transition={{ repeat: !showingA2 ? Infinity : 0, duration: 2 }}
                  className="text-4xl md:text-5xl font-bold text-red-400"
                >
                  {a1Percentage}%
                </motion.div>
                <p className="text-primary-foreground/70 mt-2">A1 बीटा कैसीन</p>
                <p className="text-sm text-red-400">विदेशी नस्ल (His-67)</p>
              </div>
            </div>

            {/* Slider */}
            <div className="relative py-4">
              <div className="absolute inset-0 flex rounded-full overflow-hidden">
                <motion.div 
                  className="bg-green-500/40"
                  animate={{ width: `${a2Percentage}%` }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div 
                  className="bg-red-500/40"
                  animate={{ width: `${a1Percentage}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <Slider
                value={sliderValue}
                onValueChange={setSliderValue}
                max={100}
                min={0}
                step={1}
                className="relative z-10"
              />
            </div>

            <p className="text-center text-primary-foreground/60 text-sm mt-4">
              स्लाइडर खींचें और आणविक संरचना का परिवर्तन देखें
            </p>
          </div>
        </motion.div>

        {/* Side by Side Comparison */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* A2 Milk Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: 'spring', stiffness: 100, damping: 20 }}
            whileHover={{ scale: 1.02, y: -5, rotateY: 2 }}
            className="bg-green-900/30 backdrop-blur-sm rounded-3xl p-8 border border-green-500/30"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">A2</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold">देसी गाय का दूध</h3>
                <p className="text-green-400">गीर, साहीवाल, थारपारकर</p>
              </div>
            </div>

            <div className="bg-green-950/50 rounded-2xl p-4 mb-6">
              <p className="text-sm text-green-400 mb-2">स्थान 67 पर अमीनो एसिड</p>
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center text-lg font-bold"
                >
                  Pro
                </motion.div>
                <div>
                  <p className="font-bold text-green-300">प्रोलीन (C₅H₉NO₂)</p>
                  <p className="text-sm text-primary-foreground/60">सुरक्षित, कोई BCM-7 नहीं</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { icon: Heart, text: 'हृदय के लिए सुरक्षित' },
                { icon: Brain, text: 'मानसिक स्वास्थ्य में सहायक' },
                { icon: Check, text: 'पाचन में आसान' },
                { icon: Check, text: 'मधुमेह रोगियों के लिए उपयुक्त' },
                { icon: Check, text: 'बच्चों के विकास में सहायक' },
              ].map((item, index) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-green-400" />
                  </div>
                  <span className="text-primary-foreground/80">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* A1 Milk Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: 'spring', stiffness: 100, damping: 20 }}
            whileHover={{ scale: 1.02, y: -5, rotateY: -2 }}
            className="bg-red-900/30 backdrop-blur-sm rounded-3xl p-8 border border-red-500/30"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-red-500 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">A1</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold">विदेशी गाय का दूध</h3>
                <p className="text-red-400">होल्स्टीन, जर्सी</p>
              </div>
            </div>

            <div className="bg-red-950/50 rounded-2xl p-4 mb-6">
              <p className="text-sm text-red-400 mb-2">स्थान 67 पर अमीनो एसिड</p>
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="w-12 h-12 rounded-full bg-yellow-500 flex items-center justify-center text-lg font-bold text-black"
                >
                  His
                </motion.div>
                <div>
                  <p className="font-bold text-yellow-300">हिस्टिडीन (C₆H₉N₃O₂)</p>
                  <p className="text-sm text-primary-foreground/60">BCM-7 ओपिओइड उत्पादन</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { icon: X, text: 'हृदय रोग का खतरा' },
                { icon: X, text: 'पाचन संबंधी समस्याएं' },
                { icon: X, text: 'एलर्जी और असहिष्णुता' },
                { icon: X, text: 'मधुमेह टाइप-1 का जोखिम' },
                { icon: X, text: 'ऑटिज्म से संभावित संबंध' },
              ].map((item, index) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-red-400" />
                  </div>
                  <span className="text-primary-foreground/80">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scientific Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-primary-foreground/60 text-sm max-w-3xl mx-auto">
            <strong>वैज्ञानिक तथ्य:</strong> A1 दूध के पाचन से BCM-7 (बीटा कैसोमॉर्फिन-7) नामक ओपिओइड पेप्टाइड निकलता है, 
            जो आंतों में सूजन, हृदय रोग और न्यूरोलॉजिकल समस्याओं से जुड़ा है। A2 दूध में प्रोलीन होने से यह समस्या नहीं होती।
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default EnhancedA2A1Slider;
