import { useInView } from 'react-intersection-observer'
import { FaUserMd, FaHeart, FaBaby } from 'react-icons/fa'

const About = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="sobre" className="section-padding bg-white relative overflow-hidden">
      <div className="container-custom">
        <div
          ref={ref}
          className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Left - Image */}
          <div className="relative flex justify-center">
            {/* Pink blob background */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-80 h-80 bg-gradient-to-br from-primary-pink/40 to-primary-purple/40 rounded-full blur-3xl"></div>
            </div>

            {/* Image placeholder - substituir por imagem real da dra */}
            <div className="relative z-10 w-72 h-72 md:w-96 md:h-96 bg-gradient-to-br from-primary-pink/20 to-primary-purple/20 rounded-full flex items-center justify-center shadow-2xl">
              <div className="text-9xl">👩‍⚕️</div>
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <div className="inline-block mb-4">
              <span className="text-primary-pink font-semibold text-lg">Sobre Mim</span>
              <div className="h-1 w-20 bg-primary-pink rounded-full mt-1"></div>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-800 leading-tight">
              Meu nome é <span className="text-primary-pink">Aline</span>, sou{' '}
              <span className="text-primary-purple">odontopediatra</span> e também sou{' '}
              <span className="text-primary-green">mamãe</span>
            </h2>

            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                Como mãe, entendo perfeitamente a preocupação e o cuidado que os pais têm com seus filhos.
                Por isso, meu objetivo é oferecer um atendimento humanizado, acolhedor e especializado.
              </p>

              <p>
                Com mais de 10 anos de experiência em odontopediatria, dedico-me a tornar cada visita
                ao dentista uma experiência positiva e educativa para as crianças.
              </p>

              <p className="font-semibold text-primary-purple">
                Cada sorriso é único e merece um cuidado especial!
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="flex flex-col items-center text-center p-4 bg-gradient-to-br from-primary-pink/10 to-transparent rounded-xl">
                <div className="w-14 h-14 bg-primary-pink rounded-full flex items-center justify-center mb-3 shadow-lg">
                  <FaUserMd className="text-2xl text-white" />
                </div>
                <p className="font-semibold text-gray-800">Especialista</p>
              </div>

              <div className="flex flex-col items-center text-center p-4 bg-gradient-to-br from-primary-purple/10 to-transparent rounded-xl">
                <div className="w-14 h-14 bg-primary-purple rounded-full flex items-center justify-center mb-3 shadow-lg">
                  <FaHeart className="text-2xl text-white" />
                </div>
                <p className="font-semibold text-gray-800">Humanizado</p>
              </div>

              <div className="flex flex-col items-center text-center p-4 bg-gradient-to-br from-primary-green/10 to-transparent rounded-xl">
                <div className="w-14 h-14 bg-primary-green rounded-full flex items-center justify-center mb-3 shadow-lg">
                  <FaBaby className="text-2xl text-white" />
                </div>
                <p className="font-semibold text-gray-800">Mãe & Dentista</p>
              </div>
            </div>

            <div className="mt-8">
              <a href="#contato" className="btn-primary inline-block">
                Agende sua Consulta
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
