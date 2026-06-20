import { User } from "../models/models.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

class LoginController {
  static async login(req, res) {
    try {
      const { email, password_hash } = req.body;

      const user = await User.findOne({ where: { email } });

      if (!user) {
        return res.status(401).json({ error: "Email ou senha incorreto" });
      }

      const isPasswordValid = await bcryptjs.compare(
        password_hash,
        user.password_hash
      );

      if (!isPasswordValid) {
        return res.status(401).json({ error: "Email ou senha incorreto" });
      }

      const token = jwt.sign(
        {
          id: user.id,
          name: user.name,  // Adicionando o nome no token
          email: user.email,
          admin: user.admin,
        },
        process.env.SECREATE_KEY,
        { expiresIn: "1h" }
      );

      return res.status(200).json({
        message: "✅ Login realizado com sucesso",
        token,
        user: {
          id: user.id,
          name: user.name, // Retornando o nome do usuário
          email: user.email,
          admin: user.admin,
        },
      });
    } catch (error) {
      console.error("❌ Erro no login:", error);
      return res.status(500).json({ error: "Erro no login" });
    }
  }
}

export { LoginController };