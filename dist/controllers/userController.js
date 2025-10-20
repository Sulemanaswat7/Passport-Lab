"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserById = exports.getUserByEmailIdAndPassword = void 0;
const userModel_1 = require("../models/userModel");
const getUserByEmailIdAndPassword = (email, password) => {
    const user = userModel_1.userModel.findOne(email);
    if (user && user.password === password)
        return user;
    return null;
};
exports.getUserByEmailIdAndPassword = getUserByEmailIdAndPassword;
const getUserById = (id) => {
    const user = userModel_1.userModel.findById(id);
    return user !== null && user !== void 0 ? user : null;
};
exports.getUserById = getUserById;
