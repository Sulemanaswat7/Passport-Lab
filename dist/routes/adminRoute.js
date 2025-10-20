"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const checkAuth_1 = require("../middleware/checkAuth");
const app_1 = require("../app");
const router = express_1.default.Router();
router.get("/", checkAuth_1.ensureAdmin, (_req, res) => {
    app_1.sessionStore.all((err, sessions) => {
        if (err)
            return res.status(500).send("Error reading sessions");
        const list = Object.entries(sessions || {}).map(([sid, sess]) => {
            var _a, _b, _c;
            return ({
                sid,
                userId: (_b = (_a = sess === null || sess === void 0 ? void 0 : sess.passport) === null || _a === void 0 ? void 0 : _a.user) !== null && _b !== void 0 ? _b : null,
                created: new Date(((_c = sess.cookie) === null || _c === void 0 ? void 0 : _c.originalMaxAge) ? Date.now() - sess.cookie.originalMaxAge : Date.now()),
            });
        });
        res.render("admin", { sessions: list });
    });
});
router.post("/revoke/:sid", checkAuth_1.ensureAdmin, (req, res) => {
    const { sid } = req.params;
    app_1.sessionStore.destroy(sid, (err) => {
        if (err)
            return res.status(500).send("Failed to revoke session");
        res.redirect("/admin");
    });
});
exports.default = router;
