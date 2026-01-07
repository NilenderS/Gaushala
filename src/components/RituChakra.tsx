import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Cloud, CloudRain, Snowflake, Leaf, Flower2 } from 'lucide-react';

interface Season {
  id: string;
  name: string;
  months: string;
  icon: React.ElementType;
  color: string;
  tasks: string[];
  cowCare: string;
}

const seasons: Season[] = [
  {
    id: 'vasant',
    name: 'वसंत ऋतु',
    months: 'चैत्र - वैशाख (मार्च - अप्रैल)',
    icon: Flower2,
    color: 'bg-pink-500',
    tasks: [
      'गेहूं की कटाई',
      'गन्ने की बुवाई',
      'सब्जियों की रोपाई',
      'फलदार वृक्षों में खाद'
    ],
    cowCare: 'गायों को ताजी घास और हरा चारा दें। टीकाकरण का उचित समय।'
  },
  {
    id: 'grishma',
    name: 'ग्रीष्म ऋतु',
    months: 'ज्येष्ठ - आषाढ़ (मई - जून)',
    icon: Sun,
    color: 'bg-orange-500',
    tasks: [
      'खेत की जुताई',
      'खरीफ फसलों की तैयारी',
      'सिंचाई व्यवस्था',
      'भूमि का समतलीकरण'
    ],
    cowCare: 'छायादार स्थान और पर्याप्त पानी। लू से बचाव। ठंडे पानी से स्नान।'
  },
  {
    id: 'varsha',
    name: 'वर्षा ऋतु',
    months: 'श्रावण - भाद्रपद (जुलाई - अगस्त)',
    icon: CloudRain,
    color: 'bg-blue-500',
    tasks: [
      'धान की रोपाई',
      'मक्का, बाजरा बुवाई',
      'खरपतवार नियंत्रण',
      'जल निकासी प्रबंधन'
    ],
    cowCare: 'सूखी और साफ गौशाला। पैरों की देखभाल। कृमि नाशक दवा।'
  },
  {
    id: 'sharad',
    name: 'शरद ऋतु',
    months: 'आश्विन - कार्तिक (सितंबर - अक्टूबर)',
    icon: Leaf,
    color: 'bg-amber-500',
    tasks: [
      'खरीफ फसलों की कटाई',
      'रबी फसलों की तैयारी',
      'आलू, प्याज बुवाई',
      'फलों की तुड़ाई'
    ],
    cowCare: 'संतुलित आहार। दूध उत्पादन का उत्तम समय। गोबर खाद तैयार करें।'
  },
  {
    id: 'hemant',
    name: 'हेमंत ऋतु',
    months: 'मार्गशीर्ष - पौष (नवंबर - दिसंबर)',
    icon: Cloud,
    color: 'bg-slate-500',
    tasks: [
      'गेहूं, जौ बुवाई',
      'सरसों की बुवाई',
      'मटर, चना रोपण',
      'सिंचाई प्रबंधन'
    ],
    cowCare: 'गर्म आश्रय। सूखा चारा और गुड़। तेल मालिश।'
  },
  {
    id: 'shishir',
    name: 'शिशिर ऋतु',
    months: 'माघ - फाल्गुन (जनवरी - फरवरी)',
    icon: Snowflake,
    color: 'bg-cyan-500',
    tasks: [
      'आलू की खुदाई',
      'गन्ने की कटाई',
      'फलदार वृक्षों की छंटाई',
      'मधुमक्खी पालन'
    ],
    cowCare: 'ठंड से सुरक्षा। गर्म पानी। ऊर्जावान आहार। प्रजनन का उचित समय।'
  }
];

const RituChakra = () => {
  const [activeSeason, setActiveSeason] = useState<Season>(seasons[0]);

  return (
    <section className="section-padding bg-gradient-to-b from-sage to-background overflow-hidden">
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
            वैदिक <span className="text-primary">ऋतु चक्र</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            भारतीय षड्ऋतुओं के अनुसार कृषि और गौ-पालन का पारंपरिक कैलेंडर
          </p>
        </motion.div>

        {/* Seasonal Timeline */}
        <div className="relative mb-12">
          {/* Timeline Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-border -translate-y-1/2 hidden md:block" />
          
          {/* Season Buttons */}
          <div className="flex flex-wrap justify-center md:justify-between gap-4 relative z-10">
            {seasons.map((season, index) => {
              const Icon = season.icon;
              const isActive = activeSeason.id === season.id;
              
              return (
                <motion.button
                  key={season.id}
                  onClick={() => setActiveSeason(season)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: 'spring', stiffness: 100, damping: 20 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex flex-col items-center gap-2 p-4 rounded-2xl transition-all ${
                    isActive 
                      ? 'bg-primary text-primary-foreground shadow-lifted' 
                      : 'bg-card hover:bg-secondary'
                  }`}
                >
                  <motion.div
                    animate={isActive ? { rotate: 360 } : { rotate: 0 }}
                    transition={{ duration: 0.5 }}
                    className={`w-12 h-12 rounded-full ${season.color} flex items-center justify-center`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <span className="font-bold text-sm whitespace-nowrap">{season.name}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Active Season Details */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSeason.id}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            className="bg-card rounded-3xl p-8 md:p-12 border border-border shadow-lifted"
          >
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left Column - Season Info */}
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <motion.div
                    animate={{ 
                      boxShadow: ['0 0 0 0 rgba(45, 90, 39, 0.4)', '0 0 0 20px rgba(45, 90, 39, 0)', '0 0 0 0 rgba(45, 90, 39, 0)']
                    }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className={`w-16 h-16 rounded-full ${activeSeason.color} flex items-center justify-center`}
                  >
                    <activeSeason.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground">{activeSeason.name}</h3>
                    <p className="text-muted-foreground">{activeSeason.months}</p>
                  </div>
                </div>

                {/* Agricultural Tasks */}
                <div className="mb-6">
                  <h4 className="text-lg font-bold text-foreground mb-4">🌾 कृषि कार्य</h4>
                  <ul className="space-y-3">
                    {activeSeason.tasks.map((task, index) => (
                      <motion.li
                        key={task}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-3 text-muted-foreground"
                      >
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        {task}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column - Cow Care */}
              <div className="bg-sage rounded-2xl p-6">
                <h4 className="text-lg font-bold text-foreground mb-4">🐄 गौ-सेवा निर्देश</h4>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {activeSeason.cowCare}
                </p>
                
                {/* Visual indicator */}
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="flex -space-x-2">
                      {[...Array(3)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.3 + i * 0.1 }}
                          className="w-8 h-8 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center text-xs"
                        >
                          🐄
                        </motion.div>
                      ))}
                    </div>
                    <span>विशेष देखभाल आवश्यक</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default RituChakra;
