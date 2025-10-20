import express from "express";
import expressLayouts from "express-ejs-layouts";
import session from "express-session";
import path from "path";
import dotenv from "dotenv";
import flash from "connect-flash";
dotenv.config();

import passportMiddleware from "./middleware/passportMiddleware";
import authRoute from "./routes/authRoute";
import githubRoute from "./routes/githubRoute";
import indexRoute from "./routes/indexRoute";
import adminRoute from "./routes/adminRoute";

const app = express();
const port = Number(process.env.PORT) || 8000;

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));

export const sessionStore = new session.MemoryStore();

app.use(
  session({
    secret: process.env.SESSION_SECRET || "secret",
    resave: false,
    saveUninitialized: false,
    store: sessionStore,
    cookie: {
      httpOnly: true,
      secure: false,
      maxAge: 24 * 60 * 60 * 1000,
    },
  })
);

app.use(flash());

app.use((req, res, next) => {
  res.locals.error = req.flash("error");
  next();
});


// Middleware for express
app.use(express.json());
app.use(expressLayouts);
app.use(express.urlencoded({ extended: true }));
passportMiddleware(app);

app.use((req, _res, next) => {
  console.log("User details:", req.user);
  console.log("Session id:", (req.session as any).id);
  next();
});

app.use("/", indexRoute);
app.use("/auth", authRoute);
app.use("/auth", githubRoute);
app.use("/admin", adminRoute);

app.listen(port, () => {
  console.log(`🚀 Server has started on port ${port}`);
});

