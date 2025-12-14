import { useInView } from 'react-intersection-observer'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'

const FAQ = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const testimonials = [
    {
      name: 'Maria Silva',
      rating: 5,
      text: 'A Dra. Aline é maravilhosa! Minha filha tinha muito medo de dentista e agora ela adora ir às consultas. O consultório é lindo e super acolhedor.',
      date: 'Há 2 semanas',
    },
    {
      name: 'João Santos',
      rating: 5,
      text: 'Profissional excepcional! Muito atenciosa e cuidadosa com as crianças. Explica tudo para os pais e deixa as crianças super à vontade. Recomendo muito!',
      date: 'Há 1 mês',
    },
    {
      name: 'Ana Paula',
      rating: 5,
      text: 'Melhor odontopediatra da região! Meu filho teve uma cárie e a Dra. Aline tratou com tanto carinho que ele nem chorou. Estamos muito satisfeitos!',
      date: 'Há 3 semanas',
    },
    {
      name: 'Carlos Oliveira',
      rating: 5,
      text: 'Excelente profissional! Como pai de primeira viagem, estava muito preocupado com a primeira consulta do meu filho. A Dra. Aline nos tranquilizou e foi super atenciosa.',
      date: 'Há 1 semana',
    },
    {
      name: 'Juliana Costa',
      rating: 5,
      text: 'Consultório lindo e a Dra. é muito competente! Além de ser mãe, ela entende perfeitamente as preocupações dos pais. Virou nossa dentista de confiança!',
      date: 'Há 2 meses',
    },
    {
      name: 'Roberto Ferreira',
      rating: 5,
      text: 'Atendimento impecável! A Dra. Aline conquistou a confiança das nossas gêmeas logo na primeira consulta. Ambiente super agradável e colorido!',
      date: 'Há 3 semanas',
    },
  ]

  return (
    <section id="depoimentos" className="section-padding bg-white">
      <div className="container-custom">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-block mb-4">
              <span className="text-primary-pink font-semibold text-lg">Depoimentos</span>
              <div className="h-1 w-20 bg-primary-pink rounded-full mt-1 mx-auto"></div>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
              O que os <span className="text-primary-purple">pais</span> têm a{' '}
              <span className="text-primary-pink">dizer?</span>
            </h2>

            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A confiança dos pais e o sorriso das crianças são nossa maior recompensa
            </p>
          </div>

          {/* Google Rating Summary */}
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-primary-pink/10 to-primary-purple/10 rounded-2xl px-8 py-6 shadow-lg">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar key={star} className="text-yellow-400 text-2xl" />
                ))}
              </div>
              <div className="text-left">
                <div className="text-3xl font-bold text-gray-800">5.0</div>
                <div className="text-sm text-gray-600">Avaliação no Google</div>
              </div>
            </div>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Quote Icon */}
                <div className="flex justify-between items-start mb-4">
                  <FaQuoteLeft className="text-3xl text-primary-pink/30" />
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400 text-sm" />
                    ))}
                  </div>
                </div>

                {/* Text */}
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {testimonial.text}
                </p>

                {/* Author */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div>
                    <p className="font-semibold text-gray-800">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.date}</p>
                  </div>
                  <div className="text-2xl">👤</div>
                </div>
              </div>
            ))}
          </div>

          {/* Google Reviews CTA */}
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">Veja todas as avaliações no Google</p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Aline+Lira+Odontopediatra"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-primary-purple font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg border-2 border-primary-purple"
            >
              <FaStar className="text-yellow-400" />
              Ver no Google Reviews
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ
