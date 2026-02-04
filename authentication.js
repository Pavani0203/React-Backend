import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  // 1️⃣ Check Authorization header
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(403).json({
      status: false,
      message: "Authorization token required",
      user: null
    });
  }

  // 2️⃣ Extract token → format: "Bearer Token"
  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(403).json({
      status: false,
      message: "Token missing",
      user: null
    });
  }

  // 3️⃣ Verify token
  jwt.verify(token, process.env.JWT_SECRET, (err, decodedUser) => {
    if (err) {
      return res.status(401).json({
        status: false,
        message: "Invalid or expired token",
        user: null
      });
    }

    // 4️⃣ Add decoded user data to request
    req.user = decodedUser;
    next();
  });
};
