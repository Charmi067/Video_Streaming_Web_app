const { generateToken } = require('../middleware/authmiddleware');
const user = require('../models/user')

const bcrypt = require('bcrypt')

const signup = async (req, res) => {
  const { username, password, email } = req.body;
  const profilepicture = req.file ? req.file.filename : null;
  //const profilepicturetype = req.file ? req.file.mimetype : null;
  try {
    const existinguser = await user.findOne({ email: email });
    if (existinguser) {
      return res.status(400).json({ message: "User Already Exists" })
    }
    const existingusername = await user.findOne({ username: username })
    if (existingusername) {
      return res.status(400).json({ message: "username already exists" })
    }
    const newuser = await new user({ username, password, email, profilepicture})
    const response = await newuser.save();
    //console.log(response.profilepicture)
    const token = generateToken(response);
    res.status(201).json({
      message: "user created successfully", user: {
        _id: response._id,
        username: response.username,
        email: response.email,
        profilepicture: response.profilepicture
          ? `data:${response.profilepicturetype};base64,${response.profilepicture}`
          : null
      },
      token
    });

  } catch (err) {
    console.log(err)
    res.status(500).json({ message: "internal server error" })
  }
}
const login = async (req, res) => {
  const { username, password } = req.body;
  try {
    const existinguser = await user.findOne({ username: username });
    if (!existinguser || !(await existinguser.comparePassword(password))) {
      return res.status(400).json({ message: "User does not exist" })
    }
    console.log(existinguser.profilepicture)
    const token = generateToken(existinguser)
    res.status(200).json({
      message: "user logged in successfully", user: {

        username: existinguser.username,
        email: existinguser.email,
        profilepicture: existinguser.profilepicture
          ? `data:${existinguser.profilepicturetype};base64,${existinguser.profilepicture}`
          : null
      },
      token
    });
  } catch (err) {
    console.log(err)
    res.status(500).json({ message: "internal server error", message: err.message })
  }

}
module.exports = { signup, login };