import userModel from '../models/userModel.js';

const getUsers = async (req, res, next) => {
  try {
    const users = userModel.getAllUsers();
    res.json({ message: 'Get all users successfully', data: users });
  } catch (error) {
    next(error);
  }
};

const getUser = async (req, res, next) => {
  try {
    const user = userModel.getUserById(parseInt(req.params.id));
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'Get user successfully', data: user });
  } catch (error) {
    next(error);
  }
};

const createUser = async (req, res, next) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }
    const newUser = userModel.createUser({ name, email });
    res.status(201).json({ message: 'User created successfully', data: newUser });
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const updated = userModel.updateUser(parseInt(req.params.id), req.body);
    if (!updated) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User updated successfully', data: updated });
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const deleted = userModel.deleteUser(parseInt(req.params.id));
    if (!deleted) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted successfully', data: deleted });
  } catch (error) {
    next(error);
  }
};

export { getUsers, getUser, createUser, updateUser, deleteUser };