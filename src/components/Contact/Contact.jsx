import { motion } from "framer-motion";
import { useState } from "react";
import { FaPaperPlane, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaFacebook } from "react-icons/fa";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Message sent! 🚀");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="relative py-24 text-white overflow-hidden">
      {/* Background Orbs */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 0.4, y: 0 }}
        transition={{ duration: 1.5, delay: 0.2 }}
        className="absolute top-10 -left-20 w-[400px] h-[400px] bg-purple-600/30 rounded-full blur-[180px] pointer-events-none"
      />
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 0.4, y: 0 }}
        transition={{ duration: 1.5, delay: 0.4 }}
        className="absolute bottom-10 -right-20 w-[400px] h-[400px] bg-pink-500/30 rounded-full blur-[180px] pointer-events-none"
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Let's Connect
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-gray-400 text-center mb-12 max-w-2xl mx-auto"
        >
          Have a question or want to work together? Fill out the form or reach me via the contact info below.
        </motion.p>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gray-800/40 backdrop-blur-[1px] p-8 rounded-2xl shadow-lg border border-gray-700/50 hover:border-purple-600 space-y-6"
          >
            <h3 className="text-2xl font-semibold mb-4">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <FaEnvelope className="text-purple-400 text-xl" />
                <a href="mailto:khushbulalam10@gmail.com" className="hover:text-purple-400 transition-colors">
                  khushbulalam10@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-purple-400 text-xl" />
                <a href="tel:+8801400444423" className="hover:text-purple-400 transition-colors">
                  +8801400444423
                </a>
              </div>
              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-purple-400 text-xl" />
                <span>Mirpur, Dhaka, Bangladesh</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              <a href="https://github.com/khushbul10" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-gray-700 hover:bg-purple-500 transition-colors">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/khushbul-alam10/" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-gray-700 hover:bg-purple-500 transition-colors">
                <FaLinkedin />
              </a>
              <a href="https://www.facebook.com/khushbulalam100/" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-gray-700 hover:bg-purple-500 transition-colors">
                <FaFacebook />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hover:border-purple-600 bg-gray-800/40 backdrop-blur-[1px] p-8 rounded-2xl shadow-lg border border-gray-700/50 space-y-6"
          >
            {/* Name */}
            <div className="relative">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-transparent pb-3 border-b border-gray-600 focus:border-purple-500 outline-none text-white placeholder-transparent peer transition-all duration-300"
                placeholder="Your Name"
              />
              <label className="absolute left-0 -top-5 text-gray-400 text-sm peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-5 peer-focus:text-sm peer-focus:text-purple-400 transition-all duration-300">
                Your Name
              </label>
            </div>

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full pb-3 bg-transparent border-b border-gray-600 focus:border-purple-500 outline-none text-white placeholder-transparent peer transition-all duration-300"
                placeholder="Your Email"
              />
              <label className="absolute left-0 -top-5 text-gray-400 text-sm peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-5 peer-focus:text-sm peer-focus:text-purple-400 transition-all duration-300">
                Your Email
              </label>
            </div>

            {/* Message */}
            <div className="relative">
              <textarea
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full bg-transparent border-b border-gray-600 focus:border-purple-500 outline-none text-white placeholder-transparent peer transition-all duration-300 resize-none"
                placeholder="Your Message"
              ></textarea>
              <label className="absolute left-0 -top-5 text-gray-400 text-sm peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-5 peer-focus:text-sm peer-focus:text-purple-400 transition-all duration-300">
                Your Message
              </label>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(168, 85, 247, 0.6)" }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-full transition-all duration-300"
            >
              Send Message <FaPaperPlane />
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
