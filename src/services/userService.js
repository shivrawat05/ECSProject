import ERROR_MESSAGES from "../utils/errorMessages.js";
import { UserModel } from "../models/userModel.js";
import CustomError from "../utils/CustomError.js";

export const UserService = {
  async getAllUsers() {
    return UserModel.getAll();
  },

  async getUserById(userId) {
    const user = await UserModel.findById(userId);
    if (!user) {
      throw new CustomError(ERROR_MESSAGES.ITEM_NOT_FOUND, 404);
    }
    return user;
  },

  async createUser(newUser) {
    const { name } = newUser;

    // Check if user already exists
    const existingUser = await UserModel.findByName(name);
    if (existingUser) {
      throw new CustomError("User with this name already exists", 409);
    }

    const sanitizedUser = {
      name: name?.trim(),
    };

    const createdUser = await UserModel.create(sanitizedUser);
    return createdUser;
  },

  async updateUser(userId, newValues) {
    // Check if user exists
    const existingUser = await UserModel.findById(userId);
    if (!existingUser) {
      throw new CustomError(ERROR_MESSAGES.ITEM_NOT_FOUND, 404);
    }

    // Check if new name already exists for another user
    if (newValues.name) {
      const nameExists = await UserModel.findByName(newValues.name);
      if (nameExists && nameExists.id !== userId) {
        throw new CustomError("User with this name already exists", 409);
      }
    }

    const fields = Object.keys(newValues);
    const setClause = fields.map((key, index) => `${key} = $${index + 1}`);
    const values = Object.values(newValues);
    values.push(userId);

    const query = `
      UPDATE users
      SET ${setClause.join(", ")}
      WHERE id = $${values.length}
      RETURNING *;
    `;

    const updatedUser = await UserModel.update(query, values);
    return updatedUser;
  },

  async deleteUser(userId) {
    // Check if user exists
    const existingUser = await UserModel.findById(userId);
    if (!existingUser) {
      throw new CustomError(ERROR_MESSAGES.ITEM_NOT_FOUND, 404);
    }

    const rowCount = await UserModel.delete(userId);

    if (rowCount === 0) {
      throw new CustomError(ERROR_MESSAGES.INTERNAL_SERVER_ERROR, 500);
    }

    return { message: "User deleted successfully" };
  },
};
