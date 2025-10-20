"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const passport_github2_1 = require("passport-github2");
const userModel_1 = require("../../models/userModel");
const githubStrategy = new passport_github2_1.Strategy({
    clientID: process.env.GITHUB_CLIENT_ID || "",
    clientSecret: process.env.GITHUB_CLIENT_SECRET || "",
    callbackURL: process.env.GITHUB_CALLBACK_URL || "",
    passReqToCallback: true,
}, 
/* FIX ME 😭 */
async (_req, _accessToken, _refreshToken, profile, done) => {
    var _a, _b;
    try {
        let user = userModel_1.userModel.findByGithubId(profile.id);
        if (!user) {
            user = userModel_1.userModel.insert({
                name: profile.displayName || profile.username || "GitHub User",
                email: (profile.emails && ((_a = profile.emails[0]) === null || _a === void 0 ? void 0 : _a.value)) ||
                    `${profile.username}@users.noreply.github.com`,
                role: "user",
                githubId: profile.id,
                githubAvatarUrl: profile.photos && ((_b = profile.photos[0]) === null || _b === void 0 ? void 0 : _b.value),
            });
        }
        return done(null, user);
    }
    catch (e) {
        return done(e);
    }
});
const passportGitHubStrategy = {
    name: "github",
    strategy: githubStrategy,
};
exports.default = passportGitHubStrategy;
