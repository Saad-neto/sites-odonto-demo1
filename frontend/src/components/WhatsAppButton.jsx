import { useState, useEffect } from 'react'
import { FaWhatsapp, FaTimes } from 'react-icons/fa'

const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setShowTooltip(true)
        setTimeout(() => setShowTooltip(false), 5000)
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [isVisible])

  const whatsappNumber = '5500000000000'
  const whatsappMessage = 'Olá! Gostaria de agendar uma consulta para meu filho.'
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <>
      {isVisible && (
        <div className="fixed bottom-6 right-6 z-40 flex items-end gap-3">
          {/* Tooltip */}
          {showTooltip && (
            <div className="bg-white rounded-2xl shadow-2xl p-4 max-w-xs animate-fade-in relative">
              <button
                onClick={() => setShowTooltip(false)}
                className="absolute -top-2 -right-2 w-6 h-6 bg-gray-800 text-white rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                aria-label="Fechar"
              >
                <FaTimes className="text-xs" />
              </button>
              <p className="text-sm text-gray-800 font-medium mb-2">
                👋 Olá! Precisa de ajuda?
              </p>
              <p className="text-xs text-gray-600">
                Clique aqui e agende uma consulta pelo WhatsApp!
              </p>
            </div>
          )}

          {/* WhatsApp Button */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-center w-16 h-16 bg-primary-green hover:bg-green-600 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 animate-float"
            aria-label="Conversar no WhatsApp"
          >
            {/* Pulse Effect */}
            <div className="absolute inset-0 bg-primary-green rounded-full animate-ping opacity-75"></div>

            {/* Icon */}
            <FaWhatsapp className="relative text-4xl text-white z-10" />

            {/* Notification Badge */}
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-pulse">
              1
            </div>
          </a>
        </div>
      )}

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </>
  )
}

export default WhatsAppButton
