require('dotenv').config();
const express = require('express');
const { ApolloServer, gql } = require('apollo-server-express');
const morgan = require('morgan');

const app = express();

const typeDefs = gql`
  type Query {
    hello: String
  }
`;
const resolvers = {
  Query: {
    hello: () => 'Hello world!',
  },
};

app.use(morgan('dev'));

const server = new ApolloServer({
    typeDefs,
    resolvers
});

async function startServer() {
  await server.start();
  server.applyMiddleware({ app });

  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}${server.graphqlPath}`);
  });
}

startServer();