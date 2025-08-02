import Jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Check if Authorization header is present
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "You are not authenticated" });
  }

  const token = authHeader.split(" ")[1];

  try {
    // Verify token
    const decodedToken = Jwt.verify(token, process.env.JWT_SECRET);
    
    // Optional: attach user data to request
    req.user = decodedToken;

    // Proceed to next middleware or route
    next();
  } catch (err) {
    console.error("Token verification error:", err);
    return res.status(403).json({ message: "Token is invalid or expired" });
  }
};

export default isAuth;
