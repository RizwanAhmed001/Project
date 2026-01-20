import { useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { MyContext } from "../context/context";
import { toast } from "react-toastify";

const EditCustomer = () => {
  const { id } = useParams();
  const { backendUrl, navigate } = useContext(MyContext);
  const token = localStorage.getItem("token");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const getCustomer = async () => {
    const response = await axios.get(
      backendUrl + `/singlecustomer/${id}`,
      { headers: { token } }
    );

    if (response.data.success) {
      const c = response.data.singleCustomer;
      setName(c.name);
      setPhone(c.phone);
      setEmail(c.email);
      setAddress(c.address);
    }
  };

  useEffect(() => {
    getCustomer();
  }, []);

  const updateCustomer = async () => {
    const response = await axios.put(
      backendUrl + `/editcustomer/${id}`,
      { name, phone, email, address },
      { headers: { token } }
    );

    if (response.data.success) {
      toast.success("Customer updated successfully");
      navigate("/customers")

    } else {
      toast.error(response.data.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white w-full max-w-lg p-6 rounded-xl shadow-lg">

        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Edit Customer
        </h2>

        <div className="mb-4">
          <label className="block text-gray-600 mb-1">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Enter customer name"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-600 mb-1">Phone</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Enter phone number"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-600 mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Enter email"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-600 mb-1">Address</label>
          <textarea
            rows="3"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Enter address"
          />
        </div>

        <button
          onClick={updateCustomer}
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Update Customer
        </button>
      </div>
    </div>
  );
};

export default EditCustomer;
