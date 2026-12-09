import user from "../model/auth.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import config from "../config/config.js";

const signup = async (req, res) => {
  try {
    const { name, password, role } = req.body;
    let { email } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).send("Required Fields are missing!");
    }

    email = email.trim().toLowerCase();

    const emailMatch = await user.findOne({ email });

    if (emailMatch) {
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

const login = async (req, res) => {
  try {
    const { password } = req.body;
    let { email } = req.body;

    if (!email || !password) {
      return res.status(400).send("Required Fields are missing!");
    }

    email = email.trim().toLowerCase();

    const emailMatch = await user.findOne({ email });

    let passwordMatch;

    if (emailMatch) {
      passwordMatch = await bcrypt.compare(password, emailMatch.password);
    } else {
      return res.status(401).send({
        success: false,
        message: "Invalid Credentials"
      });
    }

    if (passwordMatch) {
      const accessToken = jwt.sign(
        { userId: emailMatch._id, role: emailMatch.role },
        config.ACCESS_TOKEN_SECRET,
        { expiresIn: "30m" },
      );
      const refreshToken = jwt.sign(
        { userId: emailMatch._id, role: emailMatch.role },
        config.REFRESH_TOKEN_SECRET,
        { expiresIn: "7d" },
      );

      emailMatch.refreshToken = refreshToken;
      await emailMatch.save();

      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
      });

      res.status(200).send({
        success: true,
        message: "Login Successfull",
        role: emailMatch.role,
        accessToken,
      });
    } else {
      res.status(401).send({
        success: false,
        message: "Invalid Credentials!"
      });
    }
  } catch (error) {
    console.log("Internal Server Error", error);
    res.status(500).send({
      success: false,
      message: "Internal Server Error"
    });
  }
};

const newToken = async (req, res) => {
  const refreshToken = req.cookies?.refreshToken;

  try {
    if (refreshToken) {
       
      const verification = jwt.verify(
        refreshToken,
        config.REFRESH_TOKEN_SECRET,
      );
      
      const dbUser = await user.findById(verification.userId);

      if (!dbUser || !dbUser.refreshToken) {
        return res.status(401).send("Client/Authentication failure");
      } else if (refreshToken === dbUser.refreshToken) {
        const generateAccessToken = jwt.sign(
          { userId: verification.userId, role: dbUser.role },
          config.ACCESS_TOKEN_SECRET,
          { expiresIn: "30m" },
        );

        res.status(200).send({
          message: "New Access Token generated",
          accessToken: generateAccessToken,
        });
      } else {
        res.status(401).send("Client/Authentication failure");
      }
    } else {
      res.status(401).send("Client/Authentication failure");
    }
  } catch (error) {
    console.log("Error in generating access token", error);
    res.status(401).send("Client/Authentication failure");
  }
};


const logout = async (req, res) => {
  try {
    const refreshToken = req.cookies?.refreshToken;
    const verification = jwt.verify(refreshToken, config.REFRESH_TOKEN_SECRET);
    const dbUser = await user.findById(verification.userId);
    if (refreshToken && verification && dbUser) {
      dbUser.refreshToken = null;
      await dbUser.save();

      res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
      });
      res.status(200).send("Logout Successfully");
    } else {
      return res.status(401).send("Client/Authentication failure");
    }
  } catch (error) {
    res.status(401).send("Logout Failed");
  }
};

const me = async(req, res) => {
    const dbUser = await user.findById(req.userId)
    if(dbUser){
      res.status(200).send({
        name:dbUser.name,
        email:dbUser.email
    })
    }else{
      res.status(401).send("Details are not available.");
    }
    
}

export default { signup, login, newToken, logout, me };
