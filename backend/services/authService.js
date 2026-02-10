const User = require('../models/User');
const bcrypt =require("bcryptjs")

class AuthService{
    async registerUser({email,password,name}) {
            const hashPassword=await bcrypt.hash(password,10);
            const user= new User({name,email,password:hashPassword})
            await user.save();
            return user

      }
    
}
module.exports= new AuthService()