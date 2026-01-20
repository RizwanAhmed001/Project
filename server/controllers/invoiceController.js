import CustomerModel from "../models/customerModel.js";
import InvoiceModel from "../models/invoiceModel.js";
import ProductModel from "../models/productModel.js";

export const createInvoice = async (req, res) => {
  try {
    const { customerId, items } = req.body;

    if (!customerId || !items || items.length == 0) {
      return res.json({
        success: false,
        message: "Customer and items are required",
      });
    }

    const customer = await CustomerModel.findById(customerId);
    
    if (!customer) {
      return res.json({
        success: false,
        message: "Customer not found",
      });
    }

    let invoiceItems = [];
    let subtotal = 0;

    for (let i = 0; i < items.length; i++) {
      const { itemId, quantity } = items[i];

      const product = await ProductModel.findById(itemId);

      if (!product) {
        return res.json({ success: false, message: "No Product Found" });
      }

      if (product.stock < quantity) {
        return res.json({ success: false, message: "Not enough stock" });
      }

      const itemTotal = product.price * quantity;

      subtotal += itemTotal;

      invoiceItems.push({
        item: product._id,
        name: product.name,
        quantity,
        price: product.price,
        total: itemTotal,
      });

      product.stock -= quantity;
      await product.save();
    }

      const grandTotal = subtotal;

      const newInvoice = new InvoiceModel({
        customerId: customerId,
        items: invoiceItems,
        subtotal,
        grandTotal,
        invoiceNumber: `INV-${Date.now()}`,
        invoiceDate: new Date(),
      });
    

    const invoice = await newInvoice.save();

    return res.json({success: true, message: "Invoice created successfully", invoice})


  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: error.message });
  }
};

export const singleInvoice = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.json({
        success: false,
        message: "Invoice id is required",
      });
    }

    const invoice = await InvoiceModel.findById(id)
      .populate("customerId")        

    if (!invoice) {
      return res.json({
        success: false,
        message: "Invoice not found",
      });
    }

    return res.json({
      success: true,
      invoice,
    });

  } catch (error) {
    console.log(error);
    return res.json({
      success: false,
      message: error.message,
    });
  }
};
