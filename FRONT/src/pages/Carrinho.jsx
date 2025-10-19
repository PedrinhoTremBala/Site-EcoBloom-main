import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useEffect, useState } from 'react'
import HeaderSimple from '../components/HeaderSimple'
import './Carrinho.css'

export default function Carrinho() {
  const { carrinho, removeFromCart } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    setCarregando(false)
  }, [])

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
      <HeaderSimple />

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
              {carrinho.map((item) => (
                <div key={item.produto.id} className="cart-item">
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
