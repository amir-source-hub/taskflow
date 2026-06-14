import { Strategy as GitHubStrategy } from "passport-github2";
import { config } from "../../../../config";
import { OAuthProfile } from "../interfaces";

export function createGitHubStrategy(
  onSuccess: (profile: OAuthProfile, done: Function) => void,
) {
  return new GitHubStrategy(
    {
      clientID:     config.oauth.github.clientId,
      clientSecret: config.oauth.github.clientSecret,
      callbackURL:  config.oauth.github.callbackUrl,
    },
    (_accessToken: string, _refreshToken: string, profile: any, done: Function) => {
      const oauthProfile: OAuthProfile = {
        providerId: profile.id,
        email:      profile.emails?.[0]?.value ?? "",
        name:       profile.displayName ?? profile.username,
        avatarUrl:  profile.photos?.[0]?.value,
      };
      onSuccess(oauthProfile, done);
    },
  );
}