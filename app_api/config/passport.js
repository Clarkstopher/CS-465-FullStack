const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const mongoose = require('mongoose');
const User = require('../models/user');
//const Users = mongoose.model('user');
//const User = mongoose.model('users');

passport.use(
    new LocalStrategy(
        {
            usernameField: 'email',
        },
        async (username, password, done) => {
            const q = await User.findOne({email: username }).exec();
            if (!q) {
                return done(null, false, { 
                    message: 'User not found' 
                });
            }
            return done(null,q);
        }
    )
);