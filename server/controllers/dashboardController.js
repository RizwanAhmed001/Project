import CustomerModel from "../models/customerModel.js";
import ProductModel from "../models/productModel.js";
import InvoiceModel from "../models/invoiceModel.js";

export const getDashboard = async (req, res) => {
  try {

    const totalCustomers = await CustomerModel.countDocuments();

    const totalItems = await ProductModel.countDocuments();


    const totalInvoices = await InvoiceModel.countDocuments();

    const invoices = await InvoiceModel.find();
    const totalSales = invoices.reduce((sum, inv) => sum + inv.grandTotal, 0);

    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const todayInvoices = await InvoiceModel.find({
      invoiceDate: { $gte: startOfDay, $lte: endOfDay },
    });

    const todaySales = todayInvoices.reduce(
      (sum, inv) => sum + inv.grandTotal,
      0
    );

    const lastInvoices = await InvoiceModel.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("customerId");

    return res.json({
      success: true,
      data: {
        totalCustomers,
        totalItems,
        totalInvoices,
        totalSales,
        todaySales,
        lastInvoices,
      },
    });
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: error.message });
  }
};
