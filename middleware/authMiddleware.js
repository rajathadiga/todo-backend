const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  let token;

  // ✅ Check Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  // ❌ No token
  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token ❌" });
  }

  try {
    // ✅ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded; // store user id
    next();
  } catch (error) {
    return res.status(401).json({ message: "Token invalid ❌" });
  }
};

module.exports = protect;
