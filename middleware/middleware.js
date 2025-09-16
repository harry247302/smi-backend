export const authMiddleWare = (req,res)=>{
 const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // store user data
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid token" });
  }
}