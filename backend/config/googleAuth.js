const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/User');

passport.use(
  new GoogleStrategy(
    {
      // Values are now filled correctly inside quotes
      clientID: "956169158750-ejtvqn96385n7afggtma2k56r5aspai2.apps.googleusercontent.com",
      clientSecret: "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",
      callbackURL: "http://localhost:5000/api/auth/google/callback"
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // Check if user exists with Google ID
        let user = await User.findOne({ googleId: profile.id });

        if (user) {
          return done(null, user);
        }

        // Check if user exists with email
        user = await User.findOne({ email: profile.emails[0].value.toLowerCase() });

        if (user) {
          user.googleId = profile.id;
          user.profilePicture = profile.photos[0]?.value;
          await user.save();
          return done(null, user);
        }

        // Create new user
        user = await User.create({
          googleId: profile.id,
          name: profile.displayName,
          email: profile.emails[0].value.toLowerCase(),
          password: Math.random().toString(36).substring(2, 15),
          profilePicture: profile.photos[0]?.value
        });

        return done(null, user);
      } catch (err) {
        return done(err, null);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

module.exports = passport;