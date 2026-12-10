
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import userModel from "../models/user.model.js";



passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const googleEmail = profile.emails?.[0];
        const email = googleEmail?.value?.toLowerCase();

        // Only trust emails Google has verified.
        if (!email || googleEmail.verified === false) {
          return done(null, false);
        }

        let user = await userModel
          .findOne({
            $or: [
              { googleId: profile.id },
              { email: email },
            ],
          })
          .collation({ locale: "en", strength: 2 });

        if (!user) {
          user = await userModel.create({
            username: `google_${profile.id}`,
            email,
            googleId: profile.id,
            avatar: profile.photos?.[0]?.value,
          });
        } else if (!user.googleId) {
          // Signup does not verify emails, so this password account may have been
          // created by someone else using this person's email. Google has now proved
          // who owns the email, so remove the old password: from now on only the
          // real owner (via Google) can log in.
          user.googleId = profile.id;
          user.avatar = profile.photos?.[0]?.value;
          user.password = undefined;
          await user.save();
        }

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);

export default passport;
