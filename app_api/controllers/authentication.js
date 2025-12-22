const mongoose = require('mongoose');
const User = require('../models/user');
const passport = require('passport');

const register = async(req, res) => {
    if (!req.body.name || !req.body.email || !req.body.password) {
        return res
            .status(400)
            .json({ message: "All fields required" });
    }

    //const user = new User(
        //{
            //name: req.body.name,
            //email: req.body.email,
            //password: ''
        //});
        
    //user.setPassword(req.body.password);
    //const q = await user.save();

    //if (!q) {
        //return res
            //.status(400)
            //.json({ message: "Error registering user" });
    //} else {
        //return res
            //.status(200)
            //.json(token);
    //}
//};
    try {
        const user = new User({
            name: req.body.name,
            email: req.body.email
        });

        user.setPassword(req.body.password);

        await user.save();

        const token = user.generateJWT();

        return res.status(200).json({ token });
    } 
    catch (err) {
        return res.status(400).json({ message: "Error registering user", error: err });
    }
};

const login = async (req, res) => {
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    const user = await User.findOne({ email: req.body.email }).exec();

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    if (!user.validPassword(req.body.password)) {
      return res.status(401).json({ message: "Incorrect password" });
    }

    const token = user.generateJWT();

    return res.status(200).json({ token });
  }
  catch (err) {
    return res.status(500).json({ message: "Error logging in", error: err });
  }
};

module.exports = {
  register,
  login
};