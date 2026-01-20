import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { MyContext } from "../context/context";
import jsPDF from "jspdf";

const SingleInvoice = () => {
  const { id } = useParams();
  const { backendUrl } = useContext(MyContext);

  const [invoice, setInvoice] = useState(null);
  const token = localStorage.getItem("token");

  const fetchInvoice = async () => {
    try {
      const response = await axios.get(
        backendUrl + `/singleinvoice/${id}`,
        { headers: { token } }
      );

      if (response.data.success) {
        setInvoice(response.data.invoice);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchInvoice();
  }, []);

  if (!invoice) {
    return (
      <p className="text-center mt-10 text-red-500">
        Invoice not found
      </p>
    );
  }

  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("Invoice", 105, 20, null, null, "center");

    doc.setFontSize(12);
    doc.text(`Invoice No: ${invoice.invoiceNumber}`, 20, 35);
    doc.text(`Date: ${new Date(invoice.invoiceDate).toDateString()}`, 150, 35);

    doc.text("Customer Details:", 20, 50);
    doc.text(`Name: ${invoice.customerId.name}`, 20, 57);
    doc.text(`Email: ${invoice.customerId.email}`, 20, 64);
    doc.text(`Phone: ${invoice.customerId.phone}`, 20, 71);
    doc.text(`Address: ${invoice.customerId.address}`, 20, 78);

    
    let startY = 95;
    doc.text("Product", 20, startY);
    doc.text("Price", 90, startY);
    doc.text("Qty", 130, startY);
    doc.text("Total", 160, startY);

    invoice.items.forEach((item, index) => {
      const y = startY + 10 + index * 10;
      doc.text(item.name, 20, y);
      doc.text(`₹${item.price}`, 90, y);
      doc.text(`${item.quantity}`, 130, y);
      doc.text(`₹${item.total}`, 160, y);
    });

    const totalY = startY + 10 + invoice.items.length * 10 + 10;
    doc.text(`Subtotal: ₹${invoice.subtotal}`, 130, totalY);
    doc.setFontSize(14);
    doc.text(`Grand Total: ₹${invoice.grandTotal}`, 130, totalY + 10);

    doc.save(`${invoice.invoiceNumber}.pdf`);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="bg-white w-full max-w-3xl rounded-xl shadow-lg p-6">

        <h1 className="text-2xl font-bold text-center mb-6">
          Invoice Details
        </h1>

        <div className="flex justify-between mb-6">
          <div>
            <p><b>Invoice No:</b> {invoice.invoiceNumber}</p>
            <p><b>Date:</b> {new Date(invoice.invoiceDate).toDateString()}</p>
          </div>

          <div>
            <p className="font-semibold mb-1">Customer</p>
            <p>{invoice.customerId?.name}</p>
            <p>{invoice.customerId?.email}</p>
            <p>{invoice.customerId?.phone}</p>
            <p>{invoice.customerId?.address}</p>
          </div>
        </div>

        <table className="w-full border">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">Product</th>
              <th className="border p-2">Price</th>
              <th className="border p-2">Qty</th>
              <th className="border p-2">Total</th>
            </tr>
          </thead>

          <tbody>
            {invoice.items.map((item, index) => (
              <tr key={index}>
                <td className="border p-2">{item.name}</td>
                <td className="border p-2">₹{item.price}</td>
                <td className="border p-2">{item.quantity}</td>
                <td className="border p-2">₹{item.total}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-6 text-right">
          <p><b>Subtotal:</b> ₹{invoice.subtotal}</p>
          <p className="text-lg font-bold">
            Grand Total: ₹{invoice.grandTotal}
          </p>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={downloadPDF}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Download PDF
          </button>
        </div>

      </div>
    </div>
  );
};

export default SingleInvoice;

