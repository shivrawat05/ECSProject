import { UserService } from "../services/userService.js";

export const UserController = {
  async getAllUsers(req, res, next) {
    try {
      const users = await UserService.getAllUsers();
      res.status(200).json(users);
    } catch (error) {
      next(error);
    }
  },

  async getUserById(req, res, next) {
    try {
      const userId = parseInt(req.params.id);
      const user = await UserService.getUserById(userId);
      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  },

  async createUser(req, res, next) {
    try {
      const user = await UserService.createUser(req.body);
      res.status(201).json(user);
    } catch (error) {
      next(error);
    }
  },

  async updateUser(req, res, next) {
    try {
      const userId = parseInt(req.params.id);
      const user = await UserService.updateUser(userId, req.body);
      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  },

  async deleteUser(req, res, next) {
    try {
      const userId = parseInt(req.params.id);
      const result = await UserService.deleteUser(userId);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  },
};
