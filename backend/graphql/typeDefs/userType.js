export default `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
    role: String
  }

  type Query {
    users: [User]
    user(id: ID!): User
  }

  type Mutation {
    createUser(name: String!, email: String!, password: String!): User
  }
`;
