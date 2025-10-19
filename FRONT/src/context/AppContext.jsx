/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-case-declarations */
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useReducer, useEffect } from 'react';
import { api } from '../lib/api';

const AppContext = createContext();

const initialState = {
  user: null,
  carrinho: [],
  favoritos: [],
  isLoggedIn: false,
  searchResults: [],
  searchTerm: ''
};

function appReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.payload, isLoggedIn: true };

    case 'LOGOUT':
      return { ...state, user: null, isLoggedIn: false, carrinho: [], favoritos: [] };

    case 'SET_CART':
      return { ...state, carrinho: action.payload };

    case 'ADD_TO_CART':
      const existingItem = state.carrinho.find(item => item.produto.id === action.payload.produto.id);
      if (existingItem) {
        return {
          ...state,
          carrinho: state.carrinho.map(item =>
            item.produto.id === action.payload.produto.id
              ? { ...item, quantidade: item.quantidade + 1 }
              : item
          )
        };
      }
      return { ...state, carrinho: [...state.carrinho, action.payload] };

    case 'REMOVE_FROM_CART':
      return { ...state, carrinho: state.carrinho.filter(item => item.produto?.id !== action.payload) };

    case 'CLEAR_CART':
      return { ...state, carrinho: [] };

    case 'TOGGLE_FAVORITE':
      const isFavorite = state.favoritos.some(item => item.produto?.id === action.payload.id);
      return {
        ...state,
        favoritos: isFavorite
        ? state.favoritos.filter(item => item.produto?.id !== action.payload.id)
        : [...state.favoritos, { produto: action.payload }]
    };

    case 'LOAD_FROM_STORAGE':
      return { ...state, ...action.payload };

    case 'SET_SEARCH_RESULTS':
      return { ...state, searchResults: action.payload.results, searchTerm: action.payload.term };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);



  const loadPersistentLogin = async () => {
    const userId = localStorage.getItem('userId');
    const userEmail = localStorage.getItem('userEmail');

    if (userId && userEmail) {
      try {
        const response = await api.get(`/usuarios/${userId}`);
        if (response.data) {
          dispatch({ type: 'LOGIN', payload: response.data });
        } else {
          logout();
        }
      } catch (error) {
        console.error('Falha ao carregar login persistente', error);
        logout();
      }
    }
  };

  useEffect(() => {
    loadPersistentLogin();
  }, []);

  const login = async (email, senha) => {
    try {
      const response = await api.post('/usuarios/login', { email, senha });
      if (response.data.success) {
        const { usuario } = response.data;
        dispatch({ type: 'LOGIN', payload: usuario });
        localStorage.setItem('userId', usuario.id);
        localStorage.setItem('userEmail', usuario.email);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Erro no login:', error.response?.data?.message || error.message);
      return false;
    }
  };

  const cadastro = async (nome, email, senha) => {
    try {
      const response = await api.post('/usuarios/cadastro', { nome, email, senha });
      if (response.data.success) {
        const { usuario } = response.data;
        return true;
      }
      return false;
    } catch (error) {
      console.error('Erro no cadastro:', error.response?.data?.message || error.message);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('userEmail');
    dispatch({ type: 'LOGOUT' });
  };

  const addToCart = produto => {
    dispatch({ type: 'ADD_TO_CART', payload: { produto, quantidade: 1 } });
  }


  const removeFromCart = produto => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: produto.id });
  };

  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const addFavorite = produto => {
    dispatch({ type: 'TOGGLE_FAVORITE', payload: produto });
  };

  const removeFavorite = produto => {
    dispatch({ type: 'TOGGLE_FAVORITE', payload: produto });
  };

  const toggleFavorite = produto => {
    const isFavorite = state.favoritos.some(item => item.id === produto.id);
    if (isFavorite) removeFavorite(produto);
    else addFavorite(produto);
  };

  const searchProducts = (term, category = 'Todas as categorias') => {
    // Simulação de busca - pode ser implementada com API real
    const results = [];
    dispatch({ type: 'SET_SEARCH_RESULTS', payload: { results, term } });
    return results;
  };

  const value = {
    ...state,
    login,
    cadastro,
    logout,
    addToCart,
    removeFromCart,
    clearCart,
    toggleFavorite,
    addFavorite,
    removeFavorite,
    searchProducts
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp deve ser usado dentro de AppProvider');
  return context;
};
