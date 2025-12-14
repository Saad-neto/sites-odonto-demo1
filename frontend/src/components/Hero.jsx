import { useInView } from 'react-intersection-observer'
import { FaWhatsapp } from 'react-icons/fa'

const Hero = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-pink/20 via-primary-purple/20 to-primary-lavender/30 pt-20"
    >
      {/* Background Blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-64 h-64 bg-primary-pink/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary-purple/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div
        ref={ref}
        className={`container-custom relative z-10 transition-all duration-1000 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center md:text-left order-2 md:order-1">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="text-primary-purple">Os seus filhos</span>
              <br />
              <span className="text-primary-pink">merecem o</span>
              <br />
              <span className="text-gray-800">melhor sorriso</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-xl">
              Cuidado especializado e humanizado para a saúde bucal do seu bem mais precioso
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="https://wa.me/5500000000000?text=Olá! Gostaria de agendar uma consulta"
                className="btn-primary inline-flex items-center justify-center gap-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp className="text-2xl" />
                Agendar Consulta
              </a>
              <a
                href="#sobre"
                className="bg-white text-primary-purple font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg inline-flex items-center justify-center"
              >
                Saiba Mais
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 max-w-xl">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary-pink">500+</div>
                <div className="text-sm text-gray-600 mt-1">Crianças Atendidas</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary-purple">10+</div>
                <div className="text-sm text-gray-600 mt-1">Anos de Experiência</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary-green">100%</div>
                <div className="text-sm text-gray-600 mt-1">Satisfação</div>
              </div>
            </div>
          </div>

          {/* Right Content - Image/Logo */}
          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative">
              {/* Decorative circle */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-pink/40 to-primary-purple/40 rounded-full blur-2xl animate-pulse"></div>

              {/* Logo/Icon placeholder - você pode substituir por uma imagem real */}
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-md">
                <div className="text-center">
                  <div className="text-6xl md:text-8xl mb-4">🦷</div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-2">
                    <span className="text-primary-pink">Aline Lira</span>
                  </h2>
                  <p className="text-xl md:text-2xl text-primary-purple font-semibold">
                    Odontopediatra
                  </p>
                  <div className="mt-6 flex items-center justify-center gap-2">
                    <div className="w-12 h-1 bg-primary-pink rounded-full"></div>
                    <div className="w-12 h-1 bg-primary-purple rounded-full"></div>
                    <div className="w-12 h-1 bg-primary-green rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg className="w-full h-24 md:h-32" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}

export default Hero
