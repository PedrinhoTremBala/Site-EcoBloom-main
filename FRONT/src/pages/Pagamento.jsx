import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Pagamento.css';

export default function Pagamento() {
  const { carrinho, clearCart } = useApp();
  const navigate = useNavigate();
  const [formaPagamento, setFormaPagamento] = useState('cartao');
  const [dadosCartao, setDadosCartao] = useState({
    numero: '',
    nome: '',
    validade: '',
    cvv: '',
    parcelas: '1'
  });
  const [dadosEntrega, setDadosEntrega] = useState({
    nome: '',
    email: '',
    telefone: '',
    cep: '',
    endereco: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    estado: ''
  });
  const [processando, setProcessando] = useState(false);

const calcularTotal = () => {
  return carrinho.reduce((total, item) => {
    const precoStr = item.produto?.preco || "0";
    const preco = parseFloat(
      precoStr.toString().replace('R$ ', '').replace(',', '.')
    );
    return total + (preco * (item.quantidade || 1));
  }, 0);
};


const calcularParcela = (parcelas) => {
  const total = calcularTotal() || 0;
  parcelas = parseInt(parcelas, 10) || 1;
  if (parcelas <= 0) return "0,00";
  return (total / parcelas).toFixed(2).replace('.', ',');
};



  const handleSubmit = async (e) => {
    e.preventDefault();
    setProcessando(true);
    
    // Simular processamento
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    clearCart();
    setProcessando(false);
    alert('Pagamento processado com sucesso! Você receberá um email de confirmação.');
    navigate('/');
  };

  const formatarCartao = (valor) => {
    return valor.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
  };

  const formatarValidade = (valor) => {
    return valor.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
  };

  const formatarCEP = (valor) => {
    return valor.replace(/\D/g, '').replace(/(\d{5})(\d)/, '$1-$2');
  };

  return (
    <div className="pagamento-page">
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="brand-link">
            <img src="/img/logo1.png" alt="EcoBloom" className="brand-logo" />
            <div className="brand-text">
              <h1>EcoBloom</h1>
              <small>Produtos naturais & sustentáveis</small>
            </div>
          </Link>
          <div className="checkout-steps">
            <span className="step completed">Carrinho</span>
            <span className="step active">Pagamento</span>
            <span className="step">Confirmação</span>
          </div>
        </div>
      </header>

      <main className="pagamento-container container">
        <div className="pagamento-grid">
          <div className="pagamento-form">
            <h2>Finalizar Compra</h2>
            
            <form onSubmit={handleSubmit}>
              {/* Dados de Entrega */}
              <section className="form-section">
                <h3>Dados de Entrega</h3>
                <div className="form-grid">
                  <input
                    type="text"
                    placeholder="Nome completo"
                    value={dadosEntrega.nome}
                    onChange={(e) => setDadosEntrega({...dadosEntrega, nome: e.target.value})}
                    required
                  />
                  <input
                    type="email"
                    placeholder="E-mail"
                    value={dadosEntrega.email}
                    onChange={(e) => setDadosEntrega({...dadosEntrega, email: e.target.value})}
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Telefone"
                    value={dadosEntrega.telefone}
                    onChange={(e) => setDadosEntrega({...dadosEntrega, telefone: e.target.value})}
                    required
                  />
                  <input
                    type="text"
                    placeholder="CEP"
                    value={dadosEntrega.cep}
                    onChange={(e) => setDadosEntrega({...dadosEntrega, cep: formatarCEP(e.target.value)})}
                    maxLength="9"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Endereço"
                    value={dadosEntrega.endereco}
                    onChange={(e) => setDadosEntrega({...dadosEntrega, endereco: e.target.value})}
                    className="full-width"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Número"
                    value={dadosEntrega.numero}
                    onChange={(e) => setDadosEntrega({...dadosEntrega, numero: e.target.value})}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Complemento"
                    value={dadosEntrega.complemento}
                    onChange={(e) => setDadosEntrega({...dadosEntrega, complemento: e.target.value})}
                  />
                  <input
                    type="text"
                    placeholder="Bairro"
                    value={dadosEntrega.bairro}
                    onChange={(e) => setDadosEntrega({...dadosEntrega, bairro: e.target.value})}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Cidade"
                    value={dadosEntrega.cidade}
                    onChange={(e) => setDadosEntrega({...dadosEntrega, cidade: e.target.value})}
                    required
                  />
                  <select
                    value={dadosEntrega.estado}
                    onChange={(e) => setDadosEntrega({...dadosEntrega, estado: e.target.value})}
                    required
                  >
                    <option value="">Estado</option>
                    <option value="SP">São Paulo</option>
                    <option value="RJ">Rio de Janeiro</option>
                    <option value="MG">Minas Gerais</option>
                    <option value="RS">Rio Grande do Sul</option>
                    <option value="PR">Paraná</option>
                    <option value="SC">Santa Catarina</option>
                  </select>
                </div>
              </section>

              {/* Forma de Pagamento */}
              <section className="form-section">
                <h3>Forma de Pagamento</h3>
                <div className="payment-methods">
                  <label className={`payment-method ${formaPagamento === 'cartao' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      value="cartao"
                      checked={formaPagamento === 'cartao'}
                      onChange={(e) => setFormaPagamento(e.target.value)}
                    />
                    <img src="/img/cartao.png" alt="Cartão" />
                    <span>Cartão de Crédito</span>
                  </label>
                  <label className={`payment-method ${formaPagamento === 'pix' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      value="pix"
                      checked={formaPagamento === 'pix'}
                      onChange={(e) => setFormaPagamento(e.target.value)}
                    />
                    <img src="/img/pix.png" alt="PIX" />
                    <span>PIX</span>
                  </label>
                  <label className={`payment-method ${formaPagamento === 'boleto' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      value="boleto"
                      checked={formaPagamento === 'boleto'}
                      onChange={(e) => setFormaPagamento(e.target.value)}
                    />
                    <img src="/img/boleto.png" alt="Boleto" />
                    <span>Boleto</span>
                  </label>
                </div>

                {formaPagamento === 'cartao' && (
                  <div className="cartao-form">
                    <input
                      type="text"
                      placeholder="Número do cartão"
                      value={dadosCartao.numero}
                      onChange={(e) => setDadosCartao({...dadosCartao, numero: formatarCartao(e.target.value)})}
                      maxLength="19"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Nome no cartão"
                      value={dadosCartao.nome}
                      onChange={(e) => setDadosCartao({...dadosCartao, nome: e.target.value.toUpperCase()})}
                      required
                    />
                    <div className="cartao-row">
                      <input
                        type="text"
                        placeholder="MM/AA"
                        value={dadosCartao.validade}
                        onChange={(e) => setDadosCartao({...dadosCartao, validade: formatarValidade(e.target.value)})}
                        maxLength="5"
                        required
                      />
                      <input
                        type="text"
                        placeholder="CVV"
                        value={dadosCartao.cvv}
                        onChange={(e) => setDadosCartao({...dadosCartao, cvv: e.target.value.replace(/\D/g, '')})}
                        maxLength="4"
                        required
                      />
                    </div>
                    <select
                       value={dadosCartao.parcelas}
                       onChange={(e) => setDadosCartao({ ...dadosCartao, parcelas: e.target.value })}
                    >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n}x de R$ {calcularParcela(n)} sem juros
                        </option>
                        ))}
                     </select>
                  </div>
                )}

                {formaPagamento === 'pix' && (
                  <div className="pix-info">
                    <p>Pagamento instantâneo</p>
                    <p>Sem taxas adicionais</p>
                    <p>Aprovação imediata</p>
                  </div>
                )}

                {formaPagamento === 'boleto' && (
                  <div className="boleto-info">
                    <p>Vencimento em 3 dias úteis</p>
                    <p>Prazo para pagamento</p>
                    <p>Enviado por email</p>
                  </div>
                )}
              </section>

              <button 
                type="submit" 
                className="btn-primary finalizar-btn"
                disabled={processando}
              >
                {processando ? (
                  <>
                    <div className="spinner"></div>
                    Processando...
                  </>
                ) : (
                  <>
                    Finalizar Compra - R$ {calcularTotal().toFixed(2).replace('.', ',')}
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="resumo-pedido">
            <h3>Resumo do Pedido</h3>
            <div className="itens-resumo">
              {carrinho.map((item, index) => (
                <div key={index} className="item-resumo">
                  <img src={item.produto?.imagem} alt={item.produto?.nome} />
                  <div className="item-info">
                    <h4>{item.produto?.nome}</h4>
                    <p>Qtd: {item.quantidade}</p>
                    <span className="preco">R$ {parseFloat(item.produto?.preco).toFixed(2).replace('.', ',')}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="totais">
              <div className="linha-total">
                <span>Subtotal:</span>
                <span>R$ {calcularTotal().toFixed(2).replace('.', ',')}</span>
              </div>
              <div className="linha-total">
                <span>Frete:</span>
                <span className="gratis">Grátis</span>
              </div>
              <div className="linha-total total-final">
                <span>Total:</span>
                <span>R$ {calcularTotal().toFixed(2).replace('.', ',')}</span>
              </div>
            </div>

            <div className="garantias">
              <div className="garantia">
                <span></span>
                <p>Pagamento 100% seguro</p>
              </div>
              <div className="garantia">
                <span></span>
                <p>Entrega garantida</p>
              </div>
              <div className="garantia">
                <span></span>
                <p>7 dias para troca</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}