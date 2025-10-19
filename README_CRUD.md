# EcoBloom - Sistema CRUD de Usuários

## Configuração do Backend (Spring Boot)

### 1. Configuração do Banco de Dados
- Execute o script `BACK/banco_atualizado.sql` no SQL Server Management Studio
- Certifique-se de que o SQL Server está rodando na porta padrão (1433)
- Usuário: `sa`
- Senha: `@ITB123456`

### 2. Executar o Backend
```bash
cd BACK
mvn spring-boot:run
```
O servidor estará disponível em: `http://localhost:8080`

### 3. Endpoints da API

#### Usuários
- `GET /api/usuarios` - Listar todos os usuários
- `GET /api/usuarios/{id}` - Buscar usuário por ID
- `POST /api/usuarios/cadastro` - Cadastrar novo usuário
- `POST /api/usuarios/login` - Fazer login
- `PUT /api/usuarios/{id}` - Atualizar usuário
- `DELETE /api/usuarios/{id}` - Deletar usuário

#### Exemplo de Cadastro
```json
POST /api/usuarios/cadastro
{
  "nome": "João Silva",
  "email": "joao@example.com",
  "senha": "minhasenha"
}
```

#### Exemplo de Login
```json
POST /api/usuarios/login
{
  "email": "joao@example.com",
  "senha": "minhasenha"
}
```

## Configuração do Frontend (React)

### 1. Instalar Dependências
```bash
cd FRONT
npm install
```

### 2. Executar o Frontend
```bash
npm run dev
```
O frontend estará disponível em: `http://localhost:5173`

## Funcionalidades Implementadas

### Backend
- ✅ Entity Usuario com JPA
- ✅ Repository com Spring Data JPA
- ✅ Service com lógica de negócio
- ✅ Controller REST com CRUD completo
- ✅ Conexão com SQL Server
- ✅ Validações de email único
- ✅ CORS configurado para o frontend

### Frontend
- ✅ Página de Login
- ✅ Página de Cadastro (com campo nome)
- ✅ Página de Perfil (editar/deletar)
- ✅ Integração com API do backend
- ✅ Context para gerenciamento de estado
- ✅ Rotas protegidas
- ✅ Menu com link para perfil

## Estrutura do Projeto

```
BACK/
├── src/main/java/com/itb/inf2fm/eco/
│   ├── entity/Usuario.java
│   ├── repository/UsuarioRepository.java
│   ├── service/UsuarioService.java
│   ├── controller/UsuarioController.java
│   └── EcoApplication.java
├── src/main/resources/
│   └── application.properties
└── pom.xml

FRONT/
├── src/
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Cadastro.jsx
│   │   └── Perfil.jsx
│   ├── context/AppContext.jsx
│   ├── lib/api.ts
│   └── App.jsx
└── package.json
```

## Como Testar

1. Execute o banco de dados SQL Server
2. Execute o backend Spring Boot
3. Execute o frontend React
4. Acesse `http://localhost:5173`
5. Cadastre um novo usuário
6. Faça login
7. Acesse "Meu Perfil" no menu
8. Teste editar e deletar usuário

## Usuários de Teste

- Email: `joao@example.com` | Senha: `senha123`
- Email: `maria@example.com` | Senha: `senha456`
- Email: `admin@ecobloom.com` | Senha: `admin123`