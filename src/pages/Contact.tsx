import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, Clock } from 'lucide-react';
import PageTransition from '@/components/PageTransition';
import AnimatedSection from '@/components/AnimatedSection';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: 'संदेश भेजा गया',
      description: 'आपका संदेश सफलतापूर्वक भेज दिया गया है। हम जल्द ही आपसे संपर्क करेंगे।',
    });
    
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-sage">
        <div className="container mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
          >
            हमसे <span className="text-primary">संपर्क करें</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            आपके सवाल, सुझाव या भ्रमण के लिए हमसे जुड़ें
          </motion.p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <AnimatedSection direction="left">
              <div className="bg-card rounded-3xl p-8 md:p-10 border border-border">
                <h2 className="text-2xl font-bold text-foreground mb-6">संदेश भेजें</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    viewport={{ once: true }}
                  >
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      आपका नाम
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="अपना नाम लिखें"
                      className="w-full bg-background border-border focus:border-primary focus:ring-primary transition-all duration-300"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    viewport={{ once: true }}
                  >
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      ईमेल
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="आपका ईमेल पता"
                      className="w-full bg-background border-border focus:border-primary focus:ring-primary transition-all duration-300"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      संदेश
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="अपना संदेश यहाँ लिखें..."
                      rows={5}
                      className="w-full bg-background border-border focus:border-primary focus:ring-primary transition-all duration-300 resize-none"
                    />
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-lg font-semibold rounded-xl relative overflow-hidden group"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        {isSubmitting ? 'भेज रहे हैं...' : 'संदेश भेजें'}
                        <Send size={18} />
                      </span>
                      <motion.span
                        className="absolute inset-0 bg-accent"
                        initial={{ scale: 0, borderRadius: '100%' }}
                        whileHover={{ scale: 2 }}
                        transition={{ duration: 0.4 }}
                      />
                    </Button>
                  </motion.div>
                </form>
              </div>
            </AnimatedSection>

            {/* Contact Info */}
            <AnimatedSection direction="right">
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-6">संपर्क जानकारी</h2>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    हमसे मिलने आएं या फोन/ईमेल द्वारा संपर्क करें। हम आपकी सहायता के लिए 
                    सदैव तत्पर हैं।
                  </p>
                </div>

                <div className="space-y-6">
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-4 p-6 bg-card rounded-2xl border border-border"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">पता</h3>
                      <p className="text-muted-foreground">
                        सुरभि कृषि संस्थान<br />
                        ग्राम - [गांव का नाम]<br />
                        जिला - [जिला का नाम]<br />
                        उत्तर प्रदेश, भारत
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-4 p-6 bg-card rounded-2xl border border-border"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">फोन</h3>
                      <p className="text-muted-foreground">+91 XXXXX XXXXX</p>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-4 p-6 bg-card rounded-2xl border border-border"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">ईमेल</h3>
                      <p className="text-muted-foreground">info@surbhikrishi.org</p>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-4 p-6 bg-card rounded-2xl border border-border"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">भ्रमण का समय</h3>
                      <p className="text-muted-foreground">
                        सोमवार - शनिवार<br />
                        सुबह ९:०० - शाम ५:००
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Visit Us Section */}
      <section className="section-padding bg-sage">
        <div className="container mx-auto max-w-4xl text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              हमसे <span className="text-primary">मिलें</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              सुरभि कृषि संस्थान का भ्रमण करने के लिए पहले से अपॉइंटमेंट लेना आवश्यक है। 
              कृपया फोन या ईमेल द्वारा संपर्क करें और अपनी यात्रा की तिथि निर्धारित करें। 
              हम आपका स्वागत करने के लिए उत्सुक हैं!
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="bg-card rounded-3xl p-4 border border-border overflow-hidden">
              {/* Map Placeholder */}
              <div className="w-full h-80 bg-muted rounded-2xl flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <MapPin className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <p className="text-lg">मानचित्र यहाँ दिखाई देगा</p>
                  <p className="text-sm">Google Maps एम्बेड के लिए</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </PageTransition>
  );
};

export default Contact;
