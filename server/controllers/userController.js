import UserModel from "../models/userModel.js";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const createToken = (id) => {
  return jwt.sign({id}, process.env.JWT_SECRET)
}

export const register = async (req, res) => {
  try {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.json({ success: false, message: "All Fields Are Mandatory" });
    }

    const exists = await UserModel.findOne({ email });

    if (exists) {
      return res.json({ success: false, message: "User already exists" });
    }

    if (!validator.isEmail(email)) {
      return res.json({
        success: false,
        message: "Please enter a valid email",
      });
    }

    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Please enter a strong password",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = new UserModel({
      name, email, password: hashedPassword
    })

    const user = await newUser.save();

    const token = createToken(user._id);

    res.json({success: true, message: "User Register", token});

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export const login = async (req, res) => {
  try{

    const {email, password} = req.body;

    if(!email || !password){
      return res.json({ success: false, message: "All Fields Are Mandatory" });
    }

    const user = await UserModel.findOne({email});

    if(!user){
      return res.json({success: false, message: "User does't exists"});
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if(isMatch){
      const token = createToken(user._id);
      res.json({success: true, token});
    }else{
      res.json({success: false, message: "Invalid credentials"});
    }

  }catch(error){
    console.log(error);
    res.json({success: false, message: error.message})
  }
}


export const nikal = async (req, res) => {
  const user = req.user;
  res.send(user)
}
