# 🥗 Daily Diet API - Node.js Pure

Uma API robusta para controle de dieta utilizando **apenas módulos nativos do Node.js**, explorando Streams, Buffers e Regex para roteamento avançado.

## 📋 Características

- ✅ **Sem dependências externas** - Usa apenas módulos nativos do Node.js
- 📡 **API RESTful** - Endpoints bem definidos para gerenciar refeições
- 🔐 **Middleware de Segurança** - Validação de sessão para rotas protegidas
- 📊 **Cálculo de Métricas** - Estatísticas automáticas de dieta
- 🔄 **Streams & Buffers** - Processamento eficiente de dados
- 🎯 **Roteamento com Regex** - Sistema robusto de roteamento

## 🚀 Início Rápido

### Pré-requisitos

- Node.js 18+ instalado

### Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/daily-diet-api.git
cd daily-diet-api

# Instale as dependências (neste caso, apenas configuração)
npm install

# Inicie o servidor em modo watch
npm run dev
```

O servidor estará rodando em `http://localhost:3333`

## 📚 Documentação das Rotas

### 1. Criar Refeição
**POST** `/meals`

```json
{
  "name": "Salada de Frango",
  "description": "Salada com peito de frango grelhado",
  "is_Diet": true
}
```

**Resposta:** `201 Created`

---

### 2. Listar Refeições
**GET** `/meals`

**Parâmetros Query:**
- `search` (opcional) - Filtra refeições por nome

**Exemplo:**
```
GET /meals?search=salada
```

**Resposta:**
```json
[
  {
    "id": "uuid",
    "name": "Salada de Frango",
    "description": "Salada com peito de frango grelhado",
    "is_Diet": true,
    "created_at": "2025-12-29T10:30:00.000Z"
  }
]
```

---

### 3. Obter Refeição Específica
**GET** `/meals/:id`

**Resposta:**
```json
{
  "id": "uuid",
  "name": "Salada de Frango",
  "description": "Salada com peito de frango grelhado",
  "is_Diet": true,
  "created_at": "2025-12-29T10:30:00.000Z"
}
```

---

### 4. Métricas da Dieta
**GET** `/meals/metrics`

**Resposta:**
```json
{
  "totalMeals": 10,
  "mealsInDiet": 7,
  "mealsOutDiet": 3,
  "bestSequence": 5
}
```

**Explicação:**
- `totalMeals` - Total de refeições registradas
- `mealsInDiet` - Refeições dentro da dieta
- `mealsOutDiet` - Refeições fora da dieta
- `bestSequence` - Melhor sequência de refeições na dieta

---

## 🧪 Testando com Insomnia

### Passo 1: Criar uma Refeição

```
POST http://localhost:3333/meals
Content-Type: application/json

{
  "name": "Ovo com Salada",
  "description": "2 ovos fritos com salada verde",
  "is_Diet": true
}
```

**Resultado:** Status `201 Created`

---

### Passo 2: Listar Todas as Refeições

```
GET http://localhost:3333/meals
```

**Resultado:**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Ovo com Salada",
    "description": "2 ovos fritos com salada verde",
    "is_Diet": true,
    "created_at": "2025-12-29T10:45:30.123Z"
  }
]
```

---

### Passo 3: Obter Métricas

```
GET http://localhost:3333/meals/metrics
```

**Resultado:**
```json
{
  "totalMeals": 1,
  "mealsInDiet": 1,
  "mealsOutDiet": 0,
  "bestSequence": 1
}
```

---

## 🏗️ Arquitetura do Projeto

```
daily-diet-api/
├── src/
│   ├── server.js              # Servidor principal com roteamento
│   ├── routes.js              # Definição de rotas e handlers
│   ├── database.js            # Banco de dados em JSON
│   ├── middlewares/
│   │   └── check-session-id-exists.js  # Validação de sessão
│   └── utils/
│       ├── build-route-path.js         # Builder de rotas com Regex
│       └── extract-query-params.js     # Extrator de query strings
├── db.json                    # Banco de dados (criado automaticamente)
├── package.json               # Configuração do projeto
└── README.md                  # Este arquivo
```

---

## 🔧 Tecnologias Utilizadas

| Recurso | Descrição |
|---------|-----------|
| **Streams** | Processamento eficiente de dados HTTP |
| **Buffers** | Manipulação de chunks de requisição |
| **Regex** | Roteamento dinâmico de URLs |
| **JSON** | Persistência de dados |
| **crypto** | Geração de UUIDs únicos |

---

## 📝 Exemplos Completos

### Criar Várias Refeições

```bash
# Refeição 1 - Na dieta ✅
curl -X POST http://localhost:3333/meals \
  -H "Content-Type: application/json" \
  -d '{"name":"Café da Manhã","description":"Aveia com frutas","is_Diet":true}'

# Refeição 2 - Fora da dieta ❌
curl -X POST http://localhost:3333/meals \
  -H "Content-Type: application/json" \
  -d '{"name":"Pizza","description":"Pizza de queijo","is_Diet":false}'

# Refeição 3 - Na dieta ✅
curl -X POST http://localhost:3333/meals \
  -H "Content-Type: application/json" \
  -d '{"name":"Almoço","description":"Frango com arroz integral","is_Diet":true}'
```

### Buscar Refeição por Nome

```bash
curl "http://localhost:3333/meals?search=Café"
```

### Obter Métricas Finais

```bash
curl http://localhost:3333/meals/metrics
```

---

## 🔐 Segurança

- ✅ Validação de sessão em rotas protegidas
- ✅ Validação de campos obrigatórios
- ✅ Tratamento de erros adequado
- ✅ IDs únicos com UUID v4

---

## 📦 Scripts Disponíveis

```json
{
  "dev": "node --watch src/server.js"
}
```

Execute com:
```bash
npm run dev
```

---

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## 📄 Licença

Este projeto está sob a licença ISC.

---

## 👨‍💻 Autor

Desenvolvido com ❤️ como uma exploração profunda dos módulos nativos do Node.js.

---

## 🎓 O Que Você Aprenderá

- Como construir APIs sem frameworks
- Uso avançado de Streams e Buffers
- Roteamento dinâmico com Regex
- Manipulação de requisições HTTP puras
- Persistência de dados em JSON
- Middlewares de autenticação

---

**Divirta-se testando! 🚀**
