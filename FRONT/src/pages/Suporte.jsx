import { useState } from 'react';
import { Link } from 'react-router-dom';
import HeaderSimple from '../components/HeaderSimple';
import './Suporte.css';

export default function Suporte() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    assunto: '',
    mensagem: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    setFormData({ nome: '', email: '', assunto: '', mensagem: '' });
  };

  return (
    <div className="suporte-page">
      <HeaderSimple />
      
      <div className="container">
        <header className="page-header">
          <h1>Central de Suporte</h1>
          <p>Estamos aqui para ajudar você</p>
        </header>

        <div className="suporte-content">
          <div className="contact-info">
            <h2>Entre em Contato</h2>
            <div className="contact-item">
              <h3>Telefone</h3>
              <p>(11) 9999-9999</p>
            </div>
            <div className="contact-item">
              <h3>Email</h3>
              <p>suporte@ecobloom.com</p>
            </div>
            <div className="contact-item">
              <h3>Horário de Atendimento</h3>
              <p>Segunda a Sexta: 8h às 18h</p>
              <p>Sábado: 8h às 14h</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Envie sua Mensagem</h2>
            
            <div className="form-group">
              <label htmlFor="nome">Nome Completo</label>
              <input
                type="text"
                id="nome"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="assunto">Assunto</label>
              <select
                id="assunto"
                name="assunto"
                value={formData.assunto}
                onChange={handleChange}
                required
              >
                <option value="">Selecione um assunto</option>
                <option value="duvida">Dúvida sobre produto</option>
                <option value="pedido">Problema com pedido</option>
                <option value="entrega">Questão de entrega</option>
                <option value="pagamento">Problema de pagamento</option>
                <option value="outro">Outro</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="mensagem">Mensagem</label>
              <textarea
                id="mensagem"
                name="mensagem"
                rows="5"
                value={formData.mensagem}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn-primary">
              Enviar Mensagem
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}