import Image from 'next/image'
import Link from 'next/link'
import { Facebook, Instagram, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  const footerLinks = [
    { label: 'Etusivu', href: '/' },
    { label: 'Valmentajat', href: '/valmentajat' },
    { label: 'Juoksukoulun Info', href: '/info' },
    { label: 'Ilmoittaudu', href: '/ilmoittaudu' },
  ]

  return (
    <footer className="bg-dark-lighter border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <Image
              src="https://static.wixstatic.com/media/7270f4_10f20bf59ff447689dd2221cf7f57490~mv2.png/v1/fill/w_359,h_72,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/7270f4_10f20bf59ff447689dd2221cf7f57490~mv2.png"
              alt="Running Club Wasa"
              width={250}
              height={50}
              className="brightness-0 invert mb-6"
            />
            <p className="text-gray-400 max-w-md mb-6">
              Monipuolista juoksuharjoittelua Vaasan keskusta-alueen läheisyydessä ammattitaitoisten valmentajien ohjauksessa.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.facebook.com/juoksukoulu/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-dark-card p-3 rounded-lg hover:bg-primary transition-colors text-white"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
              <a 
                href="https://www.instagram.com/running_club_wasa/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-dark-card p-3 rounded-lg hover:bg-primary transition-colors text-white"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-display font-bold text-lg mb-4">Pikalinkit</h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-display font-bold text-lg mb-4">Yhteystiedot</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-2">
                <Mail className="text-primary mt-1" size={20} />
                <a href="mailto:info@runningclubwasa.fi" className="hover:text-primary transition-colors">
                  info@runningclubwasa.fi
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="text-primary mt-1" size={20} />
                <span>Vaasa, Suomi</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Running Club Wasa. Kaikki oikeudet pidätetään.
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <Link href="/info" className="hover:text-primary transition-colors">
                Tietosuoja
              </Link>
              <Link href="/info" className="hover:text-primary transition-colors">
                Käyttöehdot
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
