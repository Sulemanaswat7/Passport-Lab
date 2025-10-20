"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userModel = exports.database = void 0;
const database = [
    { id: 1, name: "Jimmy Smith", email: "jimmy123@gmail.com", password: "jimmy123!", role: "admin" },
    { id: 2, name: "Johnny Doe", email: "johnny123@gmail.com", password: "johnny123!", role: "user" },
    { id: 3, name: "Jonathan Chen", email: "jonathan123@gmail.com", password: "jonathan123!", role: "user" }
];
exports.database = database;
const userModel = {
    findOne: (email) => database.find((u) => u.email === email),
    findById: (id) => database.find((u) => u.id === id),
    findByGithubId: (githubId) => database.find((u) => u.githubId === githubId),
    insert: (user) => {
        const id = Date.now();
        const newUser = { id, ...user };
        database.push(newUser);
        return newUser;
    },
    all: () => database
};
exports.userModel = userModel;
