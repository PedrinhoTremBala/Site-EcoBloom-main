import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import './ProductCard.css';

export default function ProductCard({ produto }) {
  const { addToCart, toggleFavorite, favoritos } = useApp();
  const navigate = useNavigate();

  const isFavorite = favoritos.some(fav => fav.produto?.id === produto.id);

  const handleAddToCart = () => {
    addToCart(produto);
    alert(`"${produto.nome}" adicionado ao carrinho!`);
  };

  const handleToggleFavorite = () => {
    toggleFavorite(produto);
  };

  const handleSaibaMais = () => {
    localStorage.setItem('produtoAtual', JSON.stringify(produto));
    navigate('/saibamais');
  };

const handleComprar = async () => {
    await addToCart(produto)
    navigate('/pagamento')
};



  return (
    <article className="product-card" data-discount={produto.desconto}>
      <div className="product-img">
        <img src={produto.imagem} alt={produto.nome} />
      </div>
      <div className="product-body">
        <h4 className="product-title">{produto.nome}</h4>
        <p className="product-price">
          R$ {parseFloat(produto.preco).toFixed(2).replace('.', ',')}
          {produto.oldpreco && (
            <span className="old-price">{produto.oldpreco}</span>
          )}
        </p>

        <p className="product-info">{produto.descricao}</p>
        <div className="btn-group">
          <button className="btn-small" onClick={handleAddToCart}>
            Carrinho
          </button>
          <button className="btn-small" onClick={handleSaibaMais}>
            Ver Mais
          </button>
        </div>
        <div className="btn-group">
          <button className="btn-small" onClick={handleComprar}>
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
    </article>
  );
}
