'use client'

import { useState, useEffect, useRef } from 'react'

export default function FlowerShop() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; char: string; delay: number }>>([])
  const [writingIndex, setWritingIndex] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const writingText = "Цветы - это музыка земли"

  useEffect(() => {
    const chars = '🌸🌺🌼🌻🌷🌹💐🏵️'.split('')
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      char: chars[Math.floor(Math.random() * chars.length)],
      delay: Math.random() * 5
    }))
    setParticles(newParticles)

    const interval = setInterval(() => {
      setWritingIndex(prev => (prev < writingText.length ? prev + 1 : prev))
    }, 150)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const flowers = [
    { name: 'Розы', price: '299₽', color: 'rose', emoji: '🌹', desc: 'Классика романтики' },
    { name: 'Тюльпаны', price: '199₽', color: 'pink', emoji: '🌷', desc: 'Весенняя нежность' },
    { name: 'Пионы', price: '399₽', color: 'purple', emoji: '🌸', desc: 'Роскошь и элегантность' },
    { name: 'Подсолнухи', price: '249₽', color: 'yellow', emoji: '🌻', desc: 'Солнечное настроение' },
    { name: 'Лилии', price: '349₽', color: 'orange', emoji: '🏵️', desc: 'Изысканная красота' },
    { name: 'Орхидеи', price: '499₽', color: 'indigo', emoji: '🌺', desc: 'Экзотическое совершенство' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 relative overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-pink-300/20 via-purple-300/20 to-blue-300/20 animate-pulse" 
           style={{ 
             background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(236, 72, 153, 0.3), transparent 50%)` 
           }} 
      />

      {/* Particle Text Effect */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="absolute text-2xl opacity-30 animate-bounce"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: '3s'
            }}
          >
            {particle.char}
          </div>
        ))}
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="container mx-auto px-4 py-6">
          <nav className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg">
            <div className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              🌸 FloraArt
            </div>
            <ul className="flex gap-6 text-sm sm:text-base">
              <li><a href="#catalog" className="hover:text-pink-600 transition-colors font-medium">Каталог</a></li>
              <li><a href="#about" className="hover:text-pink-600 transition-colors font-medium">О нас</a></li>
              <li><a href="#contact" className="hover:text-pink-600 transition-colors font-medium">Контакты</a></li>
            </ul>
          </nav>
        </header>

        {/* Hero Section with Hand Writing Text */}
        <section className="container mx-auto px-4 py-12 sm:py-20">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold mb-6 text-gray-800">
              Цветочная
              <span className="block bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                Симфония
              </span>
            </h1>
            
            {/* Hand Writing Text Effect */}
            <div className="min-h-[80px] mb-8">
              <p 
                className="text-2xl sm:text-4xl font-handwriting text-purple-700"
                style={{
                  fontFamily: 'cursive',
                  fontStyle: 'italic',
                  letterSpacing: '0.05em'
                }}
              >
                {writingText.slice(0, writingIndex)}
                <span className="inline-block w-1 h-8 bg-purple-700 ml-1 animate-pulse" 
                      style={{ opacity: writingIndex < writingText.length ? 1 : 0 }} 
                />
              </p>
            </div>

            <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
              Создаём букеты, которые говорят больше, чем слова.<br />
              Свежие цветы с доставкой по городу за 2 часа.
            </p>
            
            <button className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300">
              Заказать букет 💐
            </button>
          </div>
        </section>

        {/* Catalog Section */}
        <section id="catalog" className="container mx-auto px-4 py-12">
          <h2 className="text-3xl sm:text-5xl font-bold text-center mb-12 text-gray-800">
            Наша коллекция
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {flowers.map((flower, index) => (
              <div
                key={index}
                className="group bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2"
              >
                <div className="text-7xl mb-4 text-center group-hover:scale-110 transition-transform duration-300">
                  {flower.emoji}
                </div>
                <h3 className="text-2xl font-bold mb-2 text-gray-800">{flower.name}</h3>
                <p className="text-gray-600 mb-4">{flower.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-pink-600">{flower.price}</span>
                  <button className={`bg-gradient-to-r from-${flower.color}-400 to-${flower.color}-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all`}>
                    Купить
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="container mx-auto px-4 py-12 sm:py-20">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 sm:p-12 shadow-xl max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center text-gray-800">
              Почему выбирают нас? 🌺
            </h2>
            <div className="grid sm:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="text-5xl mb-4">🚚</div>
                <h3 className="font-bold text-xl mb-2">Быстрая доставка</h3>
                <p className="text-gray-600">Доставим за 2 часа в любую точку города</p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4">🌿</div>
                <h3 className="font-bold text-xl mb-2">Свежесть</h3>
                <p className="text-gray-600">Только свежие цветы от проверенных поставщиков</p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4">💝</div>
                <h3 className="font-bold text-xl mb-2">Индивидуальный подход</h3>
                <p className="text-gray-600">Создадим букет специально для вас</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="container mx-auto px-4 py-12 sm:py-20">
          <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-3xl p-8 sm:p-12 text-white text-center shadow-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Готовы сделать заказ?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Свяжитесь с нами прямо сейчас!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="tel:+79001234567" className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all hover:scale-105">
                📞 +7 (900) 123-45-67
              </a>
              <a href="mailto:hello@floraart.ru" className="bg-white/20 backdrop-blur-sm px-8 py-4 rounded-full font-semibold hover:bg-white/30 transition-all">
                ✉️ hello@floraart.ru
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="container mx-auto px-4 py-8 text-center text-gray-600">
          <p className="text-sm">
            © 2024 FloraArt. Все права защищены. Сделано с 💖 и любовью к цветам
          </p>
        </footer>
      </div>
    </div>
  )
}