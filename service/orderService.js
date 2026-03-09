import prisma from "../model/PrismaClient.js";

export default class OrderService {
  /**
   * Creates a new order with items.
   * @param {string} orderId - Unique order identifier.
   * @param {number} value - Total value of the order.
   * @param {Date} creationDate - Date the order was created.
   * @param {Array} items - List of items for the order.
   * @returns {Promise<Object>} The created order.
   */
  async createOrder(orderId, value, creationDate, items) {
    return await prisma.order.create({
      data: {
        orderId,
        value,
        creationDate,
        items: {
          create: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: {
        items: true,
      },
    });
  }

  /**
   * Retrieves a single order by its ID.
   * @param {string} orderId - Unique order identifier.
   * @returns {Promise<Object|null>} The order or null if not found.
   */
  async getOrder(orderId) {
    return await prisma.order.findUnique({
      where: { orderId },
    });
  }

  /**
   * Lists all orders with their items.
   * @returns {Promise<Array>} Array of orders.
   */
  async loadOrders() {
    return await prisma.order.findMany({
      include: { items: true },
    });
  }

  /**
   * Updates an order and its items.
   * @param {string} orderId - Unique order identifier.
   * @param {number} value - New value for the order.
   * @param {Array} items - New list of items for the order.
   * @returns {Promise<Object>} The updated order.
   */
  async updateOrder(orderId, value, items) {
    return await prisma.order.update({
      where: { orderId },
      data: {
        value,
        items: items
          ? {
              deleteMany: {},
              create: items.map((item) => ({
                productId: item.productId,
                quantity: item.quantity,
                price: item.price,
              })),
            }
          : undefined,
      },
      include: { items: true },
    });
  }

  /**
   * Deletes an order by its ID.
   * @param {string} orderId - Unique order identifier.
   * @returns {Promise<Object>} The deleted order.
   */
  async deleteOrder(orderId) {
    return await prisma.order.delete({
      where: { orderId },
    });
  }
}
