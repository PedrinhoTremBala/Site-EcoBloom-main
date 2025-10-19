import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import './Pesquisa.css';

export default function Pesquisa() {
  const location = useLocation();
  const { searchResults, searchTerm } = useApp();
  const [resultados, setResultados] = useState([]);

  useEffect(() => {
    setResultados(searchResults);
  }, [searchResults]);

  return (
    <div className="pesquisa-page">
      <Header />
      
      <main className="pesquisa-container container">
        <header className="page-header">
          <h2>Resultados da Pesquisa</h2>
          {searchTerm && (
            <p>Você pesquisou por: "{searchTerm}"</p>
          )}
        </header>

        {resultados.length === 0 ? (
          <div className="no-results">
            <p>Nenhum produto encontrado para sua pesquisa.</p>
            <Link to="/" className="btn-primary">
              Voltar para a Página Inicial
            </Link>
          </div>
        ) : (
          <>
            <p className="results-count">
              Encontrados {resultados.length} produto(s)
            </p>
            <div className="results-grid">
              {resultados.map((produto, index) => (
                <ProductCard key={index} produto={produto} />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}