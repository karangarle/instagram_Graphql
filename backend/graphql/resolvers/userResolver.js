import { User } from "../../models/index.js";

const userResolver = {
  
  // ---------------------------
  // 📌 QUERIES
  // ---------------------------
  Query: {
    users: async () => {
      return await User.findAll();
    },

    user: async (_, { id }) => {
      return await User.findByPk(id);
    },
  },

  // ---------------------------
  // 📌 MUTATIONS
  // ---------------------------
  Mutation: {
    createUser: async (_, { name, email, password }) => {
      return await User.create({ name, email, password });
    },

    updateUser: async (_, { id, name, email }) => {
      const user = await User.findByPk(id);
      if (!user) throw new Error("User not found");

      await user.update({ name, email });
      return user;
    },

    deleteUser: async (_, { id }) => {
      const user = await User.findByPk(id);
      if (!user) throw new Error("User not found");

      await user.destroy();
      return "User deleted successfully";
    }
  }
};

export default userResolver;
