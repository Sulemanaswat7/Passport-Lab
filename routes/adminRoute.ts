import express from "express";
import { ensureAdmin } from "../middleware/checkAuth";
import { sessionStore } from "../app";

const router = express.Router();

router.get("/", ensureAdmin, (_req, res) => {
  (sessionStore as any).all((err: any, sessions: Record<string, any>) => {
    if (err) return res.status(500).send("Error reading sessions");
    const list = Object.entries(sessions || {}).map(([sid, sess]) => ({
      sid,
      userId: sess?.passport?.user ?? null,
      created: new Date(sess.cookie?.originalMaxAge ? Date.now() - sess.cookie.originalMaxAge : Date.now()),
    }));
    res.render("admin", { sessions: list });
  });
});

router.post("/revoke/:sid", ensureAdmin, (req, res) => {
  const { sid } = req.params;
  (sessionStore as any).destroy(sid, (err: any) => {
    if (err) return res.status(500).send("Failed to revoke session");
    res.redirect("/admin");
  });
});

export default router;
