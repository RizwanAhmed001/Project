import { useContext, useEffect, useState } from "react";
import { MyContext } from "../context/context";
import axios from "axios";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const Customers = () => {
  const { backendUrl, navigate } = useContext(MyContext);

  const token = localStorage.getItem("token");

  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    if (!token) {
      navigate("/");
    }
  }, [token]);

  const allCustomers = async () => {
    const response = await axios.get(backendUrl + "/allcustomers", {
      headers: { token },
    });

    const data = await response.data;

    try {
      if (data.success === true) {
        setCustomers(data.allCustomers);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error);
    }
  };

  const deleteCustomer = async (id) => {
    try {
      const response = await axios.delete(
        backendUrl + `/deletecustomer/${id}`,
        { headers: { token } },
      );
      const data = await response.data;
      
      console.log(data)
      if (data.success == true) {
        toast.success("Customer Deleted");

        setCustomers((prev) => {
          const updated = prev.filter((c) => c._id !== id);
          console.log("After:", updated);
          return updated;
        });
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error);
    }
  };

  useEffect(() => {
    allCustomers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-xl shadow">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">All Customers</h2>

          <Link to="/addcustomer">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Add Customer
            </button>
          </Link>
        </div>

        <div className="space-y-4">
          {customers.map((customer) => (
            <div
              key={customer._id}
              className="flex justify-between items-center border p-4 rounded-lg hover:bg-gray-50"
            >
              <div>
                <h3 className="text-lg font-medium">Name: {customer.name}</h3>
                <h3 className="text-sm text-gray-500">CustomerId: {customer._id}</h3>
                <p className="text-sm text-gray-500">Email: {customer.email}</p>
              </div>

              <div className="flex gap-2">
                <Link to={`/editcustomer/${customer._id}`}>
                  <button className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600">
                    Edit
                  </button>
                </Link>

                <button
                  className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                  onClick={() => deleteCustomer(customer._id)}
                >
                  Delete
                </button>
                <Link to={`/customer/${customer._id}`}>
                  <button className="px-3 py-1 bg-gray-700 text-white rounded hover:bg-gray-800">
                    Details
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Customers;
