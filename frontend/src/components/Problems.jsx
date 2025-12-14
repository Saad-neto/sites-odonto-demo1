import { useInView } from 'react-intersection-observer'
import { FaExclamationTriangle } from 'react-icons/fa'

const Problems = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const problems = [
    {
      title: 'Cárie Precoce',
      description: 'Pode causar dor intensa e comprometer o desenvolvimento dental',
      color: 'bg-red-500',
    },
    {
      title: 'Má Oclusão',
      description: 'Problemas no alinhamento podem afetar mastigação e fala',
      color: 'bg-orange-500',
    },
    {
      title: 'Gengivite Infantil',
      description: 'Inflamação das gengivas que pode evoluir para problemas sérios',
      color: 'bg-yellow-500',
    },
    {
      title: 'Traumatismos',
      description: 'Quedas e acidentes podem danificar permanentemente os dentes',
      color: 'bg-purple-500',
    },
    {
      title: 'Bruxismo',
      description: 'Ranger dos dentes pode desgastar e danificar a dentição',
      color: 'bg-blue-500',
    },
    {
      title: 'Mau Hálito',
      description: 'Pode indicar problemas bucais ou de higiene inadequada',
      color: 'bg-pink-500',
    },
  ]

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="container-custom">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <FaExclamationTriangle className="text-3xl text-orange-500" />
              <span className="text-primary-purple font-semibold text-lg">Atenção!</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-800">
              Problemas comuns resultantes da{' '}
              <span className="text-primary-pink">negligência</span> da odontopediatria
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed">
              A falta de cuidados odontológicos adequados na infância pode levar a
              diversos problemas que afetam não só a saúde bucal, mas também o
              desenvolvimento e autoestima da criança.
            </p>
          </div>

          {/* Illustration Area */}
          <div className="mb-16 flex justify-center">
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary-pink/10 to-primary-purple/10 rounded-3xl blur-3xl"></div>

              {/* Main illustration placeholder */}
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-2xl">
                <div className="text-center">
                  <div className="text-8xl mb-4">👶🦷</div>
                  <p className="text-gray-600 text-lg">
                    Ilustração: Criança com problemas dentários comuns
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Problems Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {problems.map((problem, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="flex items-start gap-4">
                  <div className={`${problem.color} w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 shadow-md`}>
                    <FaExclamationTriangle className="text-white text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-lg mb-2">
                      {problem.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {problem.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-primary-pink to-primary-purple rounded-3xl p-8 md:p-12 text-white shadow-2xl">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Não deixe esses problemas afetarem seu filho!
              </h3>
              <p className="text-lg mb-6 opacity-90">
                Agende uma consulta preventiva e garanta um sorriso saudável
              </p>
              <a
                href="#contato"
                className="bg-white text-primary-purple font-semibold px-8 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg inline-block transform hover:scale-105"
              >
                Agendar Avaliação Gratuita
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Problems
