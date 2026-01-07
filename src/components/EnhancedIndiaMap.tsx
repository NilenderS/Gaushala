import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin } from 'lucide-react';
import { cowBreeds, getBreedsByState } from '@/data/cowBreeds';

interface StateData {
  id: string;
  name: string;
  cx: number;
  cy: number;
}

// India states with approximate center coordinates on the SVG
const states: StateData[] = [
  { id: 'jammuKashmir', name: 'जम्मू-कश्मीर', cx: 185, cy: 65 },
  { id: 'himachalpradesh', name: 'हिमाचल प्रदेश', cx: 195, cy: 105 },
  { id: 'punjab', name: 'पंजाब', cx: 170, cy: 115 },
  { id: 'haryana', name: 'हरियाणा', cx: 185, cy: 145 },
  { id: 'uttarakhand', name: 'उत्तराखंड', cx: 225, cy: 120 },
  { id: 'rajasthan', name: 'राजस्थान', cx: 145, cy: 190 },
  { id: 'uttarpradesh', name: 'उत्तर प्रदेश', cx: 250, cy: 175 },
  { id: 'gujarat', name: 'गुजरात', cx: 100, cy: 240 },
  { id: 'madhyapradesh', name: 'मध्य प्रदेश', cx: 195, cy: 250 },
  { id: 'bihar', name: 'बिहार', cx: 310, cy: 195 },
  { id: 'westbengal', name: 'पश्चिम बंगाल', cx: 335, cy: 240 },
  { id: 'jharkhand', name: 'झारखंड', cx: 305, cy: 235 },
  { id: 'odisha', name: 'ओडिशा', cx: 300, cy: 285 },
  { id: 'chhattisgarh', name: 'छत्तीसगढ़', cx: 255, cy: 280 },
  { id: 'maharashtra', name: 'महाराष्ट्र', cx: 165, cy: 315 },
  { id: 'karnataka', name: 'कर्नाटक', cx: 155, cy: 385 },
  { id: 'andhrapradesh', name: 'आंध्र प्रदेश', cx: 210, cy: 360 },
  { id: 'telangana', name: 'तेलंगाना', cx: 200, cy: 325 },
  { id: 'tamilnadu', name: 'तमिलनाडु', cx: 180, cy: 440 },
  { id: 'kerala', name: 'केरल', cx: 145, cy: 445 },
  { id: 'assam', name: 'असम', cx: 385, cy: 175 },
  { id: 'meghalaya', name: 'मेघालय', cx: 365, cy: 195 },
  { id: 'tripura', name: 'त्रिपुरा', cx: 375, cy: 225 },
  { id: 'manipur', name: 'मणिपुर', cx: 400, cy: 205 },
  { id: 'nagaland', name: 'नागालैंड', cx: 405, cy: 175 },
  { id: 'mizoram', name: 'मिज़ोरम', cx: 385, cy: 240 },
  { id: 'arunachalpradesh', name: 'अरुणाचल प्रदेश', cx: 400, cy: 145 },
  { id: 'sikkim', name: 'सिक्किम', cx: 340, cy: 175 },
  { id: 'goa', name: 'गोवा', cx: 125, cy: 365 },
];

