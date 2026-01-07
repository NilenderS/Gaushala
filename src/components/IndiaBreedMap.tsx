import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, X } from 'lucide-react';

interface StateBreed {
  id: string;
  name: string;
  x: number;
  y: number;
  breeds: {
    name: string;
    type: string;
    specialty: string;
  }[];
}

const stateBreeds: StateBreed[] = [
  {
    id: 'gujarat',
    name: 'गुजरात',
    x: 15,
    y: 48,
    breeds: [
      { name: 'गीर', type: 'दुधारू', specialty: 'सर्वाधिक A2 दूध उत्पादन' },
      { name: 'कांकरेज', type: 'द्वि-प्रयोजनीय', specialty: 'मजबूत शरीर, तेज चाल' }
    ]
  },
  {
    id: 'punjab',
    name: 'पंजाब',
    x: 30,
    y: 20,
    breeds: [
      { name: 'साहीवाल', type: 'दुधारू', specialty: 'मीठा और गाढ़ा दूध' }
    ]
  },
  {
    id: 'rajasthan',
    name: 'राजस्थान',
    x: 22,
    y: 35,
    breeds: [
      { name: 'थारपारकर', type: 'द्वि-प्रयोजनीय', specialty: 'रेगिस्तान में जीवित रहने की क्षमता' },
      { name: 'राठी', type: 'दुधारू', specialty: 'शुष्क क्षेत्रों में दूध उत्पादन' }
    ]
  },
  {
    id: 'karnataka',
    name: 'कर्नाटक',
    x: 35,
    y: 75,
    breeds: [
      { name: 'हल्लीकर', type: 'भारवाही', specialty: 'दक्षिण भारत की सर्वश्रेष्ठ बैल नस्ल' }
    ]
  },
  {
    id: 'tamilnadu',
    name: 'तमिलनाडु',
    x: 48,
    y: 88,
    breeds: [
      { name: 'कंगायम', type: 'भारवाही', specialty: 'जल्लीकट्टू की प्रसिद्ध नस्ल' }
    ]
  },
  {
    id: 'maharashtra',
    name: 'महाराष्ट्र',
    x: 35,
    y: 55,
    breeds: [
      { name: 'खिल्लारी', type: 'भारवाही', specialty: 'पश्चिमी घाट की मजबूत नस्ल' }
    ]
  },
  {
    id: 'assam',
    name: 'असम',
    x: 85,
    y: 32,
    breeds: [
      { name: 'लखीमपुर', type: 'दुधारू', specialty: 'पूर्वोत्तर की स्थानीय नस्ल' }
    ]
  }
];

const IndiaBreedMap = () => {
  const [activeState, setActiveState] = useState<StateBreed | null>(null);

  return (
    <section className="section-padding bg-slate-50 py-12">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
            भारत की <span className="text-emerald-700">देसी नस्लें</span>
          </h2>
          <p className="text-slate-600">राज्यों पर क्लिक करें और उनकी स्वदेशी गौ-नस्लें जानें</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* HIGH PRECISION MAP CONTAINER */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-[4/5] bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-6"
          >
            <svg 
              viewBox="0 0 650 800" 
              className="absolute inset-0 w-full h-full p-8"
              style={{ filter: 'drop-shadow(0 12px 24px rgba(0, 0, 0, 0.1))' }}
            >
              <path
                d="M320,10 L345,35 L360,25 L385,45 L410,65 L430,95 L460,110 L495,120 L530,135 L560,145 L585,180 L590,220 L570,255 L545,280 L515,310 L525,345 L550,370 L585,395 L595,435 L575,475 L540,495 L510,515 L505,550 L520,590 L535,630 L515,670 L480,700 L445,730 L400,760 L360,785 L325,795 L290,780 L250,750 L210,720 L180,690 L160,650 L145,610 L155,570 L175,530 L165,490 L135,465 L100,445 L80,410 L95,365 L130,345 L165,330 L185,295 L170,260 L135,240 L105,215 L95,175 L110,135 L145,115 L180,110 L215,90 L235,65 L265,45 L295,25 L320,10 Z"
                fill="#f1f5f9"
                stroke="#cbd5e1"
                strokeWidth="2"
              />
            </svg>

            {/* State Markers */}
            {stateBreeds.map((state, index) => (
              <motion.button
                key={state.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setActiveState(activeState?.id === state.id ? null : state)}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
                style={{ left: `${state.x}%`, top: `${state.y}%` }}
                whileHover={{ scale: 1.3 }}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-colors ${
                  activeState?.id === state.id ? 'bg-amber-500 scale-110' : 'bg-emerald-600 hover:bg-amber-500'
                }`}>
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <span className="absolute top-full left-1/2 -translate-x-1/2 mt-1 px-2 py-0.5 bg-white border border-slate-200 rounded-md text-[10px] font-bold shadow-sm whitespace-nowrap">
                  {state.name}
                </span>
              </motion.button>
            ))}
          </motion.div>

          {/* INFO PANEL */}
          <div className="lg:min-h-[500px]">
            <AnimatePresence mode="wait">
              {activeState ? (
                <motion.div
                  key={activeState.id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  className="bg-white rounded-3xl p-8 border border-slate-200 shadow-2xl"
                >
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-3xl font-bold text-slate-900">{activeState.name}</h3>
                    <button 
                      onClick={() => setActiveState(null)}
                      className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                    >
                      <X className="w-6 h-6 text-slate-400" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    {activeState.breeds.map((breed) => (
                      <div key={breed.name} className="p-6 rounded-2xl bg-emerald-50 border border-emerald-100">
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="text-xl font-bold text-emerald-900">{breed.name}</h4>
                          <span className="text-xs font-bold px-3 py-1 bg-white rounded-full text-emerald-700 shadow-sm">{breed.type}</span>
                        </div>
                        <p className="text-emerald-800 text-sm">{breed.specialty}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <div className="bg-slate-100 rounded-3xl p-8 border-2 border-dashed border-slate-300 h-full flex flex-col items-center justify-center text-center">
                  <div className="text-5xl mb-4 italic">🇮🇳</div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">राज्य चुनें</h3>
                  <p className="text-slate-500 max-w-xs">नस्लों की जानकारी देखने के लिए मानचित्र पर किसी भी राज्य के मार्कर पर क्लिक करें।</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndiaBreedMap;