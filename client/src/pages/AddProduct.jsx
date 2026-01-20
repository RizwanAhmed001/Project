import { useContext, useState } from "react";
import { MyContext } from "../context/context";
import axios from "axios";
import { toast } from "react-toastify";

const AddProduct = () => {

  const { backendUrl, navigate } = useContext(MyContext);

  const token = localStorage.getItem("token");

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const addProduct = async () => {
    try {
      const response = await axios.post(
        backendUrl + "/addproduct",
        { name, price, stock },
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success("Product added successfully");
        navigate("/products"); // optional redirect
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white w-full max-w-lg p-6 rounded-xl shadow-lg">

        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Add Product
        </h2>

        <div className="mb-4">
          <label className="block text-gray-600 mb-1">Product Name</label>
          <input
            type="text"
            placeholder="Enter product name"
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-600 mb-1">Price</label>
          <input
            type="number"
            placeholder="Enter price"
            onChange={(e) => setPrice(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-600 mb-1">Stock</label>
          <input
            type="number"
            placeholder="Enter stock quantity"
            onChange={(e) => setStock(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <button
          onClick={addProduct}
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Add Product
        </button>

      </div>
    </div>
  );
};

export default AddProduct;

