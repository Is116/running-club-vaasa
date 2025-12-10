'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { Facebook, Instagram, Menu, X } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'Etusivu', href: '/' },
    { label: 'Valmentajat', href: '/valmentajat' },
    { label: 'Juoksukoulun info', href: '/info' },
    { label: 'Ilmoittaudu', href: '/ilmoittaudu' },
  ]

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-dark/95 backdrop-blur-md shadow-2xl border-b border-gray-800' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Main navigation */}
        <div className="flex items-center justify-between py-4 lg:py-6">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 z-10">
            <Image
              src="https://static.wixstatic.com/media/7270f4_10f20bf59ff447689dd2221cf7f57490~mv2.png/v1/fill/w_359,h_72,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/7270f4_10f20bf59ff447689dd2221cf7f57490~mv2.png"
              alt="Running Club Wasa"
              width={220}
              height={44}
              priority
              className="brightness-0 invert"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-white hover:text-primary font-semibold text-lg transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </nav>

          {/* Social Icons + CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <a 
              href="https://www.facebook.com/juoksukoulu/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform text-white hover:text-primary"
              aria-label="Facebook"
            >
              <Facebook size={24} />
            </a>
            <a 
              href="https://www.instagram.com/running_club_wasa/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform text-white hover:text-primary"
              aria-label="Instagram"
            >
              <Instagram size={24} />
            </a>
            <Link
              href="/ilmoittaudu"
              className="bg-gradient-primary text-white font-bold px-6 py-2.5 rounded-full hover:scale-105 transition-transform shadow-lg"
            >
              Ilmoittaudu
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors text-white"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden pb-4 space-y-2 bg-dark-lighter rounded-lg p-4 border border-gray-800">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block py-3 px-4 text-white hover:bg-primary/20 hover:text-primary rounded-lg transition-all font-semibold"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex gap-4 pt-4 px-4 border-t border-gray-800">
              <a 
                href="https://www.facebook.com/juoksukoulu/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform text-white hover:text-primary"
                aria-label="Facebook"
              >
                <Facebook size={28} />
              </a>
              <a 
                href="https://www.instagram.com/running_club_wasa/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform text-white hover:text-primary"
                aria-label="Instagram"
              >
                <Instagram size={28} />
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
