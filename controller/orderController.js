import Order from "../model/Order.js";
import Item from "../model/Item.js";

// Simulação de banco de dados em memória

const orders = [];
export default class OrderController {
  static async createOrder(req, res) {
    const { orderId, value, creationDate, items } = req.body;
    if (!orderId || !value || !creationDate || !Array.isArray(items)) {
      return res.status(400).json({ error: "Dados obrigatórios faltando." });
    }
    const orderItems = items.map(
      (item) => new Item(orderId, item.productId, item.quantity, item.price),
    );
    const order = new Order(orderId, value, creationDate, orderItems);
    orders.push(order);
    res.status(201).json(order);
  }
  static async getOrder(req, res) {
    const { orderId } = req.params;
    const order = orders.find((o) => o.orderId === orderId);
    if (!order)
      return res.status(404).json({ error: "Pedido não encontrado." });
    res.json(order);
  }
  static async listOrders(req, res) {
    res.json(orders);
  }
  static async updateOrder(req, res) {
    const { orderId } = req.params;
    const { value, creationDate, items } = req.body;
    const order = orders.find((o) => o.orderId === orderId);
    if (!order)
      return res.status(404).json({ error: "Pedido não encontrado." });
    if (value) order.value = value;
    if (creationDate) order.creationDate = creationDate;
    if (Array.isArray(items)) {
      order.items = items.map(
        (item) => new Item(orderId, item.productId, item.quantity, item.price),
      );
    }
    res.json(order);
  }

  static async deleteOrder(req, res) {
    const { orderId } = req.params;
    const index = orders.findIndex((o) => o.orderId === orderId);
    if (index === -1)
      return res.status(404).json({ error: "Pedido não encontrado." });
    orders.splice(index, 1);
    res.json({ message: "Pedido deletado com sucesso." });
  }
}
