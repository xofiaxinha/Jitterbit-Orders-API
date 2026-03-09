# API de Pedidos

Este projeto é uma API REST para gerenciamento de pedidos e itens, feito para o desafio da Jitterbit, construída com Node.js, Express e Prisma.

## Endpoints

- **Criar um novo pedido**
  - `POST /order`
- **Obter dados de um pedido**
  - `GET /order/:orderId`
- **Listar todos os pedidos**
  - `GET /order/list`
- **Atualizar um pedido**
  - `PUT /order/:orderId`
- **Deletar um pedido**
  - `DELETE /order/:orderId`

## Estrutura das tabelas

### Order

- orderId (string, chave primária)
- value (float)
- creationDate (datetime)

### Item

- id (int, chave primária)
- productId (string)
- quantity (int)
- price (float)
- orderId (string, chave estrangeira)

## Como executar

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Configure o arquivo `.env` com a string de conexão do banco PostgreSQL.
3. Execute as migrações Prisma:
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```
4. Inicie o servidor:
   ```bash
   npm run dev
   ```

## Exemplos de requisição

### Criar pedido

```json
{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 10000,
  "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
  "items": [
    {
      "idItem": "2434",
      "quantidadeItem": 1,
      "valorItem": 1000
    }
  ]
}
```

## Observações

- Certifique-se de que o banco de dados PostgreSQL está rodando e acessível.
- Os endpoints retornam respostas em JSON.
