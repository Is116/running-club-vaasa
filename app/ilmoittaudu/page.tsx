'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Mail, MapPin, Clock, Award, Target, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Ilmoittaudu() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData)
    setSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', message: '' })
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="min-h-screen bg-dark">
      {/* Hero Section */}
      <section className="relative w-full h-[400px] md:h-[500px] pt-20 overflow-hidden">
        <div className="relative w-full h-full">
          <Image
            src="https://static.wixstatic.com/media/11062b_03c50f8fe4a34cc297a984e483a282eff000.jpg/v1/fill/w_1920,h_600,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/11062b_03c50f8fe4a34cc297a984e483a282eff000.jpg"
            alt="Registration"
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/70 to-dark"></div>
        
        {/* Running particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary/40 rounded-full"
              style={{ left: `${10 + i * 15}%`, top: '30%' }}
              animate={{
                y: [0, -30, 0, 30, 0],
                opacity: [0, 0.8, 0]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="text-center px-4">
            <motion.h1 
              className="section-title text-white mb-4 md:mb-6"
              animate={{
                textShadow: [
                  '0 0 20px rgba(255, 107, 53, 0.0)',
                  '0 0 40px rgba(255, 107, 53, 0.3)',
                  '0 0 20px rgba(255, 107, 53, 0.0)'
                ]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <span className="bg-gradient-primary bg-clip-text text-transparent">Ilmoittaudu</span> Mukaan
            </motion.h1>
            <p className="text-base md:text-xl text-gray-300">Täytä lomake ja liity RCW juoksukouluun</p>
          </div>
        </motion.div>
      </section>

      {/* Contact Form and Image Section */}
      <section className="relative py-16 md:py-24 px-4 overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <motion.div
            className="absolute left-1/4 top-1/3 w-80 h-80 rounded-full bg-gradient-primary blur-3xl"
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute right-1/4 bottom-1/3 w-80 h-80 rounded-full bg-secondary blur-3xl"
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="group"
            >
              <motion.div
                className="card-dark relative overflow-hidden"
                whileHover={{ borderColor: 'rgba(255, 107, 53, 0.4)' }}
              >
                {/* Subtle glow effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none"
                />
                
                <h2 className="text-xl md:text-2xl font-display font-bold text-white mb-6 relative z-10">Ota Yhteyttä</h2>
                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-2">
                      Nimi *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-dark-lighter border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-white placeholder-gray-500 hover:border-gray-600"
                      placeholder="Nimesi"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                      Sähköposti *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-dark-lighter border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-white placeholder-gray-500 hover:border-gray-600"
                      placeholder="sahkoposti@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-2">
                      Viesti
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className="w-full px-4 py-3 bg-dark-lighter border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none text-white placeholder-gray-500 hover:border-gray-600"
                      placeholder="Kerro meille..."
                    />
                  </div>

                  {submitted && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-primary/20 border border-primary text-white px-4 py-3 rounded-lg flex items-center gap-2"
                    >
                      <CheckCircle2 className="text-primary" size={20} />
                      Viestisi lähetettiin onnistuneesti!
                    </motion.div>
                  )}

                  <motion.button
                    type="submit"
                    className="w-full btn-primary relative overflow-hidden group/btn"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <motion.span
                      className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500"
                    />
                    <span className="relative z-10">Lähetä Viesti</span>
                  </motion.button>
                </form>

                {/* Additional Info */}
                <div className="mt-8 pt-8 border-t border-gray-700 relative z-10">
                  <h3 className="text-lg font-display font-bold text-white mb-4">Yhteystiedot</h3>
                  <div className="space-y-3 text-gray-300">
                    <motion.div 
                      className="flex items-center gap-3"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Mail className="text-primary" size={20} />
                      <a href="mailto:info@runningclubwasa.fi" className="hover:text-primary transition-colors text-sm md:text-base">
                        info@runningclubwasa.fi
                      </a>
                    </motion.div>
                    <div className="flex items-center gap-3 text-sm md:text-base">
                      <MapPin className="text-primary" size={20} />
                      <span>Vaasa, Suomi</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Image */}
            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className="relative h-[400px] md:h-full rounded-2xl overflow-hidden border-2 border-primary/20 hover:border-primary/40 transition-all duration-500 group"
                whileHover={{ y: -5 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="relative w-full h-full"
                >
                  <Image
                    src="https://static.wixstatic.com/media/7270f4_afba949c405a4925ad909456013b6ff1~mv2_d_5446_3253_s_4_2.jpg/v1/fill/w_880,h_608,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/RunningClubwasaKotisivu.jpg"
                    alt="Running Club Wasa"
                    fill
                    className="object-cover"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent opacity-70 group-hover:opacity-80 transition-opacity"></div>
                <motion.div 
                  className="absolute bottom-6 md:bottom-8 left-6 md:left-8 right-6 md:right-8"
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">Liity Mukaan</h3>
                  <p className="text-sm md:text-base text-gray-300">Aloita juoksumatkasi kanssamme tänään</p>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Info Cards */}
      <section className="relative py-16 md:py-24 px-4 bg-gradient-dark overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <motion.div
            className="absolute left-1/4 top-1/2 w-80 h-80 rounded-full bg-gradient-primary blur-3xl"
            animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group"
            >
              <motion.div
                className="card-dark text-center relative overflow-hidden"
                whileHover={{ borderColor: 'rgba(255, 107, 53, 0.5)' }}
              >
                {/* Glow effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none"
                />
                
                <motion.div 
                  className="text-primary mb-4 flex justify-center relative z-10"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  <Clock size={48} strokeWidth={1.5} />
                </motion.div>
                <h3 className="text-lg md:text-xl font-display font-bold text-white mb-2 relative z-10">Nopea Prosessi</h3>
                <p className="text-sm md:text-base text-gray-400 relative z-10">Ilmoittautuminen on helppoa ja nopeaa</p>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group"
            >
              <motion.div
                className="card-dark text-center relative overflow-hidden"
                whileHover={{ borderColor: 'rgba(255, 107, 53, 0.5)' }}
              >
                {/* Glow effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none"
                />
                
                <motion.div 
                  className="text-primary mb-4 flex justify-center relative z-10"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  <Award size={48} strokeWidth={1.5} />
                </motion.div>
                <h3 className="text-lg md:text-xl font-display font-bold text-white mb-2 relative z-10">Ammattitaitoa</h3>
                <p className="text-sm md:text-base text-gray-400 relative z-10">Kokeneet valmentajat tukevat matkaasi</p>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group"
            >
              <motion.div
                className="card-dark text-center relative overflow-hidden"
                whileHover={{ borderColor: 'rgba(255, 107, 53, 0.5)' }}
              >
                {/* Glow effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none"
                />
                
                <motion.div 
                  className="text-primary mb-4 flex justify-center relative z-10"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  <Target size={48} strokeWidth={1.5} />
                </motion.div>
                <h3 className="text-lg md:text-xl font-display font-bold text-white mb-2 relative z-10">Tavoitteisiin</h3>
                <p className="text-sm md:text-base text-gray-400 relative z-10">Saavuta juoksutavoitteesi kanssamme</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
