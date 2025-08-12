import { motion } from "framer-motion";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-gray-900 via-black to-black text-white pt-16 pb-6 overflow-hidden">
      {/* Background Glow */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 0.3, y: 0 }}
        transition={{ duration: 1.2 }}
        className="absolute -top-20 left-0 w-[400px] h-[400px] bg-purple-600/30 rounded-full blur-[150px]"
      />
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 0.3, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-pink-500/30 rounded-full blur-[150px]"
      />

      {/* Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-3 gap-10 border-t border-white/10 pt-10"
        >
          {/* Brand Info */}
          <div>
            <h2 className="text-2xl font-bold">Khushbul Alam</h2>
            <p className="text-gray-400 mt-3 text-sm leading-relaxed">
              Crafting smooth experiences and futuristic designs for the modern web.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-lg mb-2">Quick Links</h3>
            <a href="#about" className="text-gray-400 hover:text-purple-400 transition-colors duration-300">
              About
            </a>
            <a href="#skills" className="text-gray-400 hover:text-purple-400 transition-colors duration-300">
              Skills
            </a>
            <a href="#projects" className="text-gray-400 hover:text-purple-400 transition-colors duration-300">
              Projects
            </a>
            <a href="#contact" className="text-gray-400 hover:text-purple-400 transition-colors duration-300">
              Contact
            </a>
          </div>

          {/* Social Icons */}
          <div>
            <h3 className="font-semibold text-lg mb-2">Follow Me</h3>
            <div className="flex gap-4 mt-3">
              {[
                { icon: FaFacebook, link: "https://www.facebook.com/khushbulalam100/" },
                { icon: FaTwitter, link: "https://twitter.com/khushbulalam10" },
                { icon: FaInstagram, link: "https://www.instagram.com/khushbul.alam/" },
                { icon: FaLinkedin, link: "https://www.linkedin.com/in/khushbul-alam10/" },
                { icon: FaGithub, link: "https://github.com/khushbul10" },
              ].map((item, index) => (
                <motion.a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 bg-white/5 rounded-full border border-white/10 hover:border-purple-500 hover:bg-purple-500/20 transition-all duration-300"
                >
                  <item.icon className="text-xl" />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom Line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-10 text-center text-gray-500 text-sm border-t border-white/10 pt-6"
        >
          © {new Date().getFullYear()} MyBrand. All rights reserved.
        </motion.div>
      </div>
    </footer>
  );
}
