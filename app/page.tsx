'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Trophy, Zap, MapPin, Users, ChevronDown } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Home() {
  const stats = [
    { number: '10', label: 'Ohjattua Harjoitusta' },
    { number: '2', label: 'Ammattivalmentajaa' },
    { number: '98€', label: 'Kauden Hinta' },
    { number: '100+', label: 'Tyytyväistä Juoksijaa' },
  ]

  const features = [
    {
      title: 'Ammattitaitoinen Valmennus',
      description: 'Kokeneet valmentajat ohjaavat ja motivoivat sinua tavoitteisiisi',
      icon: Trophy,
    },
    {
      title: 'Monipuolinen Harjoittelu',
      description: 'Vaihteleva harjoitusohjelma kehittää kestävyyttä ja nopeutta',
      icon: Zap,
    },
    {
      title: 'Keskusta-alue',
      description: 'Harjoitukset Vaasan keskusta-alueen läheisyydessä',
      icon: MapPin,
    },
    {
      title: 'Yhteisöllisyys',
      description: 'Liity innostuneiden juoksijoiden yhteisöön',
      icon: Users,
    },
  ]

  return (
    <div className="min-h-screen bg-dark">
      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative w-full h-full"
          >
            <Image
              src="https://static.wixstatic.com/media/7270f4_8a4b234779274733abc259f97c6eab7e~mv2.jpg/v1/fill/w_1920,h_980,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/talvi_edited.jpg"
              alt="Winter running"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-dark/95 via-dark/75 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-dark/40 via-transparent to-dark"></div>
          
          {/* Animated running particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-primary/30 rounded-full"
                style={{ 
                  left: -20, 
                  top: `${20 + i * 15}%`
                }}
                animate={{ 
                  x: ['0vw', '100vw'],
                  y: [0, -20, 0, 20, 0],
                  opacity: [0, 0.6, 0.6, 0.6, 0]
                }}
                transition={{ 
                  duration: 8 + i * 0.5,
                  delay: i * 1.5,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            ))}
          </div>

          {/* Pulsing energy circles */}
          <motion.div
            className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{
              duration: 5,
              delay: 1,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        {/* Hero Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8 w-full"
        >
          <div className="max-w-4xl mx-auto text-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block mb-4 md:mb-6"
            >
              <motion.span 
                className="bg-gradient-primary text-white px-3 py-1.5 md:px-4 md:py-2 rounded-full font-bold text-xs md:text-sm tracking-wider uppercase inline-block"
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(255, 107, 53, 0.3)',
                    '0 0 30px rgba(255, 107, 53, 0.5)',
                    '0 0 20px rgba(255, 107, 53, 0.3)'
                  ]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                Talvikausi 2025
              </motion.span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="font-display font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-8 leading-tight px-2"
            >
              <motion.span 
                className="text-white inline-block"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                Juoksukoulun{' '}
              </motion.span>
              <motion.span 
                className="bg-gradient-primary bg-clip-text text-transparent inline-block"
                animate={{ 
                  textShadow: [
                    '0 0 20px rgba(255, 107, 53, 0)',
                    '0 0 20px rgba(255, 107, 53, 0.3)',
                    '0 0 20px rgba(255, 107, 53, 0)'
                  ]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                Talvikausi
              </motion.span>
              <motion.span 
                className="text-white inline-block"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {' '}Alkaa 14.10
              </motion.span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-sm md:text-base lg:text-lg text-gray-300 mb-6 md:mb-10 max-w-2xl mx-auto leading-relaxed px-4"
            >
              RCW juoksukoulun talvikausi 2025 sisältää 10 ohjattua harjoitusta. 
              Monipuolista juoksuharjoittelua Vaasan keskusta-alueen läheisyydessä ammattitaitoisten valmentajien ohjauksessa.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-8 md:mb-10 justify-center px-4"
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Link 
                  href="/ilmoittaudu"
                  className="btn-primary text-center text-base md:text-lg inline-block w-full sm:w-auto"
                >
                  Ilmoittaudu Mukaan
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Link 
                  href="/info"
                  className="btn-secondary text-center text-base md:text-lg inline-block w-full sm:w-auto"
                >
                  Lue Lisää
                </Link>
              </motion.div>
            </motion.div>
            
            {/* Price Badge */}
            <Link href="/info" className="inline-block px-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -3 }}
                className="inline-block"
              >
                <motion.div 
                  className="bg-dark-card border border-primary/30 rounded-xl px-4 py-3 md:px-6 md:py-4 cursor-pointer"
                  animate={{
                    borderColor: [
                      'rgba(255, 107, 53, 0.3)',
                      'rgba(255, 107, 53, 0.5)',
                      'rgba(255, 107, 53, 0.3)'
                    ]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <p className="text-gray-400 text-xs md:text-sm mb-1 md:mb-2">Kauden hinta</p>
                  <p className="text-xl md:text-2xl lg:text-3xl font-display font-bold text-white">
                    98€ <span className="text-base md:text-lg lg:text-xl text-gray-400">(93€ opiskelijat)</span>
                  </p>
                </motion.div>
              </motion.div>
            </Link>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
          animate={{ y: [0, 10, 0] }}
          transition={{ 
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <motion.div
            whileHover={{ scale: 1.2 }}
            className="cursor-pointer"
          >
            <ChevronDown className="w-6 h-6 text-white" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="relative py-16 md:py-24 bg-gradient-dark border-y border-gray-800 overflow-hidden">
        {/* Background Athletic Elements */}
        <div className="absolute inset-0 opacity-5">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-64 h-64 rounded-full bg-gradient-primary blur-3xl"
              style={{ left: `${20 + i * 30}%`, top: `${30 + i * 20}%` }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
        
        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1, y: -5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="bg-dark-card border border-primary/20 rounded-2xl p-6 md:p-8 hover:border-primary/50 transition-colors"
                >
                  <motion.div 
                    className="text-4xl md:text-5xl lg:text-6xl font-display font-black bg-gradient-primary bg-clip-text text-transparent mb-3"
                    animate={{
                      textShadow: [
                        '0 0 20px rgba(255, 107, 53, 0.0)',
                        '0 0 30px rgba(255, 107, 53, 0.3)',
                        '0 0 20px rgba(255, 107, 53, 0.0)'
                      ]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.2
                    }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-gray-400 font-semibold uppercase text-xs md:text-sm tracking-wider">
                    {stat.label}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-16 md:py-24 px-4 bg-dark overflow-hidden">
        {/* Running particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary/30 rounded-full"
              style={{ left: `${10 + i * 25}%`, top: '20%' }}
              animate={{
                y: [0, -30, 0, 30, 0],
                x: [0, 100, 200, 300],
                opacity: [0, 0.6, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.8,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <motion.h2 
              className="section-title text-white px-4"
              animate={{
                textShadow: [
                  '0 0 20px rgba(255, 107, 53, 0.0)',
                  '0 0 40px rgba(255, 107, 53, 0.2)',
                  '0 0 20px rgba(255, 107, 53, 0.0)'
                ]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              Miksi Valita <span className="bg-gradient-primary bg-clip-text text-transparent">RCW</span>?
            </motion.h2>
            <p className="text-base md:text-xl text-gray-400 mt-4 max-w-2xl mx-auto px-4">
              Saat monipuolista juoksuharjoittelua ammattitaitoisten valmentajien ohjauksessa
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, y: 40, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group"
                >
                  <motion.div
                    className="card-dark h-full relative overflow-hidden"
                    whileHover={{ borderColor: 'rgba(255, 107, 53, 0.5)' }}
                  >
                    {/* Glow effect on hover */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-500"
                    />
                    
                    <motion.div 
                      className="text-primary mb-4 relative z-10"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    >
                      <Icon size={48} strokeWidth={1.5} />
                    </motion.div>
                    <h3 className="text-lg md:text-xl font-display font-bold text-white mb-3 relative z-10">
                      {feature.title}
                    </h3>
                    <p className="text-sm md:text-base text-gray-400 leading-relaxed relative z-10">
                      {feature.description}
                    </p>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Coaches Preview Section */}
      <section className="relative py-16 md:py-24 px-4 bg-dark-lighter overflow-hidden">
        {/* Pulsing energy circles */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <motion.div
            className="absolute left-1/4 top-1/3 w-32 h-32 border-2 border-primary rounded-full"
            animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute right-1/4 bottom-1/3 w-40 h-40 border-2 border-secondary rounded-full"
            animate={{ scale: [1, 2.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <motion.h2 
              className="section-title text-white px-4"
              animate={{
                textShadow: [
                  '0 0 20px rgba(255, 107, 53, 0.0)',
                  '0 0 40px rgba(255, 107, 53, 0.2)',
                  '0 0 20px rgba(255, 107, 53, 0.0)'
                ]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
            >
              Tapaa <span className="bg-gradient-primary bg-clip-text text-transparent">Valmentajat</span>
            </motion.h2>
            <p className="text-base md:text-xl text-gray-400 mt-4 px-4">
              Kokeneet ammattilaiset auttavat sinua saavuttamaan tavoitteesi
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <Link href="/valmentajat" className="group relative block h-[400px] md:h-[500px] overflow-hidden rounded-2xl border-2 border-primary/20 hover:border-primary/50 transition-all duration-500">
                <div className="relative w-full h-full">
                  <Image
                    src="https://static.wixstatic.com/media/7270f4_77fa0849eab8447e814f2f3b4e75a9af~mv2.jpg/v1/crop/x_0,y_62,w_1482,h_1639/fill/w_396,h_438,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Camilla3_edited_edited.jpg"
                    alt="Coach Camilla"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
                <motion.div 
                  className="absolute bottom-6 md:bottom-8 left-6 md:left-8 right-6 md:right-8"
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">Camilla</h3>
                  <p className="text-sm md:text-base text-gray-300">Päävalmentaja</p>
                  <motion.div
                    className="mt-3 text-primary flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    initial={{ x: -10 }}
                    whileHover={{ x: 0 }}
                  >
                    <span className="text-sm font-semibold">Lue lisää</span>
                    <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
                  </motion.div>
                </motion.div>
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            >
              <Link href="/valmentajat" className="group relative block h-[400px] md:h-[500px] overflow-hidden rounded-2xl border-2 border-primary/20 hover:border-primary/50 transition-all duration-500">
                <div className="relative w-full h-full">
                  <Image
                    src="https://static.wixstatic.com/media/7270f4_89e03efe8a8142de844acfd15074569b~mv2.jpg/v1/crop/x_0,y_36,w_1697,h_1926/fill/w_386,h_438,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Öjberget2 kevät 2017_edited.jpg"
                    alt="Running group"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
                <motion.div 
                  className="absolute bottom-6 md:bottom-8 left-6 md:left-8 right-6 md:right-8"
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">Ryhmäharjoitukset</h3>
                  <p className="text-sm md:text-base text-gray-300">Yhteisöllisyys & Motivaatio</p>
                  <motion.div
                    className="mt-3 text-primary flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    initial={{ x: -10 }}
                    whileHover={{ x: 0 }}
                  >
                    <span className="text-sm font-semibold">Lue lisää</span>
                    <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
                  </motion.div>
                </motion.div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-32 px-4 bg-gradient-dark overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-10">
          <motion.div
            className="absolute top-0 left-1/4 w-64 md:w-96 h-64 md:h-96 bg-primary rounded-full blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              x: [0, 50, 0],
              y: [0, -30, 0]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-0 right-1/4 w-64 md:w-96 h-64 md:h-96 bg-secondary rounded-full blur-3xl"
            animate={{
              scale: [1, 1.4, 1],
              x: [0, -50, 0],
              y: [0, 30, 0]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        
        {/* Running trail effect */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 bg-primary/20 rounded-full"
              style={{ left: `${5 + i * 12}%`, top: '50%' }}
              animate={{
                y: [0, -100, -200],
                opacity: [0, 0.6, 0],
                scale: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.3,
                ease: "easeOut"
              }}
            />
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <motion.h2 
            className="section-title text-white mb-4 md:mb-6 px-4"
            animate={{
              textShadow: [
                '0 0 20px rgba(255, 107, 53, 0.0)',
                '0 0 60px rgba(255, 107, 53, 0.4)',
                '0 0 20px rgba(255, 107, 53, 0.0)'
              ]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            Valmis Aloittamaan?
          </motion.h2>
          <p className="text-base md:text-xl text-gray-300 mb-8 md:mb-12 max-w-2xl mx-auto px-4 leading-relaxed">
            Liity mukaan RCW juoksukouluun ja ota juoksusi uudelle tasolle ammattitaitoisten valmentajien ohjauksessa!
          </p>
          
          <motion.div
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Link 
              href="/ilmoittaudu"
              className="inline-block btn-primary text-lg md:text-2xl px-8 md:px-12 py-4 md:py-5 relative overflow-hidden group"
            >
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
              <span className="relative z-10 font-bold">Ilmoittaudu Mukaan Nyt</span>
            </Link>
          </motion.div>
          
          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-10 md:mt-12 flex flex-wrap justify-center gap-4 md:gap-8 text-gray-400 text-xs md:text-sm px-4"
          >
            <div className="flex items-center gap-2">
              <motion.div 
                className="w-2 h-2 bg-primary rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span>10 ohjattua harjoitusta</span>
            </div>
            <div className="flex items-center gap-2">
              <motion.div 
                className="w-2 h-2 bg-primary rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
              />
              <span>Ammattitaitoiset valmentajat</span>
            </div>
            <div className="flex items-center gap-2">
              <motion.div 
                className="w-2 h-2 bg-primary rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
              />
              <span>Yhteisöllinen ryhmä</span>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  )
}
