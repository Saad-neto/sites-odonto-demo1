import { useInView } from 'react-intersection-observer'
import { FaMapMarkerAlt, FaPhone, FaWhatsapp, FaInstagram, FaClock } from 'react-icons/fa'

const Contact = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const contactInfo = [
    {
      icon: FaPhone,
      title: 'Telefone',
      info: '(00) 0000-0000',
      link: 'tel:+5500000000000',
      color: 'text-primary-purple',
    },
    {
      icon: FaWhatsapp,
      title: 'WhatsApp',
      info: '(00) 00000-0000',
      link: 'https://wa.me/5500000000000',
      color: 'text-primary-green',
    },
    {
      icon: FaInstagram,
      title: 'Instagram',
      info: '@dralineliratodonto',
      link: 'https://instagram.com/dralineliratodonto',
      color: 'text-primary-pink',
    },
  ]

  const scheduleInfo = [
    { day: 'Segunda a Sexta', hours: '08:00 - 18:00' },
    { day: 'Sábado', hours: '08:00 - 12:00' },
    { day: 'Domingo', hours: 'Fechado' },
  ]

  return (
    <section id="contato" className="section-padding bg-gradient-to-br from-gray-50 to-white">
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
              <span className="text-primary-purple font-semibold text-lg">Entre em Contato</span>
              <div className="h-1 w-20 bg-primary-purple rounded-full mt-1 mx-auto"></div>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
              Agende sua <span className="text-primary-pink">consulta</span>
            </h2>

            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Estamos prontos para cuidar do sorriso do seu filho com todo carinho e profissionalismo
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left - Contact Cards */}
            <div className="space-y-6">
              {/* Contact Methods */}
              {contactInfo.map((contact, index) => (
                <a
                  key={index}
                  href={contact.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 group"
                >
                  <div className={`w-14 h-14 ${contact.color} bg-gradient-to-br from-current/10 to-transparent rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform`}>
                    <contact.icon />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">{contact.title}</p>
                    <p className="font-semibold text-gray-800 text-lg">{contact.info}</p>
                  </div>
                </a>
              ))}

              {/* Schedule */}
              <div className="bg-gradient-to-br from-primary-purple to-primary-lavender rounded-2xl p-6 shadow-lg text-white">
                <div className="flex items-center gap-3 mb-4">
                  <FaClock className="text-3xl" />
                  <h3 className="text-xl font-bold">Horário de Atendimento</h3>
                </div>
                <div className="space-y-3">
                  {scheduleInfo.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="font-medium">{schedule.day}</span>
                      <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                        {schedule.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Address */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-primary-pink/10 rounded-xl flex items-center justify-center text-2xl text-primary-pink flex-shrink-0">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Endereço</p>
                    <p className="font-semibold text-gray-800 text-lg mb-1">
                      Rua Exemplo, 123 - Centro
                    </p>
                    <p className="text-gray-600">Cidade - Estado, 00000-000</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Google Maps */}
            <div className="h-full min-h-[500px]">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden h-full border border-gray-100">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3675.2962794896756!2d-43.1728871!3d-22.9068467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x997f58a6a00a9d%3A0x3f251d85272f76f7!2sRio%20de%20Janeiro%2C%20RJ!5e0!3m2!1spt-BR!2sbr!4v1234567890123!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '500px' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização da Clínica"
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-12 text-center bg-gradient-to-r from-primary-pink to-primary-purple rounded-3xl p-8 md:p-12 text-white shadow-2xl">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Pronto para garantir o melhor sorriso para seu filho?
            </h3>
            <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
              Entre em contato agora e agende uma consulta. Estamos ansiosos para receber você e seu pequeno!
            </p>
            <a
              href="https://wa.me/5500000000000?text=Olá! Gostaria de agendar uma consulta"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-primary-purple font-semibold px-8 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg transform hover:scale-105"
            >
              <FaWhatsapp className="text-2xl" />
              Agendar pelo WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
