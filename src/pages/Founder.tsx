import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useRef } from 'react';
import PageTransition from '@/components/PageTransition';
import AnimatedSection from '@/components/AnimatedSection';
import Footer from '@/components/Footer';
import founderImage from '@/assets/founder-portrait.jpg'; 
import { GraduationCap, Users, Heart, Shield, Landmark, Leaf, MapPin, ExternalLink, Briefcase, Globe } from 'lucide-react';

// Reordered to prioritize VHP and Social Leadership
const achievements = [
  { 
    icon: GraduationCap, 
    title: 'शैक्षिक पृष्ठभूमि', 
    value: 'B.Com(H), M.Com', 
    description: 'दिल्ली विश्वविद्यालय' 
  },
  { 
    icon: Globe, 
    title: 'विश्व हिंदू परिषद', 
    value: 'पूर्व राष्ट्रीय महामन्त्री', 
    description: 'गोरक्षा विभाग (2014-2024)' 
  },
  { 
    icon: Shield, 
    title: 'भा.ज.पा', 
    value: 'पूर्व कोषाध्यक्ष', 
    description: 'जिला उत्तर पश्चिम दिल्ली प्रदेश (2012-2016)' 
  },
  { 
    icon: Briefcase, 
    title: 'पेशेवर करियर', 
    value: 'पूर्व प्रबन्धक', 
    description: 'खादी ग्रामोधोग आयोग' 
  }
];

const vhpHighlights = [
  {
    title: 'गौ-वंश रक्षण एवं संवर्धन',
    description: 'भारतीय गोंवश रक्षण संवर्धन परिषद के पूर्व राष्ट्रीय कोषाध्यक्ष एवं विश्व हिन्दू परिषद गोरक्षा विभाग के मार्गदर्शक।'
  },
  {
    title: 'राम जन्म भूमि आन्दोलन',
    description: 'इन्द्रप्रस्थ विश्व हिन्दू परिषद ग्रामीण विभाग के पूर्व कार्यकारी अध्यक्ष एवं आन्दोलन के दौरान कारावास यात्रा।'
  },
  {
    title: 'राष्ट्र सेवा हेतु समर्पण',
    description: 'राम जन्म भूमि आन्दोलन के समय राष्ट्र धर्म की पुकार पर खादी ग्रामोधोग आयोग के राजपत्रित पद से स्वेच्छा से त्याग पत्र दिया।'
  },
  {
    title: 'ऐतिहासिक ध्वजारोहण',
    description: 'माननीय मुरली मनोहर जोशी के नेतृत्व में श्रीनगर (कश्मीर) के लाल चौक पर निडर होकर राष्ट्रध्वज फहराया।'
  }
];

