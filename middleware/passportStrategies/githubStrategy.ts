import { Strategy as GitHubStrategy, Profile } from "passport-github2";
import { PassportStrategy } from "../../interfaces";
import { userModel, User } from "../../models/userModel";
import { Request } from "express";
import { VerifyCallback } from "passport-oauth2";

const githubStrategy = new GitHubStrategy(
  {
    clientID: process.env.GITHUB_CLIENT_ID || "",
    clientSecret: process.env.GITHUB_CLIENT_SECRET || "",
    callbackURL: process.env.GITHUB_CALLBACK_URL || "",
    passReqToCallback: true,
  },

  /* FIX ME 😭 */
  async (
    _req: Request,
    _accessToken: string,
    _refreshToken: string,
    profile: Profile,
    done: VerifyCallback
  ): Promise<void> => {
    try {
      let user: User | undefined = userModel.findByGithubId(profile.id);
      if (!user) {
        user = userModel.insert({
          name: profile.displayName || profile.username || "GitHub User",
          email:
            (profile.emails && profile.emails[0]?.value) ||
            `${profile.username}@users.noreply.github.com`,
          role: "user",
          githubId: profile.id,
          githubAvatarUrl: profile.photos && profile.photos[0]?.value,
        });
      }
      return done(null, user);
    } catch (e) {
      return done(e as Error);
    }
  }
);

const passportGitHubStrategy: PassportStrategy = {
  name: "github",
  strategy: githubStrategy,
};

export default passportGitHubStrategy;


