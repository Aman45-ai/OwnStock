import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true, "Name is required!"],
        minlength: [3, "Name must be of atleast 3 characters!"]
    },
    email:{
        type: String,
        required: [true,"Email is required!"],
        unique: [true, "This email is already registerd with us. Please enter a new Email to signup!"],
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email!"]
    },
    password:{
        type: String,
        required: [true,"Password is required!"],
        match:[/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character (@$!%*?&)."]
        
    },
    role:{
        type: String,
        required: [true,"Role is required!"],
        enum:["individual","shopkeeper", "role"]
    },
    refreshToken: {
      type: String,
      default: null,
    }
    
},{timestamps:true})

const user = mongoose.model("User",userSchema)

export default user