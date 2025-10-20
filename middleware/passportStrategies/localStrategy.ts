import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { getUserByEmailIdAndPassword, getUserById } from "../../controllers/userController";
import { PassportStrategy } from "../../interfaces";
import type { User } from "../../models/userModel";

const localStrategy = new LocalStrategy(
  { usernameField: "email", passwordField: "password" },
  (email, password, done) => {
    const user = getUserByEmailIdAndPassword(email, password);
    if (user) return done(null, user);
    return done(null, false, { message: "Invalid email or password." });
  }
);

passport.serializeUser((user, done) => {
  done(null, (user as User).id);
});

passport.deserializeUser((id: number, done) => {
  const user = getUserById(id);
  if (user) return done(null, user);
  return done(new Error("User not found"));
});

const passportLocalStrategy: PassportStrategy = {
  name: "local",
  strategy: localStrategy,
};

export default passportLocalStrategy;

