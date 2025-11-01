import jwt from "jsonwebtoken";

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  // Token format: "Bearer <token>"
  const token = authHeader.split(" ")[1];

  jwt.verify(token, "my_secret_key", (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: "Invalid or expired token" });
    }

    // ✅ Token is valid
    req.user = decoded; // this will hold { id, username }
    next(); // move to the next route
  });
};

export default  verifyToken;