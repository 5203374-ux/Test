const User = require("../models/user.model");
const jwt = require("jsonwebtoken");

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });

exports.register = async (req, res, next) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json({
      token: generateToken(user._id),
    });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user || !(await user.comparePassword(req.body.password))) {
      throw { statusCode: 401, message: "Invalid credentials" };
    }
    res.json({ token: generateToken(user._id) });
  } catch (err) {
    next(err);
  }
};
