import { User } from "../models/userModel";
import bcrypt from "bcrypt"
export const register = async(req,res)=>{
    try{
        const {fullName,username,password,confirmPassword,gender}= req.body;
        if( !fullName || !username || !password || !confirmPassword || !gender){
            return res.status(400).json({message:"All fields are required"});
        }
        if(password !== confirmPassword){
            return res.status(400).json({message: "Password do not match"});
        }
        const user = await User.findOne({username});
        if(user){
            return res.status(400).json({message:"Username already exist try different"});
        }
        const hashedPassword = await bcrypt.hash(password,10);
        await User.create({
            fullName,
            username,
            password:hashedPassword,
            profilePhoto:"",
            gender
        })
    }
    catch(error){
console.error(error);
  res.status(500).json({ message: "Internal server error" });
    }
}