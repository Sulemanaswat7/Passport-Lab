import { userModel, User } from "../models/userModel";

const getUserByEmailIdAndPassword = (email: string, password: string): User | null => {
  const user = userModel.findOne(email);
  if (user && user.password === password) 
    return user;
  return null;
};

const getUserById = (id: number): User | null => {
  const user = userModel.findById(id);
  return user ?? null;
};

export {
  getUserByEmailIdAndPassword,
  getUserById,
};
