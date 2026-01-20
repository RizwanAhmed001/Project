import mongoose from "mongoose";

const invoiceSchema = new mongoose.Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "customer",
    required: true
  },

  items: [
    {
      itemId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product"
      },
      name: String,
      quantity: Number,
      price: Number,
      total: Number
    }
  ],

  subtotal: Number,
  grandTotal: Number,
  invoiceNumber: String,
  invoiceDate: Date
}, { timestamps: true });

const InvoiceModel = mongoose.models.invoice ||  mongoose.model("invoice", invoiceSchema);

export default InvoiceModel;


