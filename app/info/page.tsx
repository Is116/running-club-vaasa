'use client'

import Image from 'next/image'
import Link from 'next/link'
import { FileText, DollarSign, Percent } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Info() {
  return (
    <div className="min-h-screen bg-dark">
      {/* Hero Section */}
      <section className="relative w-full h-[400px] md:h-[500px] pt-20 overflow-hidden">
        <div className="relative w-full h-full">
          <Image
            src="https://static.wixstatic.com/media/884454ad07cf46a5bb7fb6aef2e02358.jpg/v1/fill/w_1920,h_600,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/884454ad07cf46a5bb7fb6aef2e02358.jpg"
            alt="Running info"
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/70 to-dark"></div>
        
        {/* Pulsing energy circles */}
        <div className="absolute inset-0 pointer-events-none opacity-30">
          <motion.div
            className="absolute left-1/3 top-1/3 w-32 h-32 border-2 border-primary rounded-full"
            animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute right-1/3 bottom-1/3 w-40 h-40 border-2 border-secondary rounded-full"
            animate={{ scale: [1, 2.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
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
              Juoksukoulun <span className="bg-gradient-primary bg-clip-text text-transparent">Info</span>
            </motion.h1>
            <p className="text-base md:text-xl text-gray-300">Kaikki mitä tarvitset tietää RCW juoksukoulusta</p>
          </div>
        </motion.div>
      </section>

      {/* Info Content */}
      <section className="relative py-16 md:py-24 px-4 overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          {[...Array(2)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-80 h-80 rounded-full bg-gradient-primary blur-3xl"
              style={{ left: `${30 + i * 40}%`, top: `${40 + i * 20}%` }}
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{
                duration: 6 + i * 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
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
              
              {/* GDPR Document Link */}
              <div className="mb-8 pb-8 border-b border-gray-700 relative z-10">
                <motion.a 
                  href="https://www.runningclubwasa.com/_files/ugd/7270f4_30efc462c38f40458336cd77d0da949e.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary hover:text-primary-light transition-colors font-semibold text-sm md:text-base"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <FileText className="mr-2" size={24} />
                  GDPR-tietosuojaseloste.pdf
                </motion.a>
              </div>

              <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-6 relative z-10">Juoksukoulun info</h2>

              <div className="space-y-6 text-gray-300 leading-relaxed relative z-10">
                <p className="text-sm md:text-base">
                  Running Club Wasan talvikausi 2025 alkaa tiistaina 14.10 klo 18:15 ja se sisältää 10 ohjattua harjoitusta.
                </p>

                <motion.div 
                  className="bg-dark-lighter p-6 md:p-8 rounded-lg border-2 border-primary/30 relative overflow-hidden"
                  whileHover={{ borderColor: 'rgba(255, 107, 53, 0.6)' }}
                  animate={{
                    boxShadow: [
                      '0 0 20px rgba(255, 107, 53, 0.0)',
                      '0 0 30px rgba(255, 107, 53, 0.2)',
                      '0 0 20px rgba(255, 107, 53, 0.0)'
                    ]
                  }}
                  transition={{
                    boxShadow: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                  }}
                >
                  <motion.div
                    className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  />
                  <p className="text-xl md:text-2xl font-display font-bold text-white mb-2 relative z-10">
                    Juoksukoulun hinta <span className="bg-gradient-primary bg-clip-text text-transparent">98 €</span>
                  </p>
                  <p className="text-gray-400 text-sm md:text-base relative z-10">(opiskelijat <span className="text-secondary font-semibold">88 €</span>)</p>
                  <p className="text-xs md:text-sm text-gray-500 mt-2 relative z-10">Ohjatut treenit tiistaisin: 14.10-16.12.2025</p>
                </motion.div>

                <p className="text-sm md:text-base">
                  Harjoitukset pidetään ulkona Vaasan keskusta-alueen läheisyydessä ja ovat kestoltaan n. 60-75 min / kerta.
                </p>

                <p className="text-sm md:text-base">
                  RCW:n juoksukoulu on toiminut Vaasassa vuodesta 2015 lähtien. Juoksukoulussa on kolme eri tasoista ryhmää: aloittelijat, maltilliset ja reippaat. Maltillisten ja reippaiden ryhmään ovat tervetulleita kaikki juoksun ystävät, jotka pystyvät yhtämittaisesti juoksemaan vähintään 5 km. Maltillisissa suositus olisi juosta 5 km alle 32 min ja reippaissa alle 26 min aikaan. Maltillisten ja reippaiden harjoitukset pidetään samassa paikassa tiistaisin klo 18:15, mutta molemmat ryhmät saavat omat ohjeistukset. Viikottaisissa ohjatuissa harjoituksissa teemoina on mm. juoksutekniikkaa, intervalleja, mäkivetoja, polkujuoksua yms.
                </p>

                <motion.div 
                  className="bg-gradient-dark p-6 md:p-8 rounded-lg border border-primary/30"
                  whileHover={{ borderColor: 'rgba(255, 107, 53, 0.5)' }}
                >
                  <p className="text-white text-sm md:text-base">
                    Ilmoittautumisen jälkeen saat juoksukoulusta laskun. Paikka vahvistetaan maksamalla kausimaksu ennen kauden alkua ja toimittamalla maksukuitti. <span className="text-primary font-bold">Huom!</span> Mikäli joudut jättämään treenejä väliin sairastumisen vuoksi, maksettua kausimaksua voidaan siirtää seuraavalle kaudelle lääkärin tai terveydenhoitajan todistusta vastaan. Muissa tapauksissa poissaoloja tai maksua ei hyvitetä.
                  </p>
                </motion.div>

                <motion.div 
                  className="bg-dark-lighter p-6 md:p-8 rounded-lg border-2 border-primary/30 relative overflow-hidden"
                  whileHover={{ borderColor: 'rgba(255, 107, 53, 0.5)' }}
                >
                  <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-6 relative z-10">Juoksukoululaisten alennukset:</h3>
                  <ul className="space-y-4 relative z-10">
                    <li className="flex items-start">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Percent className="text-primary mr-3 mt-1 flex-shrink-0" size={20} />
                      </motion.div>
                      <span className="text-sm md:text-base">
                        Alennusta lihashuollosta 3 € / kerta (@
                        <a 
                          href="https://www.instagram.com/lihaswerstas/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:text-primary-light transition-colors"
                        >
                          lihaswerstas
                        </a>
                        ). Varaa aika osoitteesta:{' '}
                        <a 
                          href="http://www.lihaswerstas.fi"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:text-primary-light transition-colors"
                        >
                          www.lihaswerstas.fi
                        </a>
                      </span>
                    </li>
                    <li className="flex items-start">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <DollarSign className="text-primary mr-3 mt-1 flex-shrink-0" size={20} />
                      </motion.div>
                      <span className="text-sm md:text-base">
                        Alennusta seuraavalta kaudelta 15 € (normaalihinnasta), mikäli päätät jatkaa harjoittelua juoksukoulussamme
                      </span>
                    </li>
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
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
            Valmis Liittymään Mukaan?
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
