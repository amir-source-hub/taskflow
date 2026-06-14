import passport from "passport";
import { createGoogleStrategy } from "./GoogleOAuthProvider"
import { createGitHubStrategy } from "./GitHubOAuthProvider";
import { OAuthProfile } from "../interfaces";

function handleOAuth(profile: OAuthProfile, done: Function) {
  done(null, profile);
}

passport.use(createGoogleStrategy(handleOAuth));
passport.use(createGitHubStrategy(handleOAuth));

export default passport;