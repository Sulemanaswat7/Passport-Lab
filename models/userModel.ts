export interface User {
  id: number;
  name: string;
  email: string;
  password?: string;
  role: "user" | "admin";
  githubId?: string;
  githubAvatarUrl?: string;
}

const database: User[] = [
  { id: 1, name: "Jimmy Smith", email: "jimmy123@gmail.com", password: "jimmy123!", role: "admin" },
  { id: 2, name: "Johnny Doe", email: "johnny123@gmail.com", password: "johnny123!", role: "user" },
  { id: 3, name: "Jonathan Chen", email: "jonathan123@gmail.com", password: "jonathan123!", role: "user" }
];

const userModel = {
  findOne: (email: string): User | undefined =>
    database.find((u) => u.email === email),

  findById: (id: number): User | undefined =>
    database.find((u) => u.id === id),

  findByGithubId: (githubId: string): User | undefined =>
    database.find((u) => u.githubId === githubId),

  insert: (user: Omit<User, "id">): User => {
    const id = Date.now();
    const newUser: User = { id, ...user };
    database.push(newUser);
    return newUser;
  },

  all: (): User[] => database
};

export { database, userModel };


