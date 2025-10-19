-- Script SQL atualizado para o sistema de usuários EcoBloom

-- 1. Criar o banco de dados se não existir
IF DB_ID('SistemaUsuarios') IS NULL
BEGIN
    CREATE DATABASE SistemaUsuarios;
    PRINT 'Banco de dados "SistemaUsuarios" criado.';
END
ELSE
BEGIN
    PRINT 'Banco de dados "SistemaUsuarios" já existe.';
END
GO

-- 2. Usar o banco de dados
USE SistemaUsuarios;
GO

-- 3. Verificar se a tabela já existe e remover se necessário
IF OBJECT_ID('Usuarios', 'U') IS NOT NULL
BEGIN
    DROP TABLE Usuarios;
    PRINT 'Tabela "Usuarios" removida.';
END
GO

-- 4. Criar a tabela de usuários atualizada
CREATE TABLE Usuarios (
    Id BIGINT IDENTITY(1,1) PRIMARY KEY,
    Nome NVARCHAR(100) NOT NULL,
    Email NVARCHAR(150) NOT NULL UNIQUE,
    Senha NVARCHAR(255) NOT NULL,
    DataCriacao DATETIME2 DEFAULT GETDATE(),
    DataAtualizacao DATETIME2 DEFAULT GETDATE()
);
PRINT 'Tabela "Usuarios" criada com sucesso.';
GO

-- 5. Inserir usuários de teste
INSERT INTO Usuarios (Nome, Email, Senha)
VALUES 
    ('João Silva', 'joao@example.com', 'senha123'),
    ('Maria Oliveira', 'maria@example.com', 'senha456'),
    ('Carlos Lima', 'carlos@example.com', 'senha789'),
    ('Ana Souza', 'ana@example.com', 'minhasenha'),
    ('Admin EcoBloom', 'admin@ecobloom.com', 'admin123');
PRINT 'Usuários de teste inseridos com sucesso.';
GO

-- 6. Verificar os dados inseridos
SELECT Id, Nome, Email, DataCriacao FROM Usuarios;
GO

-- 7. Criar índices para melhor performance
CREATE INDEX IX_Usuarios_Email ON Usuarios(Email);
PRINT 'Índice criado para Email.';
GO

PRINT 'Configuração do banco de dados concluída com sucesso!';