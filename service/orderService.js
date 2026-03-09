import Order from "../model/Order";

class OrderService {
  constructor() {
    this.orders = [];
  }
  async createOrder(orderId, value, creationDate, items) {
    const orderItems = items.map(
      (item) => new Item(orderId, item.productId, item.quantity, item.price),
    );
    const order = new Order(orderId, value, creationDate, orderItems);
    this.orders.push(order);
    return order;
  }
  async getOrder(orderId) {
    const order = this.orders.filter((o) => {
      o.orderId == orderId;
    });
    return order ? order : null;
  }
  async loadOrders() {
    return this.orders;
  }
  async updateOrder(orderId, value, items) {
    let order = this.getOrder(orderId);
    const orderItems = items
      ? items.map(
          (item) =>
            new Item(orderId, item.productId, item.quantity, item.price),
        )
      : null;
    order.value = value || order.value;
    order.items = orderItems || order.items;
  }
  async deleteOrder(orderId) {
    const index = this.orders.findIndex((o) => o.orderId === orderId);
    if (index === -1) return null;
    orders.splice(index, 1);
    return index;
  }
}
