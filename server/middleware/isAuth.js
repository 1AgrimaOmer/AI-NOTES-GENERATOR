import jwt from 'jsonwebtoken';

const isAuth = async (req, res, next) => {
    try {
        const { token } = req.cookies;
        if (!token) {
            return res.status(401).json({ message: 'Token is not found' });
        }
        const  verifyToken =  jwt.verify(token, process.env.JWT_SECRET);
        if (!verifyToken) {
            return res.status(401).json({ message: 'user does not have a valid token' });
    }
    req.userId = verifyToken.userId;
    next();
     }
   catch (error) {
  console.log("Auth error:", error.message);
  return res.status(401).json({ message: "Unauthorized" });
}
}
   

export default isAuth;