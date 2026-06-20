import * as yup from "yup";
import { Category } from "../models/models.js";
import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const filename = `${Date.now()}${ext}`;
    cb(null, filename);
  },
});

const upload = multer({ storage });

class CategoryControllers {
  static async createCategory(req, res) {
    const { name } = req.body;

    const categorySchema = yup.object().shape({
      name: yup.string().required(),
    });

    try {
      await categorySchema.validate({ name });

      if (!req.file) {
        return res
          .status(400)
          .json({ message: "❌ Arquivo da categoria é obrigatório." });
      }

      const categoryExiste = await Category.findOne({ where: { name } });

      if (categoryExiste) {
        return res
          .status(400)
          .json({ message: "❌ Categoria já existe no banco de dados." });
      }

      await Category.create({ name, path: `/uploads/${req.file.filename}` });

      return res
        .status(201)
        .json({ message: "✅ Categoria criada com sucesso!" });
    } catch (error) {
      return res.status(400).json({
        message: "❌ Erro ao criar a categoria",
        error: error.message,
      });
    }
  }

  static async getCategory(req, res) {
    try {
      const categories = await Category.findAll();
  
      const categoriesWithFullPath = categories.map(category => ({
        ...category.toJSON(),
        path: `http://localhost:3001${category.path}`
      }));
  
      return res.status(200).json(categoriesWithFullPath);
    } catch (error) {
      res.status(400).json({
        message: "❌ Erro ao buscar a categoria",
        error: error.message,
      });
    }
  }
  
}

export { CategoryControllers, upload };