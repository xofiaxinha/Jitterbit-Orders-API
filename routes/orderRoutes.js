const express = require("express");
const router = express.Router();
import OrderController from "../controller/orderController";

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

module.exports = router;
