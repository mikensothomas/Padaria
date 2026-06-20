import { Category, Products, User, Orders } from "../models/models.js";
class OrderControllers {
  static async createOrder(req, res) {
    try {
      console.log("🟢 Pedido recebido:", req.body);

      const { userId, products } = req.body;

      if (
        !userId ||
        !products ||
        !Array.isArray(products) ||
        products.length === 0
      ) {
        return res
          .status(400)
          .json({ message: "Pedido inválido! Nenhum produto foi enviado." });
      }

      const user = await User.findByPk(userId);
      if (!user) {
        return res.status(404).json({ message: "Usuário não encontrado!" });
      }

      let orderItems = [];
      for (const item of products) {
        const product = await Products.findByPk(item.id, {
          include: [{ model: Category, as: "category" }],
        });

        if (!product) {
          return res
            .status(404)
            .json({ message: `Produto com ID ${item.id} não encontrado!` });
        }

        orderItems.push({
          user_id: user.id,
          username: user.name,
          product_id: product.id,
          product_name: product.name,
          category_id: product.category_id,
          category_name: product.category
            ? product.category.name
            : "Sem categoria",
          quantity: item.quantity,
          price: product.price * item.quantity,
          status: "pendente",
        });
      }

      await Orders.bulkCreate(orderItems);

      console.log("✅ Pedido criado com sucesso:", orderItems);
      return res
        .status(201)
        .json({ message: "✅ Pedido criado com sucesso!", orderItems });
    } catch (error) {
      console.error("❌ Erro ao criar o pedido:", error);
      return res
        .status(500)
        .json({ message: "❌ Erro ao criar o pedido", error: error.message });
    }
  }

  static async getOrders(req, res) {
    try {
      const orders = await Orders.findAll({
        include: [
          { model: User, as: "user" }, // Inclui o usuário que fez o pedido
        ],
      });

      for (const order of orders) {
        const products = await Products.findAll({
          where: { id: order.product_id }, // Busca os produtos pelos IDs armazenados na ordem
          include: [{ model: Category, as: "category" }],
        });

        order.dataValues.products = products; // Adiciona os produtos manualmente ao resultado
      }

      return res.status(200).json(orders);
    } catch (error) {
      console.error("❌ Erro ao buscar os pedidos:", error);
      res.status(500).json({ message: "❌ Erro ao buscar os pedidos", error });
    }
  }

  static async updateOrders(req, res) {
    const { id } = req.params;
    const { status } = req.body;

    console.log("📌 Status recebido:", status); // Verifique se o valor está correto
    console.log("📌 ID recebido:", id);

    try {
      const validStatuses = [
        "pendente",
        "processando",
        "enviado",
        "entregue",
        "cancelado",
      ];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ error: "Status inválido" });
      }

      await Orders.update({ status }, { where: { id } });
      return res.status(201).json({ message: "Status atualizado com sucesso" });
    } catch (error) {
      return res
        .status(500)
        .json({ message: "erro ao atualizar o status do pedido", error });
    }
  }
}

export { OrderControllers };
