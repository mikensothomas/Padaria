import { User } from "../models/models.js";
import * as yup from "yup";
import bcryptjs from "bcryptjs";

class UserController {
  static async createUser(req, res) {
    const { name, email, password_hash } = req.body;
    const userSchema = yup.object().shape({
      name: yup.string().required(),
      email: yup.string().email(),
      password_hash: yup.string().min(6).required(),
    });

    try {
      await userSchema.validate({ name, email, password_hash });

      const existeUser = await User.findOne({
        where: {
          email,
        },
      });

      if (existeUser) {
        return res.status(400).json({ message: "❌Email já existe" });
      }
      const hash_password = await bcryptjs.hash(password_hash, 10);
      await User.create({ name, email, password_hash: hash_password });
      return res
        .status(200)
        .json({ message: "✅Usuário cadastrado com sucesso" });
    } catch (error) {
      return res.status(401).json({ message: "❌Erro do sistema ", error });
    }
  }

  static async getUsers(req, res) {
    try {
      const users = await User.findAll();
      return res.status(201).json({users})
    } catch (error) {
      res.status(401).json({ message: "❌Erro ao buscar usuários:" }, error);
    }
  }
}

export { UserController };
