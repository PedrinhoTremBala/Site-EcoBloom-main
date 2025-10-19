import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Login.css'; // Reutilizando o mesmo CSS

export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const { cadastro } = useApp();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!nome || !email || !senha) {
      alert('Preencha todos os campos!');
      return;
    }

    const success = await cadastro(nome, email, senha);
    if (success) {
      alert('Cadastro realizado com sucesso!');
      navigate('/login');
    } else {
      alert('Erro no cadastro. Tente novamente!');
    }
  };

  return (
    <div className="login-page">
      <main className="login-container">
        <h1>Cadastrar na EcoBloom</h1>
        <form onSubmit={handleSubmit}>
          <label className="input-label">
            <i className="fas fa-user"></i>
            <input
              type="text"
              placeholder="Nome completo"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </label>
          <label className="input-label">
            <i className="fas fa-envelope"></i>
            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label className="input-label">
            <i className="fas fa-lock"></i>
            <input
              type="password"
              placeholder="Senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </label>
          <button type="submit">Cadastrar</button>
        </form>
        <p className="signup-text">
          Já tem conta? <Link to="/login">Faça login</Link>
        </p>
      </main>
    </div>
  );
}