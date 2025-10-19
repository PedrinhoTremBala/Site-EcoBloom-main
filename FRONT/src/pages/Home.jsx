import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import { api } from '../lib/api'
import './Home.css'

export default function Home() {
  const [produtos, setProdutos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: 'PRODUTOS NATURAIS, VOCÊ SÓ ENCONTRA AQUI, NA ECOBLOOM',
      subtitle: 'Descontos exclusivos, preços acessíveis e parcelamento em até 6x.',
      image: '/img/compras.png',
    },
    {
      title: 'NOSSOS PRODUTOS SÃO TOTALMENTE VEGANOS',
      subtitle: 'Nossos produtos não são testados em animais',
      image: '/img/coelho.png',
    },
    {
      title: 'Não se preocupe com o meio ambiente, a gente se preocupa por você',
      subtitle: 'Nossas embalagens são naturais e recicláveis',
      image: '/img/planeta.png',
    },
  ]

  useEffect(() => {
    const fetchProdutos = async () => {
      try {
        // Dados mock temporários até o backend estar funcionando
        const mockData = [
          { id: 1, nome: "Shampoo Natural", descricao: "Shampoo 100% natural para todos os tipos de cabelo", preco: 29.90, imagem: "/img/shampoo.jpg", categoria: "Cabelo" },
          { id: 2, nome: "Sabonete Artesanal", descricao: "Sabonete artesanal com óleos essenciais", preco: 15.90, imagem: "/img/sabonete.jpg", categoria: "Corpo" },
          { id: 3, nome: "Creme Hidratante", descricao: "Creme hidratante natural para pele seca", preco: 35.90, imagem: "/img/creme.jpg", categoria: "Rosto" },
          { id: 4, nome: "Protetor Solar", descricao: "Protetor solar natural FPS 60", preco: 45.90, imagem: "/img/solar.jpg", categoria: "Rosto" },
          { id: 5, nome: "Desodorante Natural", descricao: "Desodorante sem alumínio", preco: 22.90, imagem: "/img/desodorante.jpg", categoria: "Corpo" },
          { id: 6, nome: "Óleo de Coco", descricao: "Óleo de coco puro para cabelo e pele", preco: 28.90, imagem: "/img/coco.jpg", categoria: "Multiuso" },
          { id: 7, nome: "Máscara Facial", descricao: "Máscara facial purificante", preco: 32.90, imagem: "/img/mascara.jpg", categoria: "Rosto" },
          { id: 8, nome: "Batom Natural", descricao: "Batom com ingredientes naturais", preco: 25.90, imagem: "/img/batom.jpg", categoria: "Maquiagem" }
        ]
        setProdutos(mockData)
      } catch (err) {
        console.error('Erro ao carregar produtos:', err)
        setError('Erro ao carregar produtos')
      } finally {
        setLoading(false)
      }
    }

    fetchProdutos()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [slides.length])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)

  if (loading) return <p className="loading">Carregando produtos...</p>
  if (error) return <p className="error">{error}</p>

  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-carousel">
            {slides.map((slide, index) => (
              <div key={index} className={`slide ${index === currentSlide ? 'active' : ''}`}>
                <div className="slide-left">
                  <h2>{slide.title}</h2>
                  <p>{slide.subtitle}</p>
                  <div className="hero-cta">
                    <a href="#ofertas" className="btn-outline">
                      Ver Ofertas
                    </a>
                    <a href="#mais" className="btn-outline">
                      Ver Mais Vendidos
                    </a>
                  </div>
                </div>
                <div className="slide-right">
                  <img src={slide.image} alt="Banner" />
                </div>
              </div>
            ))}
            <button className="carousel-btn prev" onClick={prevSlide}>
              ‹
            </button>
            <button className="carousel-btn next" onClick={nextSlide}>
              ›
            </button>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="container features-grid">
          <div className="feature">
            <img src="/img/motoboy.png" alt="motoboy" width="150px" />
            <h4>Nosso frete é rápido</h4>
            <p>Garantia até 7 dias</p>
          </div>
          <div className="feature">
            <img src="/img/formas.png" alt="" width="200px" height="120" />
            <h4>Diversas formas de pagamento</h4>
            <p>Parcelamos nossos produtos até 6x</p>
          </div>
          <div className="feature">
            <img src="/img/star.png" alt="" width="160px" height="150px" />
            <h4>Gostou? Não Gostou? Avalie-nos</h4>
            <p>Precisamos da sua opinião para sempre trazer o melhor</p>
          </div>
          <div className="feature">
            <img src="/img/comprando.png" alt="" width="120px" />
            <h4>A partir de 5 compras na nossa loja</h4>
            <p>A sua próxima compra é com frete grátis</p>
          </div>
        </div>
      </section>

      {/* OFERTAS */}
      <section id="ofertas" className="ofertas container">
        <header className="section-header">
          <h3>Ofertas do Dia</h3>
        </header>
        <div className="product-row">
          {produtos.slice(0, 4).map((produto, index) => (
            <ProductCard key={index} produto={produto} />
          ))}
        </div>
      </section>

      {/* MAIS VENDIDOS */}
      <section id="mais" className="mais-vendidos container">
        <header className="section-header">
          <h1>Mais Vendidos</h1>
        </header>
        <div className="grid-products">
          {produtos.slice(4).map((produto, index) => (
            <ProductCard key={index + 4} produto={produto} />
          ))}
        </div>
      </section>

      {/* DESTAQUES */}
      <section id="novos" className="destaques container">
        <header className="section-header">
          <h3>Destaques dos nossos novos produtos</h3>
        </header>
        <div className="destaques-grid">
          <div className="banner-small">
            <img src="/img/esfoliante.jpg" alt="Esfoliante" />
            <div className="banner-small-txt">
              <h4>Esfoliante</h4>
              <p>
                Renove a sua pele com o frescor da natureza! Nosso esfoliante 100% natural remove
                as células mortas delicadamente.
              </p>
            </div>
          </div>
          <div className="banner-small">
            <img src="/img/aguam.jpg" alt="Água micelar" />
            <div className="banner-small-txt">
              <h4>Água micelar</h4>
              <p>Descubra o poder da limpeza suave com a nossa água micelar 100% natural.</p>
            </div>
          </div>
          <div className="banner-small">
            <img src="/img/espumab.webp" alt="Espuma de barbear" />
            <div className="banner-small-txt">
              <h4>Espuma de barbear</h4>
              <p>
                Transforme seu ritual de barbear em um momento de cuidado com a nossa espuma 100%
                natural.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="perguntas" className="faq container">
        <header className="section-header">
          <h3>Perguntas frequentes</h3>
        </header>
        <div className="faq-grid">
          <details>
            <summary>Posso acompanhar o rastreio do meu pedido em tempo real?</summary>
            <p>Pode, mas só disponibilizamos o rastreio no nosso aplicativo mobile.</p>
          </details>
          <details>
            <summary>Posso devolver um produto?</summary>
            <p>Sim, a política de devolução em até 7 dias úteis para todos os nossos itens.</p>
          </details>
          <details>
            <summary>Quais as formas de pagamento?</summary>
            <p>Cartão de crédito ou débito, Pix e Boleto.</p>
          </details>
          <details>
            <summary>Vocês vendem produtos sustentáveis?</summary>
            <p>Temos uma seção dedicada a produtos com certificação ecológica.</p>
          </details>
        </div>
      </section>
    </div>
  )
}
