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
    },
    role:{
        type: String,
        required: [true,"Role is required!"],
        enum:["individual","shopkeeper", "admin"]
    },
    refreshToken: {
      type: String,
      default: null,
    }
    
},{timestamps:true})

const user = mongoose.model("User",userSchema)

export default user