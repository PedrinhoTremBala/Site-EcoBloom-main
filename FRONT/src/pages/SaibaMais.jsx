import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import './SaibaMais.css';

export default function SaibaMais() {
  const [produto, setProduto] = useState(null);
  const { addToCart, toggleFavorite, favoritos } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    const produtoSalvo = localStorage.getItem('produtoAtual');
    if (produtoSalvo) {
      setProduto(JSON.parse(produtoSalvo));
    } else {
      navigate('/');
    }
  }, [navigate]);

  if (!produto) {
    return <div>Carregando...</div>;
  }

  const isFavorite = favoritos.some(fav => fav.produto?.id === produto.id);

  const handleAddToCart = () => {
    addToCart(produto);
    alert(`"${produto.nome}" adicionado ao carrinho!`);
  };

  const handleToggleFavorite = () => {
    toggleFavorite(produto);
  };

  const handleComprar = () => {
    navigate('/pagamento');
  };

  return (
    <div className="saiba-mais-page">
      <Header />
      
      <main className="product-details container">
        <header className="page-header">
          <h1>Detalhes do Produto</h1>
        </header>

        <div className="product-detail-grid">
          <div className="product-image">
            <img src={produto.imagem} alt={produto.nome} />
          </div>
          
          <div className="product-info">
            <h2>{produto.nome}</h2>
            <div className="price-section">
              <span className="current-price">R$ {parseFloat(produto.preco).toFixed(2).replace('.', ',')}</span>
              {produto.oldpreco && (
                <span className="old-price">R$ {parseFloat(produto.oldpreco).toFixed(2).replace('.', ',')}</span>
              )}
              {produto.desconto && (
                <span className="discount-badge">{produto.desconto} OFF</span>
              )}
            </div>
            
            <div className="product-description">
              <h3>Descrição</h3>
              <p>{produto.descricao}</p>
            </div>

            <div className="product-features">
              <h3>Características</h3>
              <ul>
                <li>100% Natural e Vegano</li>
                <li>Não testado em animais</li>
                <li>Embalagem sustentável</li>
                <li>Livre de parabenos</li>
                <li>Dermatologicamente testado</li>
              </ul>
            </div>

            <div className="product-actions">
              <button 
                className="btn-small"
                onClick={handleAddToCart}
              >
                Adicionar ao Carrinho
              </button>
              
              <button 
                className="btn-small"
                onClick={handleComprar}
              >
                Comprar Agora
              </button>
              
              <button 
                className={`btn-favorite ${isFavorite ? 'favorito' : ''}`}
                onClick={handleToggleFavorite}
              >
                <span className="heart">{isFavorite ? '❤️' : '🤍'}</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
