const jwt = require("jsonwebtoken");

const authMiddleWare = (req, res, next) => {

  // console.log(req,"------------")
  const token = req.cookies?.token;
  // console.log(token, "token--------------------")


  // console.log(req.cookies,"++++///////////////////////////");
  
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const decoded = jwt.verify(token, "ghopghopghopghop");
    req.user = decoded; // store user data
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid token" });
  }
};

module.exports = { authMiddleWare };
