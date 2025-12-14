import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

const Gallery = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  // Placeholder images - você pode substituir por imagens reais
  const galleryItems = [
    { id: 1, emoji: '🎨', title: 'Área de Brinquedos' },
    { id: 2, emoji: '🦷', title: 'Consultório Infantil' },
    { id: 3, emoji: '🎮', title: 'Sala de Jogos' },
    { id: 4, emoji: '🎪', title: 'Espaço Colorido' },
    { id: 5, emoji: '📚', title: 'Cantinho da Leitura' },
    { id: 6, emoji: '🎭', title: 'Decoração Lúdica' },
    { id: 7, emoji: '🌈', title: 'Ambiente Alegre' },
    { id: 8, emoji: '⭐', title: 'Logo da Clínica' },
  ]

  const [selectedImage, setSelectedImage] = useState(null)

  return (
    <section id="consultorio" className="section-padding bg-gradient-to-br from-primary-lavender to-primary-purple/30 relative overflow-hidden">
      {/* Wave Top */}
      <div className="absolute top-0 left-0 w-full">
        <svg className="w-full h-20 md:h-32" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z" fill="white"/>
        </svg>
      </div>

      <div className="container-custom relative z-10">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-block mb-4">
              <span className="text-primary-purple font-semibold text-lg">Nosso Espaço</span>
              <div className="h-1 w-20 bg-primary-purple rounded-full mt-1 mx-auto"></div>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
              Veja mais sobre o meu{' '}
              <span className="text-primary-pink">consultório</span>
            </h2>

            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Um espaço pensado especialmente para deixar as crianças confortáveis e felizes
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {galleryItems.map((item, index) => (
              <div
                key={item.id}
                className="group relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer bg-white"
                onClick={() => setSelectedImage(item)}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image placeholder */}
                <div className="w-full h-full bg-gradient-to-br from-primary-pink/20 via-primary-purple/20 to-primary-lavender/20 flex items-center justify-center">
                  <div className="text-6xl md:text-7xl group-hover:scale-110 transition-transform duration-300">
                    {item.emoji}
                  </div>
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 text-white">
                    <p className="font-semibold text-sm md:text-base">{item.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Info Box */}
          <div className="mt-12 bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 text-center shadow-xl">
            <h3 className="text-2xl md:text-3xl font-bold text-primary-purple mb-4">
              Um ambiente especial para seu filho
            </h3>
            <p className="text-gray-600 text-lg mb-6 max-w-3xl mx-auto">
              Nosso consultório foi cuidadosamente planejado para transformar a visita ao dentista
              em uma experiência divertida e tranquila. Com cores alegres, brinquedos educativos
              e um ambiente acolhedor, seu filho vai adorar!
            </p>
            <a href="#contato" className="btn-primary inline-block">
              Agende uma Visita
            </a>
          </div>
        </div>
      </div>

      {/* Modal for enlarged image */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="bg-white rounded-3xl p-8 max-w-2xl w-full">
            <div className="text-center">
              <div className="text-9xl mb-4">{selectedImage.emoji}</div>
              <h3 className="text-2xl font-bold text-gray-800">{selectedImage.title}</h3>
              <button
                onClick={() => setSelectedImage(null)}
                className="mt-6 btn-primary"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Wave Bottom */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg className="w-full h-20 md:h-32" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}

export default Gallery
