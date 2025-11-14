import mongoose from "mongoose";

const OrderItemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    qty: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const OrderSchema = new mongoose.Schema(
  {
    orderId: { type: String, unique: true, required: true },
    items: { type: [OrderItemSchema], required: true, default: [] },
    totalPrice: { type: Number, required: true },
    customer: {
      name: { type: String, required: true },
      address: { type: String, required: true },
      phone: { type: String, required: true },
      altPhone: { type: String },
      notes: { type: String },
    },
    status: { type: String, enum: ["new", "confirmed", "completed", "cancelled"], default: "new" },
    paymentMethod: { type: String, enum: ["upi", "cash", null], default: null },
    cancelReason: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Order", OrderSchema);


