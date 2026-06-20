import jwt from "jsonwebtoken";
class isAuthentication {

  static isAuthenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;
    console.log("🔍 Token recebido pelo backend:", authHeader); // ✅ Verifica se o token chegou

    if (!authHeader) {
      return res.status(401).json({ error: "Token não fornecido" });
    }

    const [, token] = authHeader.split(" ");

    try {
      const decoded = jwt.verify(token, process.env.SECREATE_KEY);
      console.log("✅ Token decodificado:", decoded);
      req.userId = decoded.id;
      req.userAdmin = decoded.admin;
      next();
    } catch (error) {
      console.error("🚨 Erro ao verificar token:", error);
      return res.status(401).json({ error: "Token inválido" });
    }
  };
}

export { isAuthentication };
