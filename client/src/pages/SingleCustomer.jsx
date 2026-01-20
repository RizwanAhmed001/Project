import { useContext, useEffect, useState } from "react";
import { MyContext } from "../context/context";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const SingleCustomer = () => {
  const [customer, setCustomer] = useState({});

  const { backendUrl } = useContext(MyContext);

  const token = localStorage.getItem("token");

  const { id } = useParams();

  const singleCustomer = async () => {
    const response = await axios.get(
      backendUrl + `/singlecustomer/${id}`,
      { headers: { token } }
    );

    const data = await response.data;

    try {
      if (data.success === true) {
        setCustomer(data.singleCustomer);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error);
    }
  };

  useEffect(() => {
    singleCustomer();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

      <div className="w-full max-w-lg bg-white p-6 rounded-xl shadow">

        <h2 className="text-2xl font-semibold mb-6 text-center">
          Customer Details
        </h2>

        <div className="space-y-3 text-gray-700">
          <p>
            <span className="font-medium">CustomerId:</span> {customer._id}
          </p>
          <p>
            <span className="font-medium">Name:</span> {customer.name}
          </p>
          <p>
            <span className="font-medium">Phone:</span> {customer.phone}
          </p>
          <p>
            <span className="font-medium">Email:</span> {customer.email}
          </p>
          <p>
            <span className="font-medium">Address:</span> {customer.address}
          </p>
        </div>

        <div className="mt-6 text-center">
          <Link to="/customers">
            <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
              Back To Customers
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default SingleCustomer;

