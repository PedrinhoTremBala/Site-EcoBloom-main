import axios from "axios";

export const api = axios.create({
  baseURL: 'http://localhost:8081/api'
})

export const usuarioApi = {
  cadastrar: (dados) => api.post('/usuarios/cadastro', dados),
  login: (dados) => api.post('/usuarios/login', dados),
  buscarPorId: (id) => api.get(`/usuarios/${id}`),
  atualizar: (id, dados) => api.put(`/usuarios/${id}`, dados),
  deletar: (id) => api.delete(`/usuarios/${id}`),
  listarTodos: () => api.get('/usuarios')
};