const Founder = () => {
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const isStatsInView = useInView(statsRef, { once: true, amount: 0.2 });
  
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroTextY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const bgTextX = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);

  return (
    <PageTransition>
      <div className="overflow-x-hidden bg-background">
        {/* Hero Section */}
        <section ref={heroRef} className="relative min-h-screen flex items-center bg-sage overflow-hidden">
          <motion.div 
            style={{ x: bgTextX }}
            className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none select-none whitespace-nowrap"
          >
            <h1 className="text-[18rem] font-black italic">VHP LEADERSHIP</h1>
          </motion.div>

          <div className="container mx-auto px-6 py-20 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div style={{ y: heroTextY }} className="text-center lg:text-left">
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 mb-6 px-5 py-2 bg-primary/10 rounded-full border border-primary/20"
                >
                  <span className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse" />
                  <span className="text-primary font-bold text-xs uppercase tracking-widest">राष्ट्रभक्त एवं समर्पित गौ-सेवक</span>
                </motion.div>
                
                <motion.h1 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-6xl md:text-8xl font-black text-foreground mb-6 tracking-tighter"
                >
                  राजेन्द्र <span className="text-primary">सिंहल</span>
                </motion.h1>
                
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-xl text-muted-foreground leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0"
                >
                  दिल्ली विश्वविद्यालय के मेधावी छात्र एवं राष्ट्र-प्रथम की विचारधारा के संवाहक, जिन्होंने अपना सम्पूर्ण जीवन गौ, गाँव और गरीब की सेवा में समर्पित कर दिया है।
                </motion.p>

                <motion.div className="flex flex-wrap justify-center lg:justify-start gap-5">
                 
                </motion.div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative flex justify-center lg:justify-end"
              >
                <div className="relative group perspective-1000">
                  <motion.div 
                    style={{ scale: imageScale }} 
                    whileHover={{ rotateY: 10, rotateX: -5 }}
                    className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white max-w-md w-full transition-all duration-500 ease-out cursor-pointer"
                  >
                    <img src={founderImage} alt="राजेन्द्र प्रसाद सिंहल" className="w-full h-auto object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                  </motion.div>
                  
                  {/* Gau Rakshak Hovering Tag */}
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    whileHover={{ scale: 1.1, backgroundColor: '#f97316' }}
                    className="absolute -bottom-6 left-1/2 -translate-x-1/2 z-20 bg-primary text-white px-8 py-3 rounded-2xl shadow-xl font-black tracking-widest text-sm whitespace-nowrap border-4 border-white transition-colors"
                  >
                    🚩 गौ रक्षक
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Section with Staggered Hover Animations */}
        <section ref={statsRef} className="py-28 bg-background">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {achievements.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isStatsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -15, scale: 1.02, transition: { duration: 0.2 } }}
                  className="p-10 rounded-[2.5rem] bg-sage/20 border border-primary/5 hover:border-primary/30 transition-all shadow-sm text-center group"
                >
                  <div className="mb-6 inline-flex p-5 bg-white rounded-2xl text-primary shadow-md group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <item.icon size={32} />
                  </div>
                  <h3 className="text-xs font-black text-primary mb-3 uppercase tracking-widest">{item.title}</h3>
                  <div className="text-2xl font-black mb-3 text-foreground">{item.value}</div>
                  <p className="text-sm text-muted-foreground font-medium leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* VHP Highlights Section with Card Hover */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6 max-w-6xl">
            <AnimatedSection>
              <div className="text-center mb-16">
                <span className="text-primary font-black tracking-widest uppercase text-sm">समाज एवं धर्म रक्षा</span>
                <h2 className="text-5xl font-black mt-4"> <span className="text-primary">वैचारिक यात्रा</span></h2>
                <div className="w-24 h-2 bg-primary mx-auto mt-6 rounded-full" />
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 gap-8">
              {vhpHighlights.map((work, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ 
                    scale: 1.03, 
                    x: 10, 
                    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" 
                  }}
                  className="p-10 rounded-[3rem] bg-sage/5 border border-primary/10 shadow-sm transition-all duration-300 cursor-default"
                >
                  <h3 className="text-2xl font-bold mb-4 text-foreground">{work.title}</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">{work.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* BJP & Background Section */}
        <section className="py-24 bg-forest text-white overflow-hidden relative">
          <div className="container mx-auto px-6 max-w-5xl relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl font-bold mb-6">संगठनात्मक एवं <span className="text-primary">राजनीतिक अनुभव</span></h2>
                <ul className="space-y-4 text-white/80">
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                    <span>भाजपा उत्तर-पश्चिम जिला दिल्ली प्रदेश के पूर्व कोषाध्यक्ष (2012-2016)।</span> 
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                    <span>नरेला में भाजपा सांसद कार्यालय के प्रबंधन एवं सफल चुनाव संचालन का अनुभव।</span> 
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                    <span>क्षेत्रीय विधायक एवं पार्षदों के चुनाव ईंचार्ज के रूप में सक्रिय भूमिका।</span> 
                  </li>
                </ul>
              </motion.div>
              
            </div>
          </div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -mr-48 -mt-48" />
        </section>

        {/* Contact Banner with Hover Effect */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-6 max-w-5xl">
            
          </div>
        </section>

        <Footer />
      </div>
    </PageTransition>
  );
};

export default Founder;