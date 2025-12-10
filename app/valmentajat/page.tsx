'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Instagram } from 'lucide-react'
import { motion } from 'framer-motion'

const coaches = [
  {
    name: 'Camilla Richardsson',
    title: 'Kilpajuoksija & Personal trainer',
    instagram: 'camillarichardsson',
    image: 'https://static.wixstatic.com/media/7270f4_59aff477df8d4073aabb425ace79ad23~mv2.jpeg/v1/fill/w_323,h_431,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Camilla2_heic.jpeg',
  },
  {
    name: 'Tommi Lintala',
    title: 'Polkujuoksija & valmentaja',
    instagram: 'tommi.lintala',
    instagram2: 'kestavyyspaja',
    image: 'https://static.wixstatic.com/media/7270f4_bfb0b238b9c94ae28e53c800757f1a19~mv2.jpg/v1/crop/x_0,y_252,w_4224,h_5128/fill/w_355,h_431,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Tommi.jpg',
  },
  {
    name: 'Antti Ranta-aho',
    title: 'Kilpajuoksija',
    instagram: 'anttira92',
    image: 'https://static.wixstatic.com/media/7270f4_47761dda2ba54e97a23862617c2ea312~mv2_d_2340_3120_s_2.jpg/v1/crop/x_138,y_625,w_2058,h_2495/fill/w_329,h_399,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/7270f4_47761dda2ba54e97a23862617c2ea312~mv2_d_2340_3120_s_2.jpg',
  },
  {
    name: 'Riikka Karppinen',
    title: 'Juoksuharrastaja, fysioterapeutti & liikunnanohjaaja (amk)',
    instagram: 'fysio_riikka',
    image: 'https://static.wixstatic.com/media/7270f4_87cd39cd546d48ec82c5a82b83887ad2~mv2.png/v1/fill/w_355,h_393,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Riikka_edited.png',
  },
  {
    name: 'Alex Rauhala',
    title: 'Kilpajuoksija',
    instagram: 'alexrauhala',
    image: 'https://static.wixstatic.com/media/7270f4_347d0c9caeec49c18d36a4daf0a03483~mv2_d_4000_6000_s_4_2.jpg/v1/crop/x_140,y_1355,w_3753,h_4634/fill/w_349,h_431,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/DSC_3246_JPG.jpg',
  },
  {
    name: 'Minna Kaasalainen',
    title: 'Juoksuharrastaja',
    instagram: 'mkaasalainen',
    image: 'https://static.wixstatic.com/media/7270f4_f15daf42c2224de18fc5aec8d430456b~mv2.png/v1/crop/x_141,y_163,w_1870,h_2447/fill/w_332,h_434,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG-8551_edited.png',
  },
]

export default function Valmentajat() {
  return (
    <div className="min-h-screen bg-dark">
      {/* Hero Section */}
      <section className="relative w-full h-[400px] md:h-[500px] pt-20 overflow-hidden">
        <div className="relative w-full h-full">
          <Image
            src="https://static.wixstatic.com/media/11062b_6a134fc09ea34833a17d295e295ab517f000.jpg/v1/fill/w_1920,h_600,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/11062b_6a134fc09ea34833a17d295e295ab517f000.jpg"
            alt="Coaches"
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
              Tapaa <span className="bg-gradient-primary bg-clip-text text-transparent">Valmentajat</span>
            </motion.h1>
            <p className="text-base md:text-xl text-gray-300">Ammattitaitoiset juoksuvalmentajat auttavat sinua saavuttamaan tavoitteesi</p>
          </div>
        </motion.div>
      </section>

      {/* Coaches Grid */}
      <section className="relative py-16 md:py-24 px-4 overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-64 h-64 rounded-full bg-gradient-primary blur-3xl"
              style={{ left: `${20 + i * 30}%`, top: `${20 + i * 20}%` }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{
                duration: 5 + i,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {coaches.map((coach, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group"
              >
                <motion.div
                  className="card-dark overflow-hidden relative"
                  whileHover={{ borderColor: 'rgba(255, 107, 53, 0.5)' }}
                >
                  {/* Glow effect on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none z-10"
                  />
                  
                  <div className="relative h-[350px] md:h-[400px] mb-4 rounded-lg overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                      className="relative w-full h-full"
                    >
                      <Image
                        src={coach.image}
                        alt={coach.name}
                        fill
                        className="object-cover"
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-dark-card/20 to-transparent opacity-60 group-hover:opacity-70 transition-opacity"></div>
                  </div>
                  <div className="p-2 relative z-10">
                    <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-2">{coach.name}</h3>
                    <p className="text-sm md:text-base text-gray-400 mb-4">{coach.title}</p>
                    <div className="flex flex-col gap-2">
                      <motion.a 
                        href={`https://www.instagram.com/${coach.instagram}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-primary-light transition-colors flex items-center gap-2 text-sm md:text-base"
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Instagram size={20} />
                        @{coach.instagram}
                      </motion.a>
                      {coach.instagram2 && (
                        <motion.a 
                          href={`https://www.instagram.com/${coach.instagram2}/`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:text-primary-light transition-colors flex items-center gap-2 text-sm md:text-base"
                          whileHover={{ x: 5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <Instagram size={20} />
                          @{coach.instagram2}
                        </motion.a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-28 px-4 bg-gradient-dark overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-10">
          <motion.div
            className="absolute top-1/4 left-1/4 w-64 md:w-96 h-64 md:h-96 bg-primary rounded-full blur-3xl"
            animate={{ scale: [1, 1.3, 1], x: [0, 50, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-64 md:w-96 h-64 md:h-96 bg-secondary rounded-full blur-3xl"
            animate={{ scale: [1, 1.4, 1], x: [0, -50, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        
        {/* Running trail */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 bg-primary/20 rounded-full"
              style={{ left: `${10 + i * 15}%`, top: '50%' }}
              animate={{
                y: [0, -80, -160],
                opacity: [0, 0.6, 0]
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: i * 0.3,
                ease: "easeOut"
              }}
            />
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-display font-bold text-white mb-6 md:mb-8 px-4"
            animate={{
              textShadow: [
                '0 0 20px rgba(255, 107, 53, 0.0)',
                '0 0 50px rgba(255, 107, 53, 0.4)',
                '0 0 20px rgba(255, 107, 53, 0.0)'
              ]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            Valmis Aloittamaan Valmentajien Kanssa?
          </motion.h2>
          <motion.div
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Link 
              href="/ilmoittaudu"
              className="inline-block btn-primary text-lg md:text-xl px-8 md:px-10 py-4 md:py-5 relative overflow-hidden group"
            >
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
              <span className="relative z-10 font-bold">Ilmoittaudu Mukaan Nyt</span>
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  )
}
