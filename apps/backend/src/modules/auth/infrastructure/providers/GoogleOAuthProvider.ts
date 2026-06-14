import { config } from "../../../../config";
import { OAuthProfile } from "../interfaces";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";

export function createGoogleStrategy( onSuccess : (profile: OAuthProfile, done: Function) => void) {
    return new GoogleStrategy({
        clientID:     config.oauth.google.clientId,
        clientSecret: config.oauth.google.clientSecret,
        callbackURL:  config.oauth.google.callbackUrl,
    }, (_accessToken, _refreshToken, profile, done) => {
        const oauthProfile: OAuthProfile = {
            providerId: profile.id,
            email:      profile.emails?.[0]?.value ?? "",
            name:       profile.displayName,
            avatarUrl:  profile.photos?.[0]?.value,
        };
        onSuccess(oauthProfile, done);
    });
}