import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { usuarioApi } from '../lib/api';
import HeaderSimple from '../components/HeaderSimple';
import './Login.css';

export default function Perfil() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmSenha, setConfirmSenha] = useState('');
  const { user, logout } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    setNome(user.nome || '');
    setEmail(user.email || '');
  }, [user, navigate]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    
    if (!nome || !email) {
      alert('Nome e email são obrigatórios!');
      return;
    }

    if (senha && senha !== confirmSenha) {
      alert('Senhas não coincidem!');
      return;
    }

    try {
      const dados = { nome, email };
      if (senha) dados.senha = senha;
      
      const response = await usuarioApi.atualizar(user.id, dados);
      if (response.data.success) {
        alert('Perfil atualizado com sucesso!');
        setSenha('');
        setConfirmSenha('');
      }
    } catch (error) {
      alert('Erro ao atualizar perfil: ' + (error.response?.data?.message || error.message));
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Tem certeza que deseja deletar sua conta? Esta ação não pode ser desfeita.')) {
      try {
        const response = await usuarioApi.deletar(user.id);
        if (response.data.success) {
          alert('Conta deletada com sucesso!');
          logout();
          navigate('/');
        }
      } catch (error) {
        alert('Erro ao deletar conta: ' + (error.response?.data?.message || error.message));
      }
    }
  };

  if (!user) return null;

  return (
    <div className="perfil-page">
      <HeaderSimple />
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 120px)', padding: '20px' }}>
        <main className="login-container">
        <h1>Meu Perfil</h1>
        <form onSubmit={handleUpdate}>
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
              placeholder="Nova senha (deixe vazio para manter)"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />
          </label>
          <label className="input-label">
            <i className="fas fa-lock"></i>
            <input
              type="password"
              placeholder="Confirmar nova senha"
              value={confirmSenha}
              onChange={(e) => setConfirmSenha(e.target.value)}
            />
          </label>
          <button type="submit">Atualizar Perfil</button>
        </form>
        <button 
          onClick={handleDelete}
          style={{
            backgroundColor: '#dc3545',
            marginTop: '10px',
            width: '100%',
            padding: '12px',
            border: 'none',
            borderRadius: '5px',
            color: 'white',
            cursor: 'pointer'
          }}
        >
          Deletar Conta
        </button>
        </main>
      </div>
    </div>
  );
}