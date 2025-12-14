import { FaInstagram, FaFacebook, FaWhatsapp, FaHeart } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FaInstagram, link: 'https://instagram.com/dralineliratodonto', label: 'Instagram' },
    { icon: FaFacebook, link: 'https://facebook.com/dralineliratodonto', label: 'Facebook' },
    { icon: FaWhatsapp, link: 'https://wa.me/5500000000000', label: 'WhatsApp' },
  ]

  const quickLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Consultório', href: '#consultorio' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'Contato', href: '#contato' },
  ]

  return (
    <footer className="bg-gradient-to-br from-primary-purple to-primary-lavender text-white">
      <div className="container-custom py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <h3 className="text-3xl font-bold mb-2">
                <span className="text-primary-pink">Aline</span> Lira
              </h3>
              <p className="text-xl font-semibold opacity-90">Odontopediatra</p>
            </div>
            <p className="text-white/80 mb-6 max-w-md leading-relaxed">
              Cuidado especializado e humanizado para a saúde bucal infantil.
              Transformando sorrisos e criando experiências positivas.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon className="text-xl" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-white transition-colors duration-300 inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-4 h-0.5 bg-primary-pink transition-all duration-300"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-4">Contato</h4>
            <ul className="space-y-3 text-white/80">
              <li>
                <p className="font-semibold text-white mb-1">Telefone</p>
                <a href="tel:+5500000000000" className="hover:text-white transition-colors">
                  (00) 0000-0000
                </a>
              </li>
              <li>
                <p className="font-semibold text-white mb-1">WhatsApp</p>
                <a href="https://wa.me/5500000000000" className="hover:text-white transition-colors">
                  (00) 00000-0000
                </a>
              </li>
              <li>
                <p className="font-semibold text-white mb-1">Endereço</p>
                <p className="leading-relaxed">
                  Rua Exemplo, 123<br />
                  Centro - Cidade, Estado
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/80 text-sm text-center md:text-left">
              © {currentYear} Dra. Aline Lira - Odontopediatra. Todos os direitos reservados.
            </p>
            <p className="text-white/80 text-sm flex items-center gap-2">
              Feito com <FaHeart className="text-primary-pink animate-pulse" /> por{' '}
              <a
                href="https://digitalizar.space"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-primary-pink transition-colors font-semibold"
              >
                Digitalizar
              </a>
            </p>
          </div>

          {/* Additional Info */}
          <div className="mt-6 text-center">
            <p className="text-white/60 text-xs">
              CRO-XX: 00000 | Odontopediatria
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
