import express from "express";
import OrderController from "../controller/orderController.js";
const router = express.Router();

// Criar novo pedido
router.post("/order", OrderController.createOrder);
// Obter pedido por ID
router.get("/order/:orderId", OrderController.getOrder);
// Listar todos os pedidos
router.get("/order/list", OrderController.listOrders);
// Atualizar pedido
router.put("/order/:orderId", OrderController.updateOrder);
// Deletar pedido
router.delete("/order/:orderId", OrderController.deleteOrder);

export default router;
