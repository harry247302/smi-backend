const express = require("express");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")
// const { admin } = require("googleapis/build/src/apis/admin/index.js");
const Admin = require("../schema/auth");
const adminRouter = express.Router();

adminRouter.post("/sign-up", async (req, res) => {
  try {
    // const { name, email, pwd } = req.body;


    const user = await Admin.findOne({ email });
    if (user) {
      return res.status(409).json({
        message: "User already exists, try to login",
        success: false,
      });
    }

    const hashedPwd = await bcrypt.hash(pwd, 10);


    const userModel = new Admin({ name, email, pwd: hashedPwd });
    await userModel.save();

    res.status(201).json({ message: "Signup successful", success: true, userModel });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", success: false });
  }
});

adminRouter.post("/login", async (req, res) => {
  try {
    const { email, pwd } = req.body;
    const errMessage = "Auth failed, email or password is wrong";

    const user = await Admin.findOne({ email });
    if (!user) {
      return res.status(403).json({ message: errMessage, success: false });
    }

    const isPassEqual = await bcrypt.compare(pwd, user.pwd);
    if (!isPassEqual) {
      return res.status(403).json({ message: errMessage, success: false });
    }

    // create jwt token
    const jwtToken = jwt.sign(
      { email: user.email, name: user.name },
      "ghopghopghopghop",
      { expiresIn: "1h" }
    );

    // set cookie
    res.cookie("token", jwtToken, {
      httpOnly: true,
      secure: false, // ❗️use `true` only in production with HTTPS
      sameSite: "lax", // ❗️more forgiving than 'none' for dev
      maxAge: 60 * 60 * 1000,
    });


    res.json({ message: "Login successful", success: true, token: jwtToken });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error", success: false });
  }
})


adminRouter.post("/logout", async (req, res) => {
  try {
    // Clear the cookie by setting it to empty and expiring it immediately
    res.clearCookie("token", {
      httpOnly: true,
      secure: false, // set `true` if using HTTPS in production
      sameSite: "lax",
    });

    res.json({ message: "Logout successful", success: true });
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({ message: "Server error", success: false });
  }
});

adminRouter.get("/checkAuth", async (req, res) => {
  try {
    // console.log(req.cookies, "---------------------------");
    const token = req.cookies.token;

    if (!token) return res.status(401).json({ success: false, message: "No token" });

    const decoded = jwt.verify(token, "ghopghopghopghop",);
    // console.log("+++++++++++++++++++++++++++++++++++++");

    return res.json({ success: true, user: decoded });
  } catch (err) {
    console.log(err.message)
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
})

module.exports = adminRouter;
