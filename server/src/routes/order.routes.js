import { Router } from "express";
import ExcelJS from "exceljs";
import Order from "../models/Order.js";

const router = Router();

// Create order
router.post("/", async (req, res) => {
  const { items, customer } = req.body;
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Items are required" });
  }
  if (!customer?.name || !customer?.address || !customer?.phone) {
    return res.status(400).json({ error: "Customer details are incomplete" });
  }
  const totalPrice = items.reduce((sum, it) => sum + Number(it.price) * Number(it.qty), 0);
  
  // Generate custom order ID based on customer name, date, and time
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
  const timeStr = now.toTimeString().slice(0, 8).replace(/:/g, '');
  const customerInitials = customer.name.split(' ').map(n => n[0]).join('').toUpperCase();
  const orderId = `${customerInitials}${dateStr}${timeStr}`;
  
  const order = await Order.create({ orderId, items, customer, totalPrice });

  // Notify via socket
  const io = req.app.get("io");
  io.emit("new-order", { id: order._id.toString(), orderId: order.orderId, createdAt: order.createdAt, totalPrice, customer });

  res.status(201).json({ order });
});

// List orders with filters
router.get("/", async (req, res) => {
  const { startDate, endDate, phone, name, status } = req.query;
  const query = {};
  if (phone) query["customer.phone"] = new RegExp(String(phone), "i");
  if (name) query["customer.name"] = new RegExp(String(name), "i");
  if (status) query.status = status;
  if (startDate || endDate) {
    query.createdAt = {};
    if (startDate) query.createdAt.$gte = new Date(startDate);
    if (endDate) query.createdAt.$lte = new Date(endDate);
  }
  const orders = await Order.find(query).sort({ createdAt: -1 });
  res.json({ orders });
});

// Export to Excel
router.get("/export", async (req, res) => {
  const { startDate, endDate, phone, name, status } = req.query;
  const query = {};
  if (phone) query["customer.phone"] = new RegExp(String(phone), "i");
  if (name) query["customer.name"] = new RegExp(String(name), "i");
  if (status) query.status = status;
  if (startDate || endDate) {
    query.createdAt = {};
    if (startDate) query.createdAt.$gte = new Date(startDate);
    if (endDate) query.createdAt.$lte = new Date(endDate);
  }
  const orders = await Order.find(query).sort({ createdAt: -1 });

  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Orders");
  worksheet.columns = [
    { header: "Order ID", key: "id", width: 24 },
    { header: "Date", key: "date", width: 22 },
    { header: "Customer Name", key: "name", width: 20 },
    { header: "Phone", key: "phone", width: 16 },
    { header: "Alt Phone", key: "altPhone", width: 16 },
    { header: "Address", key: "address", width: 40 },
    { header: "Items", key: "items", width: 40 },
    { header: "Total", key: "total", width: 12 },
    { header: "Status", key: "status", width: 12 },
    { header: "Payment Method", key: "paymentMethod", width: 18 },
    { header: "Cancel Reason", key: "cancelReason", width: 24 },
  ];

  orders.forEach((o) => {
    worksheet.addRow({
      id: o.orderId,
      date: o.createdAt.toISOString(),
      name: o.customer.name,
      phone: o.customer.phone,
      altPhone: o.customer.altPhone || "",
      address: o.customer.address,
      items: o.items.map((i) => `${i.name} x${i.qty} @ ${i.price}`).join("; "),
      total: o.totalPrice,
      status: o.status,
      paymentMethod: o.paymentMethod || "",
      cancelReason: o.cancelReason || "",
    });
  });

  res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
  res.setHeader("Content-Disposition", "attachment; filename=orders.xlsx");
  await workbook.xlsx.write(res);
  res.end();
});

// Get single order (placed after /export to avoid route conflict)
router.get("/:id", async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ error: "Not found" });
  res.json({ order });
});

// Update status: complete with payment or cancel with reason
router.patch("/:id/status", async (req, res) => {
  const { action, paymentMethod, reason } = req.body;
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ error: "Not found" });
  if (action === "complete") {
    if (!paymentMethod || !["upi", "cash"].includes(paymentMethod)) {
      return res.status(400).json({ error: "paymentMethod required: upi|cash" });
    }
    order.status = "completed";
    order.paymentMethod = paymentMethod;
    order.cancelReason = "";
  } else if (action === "cancel") {
    if (!reason) return res.status(400).json({ error: "Cancel reason required" });
    order.status = "cancelled";
    order.cancelReason = reason;
    order.paymentMethod = null;
  } else {
    return res.status(400).json({ error: "Invalid action" });
  }
  await order.save();
  res.json({ order });
});

// Delete single order by ID
router.delete("/:id", async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ error: "Order not found" });
    res.json({ message: "Order deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete order" });
  }
});

// Delete order by orderId
router.delete("/orderId/:orderId", async (req, res) => {
  try {
    const order = await Order.findOneAndDelete({ orderId: req.params.orderId });
    if (!order) return res.status(404).json({ error: "Order not found" });
    res.json({ message: "Order deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete order" });
  }
});

// Delete all orders
router.delete("/", async (req, res) => {
  try {
    const result = await Order.deleteMany({});
    res.json({ message: `${result.deletedCount} orders deleted successfully` });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete orders" });
  }
});

export default router;


