import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import HeaderSimple from '../components/HeaderSimple';
import './Favoritos.css';

export default function Favoritos() {
  const { favoritos, removeFavorite, addToCart } = useApp();
  const navigate = useNavigate();

  const handleAddToCart = (produto) => {
    addToCart(produto);
    alert(`"${produto.nome}" adicionado ao carrinho!`);
  };

  const handleComprar = () => {
    navigate('/pagamento');
  };

  return (
    <div className="favoritos-page">
      <HeaderSimple />

      <main className="favorites-container container">
        <header className="page-header">
          <h2>Meus Favoritos</h2>
        </header>

        {favoritos.length === 0 ? (
          <div className="empty-favorites">
            <p>Você ainda não tem produtos favoritos.</p>
            <Link to="/" className="btn-primary">
              Continuar Comprando
            </Link>
          </div>
        ) : (
          <div className="favorites-items">
            {favoritos.map((fav) => {
              const produto = fav.produto;
              return (
                <div key={fav.id} className="favorite-item">
                  <img src={produto.imagem} alt={produto.nome} />
                  <div className="item-info">
                    <h4>{produto.nome}</h4>
                    <p className="item-price">
                      R$ {parseFloat(produto.preco).toFixed(2).replace('.', ',')}
                    </p>
                    <p className="item-description">{produto.descricao}</p>
                  </div>
                  <div className="item-actions">
                    <button
                      className="btn-small"
                      onClick={() => handleAddToCart(produto)}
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
                      className="remove-btn"
                      onClick={() => {
                        removeFavorite(produto);
                        alert(`"${produto.nome}" removido dos favoritos!`);
                      }}
                    >
                      Remover dos Favoritos
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
