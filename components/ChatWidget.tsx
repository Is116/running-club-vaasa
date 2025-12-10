'use client'

import { useState } from 'react'
import { MessageCircle, X, Send } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (message.trim()) {
      // Here you would typically send the message to your chat service
      // For now, we'll just open email with the message
      window.location.href = `mailto:info@runningclubwasa.fi?subject=Kysymys juoksukoulusta&body=${encodeURIComponent(message)}`
      setMessage('')
      setIsOpen(false)
    }
  }

  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-gradient-primary text-white rounded-full p-4 shadow-2xl hover:scale-110 transition-transform"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Avaa chat"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={28} />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle size={28} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 w-[90vw] sm:w-96 bg-dark-card border border-gray-700 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-primary p-4">
              <h3 className="text-white font-display font-bold text-lg">Ota yhteyttä</h3>
              <p className="text-white/90 text-sm">Lähetä meille viesti</p>
            </div>

            {/* Content */}
            <div className="p-4 bg-dark">
              <div className="mb-4 p-3 bg-dark-lighter rounded-lg border border-gray-700">
                <p className="text-gray-300 text-sm leading-relaxed">
                  Hei! 👋 Kysyttävää juoksukoulusta? Lähetä meille viesti niin vastaamme mahdollisimman pian.
                </p>
              </div>

              {/* Quick Actions */}
              <div className="mb-4 space-y-2">
                <button
                  onClick={() => window.location.href = 'mailto:info@runningclubwasa.fi?subject=Kysymys ilmoittautumisesta'}
                  className="w-full text-left px-4 py-3 bg-dark-lighter hover:bg-dark-card border border-gray-700 rounded-lg text-gray-300 hover:text-white transition-colors text-sm"
                >
                  💬 Kysymys ilmoittautumisesta
                </button>
                <button
                  onClick={() => window.location.href = 'mailto:info@runningclubwasa.fi?subject=Kysymys harjoituksista'}
                  className="w-full text-left px-4 py-3 bg-dark-lighter hover:bg-dark-card border border-gray-700 rounded-lg text-gray-300 hover:text-white transition-colors text-sm"
                >
                  🏃 Kysymys harjoituksista
                </button>
                <button
                  onClick={() => window.location.href = 'mailto:info@runningclubwasa.fi?subject=Kysymys hinnoista'}
                  className="w-full text-left px-4 py-3 bg-dark-lighter hover:bg-dark-card border border-gray-700 rounded-lg text-gray-300 hover:text-white transition-colors text-sm"
                >
                  💰 Kysymys hinnoista
                </button>
              </div>

              {/* Message Form */}
              <form onSubmit={handleSubmit} className="space-y-3">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Kirjoita viestisi tähän..."
                  rows={4}
                  className="w-full px-4 py-3 bg-dark-lighter border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition text-white placeholder-gray-500 resize-none text-sm"
                />
                <button
                  type="submit"
                  disabled={!message.trim()}
                  className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={18} />
                  Lähetä viesti
                </button>
              </form>

              {/* Contact Info */}
              <div className="mt-4 pt-4 border-t border-gray-700">
                <p className="text-gray-400 text-xs text-center">
                  Tai lähetä sähköpostia: <a href="mailto:info@runningclubwasa.fi" className="text-primary hover:text-primary-light">info@runningclubwasa.fi</a>
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
