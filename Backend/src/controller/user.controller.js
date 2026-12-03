import user from "../model/auth.model.js";
import bcrypt from "bcrypt";

const signup = async (req, res) => {
  try {
    const { name, password, role } = req.body;
    let { email } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).send("Required Fields are missing!");
    }

    email = email.toLowerCase();

    const emailCheck = await user.findOne({ email });

    if (emailCheck) {
      return res.status(409).send("Email already exists!");
    }

    if (role !== "individual" && role !== "shopkeeper") {
      return res.status(409).send("Invalid Role!");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await user.create({
      name,
      email,
      role,
      password: hashedPassword,
    });

    res.status(201).send({
      name,
      email,
      role,
      message: "Registration Successfull",
    });
  } catch (error) {
    console.log("Internal Server Error", error);
    res.status(500).send("Internal Server Error");
  }
};

export default { signup };
