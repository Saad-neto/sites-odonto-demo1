import { useInView } from 'react-intersection-observer'
import { FaCheckCircle } from 'react-icons/fa'

const Care = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const benefits = [
    'Prevenção de cáries e doenças bucais',
    'Desenvolvimento saudável da dentição',
    'Criação de hábitos de higiene desde cedo',
    'Acompanhamento do crescimento bucal',
    'Orientação nutricional adequada',
    'Tratamento especializado e indolor',
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-primary-purple to-primary-lavender relative overflow-hidden">
      {/* Wave Top */}
      <div className="absolute top-0 left-0 w-full">
        <svg className="w-full h-20 md:h-32" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z" fill="white"/>
        </svg>
      </div>

      <div className="container-custom relative z-10">
        <div
          ref={ref}
          className={`text-center max-w-4xl mx-auto transition-all duration-1000 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Está na hora de cuidar do seu
            <br />
            <span className="text-primary-green">bem mais precioso!</span>
          </h2>

          <p className="text-lg md:text-xl text-white/90 mb-12 leading-relaxed">
            A saúde bucal infantil é fundamental para o desenvolvimento e bem-estar
            das crianças. Cuidar dos dentes desde cedo previne problemas futuros e
            garante sorrisos saudáveis por toda a vida.
          </p>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <FaCheckCircle className="text-primary-green text-2xl flex-shrink-0 mt-1" />
                  <p className="text-white font-medium text-left">{benefit}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12">
            <p className="text-xl md:text-2xl text-white font-semibold mb-6">
              "A primeira consulta deve acontecer assim que nasce o primeiro dentinho
              ou no máximo até o primeiro ano de vida."
            </p>
            <p className="text-white/80 text-lg">
              - Sociedade Brasileira de Odontopediatria
            </p>
          </div>
        </div>
      </div>

      {/* Wave Bottom */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg className="w-full h-20 md:h-32" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}

export default Care