const EnhancedIndiaMap = () => {
  const [activeState, setActiveState] = useState<StateData | null>(null);
  const [hoveredState, setHoveredState] = useState<string | null>(null);

  const stateBreeds = activeState ? getBreedsByState(activeState.id) : [];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'milch': return 'bg-green-100 text-green-700';
      case 'draught': return 'bg-blue-100 text-blue-700';
      case 'dual': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <section className="section-padding bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 100, damping: 20 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            भारत का <span className="text-primary">गौ-नस्ल मानचित्र</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            राज्यों पर क्लिक करें और वहां की ५५+ स्वदेशी गौ-नस्लें जानें
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Map Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: 'spring', stiffness: 100, damping: 20 }}
            className="relative bg-card rounded-3xl border border-border shadow-lifted p-6"
          >
            <svg 
              viewBox="0 0 450 520" 
              className="w-full h-auto"
              style={{ filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))' }}
            >
              {/* Background */}
              <rect x="0" y="0" width="450" height="520" fill="hsl(var(--secondary))" rx="16" />
              
              {/* Accurate India Outline */}
              <path
                d="M175,35 L190,30 L210,35 L225,45 L235,40 L250,50 L240,65 L220,75 L210,70 L195,80 L180,75 L165,85 L175,95 L195,100 L210,95 L230,100 L245,110 L260,105 L280,115 L295,110 L315,120 L335,115 L355,125 L375,120 L395,130 L410,145 L420,165 L415,185 L400,195 L385,205 L395,220 L385,240 L370,250 L355,245 L340,255 L330,245 L320,260 L335,280 L325,300 L310,310 L295,300 L285,320 L270,330 L255,320 L245,340 L260,360 L250,380 L235,390 L220,380 L205,395 L190,385 L175,400 L185,420 L175,440 L160,455 L145,470 L135,455 L145,435 L130,420 L115,435 L100,420 L85,400 L95,380 L80,360 L70,340 L85,320 L75,300 L60,280 L75,260 L60,240 L70,220 L55,200 L70,180 L60,160 L75,140 L90,155 L110,145 L95,125 L110,110 L130,120 L145,105 L130,85 L145,70 L165,60 L175,35 Z"
                fill="hsl(var(--sage))"
                stroke="hsl(var(--primary))"
                strokeWidth="2"
                className="transition-all"
              />

              {/* State markers with breeds */}
              {states.map((state) => {
                const breedCount = getBreedsByState(state.id).length;
                const hasBreeds = breedCount > 0;
                const isActive = activeState?.id === state.id;
                const isHovered = hoveredState === state.id;
                
                if (!hasBreeds) return null;
                
                return (
                  <g key={state.id}>
                    {/* Glow effect for active state */}
                    {isActive && (
                      <motion.circle
                        cx={state.cx}
                        cy={state.cy}
                        r={20}
                        fill="hsl(var(--primary) / 0.2)"
                        animate={{ r: [20, 30, 20], opacity: [0.5, 0.2, 0.5] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                      />
                    )}
                    
                    {/* State marker */}
                    <motion.circle
                      cx={state.cx}
                      cy={state.cy}
                      r={isActive ? 12 : isHovered ? 10 : 8}
                      fill={isActive ? 'hsl(var(--gold-warm))' : 'hsl(var(--primary))'}
                      stroke="hsl(var(--background))"
                      strokeWidth={2}
                      className="cursor-pointer"
                      onClick={() => setActiveState(isActive ? null : state)}
                      onMouseEnter={() => setHoveredState(state.id)}
                      onMouseLeave={() => setHoveredState(null)}
                      whileHover={{ scale: 1.3 }}
                      animate={!isActive ? {
                        scale: [1, 1.15, 1],
                      } : {}}
                      transition={{ repeat: isActive ? 0 : Infinity, duration: 2 }}
                    />

                    {/* Breed count badge */}
                    <motion.g
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <rect
                        x={state.cx - 12}
                        y={state.cy + 12}
                        width={24}
                        height={14}
                        rx={4}
                        fill="hsl(var(--background))"
                        stroke="hsl(var(--border))"
                        strokeWidth={0.5}
                      />
                      <text
                        x={state.cx}
                        y={state.cy + 22}
                        textAnchor="middle"
                        fill="hsl(var(--foreground))"
                        fontSize="8"
                        fontWeight="bold"
                      >
                        {breedCount}
                      </text>
                    </motion.g>

                    {/* State name tooltip on hover */}
                    {isHovered && (
                      <motion.g
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <rect
                          x={state.cx - 35}
                          y={state.cy - 30}
                          width={70}
                          height={18}
                          rx={4}
                          fill="hsl(var(--foreground))"
                        />
                        <text
                          x={state.cx}
                          y={state.cy - 18}
                          textAnchor="middle"
                          fill="hsl(var(--background))"
                          fontSize="8"
                          fontWeight="bold"
                        >
                          {state.name}
                        </text>
                      </motion.g>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Legend */}
            <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-primary" />
                <span>गौ-नस्ल क्षेत्र</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-gold" />
                <span>चयनित राज्य</span>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-sage rounded-xl p-3 text-center"
              >
                <div className="text-2xl font-bold text-primary">{cowBreeds.length}+</div>
                <div className="text-xs text-muted-foreground">नस्लें</div>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-sage rounded-xl p-3 text-center"
              >
                <div className="text-2xl font-bold text-primary">{states.filter(s => getBreedsByState(s.id).length > 0).length}</div>
                <div className="text-xs text-muted-foreground">राज्य</div>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-sage rounded-xl p-3 text-center"
              >
                <div className="text-2xl font-bold text-primary">1000+</div>
                <div className="text-xs text-muted-foreground">वर्षों की विरासत</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Info Panel */}
          <div className="lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              {activeState ? (
                <motion.div
                  key={activeState.id}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                  className="bg-card rounded-3xl p-8 border border-border shadow-lifted"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className="w-14 h-14 rounded-full bg-primary flex items-center justify-center"
                      >
                        <MapPin className="w-7 h-7 text-primary-foreground" />
                      </motion.div>
                      <div>
                        <h3 className="text-2xl font-bold text-foreground">{activeState.name}</h3>
                        <p className="text-muted-foreground">{stateBreeds.length} नस्लें</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setActiveState(null)}
                      className="p-2 hover:bg-secondary rounded-full transition-colors"
                    >
                      <X className="w-5 h-5 text-muted-foreground" />
                    </button>
                  </div>

                  <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
                    {stateBreeds.map((breed, index) => (
                      <motion.div
                        key={breed.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.02, x: 5 }}
                        className="bg-sage rounded-2xl p-4 border border-border"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="text-lg font-bold text-foreground">{breed.name}</h4>
                            <p className="text-sm text-muted-foreground">{breed.englishName}</p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(breed.type)}`}>
                            {breed.typeHindi}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">{breed.specialty}</p>
                        {breed.milkYield && (
                          <p className="text-sm text-primary mt-1">🥛 {breed.milkYield}</p>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-card rounded-3xl p-8 border border-border shadow-lifted flex flex-col items-center justify-center text-center min-h-[400px]"
                >
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="text-8xl mb-6"
                  >
                    🗺️
                  </motion.div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">राज्य चुनें</h3>
                  <p className="text-muted-foreground max-w-sm">
                    मानचित्र पर किसी भी मार्कर पर क्लिक करें और वहां की स्वदेशी गौ-नस्लों के बारे में विस्तृत जानकारी प्राप्त करें
                  </p>
                  
                  {/* All breeds summary */}
                  <div className="mt-8 w-full">
                    <h4 className="text-lg font-bold text-foreground mb-4">सभी नस्लों का वर्गीकरण</h4>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-green-100 rounded-xl p-3 text-center">
                        <div className="text-xl font-bold text-green-700">
                          {cowBreeds.filter(b => b.type === 'milch').length}
                        </div>
                        <div className="text-xs text-green-600">दुधारू</div>
                      </div>
                      <div className="bg-purple-100 rounded-xl p-3 text-center">
                        <div className="text-xl font-bold text-purple-700">
                          {cowBreeds.filter(b => b.type === 'dual').length}
                        </div>
                        <div className="text-xs text-purple-600">द्वि-उद्देश्यीय</div>
                      </div>
                      <div className="bg-blue-100 rounded-xl p-3 text-center">
                        <div className="text-xl font-bold text-blue-700">
                          {cowBreeds.filter(b => b.type === 'draught').length}
                        </div>
                        <div className="text-xs text-blue-600">भारवाही</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnhancedIndiaMap;
