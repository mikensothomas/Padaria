import { Products } from "../models/models.js";
import * as yup from "yup";
import multer from "multer";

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
class productRegister {
  static async createProduct(req, res) {
    const productSchema = yup.object().shape({
      name: yup.string().required(),
      price: yup.number().positive().required(),
      ofert: yup.boolean(),
      category_id: yup.string().required(),
    });
    try {
      const { name, price, ofert, category_id } = req.body;
      const path = req.file ? req.file.path : null;

      if (!path) {
        return res.status(400).json({ message: "Imagem é obrigatória." });
      }

      await productSchema.validate({ name, price, path, ofert, category_id });
      await Products.create({ name, price, path, ofert, category_id });
      return res.status(200).json({ message: "😍Produto criado com sucesso" });
    } catch (error) {
      return res.status(500).json({ error: "❌Erro ao cadastrar produto." });
    }
  }

  static async getProduct(req, res) {
    try {
      const products = await Products.findAll();

      const productssWithFullPath = products.map((product) => ({
        ...product.toJSON(),
        path: `http://localhost:3001/${product.path.replace(/\\/g, "/")}`,
      }));

      return res.status(200).json(productssWithFullPath);
    } catch (error) {
      res.status(500).json({ message: "❌Erro ao buscar produtos:" }, error);
    }
  }

  static async updateProduct(req, res) {
    try {
      const { id } = req.params;
      const { name, price, ofert, category_id } = req.body;
      const path = req.file ? req.file.path : undefined;

      const product = await Products.findByPk(id);

      if (!product) {
        return res.status(404).json({ message: "Produto não encontrado" });
      }

      product.name = name;
      product.price = price;
      product.ofert = ofert;
      product.category_id = category_id;

      if (path) {
        product.path = path;
      }

      await product.save();

      return res.status(200).json({ message: "Produto alterado com sucesso" });
    } catch (error) {
      console.error("Erro ao alterar o produto:", error);
      return res.status(500).json({ error: "Erro interno no servidor" });
    }
  }
}

export { productRegister, upload };
