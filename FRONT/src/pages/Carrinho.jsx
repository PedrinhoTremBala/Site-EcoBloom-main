import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useEffect, useState } from 'react'
import './Carrinho.css'

export default function Carrinho() {
  const { carrinho, removeFromCart, loadUserCart } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    const carregarCarrinho = async () => {
      setCarregando(true)
      const userId = localStorage.getItem('userId')
      const token = localStorage.getItem('authToken')

      if (userId && token) {
        await loadUserCart(userId, token)
      }

      setCarregando(false)
    }

    carregarCarrinho()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key])

  const calcularTotal = () => {
    return carrinho
      .reduce((total, item) => {
        const preco = parseFloat(item.produto.preco)
        return total + preco * item.quantidade
      }, 0)
      .toFixed(2)
      .replace('.', ',')
  }

  const handleFinalizarCompra = () => {
    if (carrinho.length === 0) {
      alert('Seu carrinho está vazio!')
      return
    }
    navigate('/pagamento')
  }

  if (carregando) {
    return <div className="loading">Carregando carrinho...</div>
  }

  return (
    <div className="carrinho-page">
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="brand-link">
            <img src="/img/logo1.png" alt="EcoBloom" className="brand-logo" />
            <div className="brand-text">
              <h1>EcoBloom</h1>
              <small>Produtos naturais & sustentáveis</small>
            </div>
          </Link>
        </div>
      </header>

      <main className="cart-container container">
        <header className="page-header">
          <h2>Meu Carrinho</h2>
        </header>

        {carrinho.length === 0 ? (
          <div className="empty-cart">
            <p>Seu carrinho está vazio</p>
            <Link to="/" className="btn-primary">
              Continuar Comprando
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {carrinho.map((item, index) => (
                <div key={index} className="cart-item">
                  <img src={item.produto.imagem} alt={item.produto.nome} />
                  <div className="item-info">
                    <h4>{item.produto.nome}</h4>
                    <p className="item-price">
                      R$ {item.produto.preco.toFixed(2).replace('.', ',')}
                    </p>
                    <p className="item-qty">Quantidade: {item.quantidade}</p>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.produto)}
                  >
                    Remover
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="total">
                <strong>Total: R$ {calcularTotal()}</strong>
              </div>
              <button
                className="btn-primary checkout-btn"
                onClick={handleFinalizarCompra}
              >
                Finalizar Compra
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
