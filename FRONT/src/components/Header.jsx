import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Header.css';

export default function Header() {
  const { isLoggedIn, logout, searchProducts } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchCategory, setSearchCategory] = useState('Todas as categorias');
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      searchProducts(searchTerm, 'Todas as categorias');
      navigate('/pesquisa');
    }
  };

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="brand-link">
            <img src="/img/logo1.png" alt="EcoBloom" className="brand-logo" />
            <div className="brand-text">
              <h1>EcoBloom</h1>
              <small>Produtos naturais & sustentáveis</small>
            </div>
          </Link>
          
          <div className="search-bar">
            <form className="search-form" onSubmit={handleSearch}>
              <input 
                type="search" 
                placeholder="Buscar produtos" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="search-btn" type="submit">🔍</button>

            </form>
          </div>
          
          <div className="header-actions">
            {!isLoggedIn ? (
              <>
                <Link className="icon-btn" to="/cadastro">Cadastrar-se</Link>
                <Link className="icon-btn" to="/login">Entrar</Link>
              </>
            ) : (
              <div className="menu-container">
                <button 
                  className="menu-btn" 
                  onClick={() => setMenuOpen(!menuOpen)}
                >
                  Menu ☰
                </button>
                {menuOpen && (
                  <div className="dropdown-menu">
                    <Link to="/perfil" onClick={() => setMenuOpen(false)}>
                      Meu Perfil
                    </Link>
                    <Link to="/favoritos" onClick={() => setMenuOpen(false)}>
                      Itens Favoritos
                    </Link>
                    <Link to="/carrinho" onClick={() => setMenuOpen(false)}>
                      Ver Carrinho
                    </Link>
                    <Link to="/suporte" onClick={() => setMenuOpen(false)}>
                      Suporte
                    </Link>
                    <button onClick={handleLogout}>
                      Sair da Conta
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>
      
      <nav className="nav-categories">
        <div className="container">
          <ul className="cats-list">
            <li><a href="#ofertas">20% De Desconto</a></li>
            <li><a href="#mais">10% De Desconto</a></li>
            <li><a href="#novos">Novos Produtos</a></li>
            <li><a href="#perguntas">Perguntas</a></li>
            <li><a href="#nos">Sobre Nós</a></li>
            <li><a href="#rod">Outros</a></li>
          </ul>
        </div>
      </nav>
    </>
  );
}