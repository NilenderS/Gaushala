import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-forest text-primary-foreground py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-4">सुरभि कृषि संस्थान</h3>
            <p className="text-primary-foreground/70 leading-relaxed">
              प्रकृति का पोषण, जीवन का संवर्धन। हम टिकाऊ कृषि और पर्यावरण संरक्षण के लिए समर्पित हैं।
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-4">त्वरित लिंक</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/founder" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  संस्थापक
                </Link>
              </li>
              <li>
                <Link to="/gaushala" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  गौशाला
                </Link>
              </li>
              <li>
                <Link to="/trees" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  वृक्ष
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  संपर्क करें
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-4">संपर्क</h4>
            <ul className="space-y-3 text-primary-foreground/70">
              <li>सुरभि कृषि संस्थान</li>
              <li>ग्राम - [गांव का नाम]</li>
              <li>जिला - [जिला का नाम]</li>
              <li>उत्तर प्रदेश, भारत</li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-primary-foreground/50"
        >
          <p>© {new Date().getFullYear()} सुरभि कृषि संस्थान। सर्वाधिकार सुरक्षित।</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
