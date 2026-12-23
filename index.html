import jwt from "jsonwebtoken";

export function authenticate(req, res, next) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "অননুমোদিত অনুরোধ।" });
  }

  try {
    req.auth = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, {
      issuer: "hisab-khata-api",
    });
    return next();
  } catch {
    return res.status(401).json({ message: "সেশন মেয়াদোত্তীর্ণ বা অবৈধ।" });
  }
}

// ব্যবহারকারী যেন অন্য ইউনিয়নের হিসাব পড়তে বা বদলাতে না পারে
export function requireSameUnion(req, res, next) {
  const requestedUnionId = req.params.unionId || req.body?.unionId;
  if (req.auth.role === "SUPER_ADMIN") return next();

  if (!requestedUnionId || req.auth.unionId !== requestedUnionId) {
    return res.status(403).json({ message: "এই ইউনিয়নের হিসাব দেখার অনুমতি নেই।" });
  }
  return next();
}
