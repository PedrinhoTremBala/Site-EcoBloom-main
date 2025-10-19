import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import HeaderSimple from '../components/HeaderSimple';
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
      <HeaderSimple />
      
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
              
              <div className="detailed-description">
                {produto.id === 1 && (
                  <p>Nosso shampoo natural é formulado com extratos de plantas amazônicas e óleos essenciais puros. Rico em vitaminas A, E e complexo B, proporciona limpeza suave sem ressecar os fios. Ideal para uso diário, deixa os cabelos macios, brilhosos e com fragrância natural de ervas.</p>
                )}
                {produto.id === 2 && (
                  <p>Sabonete artesanal produzido pelo método tradicional de saponificação a frio, preservando as propriedades dos óleos naturais. Enriquecido com óleos essenciais de lavanda e tea tree, possui propriedades hidratantes e antissépticas. Sua espuma cremosa limpa delicadamente sem agredir a pele.</p>
                )}
                {produto.id === 3 && (
                  <p>Creme hidratante desenvolvido especialmente para peles secas e sensíveis. Contém manteiga de karité, óleo de jojoba e extrato de aloe vera, proporcionando hidratação profunda por até 24 horas. Sua textura leve é rapidamente absorvida, deixando a pele macia e protegida.</p>
                )}
                {produto.id === 4 && (
                  <p>Protetor solar mineral com FPS 60, formulado com óxido de zinco e dióxido de titânio. Oferece proteção de amplo espectro contra raios UVA e UVB. Resistente à água por até 80 minutos, é ideal para atividades ao ar livre. Sua fórmula natural não deixa resíduos brancos na pele.</p>
                )}
                {produto.id === 5 && (
                  <p>Desodorante natural livre de alumínio, parabenos e álcool. Formulado com bicarbonato de sódio, óleo de coco e óleos essenciais de eucalipto e menta. Proporciona proteção eficaz contra odores por até 12 horas, mantendo a pele seca e com sensação de frescor.</p>
                )}
                {produto.id === 6 && (
                  <p>Óleo de coco extra virgem, extraído a frio para preservar todos os nutrientes. Rico em ácido láurico e vitamina E, é perfeito para hidratar cabelos e pele. Pode ser usado como desmaquiante natural, hidratante corporal ou máscara capilar. Possui propriedades antimicrobianas e antioxidantes.</p>
                )}
                {produto.id === 7 && (
                  <p>Máscara facial purificante com argila verde e carvão ativado. Remove impurezas dos poros, controla a oleosidade e minimiza a aparência de poros dilatados. Enriquecida com extrato de hamamélis e óleo de melaleuca, deixa a pele limpa, equilibrada e com aspecto renovado.</p>
                )}
                {produto.id === 8 && (
                  <p>Batom cremoso formulado com ceras naturais de carnaúba e candelilla, óleos de jojoba e vitamina E. Oferece cor intensa e duradoura com acabamento hidratante. Livre de chumbo e outros metais pesados, proporciona conforto durante todo o dia sem ressecar os lábios.</p>
                )}
              </div>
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
