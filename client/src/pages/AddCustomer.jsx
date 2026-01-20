import axios from "axios";
import { useContext, useState } from "react";
import { MyContext } from "../context/context";
import { toast } from "react-toastify";

const AddCustomer = () => {

  const {backendUrl, navigate } = useContext(MyContext);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const token = localStorage.getItem("token");

  const addcustomer = async () => {
    const response = await axios.post(backendUrl + "/addcustomer", {name, phone, email, address}, {headers: {token}});
    const data = await response.data;
    try {

      if(data.success == true){
        navigate("/customers")
      }
      else{
        toast.error(data.message)
      }
      
    } catch (error) {
      toast.error(error)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-md">

        <h2 className="text-2xl font-semibold text-center mb-6">
          Add Customer
        </h2>

        <div className="space-y-4">

          <div>
            <label className="block mb-1 font-medium">Name</label>
            <input
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Enter Name"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Phone</label>
            <input
              onChange={(e) => setPhone(e.target.value)}
              type="number"
              placeholder="Phone Number"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Email"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Address</label>
            <textarea
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter Address"
              rows="3"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none resize-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
          onClick={addcustomer}>
            Create Customer
          </button>

        </div>
      </div>
    </div>
  );
};

export default AddCustomer;

