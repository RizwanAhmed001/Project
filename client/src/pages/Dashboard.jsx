import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { MyContext } from "../context/context";

const Dashboard = () => {
  const { backendUrl, navigate } = useContext(MyContext);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if(!token){
      navigate("/")
    }
  }, [token])

  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalItems: 0,
    totalInvoices: 0,
    totalSales: 0,
    todaySales: 0,
    lastInvoices: [],
  });

  const fetchDashboard = async () => {
    try {
      const response = await axios.get(backendUrl + "/dashboard", {
        headers: { token },
      });

      if (response.data.success) {
        setStats(response.data.data); // backend should return all stats in "data"
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow p-5 text-center">
          <p className="text-gray-500">Total Customers</p>
          <p className="text-2xl font-bold">{stats.totalCustomers}</p>
        </div>

        <div className="bg-white rounded-xl shadow p-5 text-center">
          <p className="text-gray-500">Total Items</p>
          <p className="text-2xl font-bold">{stats.totalItems}</p>
        </div>

        <div className="bg-white rounded-xl shadow p-5 text-center">
          <p className="text-gray-500">Total Invoices</p>
          <p className="text-2xl font-bold">{stats.totalInvoices}</p>
        </div>

        <div className="bg-white rounded-xl shadow p-5 text-center">
          <p className="text-gray-500">Total Sales</p>
          <p className="text-2xl font-bold">₹{stats.totalSales}</p>
        </div>

        <div className="bg-white rounded-xl shadow p-5 text-center">
          <p className="text-gray-500">Today's Sales</p>
          <p className="text-2xl font-bold">₹{stats.todaySales}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-bold mb-4">Last 5 Invoices</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left border">
            <thead className="bg-gray-200">
              <tr>
                <th className="border p-2">Invoice No</th>
                <th className="border p-2">Customer</th>
                <th className="border p-2">Total</th>
                <th className="border p-2">Date</th>
              </tr>
            </thead>

            <tbody>
              {stats.lastInvoices.map((invoice) => (
                <tr key={invoice._id}>
                  <td className="border p-2">{invoice.invoiceNumber}</td>
                  <td className="border p-2">{invoice.customerId?.name}</td>
                  <td className="border p-2">₹{invoice.grandTotal}</td>
                  <td className="border p-2">
                    {new Date(invoice.invoiceDate).toLocaleDateString()}
                  </td>
                </tr>
              ))}

              {stats.lastInvoices.length === 0 && (
                <tr>
                  <td className="border p-2 text-center" colSpan={4}>
                    No invoices found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

