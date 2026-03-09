import prisma from "../model/PrismaClient.js";

export default class OrderService {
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

  async getOrder(orderId) {
    return await prisma.order.findUnique({
      where: { orderId },
    });
  }

  async loadOrders() {
    return await prisma.order.findMany({
      include: { items: true },
    });
  }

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

  async deleteOrder(orderId) {
    return await prisma.order.delete({
      where: { orderId },
    });
  }
}
