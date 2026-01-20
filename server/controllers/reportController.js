import InvoiceModel from "../models/invoiceModel.js";

/**
 * CUSTOMER-WISE REPORT
 */
export const customerWiseReport = async (req, res) => {
  try {
    const { customerId } = req.params;

    const invoices = await InvoiceModel.find({
      customerId
    })
      .populate("customerId")
      .populate("items.itemId");

    res.json({
      success: true,
      invoices
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
};

/**
 * DATE-WISE REPORT
 */
export const dateWiseReport = async (req, res) => {
  try {
    const { date } = req.query;

    const start = new Date(date);
    const end = new Date(date);
    end.setHours(23, 59, 59, 999);

    const invoices = await InvoiceModel.find({
      createdAt: { $gte: start, $lte: end }
    })
      .populate("customerId")
      .populate("items.itemId");

    res.json({
      success: true,
      invoices
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
};

/**
 * SALES REPORT (DATE RANGE)
 */
export const salesReport = async (req, res) => {
  try {
    const { from, to } = req.query;

    const invoices = await InvoiceModel.find({
      createdAt: {
        $gte: new Date(from),
        $lte: new Date(to)
      }
    });

    const totalSales = invoices.reduce(
      (sum, invoice) => sum + invoice.grandTotal,
      0
    );

    res.json({
      success: true,
      totalSales,
      totalInvoices: invoices.length
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
};
