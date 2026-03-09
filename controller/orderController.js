const orderService = new OrderService();

export default class OrderController {
  /**
   * Handles creation of a new order.
   * Expects numeroPedido, valorTotal, dataCriacao, and items in req.body.
   * @param {object} req - Express request object.
   * @param {object} res - Express response object.
   */
  static async createOrder(req, res) {
    const { numeroPedido, valorTotal, dataCriacao, items } = req.body;
    if (!numeroPedido || !valorTotal || !dataCriacao || !Array.isArray(items)) {
      return res.status(400).json({ error: "Dados obrigatórios faltando." });
    }
    const orderItems = items.map(
      (item) =>
        new Item(
          numeroPedido,
          item.idItem,
          item.quantidadeItem,
          item.valorItem,
        ),
    );
    try {
      const order = await orderService.createOrder(
        numeroPedido,
        valorTotal,
        dataCriacao,
        orderItems,
      );
      res.status(201).json(order);
    } catch (error) {
      res
        .status(500)
        .json({ error: "Erro ao criar pedido. Tente novamente mais tarde." });
    }
  }

  /**
   * Retrieves a single order by its ID from req.params.
   * @param {object} req - Express request object.
   * @param {object} res - Express response object.
   */
  static async getOrder(req, res) {
    const { orderId } = req.params;
    try {
      const order = await orderService.getOrder(orderId);
      res.status(200).json(order);
    } catch (error) {
      res
        .status(500)
        .json({ error: "Erro ao buscar pedido. Tente novamente mais tarde." });
    }
  }

  /**
   * Lists all orders.
   * @param {object} req - Express request object.
   * @param {object} res - Express response object.
   */
  static async listOrders(req, res) {
    const orders = await orderService.loadOrders();
    res.json(orders);
  }

  /**
   * Updates an order by its ID from req.params.
   * Expects value, creationDate, and items in req.body.
   * @param {object} req - Express request object.
   * @param {object} res - Express response object.
   */
  static async updateOrder(req, res) {
    const { orderId } = req.params;
    const { value, creationDate, items } = req.body;
    const order = await orderService.getOrder(orderId);
    if (!order)
      return res.status(404).json({ error: "Pedido não encontrado." });
    if (value) order.value = value;
    if (creationDate) order.creationDate = creationDate;
    if (Array.isArray(items)) {
      order.items = items.map(
        (item) => new Item(orderId, item.productId, item.quantity, item.price),
      );
    }
    res.status(200).json(order);
  }

  /**
   * Deletes an order by its ID from req.params.
   * @param {object} req - Express request object.
   * @param {object} res - Express response object.
   */
  static async deleteOrder(req, res) {
    const { orderId } = req.params;
    const order = await orderService.getOrder(orderId);
    if (!order)
      return res.status(404).json({ error: "Pedido não encontrado." });
    await orderService.deleteOrder(orderId);
    res.json({ message: "Pedido deletado com sucesso." });
  }
}
